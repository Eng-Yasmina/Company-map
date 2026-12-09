(() => {
  "use strict";

  /* =========================================================
   * 1. WordPress Developer DATA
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
          title: "WordPress",
          url: "https://www.youtube.com/@WordPress",
          note: "المصادر الرسمية لتعلم WordPress والتعرف على التحديثات والمميزات الجديدة وإدارة المنصة.",
        },
        {
          id: "source-yt-2",
          title: "WPTuts",
          url: "https://www.youtube.com/@WPTuts",
          note: "شروحات عملية في WordPress Development وElementor وWooCommerce وتخصيص المواقع والقوالب.",
        },
        {
          id: "source-yt-3",
          title: "Ferdy Korpershoek",
          url: "https://www.youtube.com/@ferdykorpershoek",
          note: "تعلم إنشاء مواقع WordPress احترافية باستخدام Elementor وWooCommerce والقوالب والإضافات.",
        },
        {
          id: "source-yt-4",
          title: "WPBeginner",
          url: "https://www.youtube.com/@WPBeginner",
          note: "شروحات WordPress للمبتدئين والمحترفين حول الإضافات والقوالب والأمان وتحسين المواقع.",
        },
        {
          id: "source-yt-5",
          title: "LearnWebCode",
          url: "https://www.youtube.com/@LearnWebCode",
          note: "تعلم HTML وCSS وJavaScript وPHP ومفاهيم تطوير الويب المرتبطة بتطوير WordPress.",
        },
        {
          id: "source-yt-6",
          title: "Elementor",
          url: "https://www.youtube.com/@Elementor",
          note: "مصادر تعليمية حول Elementor وWebsite Builder وتصميم الصفحات والقوالب والمكونات.",
        },
        {
          id: "source-yt-7",
          title: "WooCommerce",
          url: "https://www.youtube.com/@WooCommerce",
          note: "شروحات التجارة الإلكترونية وإدارة المتاجر والمنتجات وعمليات الدفع والشحن والتخصيص.",
        },
        {
          id: "source-yt-8",
          title: "The Codeholic",
          url: "https://www.youtube.com/@TheCodeholic",
          note: "تعلم PHP وBackend Development وObject-Oriented Programming وتطبيقات الويب.",
        },
        {
          id: "source-yt-9",
          title: "Traversy Media",
          url: "https://www.youtube.com/@TraversyMedia",
          note: "تعلم تقنيات تطوير الويب وPHP وJavaScript وFrontend وBackend Development.",
        },
        {
          id: "source-yt-10",
          title: "WP Engine",
          url: "https://www.youtube.com/@WPEngine",
          note: "مصادر حول WordPress Hosting والأداء والأمان وإدارة المواقع وتجربة التطوير.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "WordPress",
          url: "https://www.facebook.com/WordPress/",
          note: "متابعة أخبار WordPress والتحديثات والمشروعات والفعاليات الخاصة بالمنصة.",
        },
        {
          id: "source-fb-2",
          title: "Elementor",
          url: "https://www.facebook.com/elementor/",
          note: "محتوى حول تصميم المواقع وتطوير الصفحات باستخدام Elementor ومكوناته.",
        },
        {
          id: "source-fb-3",
          title: "WooCommerce",
          url: "https://www.facebook.com/woocommerce/",
          note: "متابعة أخبار التجارة الإلكترونية وإضافات WooCommerce وتطوير المتاجر.",
        },
        {
          id: "source-fb-4",
          title: "WPBeginner",
          url: "https://www.facebook.com/wpbeginner/",
          note: "نصائح وشروحات حول WordPress والإضافات والقوالب وتحسين المواقع.",
        },
        {
          id: "source-fb-5",
          title: "WP Engine",
          url: "https://www.facebook.com/WPEngine/",
          note: "مصادر حول استضافة WordPress والأداء والأمان وتطوير المواقع.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "WordPress",
          url: "https://www.instagram.com/wordpress/",
          note: "متابعة أخبار المنصة ومجتمع WordPress وأحدث التطورات.",
        },
        {
          id: "source-ig-2",
          title: "Elementor",
          url: "https://www.instagram.com/elementor/",
          note: "أفكار مرئية لتصميم المواقع والصفحات والقوالب باستخدام Elementor.",
        },
        {
          id: "source-ig-3",
          title: "WooCommerce",
          url: "https://www.instagram.com/woocommerce/",
          note: "محتوى مرئي حول تصميم المتاجر الإلكترونية وتطوير تجربة التسوق.",
        },
        {
          id: "source-ig-4",
          title: "WP Engine",
          url: "https://www.instagram.com/wpengine/",
          note: "محتوى حول تطوير المواقع واستضافة WordPress وأفضل ممارسات الأداء.",
        },
        {
          id: "source-ig-5",
          title: "Astra",
          url: "https://www.instagram.com/astrawp/",
          note: "أفكار تصميم مواقع WordPress واستخدام القوالب والتخصيص وتحسين تجربة المستخدم.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "WordPress.org Support",
          url: "https://wordpress.org/support/",
          note: "مجتمع الدعم الرسمي لمناقشة مشكلات WordPress والإضافات والقوالب والإعدادات.",
        },
        {
          id: "source-community-2",
          title: "WordPress Developer Resources",
          url: "https://developer.wordpress.org/",
          note: "المراجع الرسمية لتطوير WordPress Core والقوالب والإضافات وواجهات API.",
        },
        {
          id: "source-community-3",
          title: "WordPress Stack Exchange",
          url: "https://wordpress.stackexchange.com/",
          note: "مناقشات تقنية وحلول عملية لمشكلات WordPress Development وPHP وHooks وPlugins.",
        },
        {
          id: "source-community-4",
          title: "Reddit WordPress",
          url: "https://www.reddit.com/r/Wordpress/",
          note: "تجارب ومناقشات حول تطوير مواقع WordPress والقوالب والإضافات والاستضافة.",
        },
        {
          id: "source-community-5",
          title: "Reddit WordPress Development",
          url: "https://www.reddit.com/r/WordpressDevelopers/",
          note: "مناقشات متخصصة حول تطوير القوالب والإضافات والبرمجة والتحديات التقنية.",
        },
        {
          id: "source-community-6",
          title: "Advanced WordPress",
          url: "https://www.advancedwp.org/",
          note: "مجتمع متخصص في تقنيات WordPress المتقدمة وتطوير الإضافات والقوالب.",
        },
        {
          id: "source-community-7",
          title: "Make WordPress",
          url: "https://make.wordpress.org/",
          note: "مجتمع المساهمين في تطوير WordPress ومناقشة Core وThemes وPlugins ومشروعات المنصة.",
        },
        {
          id: "source-community-8",
          title: "WooCommerce Community",
          url: "https://woocommerce.com/community/",
          note: "مصادر ومجتمع متخصص في WooCommerce وتطوير المتاجر الإلكترونية.",
        },
        {
          id: "source-community-9",
          title: "Elementor Community",
          url: "https://elementor.com/community/",
          note: "مجتمع لمناقشة تصميم المواقع باستخدام Elementor ومشاركة الخبرات والحلول.",
        },
        {
          id: "source-community-10",
          title: "GitHub WordPress",
          url: "https://github.com/WordPress",
          note: "مستودعات ومشروعات مفتوحة المصدر لمتابعة تطوير WordPress والمساهمة فيه.",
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
        title: "WordPress Fundamentals",
        url: "https://wordpress.org/documentation/",
        note: "فهم أساسيات WordPress وطريقة تثبيته وإدارته وإعداد الصفحات والمقالات والمستخدمين والمحتوى.",
      },
      {
        id: "knowledge-2",
        title: "WordPress Architecture",
        url: "https://developer.wordpress.org/",
        note: "فهم بنية WordPress Core وطريقة عمل الملفات والمكونات والقوالب والإضافات وقواعد البيانات.",
      },
      {
        id: "knowledge-3",
        title: "PHP Programming",
        url: "https://www.php.net/docs.php",
        note: "تعلم PHP والبرمجة الكائنية والمتغيرات والدوال والكلاسات والتعامل مع البيانات وتطوير Backend.",
      },
      {
        id: "knowledge-4",
        title: "HTML5 Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML",
        note: "فهم بناء صفحات الويب والعناصر الدلالية والنماذج والجداول والهيكل الأساسي للمحتوى.",
      },
      {
        id: "knowledge-5",
        title: "CSS3 and Responsive Design",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        note: "تعلم تنسيق المواقع والتصميم المتجاوب وFlexbox وGrid وMedia Queries وتحسين تجربة المستخدم.",
      },
      {
        id: "knowledge-6",
        title: "JavaScript Fundamentals",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        note: "فهم JavaScript والتفاعل مع عناصر الصفحات والأحداث والعمليات غير المتزامنة وتطوير الواجهات.",
      },
      {
        id: "knowledge-7",
        title: "WordPress Theme Development",
        url: "https://developer.wordpress.org/themes/",
        note: "تعلم إنشاء وتطوير قوالب WordPress وفهم Template Hierarchy وTheme Structure وTemplate Files.",
      },
      {
        id: "knowledge-8",
        title: "WordPress Plugin Development",
        url: "https://developer.wordpress.org/plugins/",
        note: "تعلم تطوير إضافات WordPress وإضافة وظائف جديدة وإدارة ملفات الإضافات والإعدادات.",
      },
      {
        id: "knowledge-9",
        title: "WordPress Hooks",
        url: "https://developer.wordpress.org/plugins/hooks/",
        note: "فهم Actions وFilters واستخدام Hooks لتعديل وظائف WordPress دون تغيير ملفات النظام الأساسية.",
      },
      {
        id: "knowledge-10",
        title: "WordPress Template Hierarchy",
        url: "https://developer.wordpress.org/themes/basics/template-hierarchy/",
        note: "فهم كيفية اختيار WordPress لملفات القوالب المناسبة لعرض الصفحات والمقالات والأرشيفات.",
      },
      {
        id: "knowledge-11",
        title: "WordPress Theme Functions",
        url: "https://developer.wordpress.org/themes/basics/theme-functions/",
        note: "فهم ملف functions.php وطريقة تسجيل القوائم والأنماط والسكريبتات والخصائص الخاصة بالقالب.",
      },
      {
        id: "knowledge-12",
        title: "WordPress Block Editor",
        url: "https://developer.wordpress.org/block-editor/",
        note: "تعلم Gutenberg وBlock Editor وطريقة إنشاء وإدارة المحتوى والبلوكات داخل WordPress.",
      },
      {
        id: "knowledge-13",
        title: "Custom Gutenberg Blocks",
        url: "https://developer.wordpress.org/block-editor/getting-started/",
        note: "فهم تطوير Gutenberg Blocks باستخدام JavaScript وReact وBlock API وWordPress Scripts.",
      },
      {
        id: "knowledge-14",
        title: "WordPress Full Site Editing",
        url: "https://wordpress.org/documentation/article/site-editor/",
        note: "تعلم تخصيص الموقع بالكامل باستخدام Site Editor وBlock Themes وTemplates وTemplate Parts.",
      },
      {
        id: "knowledge-15",
        title: "WordPress REST API",
        url: "https://developer.wordpress.org/rest-api/",
        note: "فهم REST API وإنشاء Endpoints والتعامل مع Requests وResponses وربط WordPress بالتطبيقات الخارجية.",
      },
      {
        id: "knowledge-16",
        title: "WordPress Database Architecture",
        url: "https://developer.wordpress.org/plugins/creating-tables-with-plugins/",
        note: "فهم بنية قاعدة بيانات WordPress والجداول والعلاقات وإدارة البيانات وإنشاء الجداول المخصصة.",
      },
      {
        id: "knowledge-17",
        title: "MySQL Fundamentals",
        url: "https://dev.mysql.com/doc/",
        note: "تعلم قواعد البيانات العلائقية والجداول والاستعلامات والعلاقات وإدارة البيانات باستخدام MySQL.",
      },
      {
        id: "knowledge-18",
        title: "WPDB Class",
        url: "https://developer.wordpress.org/reference/classes/wpdb/",
        note: "استخدام WPDB للتعامل مع قواعد البيانات وتنفيذ الاستعلامات وإدارة البيانات داخل WordPress.",
      },
      {
        id: "knowledge-19",
        title: "WordPress Custom Post Types",
        url: "https://developer.wordpress.org/plugins/post-types/registering-custom-post-types/",
        note: "إنشاء أنواع محتوى مخصصة لتنظيم البيانات والمحتوى داخل مواقع WordPress.",
      },
      {
        id: "knowledge-20",
        title: "WordPress Custom Taxonomies",
        url: "https://developer.wordpress.org/plugins/taxonomies/",
        note: "إنشاء تصنيفات مخصصة لتنظيم المحتوى وربط أنواع المنشورات المختلفة.",
      },
      {
        id: "knowledge-21",
        title: "Advanced Custom Fields (ACF)",
        url: "https://www.advancedcustomfields.com/resources/",
        note: "تعلم إنشاء Custom Fields وField Groups وربط البيانات الديناميكية بالقوالب والمحتوى.",
      },
      {
        id: "knowledge-22",
        title: "Elementor Development",
        url: "https://developers.elementor.com/",
        note: "فهم تطوير Elementor وإضافة Custom Widgets والتعامل مع واجهات المطورين وتخصيص المكونات.",
      },
      {
        id: "knowledge-23",
        title: "WooCommerce Fundamentals",
        url: "https://woocommerce.com/documentation/",
        note: "تعلم تطوير وإدارة المتاجر الإلكترونية والمنتجات والسلة والطلبات وعمليات الدفع والشحن.",
      },
      {
        id: "knowledge-24",
        title: "WooCommerce Developer Documentation",
        url: "https://developer.woocommerce.com/",
        note: "فهم WooCommerce APIs وHooks وExtensions وتطوير الوظائف المخصصة للمتاجر الإلكترونية.",
      },
      {
        id: "knowledge-25",
        title: "WordPress Security",
        url: "https://developer.wordpress.org/advanced-administration/security/",
        note: "فهم حماية مواقع WordPress وتأمين المستخدمين والملفات وقواعد البيانات والإضافات.",
      },
      {
        id: "knowledge-26",
        title: "WordPress Data Validation and Sanitization",
        url: "https://developer.wordpress.org/apis/security/",
        note: "تعلم التحقق من المدخلات وتنظيف البيانات واستخدام Escaping وNonces لحماية التطبيقات.",
      },
      {
        id: "knowledge-27",
        title: "WordPress Performance Optimization",
        url: "https://developer.wordpress.org/advanced-administration/performance/",
        note: "تحسين سرعة المواقع وتقليل استهلاك الموارد وتحسين قواعد البيانات والتخزين المؤقت.",
      },
      {
        id: "knowledge-28",
        title: "WordPress Caching",
        url: "https://developer.wordpress.org/reference/classes/wp_object_cache/",
        note: "فهم Object Caching وPage Caching وBrowser Caching وتحسين استجابة الموقع.",
      },
      {
        id: "knowledge-29",
        title: "Core Web Vitals",
        url: "https://web.dev/articles/vitals",
        note: "فهم مؤشرات تجربة المستخدم وتحليل سرعة التحميل والتفاعل والاستقرار البصري للصفحات.",
      },
      {
        id: "knowledge-30",
        title: "WordPress SEO",
        url: "https://developers.google.com/search/docs",
        note: "فهم تحسين محركات البحث وبنية الصفحات والروابط الداخلية والفهرسة والبيانات المنظمة.",
      },
      {
        id: "knowledge-31",
        title: "WordPress Multisite",
        url: "https://developer.wordpress.org/advanced-administration/multisite/",
        note: "فهم إنشاء وإدارة شبكة مواقع WordPress ومشاركة القوالب والإضافات وإدارة المستخدمين.",
      },
      {
        id: "knowledge-32",
        title: "WordPress Internationalization",
        url: "https://developer.wordpress.org/apis/internationalization/",
        note: "تعلم تجهيز القوالب والإضافات للترجمة ودعم اللغات المختلفة وText Domains.",
      },
      {
        id: "knowledge-33",
        title: "WordPress Accessibility",
        url: "https://make.wordpress.org/accessibility/",
        note: "فهم معايير Accessibility وتصميم مواقع قابلة للاستخدام بواسطة مختلف فئات المستخدمين.",
      },
      {
        id: "knowledge-34",
        title: "WordPress Coding Standards",
        url: "https://developer.wordpress.org/coding-standards/",
        note: "اتباع معايير كتابة PHP وJavaScript وCSS وHTML بطريقة منظمة ومتوافقة مع WordPress.",
      },
      {
        id: "knowledge-35",
        title: "WP-CLI",
        url: "https://wp-cli.org/",
        note: "إدارة مواقع WordPress من خلال Command Line وتنفيذ أوامر التثبيت والتحديث والنسخ الاحتياطي.",
      },
      {
        id: "knowledge-36",
        title: "Composer and PHP Dependencies",
        url: "https://getcomposer.org/doc/",
        note: "إدارة مكتبات PHP والاعتماديات وتثبيت الحزم وتنظيم المشروعات البرمجية.",
      },
      {
        id: "knowledge-37",
        title: "Git and Version Control",
        url: "https://git-scm.com/doc",
        note: "إدارة إصدارات الكود وإنشاء Branches ومتابعة التعديلات والعمل الجماعي على المشروعات.",
      },
      {
        id: "knowledge-38",
        title: "WordPress Debugging",
        url: "https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/",
        note: "اكتشاف الأخطاء ومراجعة PHP Logs واستخدام WP_DEBUG وتحليل مشكلات القوالب والإضافات.",
      },
      {
        id: "knowledge-39",
        title: "WordPress Automated Testing",
        url: "https://make.wordpress.org/core/handbook/testing/automated-testing/",
        note: "فهم الاختبارات الآلية واختبارات الوحدات والتكامل والتحقق من جودة وظائف WordPress.",
      },
      {
        id: "knowledge-40",
        title: "WordPress Website Migration",
        url: "https://developer.wordpress.org/advanced-administration/upgrade/migrating/",
        note: "تعلم نقل مواقع WordPress بين الاستضافات والبيئات المختلفة مع الحفاظ على الملفات وقواعد البيانات.",
      },
      {
        id: "knowledge-41",
        title: "Headless WordPress",
        url: "https://developer.wordpress.org/rest-api/",
        note: "فهم فصل Backend عن Frontend واستخدام WordPress كـ Headless CMS وربطه بتطبيقات React وNext.js.",
      },
      {
        id: "knowledge-42",
        title: "WPGraphQL",
        url: "https://www.wpgraphql.com/docs/introduction",
        note: "تعلم استخدام GraphQL للوصول إلى بيانات WordPress وربطها بتطبيقات Frontend.",
      },
      {
        id: "knowledge-43",
        title: "PHP Object-Oriented Programming",
        url: "https://www.php.net/manual/en/language.oop5.php",
        note: "فهم Classes وObjects وInheritance وInterfaces وTraits وتطبيق مبادئ OOP في تطوير الإضافات.",
      },
      {
        id: "knowledge-44",
        title: "Apache and Nginx",
        url: "https://httpd.apache.org/docs/",
        note: "فهم إعداد خوادم الويب وملفات Configuration وVirtual Hosts وتهيئة بيئة استضافة WordPress.",
      },
      {
        id: "knowledge-45",
        title: "Docker for WordPress Development",
        url: "https://docs.docker.com/",
        note: "إنشاء بيئات تطوير معزولة باستخدام Containers لتشغيل WordPress وPHP وقواعد البيانات.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "WordPress",
        url: "https://wordpress.org/",
        note: "منصة إدارة المحتوى الأساسية لبناء وإدارة وتطوير المواقع والمدونات والمتاجر الإلكترونية.",
      },
      {
        id: "tool-2",
        title: "Local WP",
        url: "https://localwp.com/",
        note: "إنشاء بيئة WordPress محلية لتطوير المواقع واختبار القوالب والإضافات قبل النشر.",
      },
      {
        id: "tool-3",
        title: "XAMPP",
        url: "https://www.apachefriends.org/",
        note: "تشغيل Apache وMySQL وPHP محليًا لتطوير واختبار مواقع WordPress.",
      },
      {
        id: "tool-4",
        title: "MAMP",
        url: "https://www.mamp.info/",
        note: "إنشاء بيئة تطوير محلية لتشغيل WordPress ومشروعات PHP وقواعد البيانات.",
      },
      {
        id: "tool-5",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "إنشاء بيئات تطوير معزولة وقابلة للتكرار لتشغيل WordPress وPHP وMySQL.",
      },
      {
        id: "tool-6",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "كتابة وتعديل أكواد PHP وHTML وCSS وJavaScript وإدارة ملفات WordPress.",
      },
      {
        id: "tool-7",
        title: "PhpStorm",
        url: "https://www.jetbrains.com/phpstorm/",
        note: "بيئة تطوير احترافية لبرمجة PHP وتحليل الكود وتصحيح الأخطاء وتطوير إضافات وقوالب WordPress.",
      },
      {
        id: "tool-8",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الكود وتتبع التغييرات وتنظيم العمل البرمجي.",
      },
      {
        id: "tool-9",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة مستودعات الأكواد وإدارة المشروعات والتعاون ومراجعة التعديلات البرمجية.",
      },
      {
        id: "tool-10",
        title: "WP-CLI",
        url: "https://wp-cli.org/",
        note: "إدارة WordPress من خلال Terminal وتثبيت الإضافات والقوالب وتنفيذ أوامر الصيانة.",
      },
      {
        id: "tool-11",
        title: "Composer",
        url: "https://getcomposer.org/",
        note: "إدارة مكتبات PHP والاعتماديات وتنظيم الحزم المستخدمة في المشروعات.",
      },
      {
        id: "tool-12",
        title: "Node.js",
        url: "https://nodejs.org/",
        note: "تشغيل أدوات JavaScript وإدارة عمليات بناء وتجميع ملفات WordPress وGutenberg.",
      },
      {
        id: "tool-13",
        title: "npm",
        url: "https://www.npmjs.com/",
        note: "إدارة مكتبات JavaScript والحزم المستخدمة في تطوير Gutenberg وواجهات WordPress.",
      },
      {
        id: "tool-14",
        title: "Elementor",
        url: "https://elementor.com/",
        note: "إنشاء وتخصيص صفحات ومواقع WordPress باستخدام أدوات التصميم المرئي.",
      },
      {
        id: "tool-15",
        title: "Elementor Pro",
        url: "https://elementor.com/pro/",
        note: "تطوير مواقع متقدمة باستخدام Theme Builder وDynamic Content وForms وCustom Templates.",
      },
      {
        id: "tool-16",
        title: "Bricks Builder",
        url: "https://bricksbuilder.io/",
        note: "بناء مواقع WordPress باستخدام Visual Builder مع إمكانية التحكم المتقدم في HTML وCSS والديناميكية.",
      },
      {
        id: "tool-17",
        title: "Divi",
        url: "https://www.elegantthemes.com/gallery/divi/",
        note: "تصميم صفحات ومواقع WordPress باستخدام Visual Page Builder والقوالب الجاهزة.",
      },
      {
        id: "tool-18",
        title: "Beaver Builder",
        url: "https://www.wpbeaverbuilder.com/",
        note: "إنشاء وتخصيص صفحات WordPress باستخدام أدوات بناء الصفحات المرئية.",
      },
      {
        id: "tool-19",
        title: "GeneratePress",
        url: "https://generatepress.com/",
        note: "استخدام قالب خفيف وقابل للتخصيص لبناء مواقع WordPress سريعة ومتجاوبة.",
      },
      {
        id: "tool-20",
        title: "Astra Theme",
        url: "https://wpastra.com/",
        note: "إنشاء مواقع WordPress باستخدام قوالب جاهزة وتصميمات قابلة للتخصيص.",
      },
      {
        id: "tool-21",
        title: "Advanced Custom Fields",
        url: "https://www.advancedcustomfields.com/",
        note: "إنشاء وإدارة الحقول المخصصة وربط البيانات الديناميكية بمحتوى وقوالب WordPress.",
      },
      {
        id: "tool-22",
        title: "WooCommerce",
        url: "https://woocommerce.com/",
        note: "إنشاء وإدارة المتاجر الإلكترونية والمنتجات والطلبات والمدفوعات والشحن.",
      },
      {
        id: "tool-23",
        title: "WPForms",
        url: "https://wpforms.com/",
        note: "إنشاء نماذج الاتصال والتسجيل والاستبيانات وجمع بيانات المستخدمين.",
      },
      {
        id: "tool-24",
        title: "Contact Form 7",
        url: "https://contactform7.com/",
        note: "إنشاء نماذج الاتصال وإدارة رسائل المستخدمين داخل مواقع WordPress.",
      },
      {
        id: "tool-25",
        title: "Yoast SEO",
        url: "https://yoast.com/wordpress/plugins/seo/",
        note: "تحسين محركات البحث وإدارة Meta Titles وMeta Descriptions وXML Sitemaps.",
      },
      {
        id: "tool-26",
        title: "Rank Math SEO",
        url: "https://rankmath.com/",
        note: "إدارة SEO وSchema Markup وتحسين المحتوى والروابط والفهرسة.",
      },
      {
        id: "tool-27",
        title: "WP Rocket",
        url: "https://wp-rocket.me/",
        note: "تحسين سرعة المواقع باستخدام Caching وFile Optimization وLazy Loading.",
      },
      {
        id: "tool-28",
        title: "LiteSpeed Cache",
        url: "https://www.litespeedtech.com/products/cache-plugins/wordpress-acceleration",
        note: "تحسين أداء WordPress من خلال التخزين المؤقت وتحسين الصور والملفات.",
      },
      {
        id: "tool-29",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        note: "إدارة DNS وCDN وتحسين سرعة تحميل المواقع وإضافة طبقات حماية.",
      },
      {
        id: "tool-30",
        title: "Wordfence",
        url: "https://www.wordfence.com/",
        note: "حماية مواقع WordPress ومراقبة التهديدات الأمنية وفحص الملفات وتسجيل محاولات الدخول.",
      },
      {
        id: "tool-31",
        title: "Solid Security",
        url: "https://solidwp.com/security/",
        note: "إدارة إعدادات أمان WordPress وتحسين حماية تسجيل الدخول والمستخدمين.",
      },
      {
        id: "tool-32",
        title: "UpdraftPlus",
        url: "https://updraftplus.com/",
        note: "إنشاء نسخ احتياطية من ملفات الموقع وقواعد البيانات واستعادتها عند الحاجة.",
      },
      {
        id: "tool-33",
        title: "Duplicator",
        url: "https://duplicator.com/",
        note: "نقل مواقع WordPress وإنشاء حزم احتياطية ونسخ المواقع بين بيئات الاستضافة.",
      },
      {
        id: "tool-34",
        title: "phpMyAdmin",
        url: "https://www.phpmyadmin.net/",
        note: "إدارة قواعد بيانات MySQL ومراجعة الجداول وتنفيذ استعلامات SQL.",
      },
      {
        id: "tool-35",
        title: "MySQL Workbench",
        url: "https://www.mysql.com/products/workbench/",
        note: "تصميم قواعد البيانات وإدارة الجداول والعلاقات وتنفيذ استعلامات SQL.",
      },
      {
        id: "tool-36",
        title: "DBeaver",
        url: "https://dbeaver.io/",
        note: "الاتصال بقواعد البيانات وإدارتها وفحص البيانات وتنفيذ الاستعلامات.",
      },
      {
        id: "tool-37",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار WordPress REST API والتحقق من Requests وResponses والتكاملات الخارجية.",
      },
      {
        id: "tool-38",
        title: "Insomnia",
        url: "https://insomnia.rest/",
        note: "اختبار REST APIs وتحليل HTTP Requests وإدارة عمليات التكامل.",
      },
      {
        id: "tool-39",
        title: "Chrome DevTools",
        url: "https://developer.chrome.com/docs/devtools/",
        note: "فحص عناصر صفحات الويب وتصحيح JavaScript وتحليل الشبكة والأداء ومشكلات الواجهة.",
      },
      {
        id: "tool-40",
        title: "Query Monitor",
        url: "https://wordpress.org/plugins/query-monitor/",
        note: "تحليل استعلامات قواعد البيانات وأخطاء PHP وHooks وHTTP Requests داخل WordPress.",
      },
      {
        id: "tool-41",
        title: "PHPUnit",
        url: "https://phpunit.de/",
        note: "إنشاء وتنفيذ Unit Tests للتحقق من صحة وظائف PHP والإضافات البرمجية.",
      },
      {
        id: "tool-42",
        title: "Playwright",
        url: "https://playwright.dev/",
        note: "أتمتة اختبارات المتصفح والتحقق من وظائف صفحات WordPress وتجربة المستخدم.",
      },
      {
        id: "tool-43",
        title: "BrowserStack",
        url: "https://www.browserstack.com/",
        note: "اختبار توافق المواقع مع المتصفحات والأجهزة وأنظمة التشغيل المختلفة.",
      },
      {
        id: "tool-44",
        title: "Google PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة تحميل صفحات WordPress ومؤشرات Core Web Vitals وتحديد فرص التحسين.",
      },
      {
        id: "tool-45",
        title: "GTmetrix",
        url: "https://gtmetrix.com/",
        note: "قياس أداء الموقع وتحليل وقت التحميل وملفات الصفحة ومشكلات السرعة.",
      },
      {
        id: "tool-46",
        title: "Google Search Console",
        url: "https://search.google.com/search-console/",
        note: "متابعة فهرسة صفحات الموقع وأدائه في نتائج البحث واكتشاف مشكلات SEO.",
      },
      {
        id: "tool-47",
        title: "Google Analytics",
        url: "https://analytics.google.com/",
        note: "تحليل زيارات الموقع وسلوك المستخدمين ومصادر الزيارات والتحويلات.",
      },
      {
        id: "tool-48",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "مراجعة تصميمات UI/UX وتحويل التصميمات إلى صفحات WordPress متجاوبة.",
      },
      {
        id: "tool-49",
        title: "FileZilla",
        url: "https://filezilla-project.org/",
        note: "نقل وإدارة ملفات WordPress على السيرفرات باستخدام FTP وSFTP.",
      },
      {
        id: "tool-50",
        title: "WPGraphQL",
        url: "https://www.wpgraphql.com/",
        note: "ربط WordPress بتطبيقات Frontend باستخدام GraphQL والاستعلام عن المحتوى والبيانات.",
      },
      {
        id: "tool-51",
        title: "Next.js",
        url: "https://nextjs.org/",
        note: "بناء واجهات Frontend متقدمة وربطها بـ WordPress في مشروعات Headless CMS.",
      },
      {
        id: "tool-52",
        title: "Nginx",
        url: "https://nginx.org/",
        note: "إعداد Web Server وإدارة Reverse Proxy وتحسين بيئات استضافة WordPress.",
      },
      {
        id: "tool-53",
        title: "Apache",
        url: "https://httpd.apache.org/",
        note: "إدارة وإعداد خوادم الويب وتشغيل مواقع WordPress والتعامل مع إعدادات السيرفر.",
      },
      {
        id: "tool-54",
        title: "WP Migrate",
        url: "https://deliciousbrains.com/wp-migrate-db-pro/",
        note: "مزامنة ونقل قواعد بيانات WordPress والملفات بين بيئات التطوير والاختبار والإنتاج.",
      },
      {
        id: "tool-55",
        title: "Theme Check",
        url: "https://wordpress.org/plugins/theme-check/",
        note: "فحص قوالب WordPress ومراجعة مدى توافقها مع معايير تطوير القوالب الرسمية.",
      },
      {
        id: "tool-56",
        title: "Plugin Check",
        url: "https://wordpress.org/plugins/plugin-check/",
        note: "فحص إضافات WordPress والتحقق من توافقها مع إرشادات ومعايير تطوير الإضافات.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Complete WordPress Website Development",
        url: "https://wordpress.org/documentation/",
        note: "إنشاء موقع WordPress متكامل من البداية يشمل إعداد بيئة التطوير وتثبيت WordPress وإنشاء الصفحات والقوائم وإدارة المحتوى وإعداد الموقع للنشر.",
      },
      {
        id: "practice-2",
        title: "Custom WordPress Theme Development",
        url: "https://developer.wordpress.org/themes/",
        note: "تطوير قالب WordPress مخصص باستخدام PHP وHTML وCSS وJavaScript مع إنشاء ملفات القالب الأساسية وتطبيق Template Hierarchy ودعم خصائص WordPress.",
      },
      {
        id: "practice-3",
        title: "Custom WordPress Plugin Development",
        url: "https://developer.wordpress.org/plugins/",
        note: "إنشاء إضافة WordPress مخصصة لإضافة وظائف جديدة للموقع باستخدام Actions وFilters وHooks وShortcodes وإعدادات لوحة التحكم.",
      },
      {
        id: "practice-4",
        title: "WordPress Theme Customization",
        url: "https://wordpress.org/documentation/article/appearance-themes-screen/",
        note: "تخصيص قوالب WordPress وتعديل الألوان والخطوط والتخطيطات ومكونات الصفحات وإنشاء Child Theme للحفاظ على التعديلات.",
      },
      {
        id: "practice-5",
        title: "Custom Post Types Development",
        url: "https://developer.wordpress.org/plugins/post-types/registering-custom-post-types/",
        note: "إنشاء Custom Post Types لإدارة أنواع محتوى مختلفة مثل العقارات والمنتجات والمشروعات والدورات التدريبية.",
      },
      {
        id: "practice-6",
        title: "Custom Taxonomies Development",
        url: "https://developer.wordpress.org/plugins/taxonomies/working-with-custom-taxonomies/",
        note: "إنشاء Custom Taxonomies لتنظيم المحتوى وتصنيفه وربطها بأنواع المحتوى المخصصة داخل WordPress.",
      },
      {
        id: "practice-7",
        title: "Advanced Custom Fields Integration",
        url: "https://www.advancedcustomfields.com/resources/",
        note: "استخدام Advanced Custom Fields لإنشاء حقول ديناميكية مثل Text وImage وRepeater وRelationship وربطها بقوالب WordPress.",
      },
      {
        id: "practice-8",
        title: "WordPress Gutenberg Block Development",
        url: "https://developer.wordpress.org/block-editor/",
        note: "تطوير Gutenberg Custom Blocks باستخدام JavaScript وReact وWordPress Block API لإنشاء مكونات قابلة لإعادة الاستخدام داخل محرر المحتوى.",
      },
      {
        id: "practice-9",
        title: "Full Site Editing Development",
        url: "https://developer.wordpress.org/themes/block-themes/",
        note: "إنشاء Block Theme يدعم Full Site Editing مع تطوير Templates وTemplate Parts وTheme.json وتخصيص تصميم الموقع بالكامل.",
      },
      {
        id: "practice-10",
        title: "WooCommerce Store Development",
        url: "https://developer.woocommerce.com/",
        note: "إنشاء متجر إلكتروني باستخدام WooCommerce وإعداد المنتجات والتصنيفات والمخزون والسلة والدفع والشحن والطلبات.",
      },
      {
        id: "practice-11",
        title: "WooCommerce Customization",
        url: "https://woocommerce.com/documentation/",
        note: "تخصيص صفحات المنتجات والسلة وCheckout وإضافة وظائف مخصصة للمتجر باستخدام WooCommerce Hooks وTemplates.",
      },
      {
        id: "practice-12",
        title: "WordPress REST API Development",
        url: "https://developer.wordpress.org/rest-api/",
        note: "استخدام WordPress REST API لجلب وإضافة وتحديث المحتوى وإنشاء Custom Endpoints وربط WordPress بالتطبيقات الخارجية.",
      },
      {
        id: "practice-13",
        title: "Headless WordPress Development",
        url: "https://developer.wordpress.org/rest-api/",
        note: "إنشاء Headless WordPress Architecture باستخدام WordPress كـ Backend CMS وربطه بواجهة أمامية مستقلة باستخدام React أو Next.js.",
      },
      {
        id: "practice-14",
        title: "WordPress Database Management",
        url: "https://developer.wordpress.org/apis/options/",
        note: "دراسة بنية قاعدة بيانات WordPress والتعامل مع Posts وPostmeta وOptions وUsers وTerms واستخدام WP_Query وWPDB بصورة صحيحة.",
      },
      {
        id: "practice-15",
        title: "WordPress AJAX Implementation",
        url: "https://developer.wordpress.org/plugins/javascript/ajax/",
        note: "تنفيذ عمليات AJAX داخل WordPress لإنشاء وظائف تفاعلية مثل البحث المباشر وتحميل المحتوى وإرسال البيانات دون إعادة تحميل الصفحة.",
      },
      {
        id: "practice-16",
        title: "WordPress Authentication and User Roles",
        url: "https://developer.wordpress.org/plugins/users/roles-and-capabilities/",
        note: "إنشاء نظام صلاحيات للمستخدمين باستخدام Roles وCapabilities وإدارة تسجيل الدخول والتسجيل والتحكم في الوصول إلى وظائف الموقع.",
      },
      {
        id: "practice-17",
        title: "WordPress Security Implementation",
        url: "https://developer.wordpress.org/apis/security/",
        note: "تطبيق أساسيات تأمين WordPress من خلال Nonces وSanitization وValidation وEscaping وإدارة الصلاحيات وحماية البيانات.",
      },
      {
        id: "practice-18",
        title: "WordPress Performance Optimization",
        url: "https://developer.wordpress.org/advanced-administration/performance/",
        note: "تحسين سرعة WordPress من خلال Caching وDatabase Optimization وImage Optimization وتقليل ملفات CSS وJavaScript وتحسين Core Web Vitals.",
      },
      {
        id: "practice-19",
        title: "WordPress Technical SEO",
        url: "https://developers.google.com/search/docs",
        note: "تحسين البنية التقنية لموقع WordPress من خلال Permalinks وXML Sitemaps وCanonical URLs وStructured Data وMobile Optimization.",
      },
      {
        id: "practice-20",
        title: "WordPress Multilingual Website",
        url: "https://wpml.org/documentation/",
        note: "إنشاء موقع متعدد اللغات باستخدام إضافات الترجمة وإدارة المحتوى المترجم والقوائم والروابط وإعدادات SEO لكل لغة.",
      },
      {
        id: "practice-21",
        title: "WordPress Multisite Development",
        url: "https://developer.wordpress.org/advanced-administration/multisite/",
        note: "إنشاء وإدارة WordPress Multisite Network لتشغيل عدة مواقع من تثبيت واحد مع إدارة المستخدمين والإضافات والقوالب.",
      },
      {
        id: "practice-22",
        title: "Third-Party API Integration",
        url: "https://developer.wordpress.org/rest-api/",
        note: "ربط WordPress بخدمات خارجية مثل أنظمة CRM وخدمات الدفع والتسويق والبريد الإلكتروني باستخدام REST APIs وWebhooks.",
      },
      {
        id: "practice-23",
        title: "WordPress Forms Development",
        url: "https://developer.wordpress.org/plugins/",
        note: "إنشاء نماذج اتصال وتسجيل وطلبات مخصصة باستخدام PHP وHTML وJavaScript مع التحقق من البيانات ومعالجة الطلبات بصورة آمنة.",
      },
      {
        id: "practice-24",
        title: "WordPress Email Integration",
        url: "https://developer.wordpress.org/reference/functions/wp_mail/",
        note: "تطوير نظام إرسال رسائل البريد الإلكتروني باستخدام wp_mail وربط WordPress بخدمات SMTP وإعداد إشعارات المستخدمين.",
      },
      {
        id: "practice-25",
        title: "WordPress Search Functionality",
        url: "https://developer.wordpress.org/reference/classes/wp_query/",
        note: "تطوير نظام بحث مخصص داخل WordPress يدعم البحث في المقالات والصفحات والمنتجات وCustom Post Types مع تحسين تجربة المستخدم.",
      },
      {
        id: "practice-26",
        title: "WordPress Migration and Deployment",
        url: "https://developer.wordpress.org/advanced-administration/",
        note: "نقل مواقع WordPress بين بيئات Local وStaging وProduction مع ترحيل الملفات وقاعدة البيانات وضبط URLs وإعدادات الخادم.",
      },
      {
        id: "practice-27",
        title: "WordPress Testing and Debugging",
        url: "https://make.wordpress.org/core/handbook/testing/",
        note: "اختبار القوالب والإضافات والوظائف باستخدام PHPUnit وWordPress Test Suite ومراجعة PHP Errors وJavaScript Errors.",
      },
      {
        id: "practice-28",
        title: "WordPress CI/CD Workflow",
        url: "https://docs.github.com/en/actions",
        note: "إنشاء Workflow باستخدام GitHub Actions لتشغيل الاختبارات وفحص جودة الكود وإدارة عمليات النشر والتحديث.",
      },
      {
        id: "practice-29",
        title: "WordPress Website Maintenance",
        url: "https://wordpress.org/documentation/",
        note: "تنفيذ خطة صيانة دورية تشمل تحديث WordPress والإضافات والقوالب ومراجعة النسخ الاحتياطية والأمان والأداء وسلامة قاعدة البيانات.",
      },
      {
        id: "practice-30",
        title: "WordPress Developer Portfolio Project",
        url: "https://github.com/",
        note: "إنشاء Portfolio احترافي يضم Custom Theme وCustom Plugin وWooCommerce Store وREST API Integration وGutenberg Blocks ومشروعات موثقة على GitHub.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل التقنية والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "WordPress White Screen of Death",
        url: "https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/",
        note: "ظهور شاشة بيضاء دون محتوى بسبب PHP Fatal Errors أو تعارض الإضافات أو القوالب. يتم مراجعة Debug Logs وتعطيل المكونات المتسببة في المشكلة واختبار الموقع داخل بيئة Staging.",
      },
      {
        id: "troubleshooting-2",
        title: "Error Establishing a Database Connection",
        url: "https://developer.wordpress.org/advanced-administration/wordpress/wp-config/",
        note: "فشل اتصال WordPress بقاعدة البيانات بسبب بيانات اتصال غير صحيحة أو توقف Database Server أو مشكلات الصلاحيات. يتم مراجعة wp-config.php وبيانات الاتصال وسجلات قاعدة البيانات.",
      },
      {
        id: "troubleshooting-3",
        title: "Internal Server Error (500)",
        url: "https://developer.wordpress.org/advanced-administration/server/web-server/",
        note: "ظهور HTTP 500 بسبب إعدادات الخادم أو أخطاء PHP أو تعارض الإضافات. يتم فحص Server Error Logs ومراجعة إعدادات PHP و.htaccess واختبار المكونات.",
      },
      {
        id: "troubleshooting-4",
        title: "Plugin Compatibility Conflicts",
        url: "https://developer.wordpress.org/plugins/",
        note: "حدوث تعارض بين إضافات WordPress بسبب استخدام Functions متشابهة أو Dependencies غير متوافقة. يتم تحديد الإضافة المتسببة ومراجعة Logs واختبار التوافق وإيجاد بديل مناسب.",
      },
      {
        id: "troubleshooting-5",
        title: "Theme Compatibility Issues",
        url: "https://developer.wordpress.org/themes/",
        note: "ظهور أخطاء أو مشكلات في التصميم بسبب عدم توافق القالب مع إصدار WordPress أو PHP أو الإضافات. يتم مراجعة Theme Files واختبار القالب وتحديث الأكواد المتأثرة.",
      },
      {
        id: "troubleshooting-6",
        title: "WordPress Permalink 404 Errors",
        url: "https://developer.wordpress.org/reference/functions/flush_rewrite_rules/",
        note: "ظهور أخطاء 404 رغم وجود الصفحات والمقالات بسبب Rewrite Rules أو إعدادات Permalinks غير صحيحة. يتم مراجعة Permalink Settings وإعدادات Apache أو Nginx وإعادة اختبار الروابط.",
      },
      {
        id: "troubleshooting-7",
        title: "PHP Fatal Errors",
        url: "https://www.php.net/manual/en/language.errors.php",
        note: "توقف بعض وظائف الموقع بسبب أخطاء PHP مثل Undefined Functions أو Type Errors أو Incompatible Arguments. يتم تحديد موقع الخطأ من Logs ومراجعة الكود والتوافق مع إصدار PHP.",
      },
      {
        id: "troubleshooting-8",
        title: "WordPress Memory Limit Exhausted",
        url: "https://developer.wordpress.org/advanced-administration/wordpress/wp-config/",
        note: "استهلاك الذاكرة المتاحة بسبب عمليات PHP ثقيلة أو إضافات غير محسنة. يتم تحديد العمليات المستهلكة للذاكرة ومراجعة إعدادات PHP وتحسين الكود والاستعلامات.",
      },
      {
        id: "troubleshooting-9",
        title: "Slow WordPress Website",
        url: "https://developer.wordpress.org/advanced-administration/performance/",
        note: "بطء تحميل صفحات الموقع بسبب الصور الكبيرة أو كثرة الإضافات أو الاستعلامات البطيئة أو ضعف الخادم. يتم تحليل الأداء وتحسين الصور والتخزين المؤقت وقاعدة البيانات.",
      },
      {
        id: "troubleshooting-10",
        title: "Broken CSS and JavaScript",
        url: "https://developer.wordpress.org/themes/core-concepts/including-assets/",
        note: "عدم ظهور التصميم أو توقف بعض التفاعلات بسبب أخطاء تحميل الملفات أو Dependencies أو تعارض JavaScript. يتم مراجعة Browser Console وNetwork Requests وطريقة Enqueue للملفات.",
      },
      {
        id: "troubleshooting-11",
        title: "WordPress REST API Errors",
        url: "https://developer.wordpress.org/rest-api/",
        note: "فشل REST API Requests بسبب Authentication أو Permissions أو Endpoint Configuration أو Server Restrictions. يتم فحص HTTP Status Codes ومراجعة الاستجابات والصلاحيات.",
      },
      {
        id: "troubleshooting-12",
        title: "AJAX Requests Not Working",
        url: "https://developer.wordpress.org/plugins/javascript/ajax/",
        note: "فشل AJAX بسبب Action غير مسجل أو Request غير صحيح أو أخطاء JavaScript أو PHP. يتم مراجعة Network Tab وConsole والتأكد من Action وNonce وResponse.",
      },
      {
        id: "troubleshooting-13",
        title: "WordPress Image Upload Failure",
        url: "https://developer.wordpress.org/advanced-administration/server/file-permissions/",
        note: "فشل رفع الصور بسبب قيود حجم الملفات أو صلاحيات مجلد Uploads أو نقص مساحة التخزين. يتم مراجعة PHP Upload Limits وصلاحيات الملفات ومساحة الخادم.",
      },
      {
        id: "troubleshooting-14",
        title: "WooCommerce Checkout Failure",
        url: "https://woocommerce.com/documentation/",
        note: "فشل إتمام الطلب بسبب إعدادات الدفع أو الشحن أو تعارض JavaScript أو مشكلات Extensions. يتم مراجعة WooCommerce Logs واختبار بوابات الدفع وإعدادات Checkout.",
      },
      {
        id: "troubleshooting-15",
        title: "WooCommerce Product Display Issues",
        url: "https://developer.woocommerce.com/",
        note: "عدم ظهور المنتجات أو اختلاف شكل صفحات المنتجات بسبب أخطاء Templates أو Product Queries أو تعارض القالب والإضافات. يتم مراجعة WooCommerce Templates والاستعلامات وإعدادات المنتجات.",
      },
      {
        id: "troubleshooting-16",
        title: "WordPress Cron Jobs Not Running",
        url: "https://developer.wordpress.org/plugins/cron/",
        note: "عدم تنفيذ المهام المجدولة مثل نشر المقالات وإرسال الإشعارات بسبب إعدادات WP-Cron أو قيود الخادم. يتم فحص Scheduled Events ومراجعة إعدادات Cron Jobs.",
      },
      {
        id: "troubleshooting-17",
        title: "WordPress Login Problems",
        url: "https://developer.wordpress.org/advanced-administration/security/hardening/",
        note: "عدم القدرة على تسجيل الدخول بسبب بيانات اعتماد غير صحيحة أو Cookies أو مشكلات Authentication Plugins. يتم مراجعة إعدادات الموقع والصلاحيات وسجلات تسجيل الدخول.",
      },
      {
        id: "troubleshooting-18",
        title: "Mixed Content and SSL Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/Security/Mixed_content",
        note: "ظهور تحذيرات أمنية بسبب تحميل ملفات HTTP داخل صفحات HTTPS. يتم تحديد الموارد غير الآمنة وتحديث روابطها والتحقق من شهادة SSL.",
      },
      {
        id: "troubleshooting-19",
        title: "WordPress Website Hacked",
        url: "https://wordpress.org/documentation/article/faq-my-site-was-hacked/",
        note: "ظهور ملفات أو تغييرات غير مصرح بها بسبب ثغرات أو بيانات دخول مسربة. يتم عزل الموقع عند الضرورة ومراجعة النسخ الاحتياطية وفحص الملفات وتحديث المكونات المتأثرة.",
      },
      {
        id: "troubleshooting-20",
        title: "Incorrect File Permissions",
        url: "https://developer.wordpress.org/advanced-administration/server/file-permissions/",
        note: "فشل WordPress في قراءة الملفات أو تعديلها بسبب إعدادات Permissions غير صحيحة. يتم مراجعة صلاحيات الملفات والمجلدات وفق إعدادات الخادم الآمنة.",
      },
      {
        id: "troubleshooting-21",
        title: "WordPress Database Corruption",
        url: "https://developer.wordpress.org/advanced-administration/wordpress/wp-config/",
        note: "ظهور أخطاء عند قراءة أو تحديث البيانات بسبب تلف بعض الجداول أو مشكلات قاعدة البيانات. يتم فحص Database Logs وأخذ نسخة احتياطية قبل تنفيذ إجراءات الإصلاح المناسبة.",
      },
      {
        id: "troubleshooting-22",
        title: "Custom Post Type Not Displaying",
        url: "https://developer.wordpress.org/plugins/post-types/",
        note: "عدم ظهور Custom Post Types أو صفحات Archive بسبب إعدادات التسجيل أو Rewrite Rules أو Query Configuration. يتم مراجعة register_post_type وإعدادات Rewrite وTemplate Files.",
      },
      {
        id: "troubleshooting-23",
        title: "Advanced Custom Fields Not Showing",
        url: "https://www.advancedcustomfields.com/resources/",
        note: "عدم ظهور بيانات ACF بسبب Field Name أو Field Group Location أو أخطاء استدعاء القيم. يتم مراجعة إعدادات الحقول واستخدام get_field والتحقق من ارتباط الحقول بالمحتوى.",
      },
      {
        id: "troubleshooting-24",
        title: "Gutenberg Block Rendering Errors",
        url: "https://developer.wordpress.org/block-editor/",
        note: "فشل عرض Custom Blocks بسبب أخطاء JavaScript أو Block Registration أو Attributes أو PHP Render Callback. يتم مراجعة Block Configuration وConsole وServer Logs.",
      },
      {
        id: "troubleshooting-25",
        title: "WordPress Multisite Configuration Issues",
        url: "https://developer.wordpress.org/advanced-administration/multisite/",
        note: "ظهور مشكلات في المواقع الفرعية أو إدارة المستخدمين بسبب إعدادات Network أو Domain Mapping أو Server Configuration. يتم مراجعة Multisite Settings وإعدادات DNS والخادم.",
      },
      {
        id: "troubleshooting-26",
        title: "WordPress Email Delivery Failure",
        url: "https://developer.wordpress.org/reference/functions/wp_mail/",
        note: "عدم وصول رسائل البريد الإلكتروني بسبب إعدادات SMTP أو مشكلات مزود البريد أو SPF وDKIM وDMARC. يتم مراجعة Mail Logs واختبار الاتصال بخدمة البريد.",
      },
      {
        id: "troubleshooting-27",
        title: "WordPress Migration URL Issues",
        url: "https://developer.wordpress.org/advanced-administration/upgrade/migrating/",
        note: "ظهور روابط قديمة أو صور مفقودة بعد نقل الموقع بسبب اختلاف Domain أو Database URLs. يتم مراجعة إعدادات الموقع وتحديث الروابط باستخدام أدوات متوافقة مع بيانات WordPress.",
      },
      {
        id: "troubleshooting-28",
        title: "WordPress SEO Indexing Problems",
        url: "https://developers.google.com/search/docs/crawling-indexing",
        note: "عدم ظهور صفحات الموقع في نتائج البحث بسبب Noindex أو Robots.txt أو Canonical Errors أو مشكلات Sitemap. يتم فحص إعدادات الفهرسة ومراجعة Google Search Console.",
      },
      {
        id: "troubleshooting-29",
        title: "WordPress Update Failure",
        url: "https://wordpress.org/documentation/article/updating-wordpress/",
        note: "فشل تحديث WordPress أو الإضافات بسبب صلاحيات الملفات أو قيود الخادم أو انقطاع الاتصال. يتم مراجعة Logs والنسخ الاحتياطية ومساحة التخزين وإعادة التحديث بعد تحديد السبب.",
      },
      {
        id: "troubleshooting-30",
        title: "WordPress Deployment Failure",
        url: "https://developer.wordpress.org/advanced-administration/",
        note: "فشل نشر الموقع إلى Production بسبب اختلاف إعدادات البيئات أو أخطاء الملفات أو قاعدة البيانات. يتم مراجعة Deployment Logs وEnvironment Variables وDatabase Configuration واختبار الموقع بعد النشر.",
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
          title: "إعداد بيئة تطوير WordPress",
          url: "https://wordpress.org/documentation/",
          note: "تثبيت WordPress محليًا وإعداد قاعدة البيانات وPHP وWeb Server والتعرف على لوحة التحكم وهيكل ملفات WordPress.",
        },
        {
          id: "junior-day-2",
          title: "إنشاء الصفحات وإدارة المحتوى",
          url: "https://wordpress.org/documentation/article/pages/",
          note: "إنشاء الصفحات والمقالات وإضافة الصور والفيديوهات وتنظيم Categories وTags وإعداد القوائم والتنقل بين الصفحات.",
        },
        {
          id: "junior-day-3",
          title: "تخصيص WordPress Themes",
          url: "https://developer.wordpress.org/themes/",
          note: "تعديل القوالب وتخصيص الألوان والخطوط والتخطيطات باستخدام CSS وTheme Customization مع مراجعة Responsive Design.",
        },
        {
          id: "junior-day-4",
          title: "التعامل مع HTML وCSS وJavaScript",
          url: "https://developer.mozilla.org/en-US/docs/Learn_web_development",
          note: "تطوير مكونات واجهة المستخدم وتحسين شكل الصفحات وإضافة التفاعلات الأساسية باستخدام HTML وCSS وJavaScript.",
        },
        {
          id: "junior-day-5",
          title: "تطوير قوالب WordPress باستخدام PHP",
          url: "https://developer.wordpress.org/themes/template-files-section/",
          note: "التعرف على Template Hierarchy والعمل مع ملفات header.php وfooter.php وsingle.php وpage.php واستخدام WordPress Loop.",
        },
        {
          id: "junior-day-6",
          title: "التعامل مع WordPress Plugins",
          url: "https://developer.wordpress.org/plugins/",
          note: "تثبيت الإضافات وإعدادها واختبار وظائفها ومراجعة التوافق بينها وبين القالب وإصدارات WordPress.",
        },
        {
          id: "junior-day-7",
          title: "التعامل مع WordPress Hooks",
          url: "https://developer.wordpress.org/plugins/hooks/",
          note: "فهم Actions وFilters واستخدامها لتعديل سلوك WordPress وإضافة وظائف بسيطة دون تعديل ملفات النظام الأساسية.",
        },
        {
          id: "junior-day-8",
          title: "إنشاء Custom Post Types",
          url: "https://developer.wordpress.org/plugins/post-types/",
          note: "إنشاء أنواع محتوى مخصصة وتنظيمها باستخدام Custom Taxonomies وعرض البيانات داخل صفحات الموقع.",
        },
        {
          id: "junior-day-9",
          title: "التعامل مع قواعد بيانات WordPress",
          url: "https://developer.wordpress.org/apis/handbook/",
          note: "فهم الجداول الأساسية واستخدام WP_Query لجلب المقالات والصفحات والبيانات وعرض المحتوى بصورة ديناميكية.",
        },
        {
          id: "junior-day-10",
          title: "اختبار الموقع وإصلاح الأخطاء",
          url: "https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/",
          note: "اختبار الصفحات والنماذج والروابط ومراجعة PHP Errors وJavaScript Console وإصلاح المشكلات البسيطة.",
        },
        {
          id: "junior-day-11",
          title: "تحسين Responsive Design",
          url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
          note: "مراجعة تصميم الموقع على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر وضبط CSS Breakpoints وتحسين تجربة المستخدم.",
        },
        {
          id: "junior-day-12",
          title: "التعامل مع Git وGitHub",
          url: "https://docs.github.com/en/get-started",
          note: "رفع ملفات القوالب والإضافات إلى GitHub وتنظيم Commits ومتابعة التعديلات والتعاون مع المطورين.",
        },
        {
          id: "junior-day-13",
          title: "إعداد WooCommerce",
          url: "https://woocommerce.com/documentation/",
          note: "إضافة المنتجات والتصنيفات وإعداد الأسعار والمخزون والشحن والتعرف على صفحات المتجر والسلة وإتمام الطلب.",
        },
        {
          id: "junior-day-14",
          title: "تحسين أساسيات SEO",
          url: "https://developers.google.com/search/docs",
          note: "ضبط عناوين الصفحات وMeta Descriptions والروابط الدائمة وAlt Text للصور ومراجعة Sitemap وإعدادات الفهرسة.",
        },
        {
          id: "junior-day-15",
          title: "توثيق وتسليم مهام التطوير",
          url: "https://www.atlassian.com/software/jira",
          note: "تحديث حالة المهام وكتابة ملاحظات التطوير وتوثيق المشكلات والحلول وتسليم الأعمال التي تم تنفيذها للفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تخطيط WordPress Architecture",
          url: "https://developer.wordpress.org/",
          note: "تحليل متطلبات المشروع وتحديد البنية التقنية المناسبة واختيار أسلوب تطوير القوالب والإضافات وقواعد البيانات والتكاملات.",
        },
        {
          id: "senior-day-2",
          title: "قيادة Custom Theme Development",
          url: "https://developer.wordpress.org/themes/",
          note: "تصميم وتطوير Custom Themes وBlock Themes وتحديد بنية Template Files والمكونات القابلة لإعادة الاستخدام ومعايير جودة الكود.",
        },
        {
          id: "senior-day-3",
          title: "تطوير WordPress Plugins متقدمة",
          url: "https://developer.wordpress.org/plugins/",
          note: "قيادة تطوير الإضافات المخصصة باستخدام Hooks وFilters وCustom Post Types وREST API وDatabase Operations مع مراجعة أمان الكود.",
        },
        {
          id: "senior-day-4",
          title: "تطوير Gutenberg Blocks وFull Site Editing",
          url: "https://developer.wordpress.org/block-editor/",
          note: "تطوير Custom Blocks ومكونات تحرير متقدمة باستخدام React وBlock API وإدارة Theme.json وTemplates وTemplate Parts.",
        },
        {
          id: "senior-day-5",
          title: "قيادة WooCommerce Development",
          url: "https://developer.woocommerce.com/",
          note: "تطوير وظائف المتاجر المتقدمة وتخصيص Checkout وProduct Templates وPayment Integrations ومراجعة أداء عمليات الطلب والدفع.",
        },
        {
          id: "senior-day-6",
          title: "إدارة REST API Integrations",
          url: "https://developer.wordpress.org/rest-api/",
          note: "تصميم Custom REST API Endpoints وربط WordPress بأنظمة CRM وERP وخدمات الدفع والتطبيقات الخارجية ومراجعة Authentication وPermissions.",
        },
        {
          id: "senior-day-7",
          title: "مراجعة Database Architecture",
          url: "https://developer.wordpress.org/reference/classes/wpdb/",
          note: "مراجعة بنية البيانات وتحسين WP_Query وDatabase Queries والتعامل مع WPDB وتحليل أداء قاعدة البيانات.",
        },
        {
          id: "senior-day-8",
          title: "تحسين WordPress Performance",
          url: "https://developer.wordpress.org/advanced-administration/performance/",
          note: "تحليل Core Web Vitals ومراجعة Caching وObject Cache وDatabase Optimization وCDN وتحسين استهلاك موارد الخادم.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة WordPress Security",
          url: "https://developer.wordpress.org/apis/security/",
          note: "مراجعة صلاحيات المستخدمين وNonces وInput Validation وSanitization وOutput Escaping والتأكد من تطبيق معايير الأمان.",
        },
        {
          id: "senior-day-10",
          title: "إدارة Code Review",
          url: "https://developer.wordpress.org/coding-standards/",
          note: "مراجعة أكواد PHP وJavaScript وCSS والتأكد من الالتزام بـ WordPress Coding Standards وتحسين قابلية الصيانة وإعادة الاستخدام.",
        },
        {
          id: "senior-day-11",
          title: "إدارة Testing and Quality Assurance",
          url: "https://make.wordpress.org/core/handbook/testing/",
          note: "تحديد استراتيجية اختبار القوالب والإضافات وتنفيذ PHPUnit Tests ومراجعة Regression Issues والتأكد من جودة الإصدارات.",
        },
        {
          id: "senior-day-12",
          title: "إدارة CI/CD وDeployment",
          url: "https://docs.github.com/en/actions",
          note: "إعداد Automated Workflows لتشغيل الاختبارات وفحص الكود وإدارة إصدارات القوالب والإضافات ونشر التحديثات إلى Staging وProduction.",
        },
        {
          id: "senior-day-13",
          title: "إدارة WordPress Hosting and Infrastructure",
          url: "https://developer.wordpress.org/advanced-administration/",
          note: "مراجعة إعدادات PHP وMySQL وNginx أو Apache وSSL وCaching ومراقبة موارد الخادم والتنسيق مع DevOps وCloud Engineers.",
        },
        {
          id: "senior-day-14",
          title: "إدارة WordPress Migration",
          url: "https://developer.wordpress.org/advanced-administration/upgrade/migrating/",
          note: "تخطيط نقل المواقع بين البيئات والخوادم ومراجعة Database Migration وDomain Configuration وDNS وSSL وإجراءات Rollback.",
        },
        {
          id: "senior-day-15",
          title: "إدارة Technical SEO",
          url: "https://developers.google.com/search/docs",
          note: "مراجعة Technical SEO وStructured Data وCanonical URLs وSitemaps وIndexing وCore Web Vitals بالتعاون مع SEO Specialists.",
        },
        {
          id: "senior-day-16",
          title: "إدارة Headless WordPress Projects",
          url: "https://developer.wordpress.org/rest-api/",
          note: "تصميم Headless CMS Architecture باستخدام WordPress Backend وربطه بتطبيقات React وNext.js ومراجعة API Performance وContent Delivery.",
        },
        {
          id: "senior-day-17",
          title: "حل المشكلات التقنية المعقدة",
          url: "https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/",
          note: "تحليل المشكلات المعقدة المتعلقة بالأداء وقواعد البيانات والتكاملات والإضافات والقوالب باستخدام Logs وProfiling وأدوات Debugging.",
        },
        {
          id: "senior-day-18",
          title: "قيادة فريق WordPress Development",
          url: "https://www.atlassian.com/agile",
          note: "توزيع المهام ومراجعة التقدم وتوجيه Junior Developers وإدارة Sprint Planning ومتابعة Technical Debt والتأكد من الالتزام بمعايير التطوير.",
        },
        {
          id: "senior-day-19",
          title: "إدارة WordPress Multisite",
          url: "https://developer.wordpress.org/advanced-administration/multisite/",
          note: "تصميم وإدارة Multisite Networks ومراجعة إدارة المواقع الفرعية والمستخدمين والقوالب والإضافات والموارد المشتركة.",
        },
        {
          id: "senior-day-20",
          title: "تطوير Technical Roadmap",
          url: "https://wordpress.org/documentation/",
          note: "تحديد أولويات التطوير والتحسينات التقنية وتقييم الأدوات والإضافات الجديدة ووضع خطة مستقبلية لتطوير بنية WordPress واستقرارها.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص WordPress Developer
     * ----------------------------------------------------- */

    skills: [
      "WordPress Development",
      "WordPress Core Architecture",
      "WordPress Installation & Configuration",
      "WordPress Administration",
      "WordPress Theme Development",
      "Custom WordPress Themes",
      "Child Theme Development",
      "WordPress Plugin Development",
      "Custom Plugin Development",
      "WordPress Hooks",
      "Actions & Filters",
      "WordPress Template Hierarchy",
      "WordPress Loop",
      "Gutenberg Block Development",
      "WordPress Block Editor",
      "Full Site Editing (FSE)",
      "Custom Post Types (CPT)",
      "Custom Taxonomies",
      "Custom Fields",
      "Advanced Custom Fields (ACF)",
      "WordPress REST API",
      "WordPress Database Architecture",
      "MySQL",
      "PHP Programming",
      "Object-Oriented PHP",
      "JavaScript",
      "ES6+",
      "jQuery",
      "HTML5",
      "CSS3",
      "Sass / SCSS",
      "Responsive Web Design",
      "CSS Flexbox & Grid",
      "Bootstrap",
      "Tailwind CSS",
      "WooCommerce Development",
      "Custom WooCommerce Extensions",
      "WooCommerce Hooks & Filters",
      "E-commerce Development",
      "Payment Gateway Integration",
      "Third-Party API Integration",
      "WordPress Multisite",
      "WordPress Security",
      "User Roles & Capabilities",
      "WordPress Authentication",
      "Data Validation & Sanitization",
      "WordPress Performance Optimization",
      "Caching Optimization",
      "Image Optimization",
      "Database Optimization",
      "WordPress SEO",
      "Technical SEO",
      "Schema Markup",
      "WordPress Migration",
      "Website Backup & Recovery",
      "Website Deployment",
      "Web Hosting Management",
      "cPanel",
      "Linux Server Fundamentals",
      "Apache & Nginx",
      "Git & GitHub",
      "Composer",
      "WP-CLI",
      "Local WordPress Development",
      "Docker Fundamentals",
      "Website Debugging",
      "PHP Error Handling",
      "Cross-Browser Compatibility",
      "Website Accessibility",
      "Web Core Vitals",
      "Website Maintenance",
      "Problem Solving",
      "Clean Code & Best Practices",
      "WordPress Documentation",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص WordPress Developer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير الويب / تطوير WordPress",

      level: "الدور الوظيفي",

      title: "WordPress Developer",

      arabicTitle: "مطور ووردبريس",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء اللازمة لتصميم وتطوير وإدارة مواقع WordPress وإنشاء القوالب والإضافات المخصصة وتطوير المتاجر الإلكترونية باستخدام WooCommerce.",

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
        "يقوم مطور WordPress بتصميم وتطوير وتخصيص مواقع الويب باستخدام نظام إدارة المحتوى WordPress. يعمل على إنشاء وتعديل Themes وPlugins وتطوير الوظائف المخصصة باستخدام PHP وJavaScript وHTML وCSS، كما يتعامل مع قواعد البيانات وWordPress REST API ويطور المتاجر الإلكترونية باستخدام WooCommerce. يهتم أيضًا بتحسين سرعة المواقع وأمانها وتجربة المستخدم وتهيئتها لمحركات البحث ونشرها وصيانتها.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير مواقع الويب باستخدام WordPress",

        "إنشاء وتخصيص WordPress Themes",

        "تطوير Custom WordPress Plugins",

        "تطوير Child Themes وتخصيص القوالب",

        "التعامل مع WordPress Hooks وActions وFilters",

        "تطوير Gutenberg Blocks وBlock Editor",

        "إنشاء Custom Post Types وCustom Taxonomies",

        "إدارة Custom Fields باستخدام ACF",

        "تطوير المواقع باستخدام PHP وJavaScript وCSS",

        "تطوير المتاجر الإلكترونية باستخدام WooCommerce",

        "تطوير Custom WooCommerce Extensions",

        "التكامل مع Third-Party APIs وPayment Gateways",

        "التعامل مع WordPress REST API",

        "إدارة MySQL وقواعد بيانات WordPress",

        "تحسين سرعة وأداء المواقع وCore Web Vitals",

        "تطبيق WordPress Security Best Practices",

        "تحسين WordPress SEO وTechnical SEO",

        "إجراء Website Migration وBackup & Recovery",

        "نشر المواقع وإدارة Hosting وServers",

        "اختبار المواقع وإصلاح الأخطاء والمشكلات التقنية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. تشمل المكتبة تطوير WordPress Themes وPlugins وWooCommerce وتحسين الأداء والأمان والتكاملات البرمجية. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في WordPress Development وPHP وTheme Development وPlugin Development وWooCommerce.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة WordPress Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور WordPress حسب مستوى الخبرة، بداية من تخصيص القوالب وإصلاح الأخطاء وحتى تطوير الإضافات المخصصة وإدارة المشروعات المعقدة وتحسين أداء المواقع.",

      junior: "Junior WordPress Developer",

      senior: "Senior WordPress Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية والمهارات البرمجية والأدوات والمشروعات التطبيقية والمشكلات التقنية ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Web Development / WordPress Development",

      level: "ROLE PROFILE",

      title: "WordPress Developer",

      arabicTitle: "WordPress Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and performance metrics for building, customizing, maintaining, and optimizing WordPress websites, themes, plugins, and WooCommerce stores.",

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
        "A WordPress Developer designs, develops, customizes, and maintains websites using the WordPress content management system. The role involves building custom themes and plugins, extending WordPress functionality using PHP and JavaScript, developing responsive interfaces with HTML and CSS, and managing MySQL databases. WordPress Developers also build e-commerce solutions using WooCommerce, integrate third-party APIs and payment gateways, optimize website performance and security, implement SEO best practices, and manage website deployment and maintenance.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "WordPress website development",

        "Custom WordPress theme development",

        "Custom WordPress plugin development",

        "Child theme development and customization",

        "WordPress Hooks, Actions, and Filters",

        "Gutenberg Blocks and Block Editor development",

        "Custom Post Types and Custom Taxonomies",

        "Custom Fields and Advanced Custom Fields (ACF)",

        "PHP, JavaScript, HTML, and CSS development",

        "WooCommerce store development",

        "Custom WooCommerce extensions",

        "Third-party API and payment gateway integration",

        "WordPress REST API development and integration",

        "MySQL database management",

        "Website performance and Core Web Vitals optimization",

        "WordPress security implementation",

        "WordPress SEO and technical SEO",

        "Website migration and backup management",

        "Hosting, server configuration, and deployment",

        "Website testing, debugging, and maintenance",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. It covers WordPress themes, plugins, WooCommerce, performance optimization, website security, and API integrations. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering WordPress Development, PHP, Theme Development, Plugin Development, and WooCommerce.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a WordPress Developer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a WordPress Developer at different experience levels, from theme customization and bug fixing to building custom plugins, managing complex projects, and optimizing website performance.",

      junior: "Junior WordPress Developer",

      senior: "Senior WordPress Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines technical knowledge, programming skills, professional tools, practical projects, technical troubleshooting, performance metrics, and daily work examples in one place.",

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
      "[WordPress Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-wordpress-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[WordPress Developer] Failed to register profile.");

    return;
  }

  console.info("[WordPress Developer] Profile registered successfully.");
})();
