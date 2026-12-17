(() => {
  "use strict";

  /*
   * =========================================================
   * SEO SPECIALIST — ROLE PROFILE
   * =========================================================
   *
   * 1. بيانات التخصص.
   * 2. مصادر التعلم الرسمية.
   * 3. الأدوات والمنصات.
   * 4. أنواع SEO.
   * 5. المفاهيم الفنية.
   * 6. مؤشرات الأداء والمعادلات.
   * 7. التطبيقات العملية.
   * 8. المشاكل والحلول.
   * 9. يوم العمل Junior / Mid / Senior.
   * 10. المهارات والمسار الوظيفي.
   *
   * =========================================================
   */

  const data = {
    /* =======================================================
     * VISUAL SOURCES
     * ===================================================== */

    sources: {
      youtube: [],

      facebook: [],

      instagram: [],

      tiktok: [],

      communities: [],
    },

    /* =======================================================
     * KNOWLEDGE
     * مصادر التعلم والمعرفة
     * ===================================================== */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Google Search Central",
        url: "https://developers.google.com/search",
        note: "المصدر الرسمي لفهم طريقة عمل Google Search وإرشادات تحسين المواقع لمحركات البحث.",
      },

      {
        id: "knowledge-2",
        title: "Google SEO Starter Guide",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "دليل Google الأساسي لفهم SEO وتحسين بنية ومحتوى المواقع.",
      },

      {
        id: "knowledge-3",
        title: "Google Search Essentials",
        url: "https://developers.google.com/search/docs/essentials",
        note: "المتطلبات والسياسات الأساسية لظهور المواقع في نتائج بحث Google.",
      },

      {
        id: "knowledge-4",
        title: "Google Search Console Help",
        url: "https://support.google.com/webmasters/",
        note: "دليل استخدام Search Console لمتابعة الفهرسة والأداء والمشكلات التقنية.",
      },

      {
        id: "knowledge-5",
        title: "Google Search Status Dashboard",
        url: "https://status.search.google.com/",
        note: "متابعة حالة خدمات Google Search وتحديثات أنظمة البحث ومشكلات الفهرسة.",
      },

      {
        id: "knowledge-6",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل الزيارات العضوية وسلوك المستخدم والتحويلات.",
      },

      {
        id: "knowledge-7",
        title: "Google PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة صفحات الموقع وتجربة المستخدم ومؤشرات الأداء.",
      },

      {
        id: "knowledge-8",
        title: "Chrome UX Report",
        url: "https://developer.chrome.com/docs/crux",
        note: "بيانات تجربة المستخدم الفعلية وأداء المواقع من متصفح Chrome.",
      },

      {
        id: "knowledge-9",
        title: "Schema.org",
        url: "https://schema.org/",
        note: "مرجع البيانات المنظمة Structured Data وأنواع Schema المختلفة.",
      },

      {
        id: "knowledge-10",
        title: "Google Structured Data Documentation",
        url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
        note: "شرح البيانات المنظمة ومتطلبات استخدامها في نتائج البحث.",
      },

      {
        id: "knowledge-11",
        title: "Google Search Spam Policies",
        url: "https://developers.google.com/search/docs/essentials/spam-policies",
        note: "سياسات Google المتعلقة بممارسات السبام والتلاعب بنتائج البحث.",
      },

      {
        id: "knowledge-12",
        title: "Google Search Ranking Systems",
        url: "https://developers.google.com/search/docs/appearance/ranking-systems-guide",
        note: "شرح أنظمة الترتيب المستخدمة في Google Search.",
      },

      {
        id: "knowledge-13",
        title: "Bing Webmaster Tools",
        url: "https://www.bing.com/webmasters/",
        note: "تحليل أداء الموقع في Bing ومتابعة الفهرسة والكلمات المفتاحية.",
      },

      {
        id: "knowledge-14",
        title: "Bing Webmaster Guidelines",
        url: "https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a",
        note: "إرشادات Bing لتحسين المواقع وظهورها في نتائج البحث.",
      },

      {
        id: "knowledge-15",
        title: "Google Search Trends",
        url: "https://trends.google.com/",
        note: "تحليل اتجاهات البحث والموضوعات الموسمية واهتمامات المستخدمين.",
      },

      {
        id: "knowledge-16",
        title: "Google Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "اكتشاف الكلمات المفتاحية وتحليل أحجام البحث التقديرية.",
      },

      {
        id: "knowledge-17",
        title: "Ahrefs Academy",
        url: "https://ahrefs.com/academy",
        note: "دورات تعليمية في SEO وبحث الكلمات المفتاحية والروابط وتحليل المنافسين.",
      },

      {
        id: "knowledge-18",
        title: "Semrush Academy",
        url: "https://www.semrush.com/academy/",
        note: "دورات في تحسين محركات البحث والتسويق بالمحتوى والتحليل الرقمي.",
      },

      {
        id: "knowledge-19",
        title: "Moz Beginner Guide to SEO",
        url: "https://moz.com/beginners-guide-to-seo",
        note: "دليل تعليمي لفهم الأساسيات والاستراتيجيات العملية لتحسين محركات البحث.",
      },

      {
        id: "knowledge-20",
        title: "Learning SEO",
        url: "https://learningseo.io/",
        note: "خارطة تعلم شاملة تضم مصادر وأدوات ومراجع متعددة لتخصص SEO.",
      },

      {
        id: "knowledge-21",
        title: "Screaming Frog SEO Spider",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "دليل أداة فحص المواقع وتحليل الروابط والعناصر التقنية.",
      },

      {
        id: "knowledge-22",
        title: "Google JavaScript SEO",
        url: "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics",
        note: "فهم طريقة تعامل Googlebot مع JavaScript والمحتوى المعتمد على العرض الديناميكي.",
      },

      {
        id: "knowledge-23",
        title: "Google International SEO",
        url: "https://developers.google.com/search/docs/specialty/international",
        note: "إرشادات تحسين المواقع متعددة اللغات والاستهداف الجغرافي.",
      },

      {
        id: "knowledge-24",
        title: "Google Image SEO",
        url: "https://developers.google.com/search/docs/appearance/google-images",
        note: "تحسين الصور لمحركات البحث وفهم ظهورها في Google Images.",
      },

      {
        id: "knowledge-25",
        title: "Google Video SEO",
        url: "https://developers.google.com/search/docs/appearance/video",
        note: "إرشادات تحسين ظهور الفيديوهات في نتائج البحث.",
      },

      {
        id: "knowledge-26",
        title: "Google AI Features and Your Website",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        note: "فهم ظهور المحتوى في ميزات البحث المعتمدة على الذكاء الاصطناعي.",
      },
    ],

    /* =======================================================
     * TOOLS
     * الأدوات والمواقع
     * ===================================================== */

    tools: {
  beforeSoftware: [
    {
      id: "before-1",
      title: "Keyword Research",
      year: null,
      url: "",
      note: "البحث عن الكلمات المفتاحية التي يستخدمها الجمهور في محركات البحث، وتحديد الكلمات المناسبة لطبيعة النشاط التجاري وحجم المنافسة وفرص الظهور.",
    },
    {
      id: "before-2",
      title: "Search Intent Analysis",
      year: null,
      url: "",
      note: "تحليل نية الباحث وتصنيفها إلى Informational وNavigational وCommercial وTransactional، وتحديد نوع الصفحة والمحتوى المناسب لكل نية.",
    },
    {
      id: "before-3",
      title: "Keyword Mapping",
      year: null,
      url: "",
      note: "توزيع الكلمات المفتاحية على صفحات الموقع، وتحديد الكلمة الرئيسية والكلمات الداعمة لكل صفحة لتجنب Keyword Cannibalization.",
    },
    {
      id: "before-4",
      title: "SERP Analysis",
      year: null,
      url: "",
      note: "تحليل صفحات نتائج البحث SERPs لمعرفة أنواع النتائج والمحتوى المتصدر والمنافسين وSearch Features، وتحديد ما يحتاجه الموقع للمنافسة.",
    },
    {
      id: "before-5",
      title: "Competitor SEO Analysis",
      year: null,
      url: "",
      note: "تحليل الكلمات المفتاحية والصفحات والروابط الخلفية لدى المنافسين، واكتشاف نقاط القوة والضعف والفرص التي يمكن استغلالها.",
    },
    {
      id: "before-6",
      title: "On-Page SEO",
      year: null,
      url: "",
      note: "تحسين عناصر الصفحة مثل Title Tag وMeta Description وHeadings والمحتوى والروابط الداخلية والصور بما يتناسب مع موضوع الصفحة ونية البحث.",
    },
    {
      id: "before-7",
      title: "Technical SEO",
      year: null,
      url: "",
      note: "فحص الجوانب التقنية للموقع، مثل Crawlability وIndexability وCanonical وRedirects وXML Sitemap وRobots.txt وبنية الروابط.",
    },
    {
      id: "before-8",
      title: "Content Optimization",
      year: null,
      url: "",
      note: "تحسين المحتوى من حيث الصلة بموضوع البحث ووضوح المعلومات وتغطية احتياجات المستخدم، مع مراجعة العناوين والتنظيم والروابط الداخلية.",
    },
    {
      id: "before-9",
      title: "Internal Linking",
      year: null,
      url: "",
      note: "بناء روابط داخلية تربط الصفحات ذات الصلة، وتساعد المستخدم ومحركات البحث على اكتشاف المحتوى وفهم بنية الموقع.",
    },
    {
      id: "before-10",
      title: "Link Building",
      year: null,
      url: "",
      note: "اكتساب روابط خلفية من مواقع ذات صلة وموثوقية، مع التركيز على جودة الروابط وسياقها وتجنب أساليب بناء الروابط المخالفة لإرشادات محركات البحث.",
    },
    {
      id: "before-11",
      title: "Structured Data & Schema Markup",
      year: null,
      url: "",
      note: "إضافة البيانات المنظمة المناسبة للصفحات، مثل Article وProduct وOrganization وBreadcrumbList، لمساعدة محركات البحث على فهم محتوى الصفحة.",
    },
    {
      id: "before-12",
      title: "Local SEO",
      year: null,
      url: "",
      note: "تحسين ظهور الأنشطة التجارية في نتائج البحث المحلية وGoogle Maps، ومراجعة بيانات النشاط التجاري والمراجعات والمعلومات المحلية.",
    },
    {
      id: "before-13",
      title: "International SEO & Hreflang",
      year: null,
      url: "",
      note: "إدارة استهداف الصفحات حسب اللغة والدولة، ومراجعة Hreflang وCanonical وبنية الروابط لتوجيه المستخدمين ومحركات البحث إلى النسخة المناسبة.",
    },
    {
      id: "before-14",
      title: "Core Web Vitals Optimization",
      year: null,
      url: "",
      note: "تحليل مؤشرات تجربة الصفحة LCP وINP وCLS، وتحديد أسباب ضعف الأداء والتنسيق مع المطورين لمعالجة المشكلات.",
    },
    {
      id: "before-15",
      title: "SEO Content Planning",
      year: null,
      url: "",
      note: "تخطيط المقالات والصفحات بناءً على Keyword Research وSearch Intent وContent Gaps، وإنشاء Content Calendar واضح لأولويات النشر.",
    },
    {
      id: "before-16",
      title: "SEO Auditing",
      year: null,
      url: "",
      note: "مراجعة الموقع لاكتشاف مشكلات المحتوى والتقنيات والفهرسة والروابط، وتوثيق الأخطاء وتحديد تأثيرها وأولوية إصلاحها.",
    },
    {
      id: "before-17",
      title: "SEO Reporting",
      year: null,
      url: "",
      note: "إعداد تقارير دورية توضح أداء البحث العضوي والتغيرات في النقرات والظهور والترتيب والتحويلات، مع تفسير النتائج وتقديم توصيات عملية.",
    },
    {
      id: "before-18",
      title: "Organic Clicks",
      year: null,
      url: "",
      note: "إجمالي النقرات التي حصل عليها الموقع من نتائج البحث المجانية خلال فترة محددة. يمكن قياسها من Google Search Console.",
    },
    {
      id: "before-19",
      title: "Organic Impressions",
      year: null,
      url: "",
      note: "عدد مرات ظهور صفحات الموقع في نتائج البحث. في Google Search Console يُحتسب الظهور وفق قواعد ظهور النتيجة ونوعها؛ لذلك لا يعني بالضرورة أن كل ظهور بصري للمحتوى يُحسب بالطريقة نفسها.",
    },
    {
      id: "before-20",
      title: "Organic CTR",
      year: null,
      url: "",
      formula: "(Organic Clicks / Organic Impressions) * 100",
      note: "نسبة النقرات إلى مرات الظهور في نتائج البحث. مثال: إذا حصلت الصفحة على 1000 Impression و50 Click، فإن CTR يساوي 5%. يساعد المؤشر على تقييم جاذبية ظهور الصفحة ومدى ملاءمته لبحث المستخدم.",
    },
    {
      id: "before-21",
      title: "Average Position",
      year: null,
      url: "",
      note: "متوسط موضع ظهور نتائج الموقع في Google Search Console للاستعلامات أو الصفحات المحددة. الرقم الأقل يعني موضعًا أقرب إلى بداية النتائج، لكن المتوسط يتأثر باختلاف الاستعلامات والأجهزة والمواقع.",
    },
    {
      id: "before-22",
      title: "Organic Sessions",
      year: null,
      url: "",
      note: "عدد الجلسات المنسوبة إلى قناة Organic Search في Google Analytics 4. قد يبدأ المستخدم أكثر من جلسة، لذلك لا يساوي هذا المؤشر عدد المستخدمين.",
    },
    {
      id: "before-23",
      title: "Organic Users",
      year: null,
      url: "",
      note: "عدد المستخدمين الذين وصلوا إلى الموقع من البحث العضوي خلال فترة محددة، وفق تعريف المستخدمين وطريقة الإسناد في أداة التحليل.",
    },
    {
      id: "before-24",
      title: "Organic Conversion Rate",
      year: null,
      url: "",
      formula: "(Organic Conversions / Organic Sessions) * 100",
      note: "نسبة الجلسات العضوية التي نتج عنها تحويل محدد. مثال: 50 تحويلًا من 1000 جلسة عضوية تعني Conversion Rate يساوي 5%. يجب تحديد نوع التحويل قبل المقارنة.",
    },
    {
      id: "before-25",
      title: "Organic Leads",
      year: null,
      url: "",
      note: "عدد العملاء المحتملين الناتجين عن الزيارات العضوية، مثل إرسال نموذج تواصل أو طلب عرض سعر أو التسجيل، مع استبعاد العملاء غير المؤهلين حسب تعريف النشاط التجاري.",
    },
    {
      id: "before-26",
      title: "Organic Revenue (EGP)",
      year: null,
      url: "",
      note: "إجمالي الإيرادات المنسوبة إلى البحث العضوي خلال فترة محددة، وفق نموذج Attribution وإعدادات التجارة الإلكترونية في أداة التحليل.",
    },
    {
      id: "before-27",
      title: "SEO ROI",
      year: null,
      url: "",
      formula: "((Organic Revenue - SEO Investment) / SEO Investment) * 100",
      note: "العائد على الاستثمار في SEO. مثال: إيرادات عضوية قدرها 10000 جنيه واستثمار قدره 2000 جنيه تعطي ROI يساوي 400%. يجب مراعاة نموذج الإسناد والتكاليف التي تم تضمينها في الاستثمار.",
    },
    {
      id: "before-28",
      title: "Cost Per Organic Lead (EGP)",
      year: null,
      url: "",
      formula: "Total SEO Investment / Organic Leads",
      note: "متوسط تكلفة الاستثمار في SEO مقابل كل عميل محتمل عضوي. مثال: استثمار 2000 جنيه نتج عنه 100 Lead يعني تكلفة 20 جنيهًا لكل Lead.",
    },
    {
      id: "before-29",
      title: "Organic Traffic Growth",
      year: null,
      url: "",
      formula: "((Current Traffic - Previous Traffic) / Previous Traffic) * 100",
      note: "معدل نمو الزيارات العضوية مقارنة بفترة سابقة. مثال: الانتقال من 1000 إلى 1500 Organic Sessions يعني نموًا قدره 50%. يجب مقارنة فترات متساوية ومراعاة الموسمية.",
    },
    {
      id: "before-30",
      title: "Organic Traffic Share",
      year: null,
      url: "",
      formula: "(Organic Sessions / Total Sessions) * 100",
      note: "نسبة جلسات البحث العضوي من إجمالي جلسات الموقع. مثال: 1500 جلسة عضوية من أصل 5000 جلسة تعني أن Organic Traffic Share يساوي 30%.",
    },
    {
      id: "before-31",
      title: "Revenue Per Organic Session",
      year: null,
      url: "",
      formula: "Organic Revenue / Organic Sessions",
      note: "متوسط الإيرادات المنسوبة للبحث العضوي لكل جلسة عضوية. مثال: إيرادات 10000 جنيه من 2000 جلسة تعني 5 جنيهات لكل جلسة.",
    },
    {
      id: "before-32",
      title: "Keyword Ranking Improvement",
      year: null,
      url: "",
      formula: "Previous Position - Current Position",
      note: "مقدار التحسن في ترتيب كلمة مفتاحية عند مقارنة فترتين. مثال: الانتقال من المركز 10 إلى المركز 5 يعني تحسنًا بمقدار 5 مراكز. يجب مقارنة الكلمة نفسها وعلى إعدادات قياس متشابهة.",
    },
    {
      id: "before-33",
      title: "Indexed Pages",
      year: null,
      url: "",
      note: "عدد عناوين URL التي تظهر على أنها مفهرسة في محرك البحث أو أداة الفحص. يجب التمييز بين الصفحات المفهرسة والصفحات التي يُفترض أن تكون مؤهلة للفهرسة.",
    },
    {
      id: "before-34",
      title: "Indexation Rate",
      year: null,
      url: "",
      formula: "(Indexed Eligible Pages / Total Eligible Pages) * 100",
      note: "نسبة الصفحات المؤهلة للفهرسة التي تمت فهرستها بالفعل. مثال: 800 صفحة مفهرسة من أصل 1000 صفحة مؤهلة تعني 80%. يجب استبعاد الصفحات التي لا ينبغي فهرستها من المقام.",
    },
    {
      id: "before-35",
      title: "Backlinks",
      year: null,
      url: "",
      note: "عدد الروابط الخلفية التي ترصدها أداة التحليل وتشير إلى الموقع. لا يكفي العدد وحده لتقييم جودة ملف الروابط؛ يجب مراجعة المصدر والسياق والارتباط.",
    },
    {
      id: "before-36",
      title: "Referring Domains",
      year: null,
      url: "",
      note: "عدد النطاقات الفريدة التي تحتوي على روابط تشير إلى الموقع. يساعد على تقييم تنوع مصادر الروابط الخلفية، مع ضرورة مراجعة جودة النطاقات.",
    },
    {
      id: "before-37",
      title: "Engagement Rate",
      year: null,
      url: "",
      formula: "(Engaged Sessions / Total Sessions) * 100",
      note: "نسبة الجلسات المتفاعلة من إجمالي الجلسات وفق تعريف GA4. مثال: 600 جلسة متفاعلة من 1000 جلسة تعني Engagement Rate يساوي 60%. يُفضّل تحليل المؤشر لزيارات Organic Search تحديدًا عند تقييم SEO.",
    },
    {
      id: "before-38",
      title: "Non-Branded Organic Clicks",
      year: null,
      url: "",
      note: "عدد النقرات العضوية الناتجة عن استعلامات لا تتضمن اسم العلامة التجارية أو صيغها المعروفة. يساعد على قياس قدرة الموقع على جذب جمهور جديد من البحث غير المرتبط بالعلامة.",
    },
    {
      id: "before-39",
      title: "Branded Organic Clicks",
      year: null,
      url: "",
      note: "عدد النقرات العضوية الناتجة عن عمليات البحث التي تتضمن اسم العلامة التجارية أو صيغًا مرتبطة بها. يمكن تصنيفها من بيانات Search Console باستخدام قواعد واضحة للكلمات البراند.",
    },
    {
      id: "before-40",
      title: "Local SEO Actions",
      year: null,
      url: "",
      formula: "Calls + Website Clicks + Direction Requests",
      note: "مجموع التفاعلات المحلية التي يرصدها ملف النشاط التجاري، مثل المكالمات والنقرات على الموقع وطلبات الاتجاهات، بحسب البيانات المتاحة. يجب عدم اعتبار هذه التفاعلات كلها عملاء أو تحويلات مؤكدة.",
    },
    {
      id: "before-41",
      title: "Core Web Vitals",
      year: null,
      url: "",
      note: "مجموعة مؤشرات لتقييم تجربة تحميل الصفحة والتفاعل والاستقرار البصري: LCP وINP وCLS. لا يتم جمع هذه القيم في معادلة واحدة؛ لكل مؤشر حدوده وطريقة تقييمه الخاصة.",
    },
    {
      id: "before-42",
      title: "Cost of SEO (EGP)",
      year: null,
      url: "",
      formula: "Content + Technical + Tools + Labor + Other Costs",
      note: "إجمالي تكلفة أنشطة SEO، بما يشمل إنتاج المحتوى والعمل التقني والأدوات وأجور الفريق والتكاليف الأخرى. يجب توحيد الفترة المحاسبية وعدم احتساب التكلفة نفسها مرتين.",
    },
    {
      id: "before-43",
      title: "Organic Sales",
      year: null,
      url: "",
      note: "عدد عمليات الشراء أو المعاملات البيعية المنسوبة إلى الزيارات العضوية خلال فترة محددة. يختلف هذا المؤشر عن Organic Revenue الذي يقيس قيمة الإيرادات وليس عدد المبيعات.",
    },
    {
      id: "before-44",
      title: "Organic Lead Growth",
      year: null,
      url: "",
      formula: "((Current Leads - Previous Leads) / Previous Leads) * 100",
      note: "معدل نمو العملاء المحتملين الناتجين عن البحث العضوي مقارنة بالفترة السابقة. مثال: الانتقال من 100 إلى 150 Lead يعني نموًا قدره 50%.",
    },
  ],

  beforeAI: [
    {
      id: "tool-1",
      title: "WordPress",
      year: 2003,
      url: "https://wordpress.org/",
      note: "إدارة المحتوى والصفحات والمقالات والتصنيفات، وتنفيذ إعدادات SEO الأساسية من خلال النظام والإضافات المناسبة.",
    },
    {
      id: "tool-2",
      title: "Google Analytics 4",
      year: 2020,
      url: "https://analytics.google.com/",
      note: "تحليل الزيارات العضوية والجلسات والمستخدمين والتفاعل والتحويلات والإيرادات، ومقارنة أداء قناة Organic Search بباقي قنوات الاكتساب.",
    },
    {
      id: "tool-3",
      title: "Google Trends",
      year: 2006,
      url: "https://trends.google.com/",
      note: "تحليل اتجاهات البحث والموسمية والاهتمامات ومقارنة شعبية الكلمات المفتاحية في مصر والأسواق الأخرى.",
    },
    {
      id: "tool-4",
      title: "Google Sheets",
      year: 2006,
      url: "https://sheets.google.com/",
      note: "تنظيم الكلمات المفتاحية وخطط المحتوى وبيانات المنافسين وتحليل النتائج وإعداد تقارير SEO.",
    },
    {
      id: "tool-5",
      title: "Moz Pro",
      year: 2007,
      url: "https://moz.com/products/pro",
      note: "تحليل الكلمات المفتاحية والروابط ومتابعة الترتيب ومؤشرات الموقع، ومقارنة الأداء مع المنافسين.",
    },
    {
      id: "tool-6",
      title: "Semrush",
      year: 2008,
      url: "https://www.semrush.com/",
      note: "بحث الكلمات المفتاحية وتحليل المنافسين ومتابعة ترتيب الكلمات وتدقيق المواقع واكتشاف فرص النمو العضوي.",
    },
    {
      id: "tool-7",
      title: "GTmetrix",
      year: 2009,
      url: "https://gtmetrix.com/",
      note: "تحليل سرعة تحميل صفحات الموقع وأداء العناصر، وتحديد أسباب البطء ومتابعة التحسينات.",
    },
    {
      id: "tool-8",
      title: "Bing Webmaster Tools",
      year: 2009,
      url: "https://www.bing.com/webmasters/",
      note: "تحليل أداء الموقع وفهرسته على محرك Bing، ومراجعة الكلمات والروابط ومشكلات الزحف.",
    },
    {
      id: "tool-9",
      title: "Google Sheets Apps Script",
      year: 2009,
      url: "https://developers.google.com/apps-script",
      note: "أتمتة التقارير والمهام المتكررة داخل Google Workspace باستخدام JavaScript، مثل معالجة بيانات الكلمات المفتاحية وتحديث جداول العمل.",
    },
    {
      id: "tool-10",
      title: "Ahrefs",
      year: 2010,
      url: "https://ahrefs.com/",
      note: "تحليل الروابط الخلفية والكلمات المفتاحية والمنافسين والصفحات الأعلى أداءً واكتشاف فرص Organic Search.",
    },
    {
      id: "tool-11",
      title: "Screaming Frog SEO Spider",
      year: 2010,
      url: "https://www.screamingfrog.co.uk/seo-spider/",
      note: "فحص الصفحات والروابط والعناوين والوصف وStatus Codes وCanonical وRedirects، واكتشاف مشكلات الزحف والفهرسة.",
    },
    {
      id: "tool-12",
      title: "Yoast SEO",
      year: 2010,
      url: "https://yoast.com/",
      note: "مساعدة محرري WordPress في إعدادات SEO الأساسية وMeta Data وXML Sitemap وتحسين عناصر الصفحات.",
    },
    {
      id: "tool-13",
      title: "Cloudflare",
      year: 2010,
      url: "https://www.cloudflare.com/",
      note: "تقديم خدمات CDN والأمان وتحسين توصيل المحتوى، والمساعدة في تحسين الأداء وتقليل زمن تحميل الموارد حسب إعدادات الموقع.",
    },
    {
      id: "tool-14",
      title: "Google Keyword Planner",
      year: 2013,
      url: "https://ads.google.com/home/tools/keyword-planner/",
      note: "اكتشاف الكلمات المفتاحية وتقدير أحجام البحث والمنافسة وتكلفة النقر، والاستفادة من البيانات في تخطيط الكلمات المستهدفة.",
    },
    {
      id: "tool-15",
      title: "Ubersuggest",
      year: 2013,
      url: "https://neilpatel.com/ubersuggest/",
      note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وأفكار المحتوى واكتشاف فرص تحسين الظهور العضوي.",
    },
    {
      id: "tool-16",
      title: "AnswerThePublic",
      year: 2014,
      url: "https://answerthepublic.com/",
      note: "اكتشاف أسئلة المستخدمين والموضوعات المرتبطة بالكلمات المفتاحية، واستخراج أفكار للمقالات والمحتوى.",
    },
    {
      id: "tool-17",
      title: "Keyword Tool",
      year: 2014,
      url: "https://keywordtool.io/",
      note: "استخراج أفكار الكلمات المفتاحية من محركات البحث والمنصات المختلفة، وتوسيع قوائم الكلمات المستهدفة.",
    },
    {
      id: "tool-18",
      title: "Google Search Console",
      year: 2015,
      url: "https://search.google.com/search-console/",
      note: "متابعة ظهور الموقع والنقرات والانطباعات ومتوسط الترتيب والفهرسة، واكتشاف مشكلات البحث والأداء العضوي.",
    },
    {
      id: "tool-19",
      title: "Lighthouse",
      year: 2016,
      url: "https://developer.chrome.com/docs/lighthouse/",
      note: "فحص الأداء وإمكانية الوصول وأفضل ممارسات صفحات الويب وSEO الأساسي، وتحديد المشكلات التقنية التي تحتاج إلى تحسين.",
    },
    {
      id: "tool-20",
      title: "Looker Studio",
      year: 2016,
      url: "https://lookerstudio.google.com/",
      note: "إنشاء لوحات وتقارير SEO وربط مصادر البيانات مثل Search Console وGoogle Analytics لمتابعة الأداء.",
    },
    {
      id: "tool-21",
      title: "Google Colab",
      year: 2017,
      url: "https://colab.research.google.com/",
      note: "تحليل بيانات SEO باستخدام Python، وتنفيذ عمليات تنظيف البيانات وتجميع الكلمات المفتاحية وتحليل ملفات كبيرة.",
    },
    {
      id: "tool-22",
      title: "Sitebulb",
      year: 2017,
      url: "https://sitebulb.com/",
      note: "تحليل المواقع تقنيًا واكتشاف مشكلات الزحف والبنية الداخلية والروابط والفهرسة، مع تقارير مرئية تساعد على فهم الأخطاء.",
    },
    {
      id: "tool-23",
      title: "Rich Results Test",
      year: 2017,
      url: "https://search.google.com/test/rich-results",
      note: "اختبار البيانات المنظمة ومعرفة أهلية الصفحات لبعض أنواع نتائج البحث الغنية، واكتشاف أخطاء Structured Data.",
    },
    {
      id: "tool-24",
      title: "URL Inspection Tool",
      year: 2018,
      url: "https://support.google.com/webmasters/answer/9012289",
      note: "فحص حالة فهرسة صفحة محددة داخل Google Search Console، ومعرفة حالة الزحف والفهرسة وطلب إعادة الفهرسة عند الحاجة.",
    },
    {
      id: "tool-25",
      title: "Rank Math",
      year: 2018,
      url: "https://rankmath.com/",
      note: "إدارة إعدادات SEO وSchema وSitemaps وMeta Data داخل WordPress، ومراجعة عناصر تحسين الصفحات.",
    },
    {
      id: "tool-26",
      title: "AlsoAsked",
      year: 2019,
      url: "https://alsoasked.com/",
      note: "تحليل الأسئلة المرتبطة بعمليات البحث وبناء مجموعات المحتوى، وفهم العلاقات بين الأسئلة التي يطرحها المستخدمون.",
    },
    {
      id: "tool-27",
      title: "Schema Markup Validator",
      year: 2021,
      url: "https://validator.schema.org/",
      note: "التحقق من صحة تركيب Schema Markup وفق مواصفات Schema.org. يختلف عن Rich Results Test الذي يختبر أهلية بعض البيانات لنتائج Google الغنية.",
    },
    {
      id: "tool-28",
      title: "Robots.txt Documentation",
      year: 2010,
      url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
      note: "مرجع Google لفهم قواعد Robots.txt وتأثيرها على الزحف. ليس أداة اختبار مستقلة؛ يمكن فحص القواعد باستخدام أدوات الزحف أو أدوات الاختبار المتخصصة.",
    },
  ],

  ai: [
    {
      id: "ai-1",
      title: "ChatGPT",
      year: 2022,
      url: "https://chatgpt.com/",
      note: "المساعدة في تجميع الكلمات المفتاحية وتصنيف Search Intent وتحليل ملفات SEO وتخطيط المحتوى ومراجعة أفكار التحسين. يجب التحقق من البيانات والنتائج وعدم الاعتماد عليه كمصدر مباشر لأحجام البحث أو الترتيب.",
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
        title: "Complete SEO Audit",
        url: "https://search.google.com/search-console/",
        note: "تنفيذ مراجعة SEO شاملة لموقع مصري تشمل Technical SEO وOn-Page SEO والمحتوى والفهرسة والروابط الخلفية، مع إعداد تقرير بالأولويات.",
      },

      {
        id: "practice-2",
        title: "Keyword Research – Egypt",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "إعداد بحث شامل للكلمات المفتاحية في مصر، وتحليل حجم البحث والمنافسة ونية البحث والكلمات التجارية والمعلوماتية.",
      },

      {
        id: "practice-3",
        title: "Arabic Keyword Research",
        url: "https://trends.google.com/trends/",
        note: "تحليل الكلمات العربية والفصحى والعامية المصرية والمرادفات واختلافات الكتابة.",
      },

      {
        id: "practice-4",
        title: "Keyword Clustering",
        url: "https://www.semrush.com/",
        note: "تجميع الكلمات المفتاحية حسب الموضوع ونية البحث وتوزيعها على صفحات الموقع لمنع التداخل بين الصفحات.",
      },

      {
        id: "practice-5",
        title: "Competitor SEO Analysis",
        url: "https://ahrefs.com/",
        note: "تحليل خمسة منافسين في السوق المصري من حيث الكلمات المفتاحية والصفحات الأعلى أداءً والروابط الخلفية والفجوات المحتوائية.",
      },

      {
        id: "practice-6",
        title: "On-Page SEO Optimization",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "تحسين Title Tags وMeta Descriptions وHeadings والمحتوى والصور والروابط الداخلية.",
      },

      {
        id: "practice-7",
        title: "Technical SEO Audit",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "فحص الروابط وأكواد HTTP وCanonical وRedirects وRobots وSitemap والصفحات المكررة.",
      },

      {
        id: "practice-8",
        title: "Content Strategy for Egypt",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "إنشاء خطة محتوى تستهدف احتياجات الجمهور المصري وتغطي الموضوعات الرئيسية والأسئلة الشائعة.",
      },

      {
        id: "practice-9",
        title: "Content Gap Analysis",
        url: "https://ahrefs.com/",
        note: "اكتشاف الموضوعات والكلمات التي يستهدفها المنافسون ولا يغطيها الموقع.",
      },

      {
        id: "practice-10",
        title: "E-commerce SEO",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين متجر إلكتروني مصري من خلال صفحات المنتجات والتصنيفات والفلاتر والأسعار وبيانات المنتجات المنظمة.",
      },

      {
        id: "practice-11",
        title: "Local SEO – Cairo Business",
        url: "https://www.google.com/business/",
        note: "تحسين ظهور نشاط تجاري في القاهرة من خلال Google Business Profile والصفحات المحلية والبيانات الجغرافية.",
      },

      {
        id: "practice-12",
        title: "Local SEO – Alexandria Business",
        url: "https://www.google.com/business/",
        note: "إعداد استراتيجية SEO لنشاط محلي في الإسكندرية تستهدف المناطق والخدمات والكلمات المرتبطة بالموقع.",
      },

      {
        id: "practice-13",
        title: "Real Estate SEO",
        url: "https://search.google.com/search-console/",
        note: "تحسين موقع عقاري يستهدف مشروعات القاهرة الجديدة والشيخ زايد والعاصمة الإدارية والمناطق السكنية.",
      },

      {
        id: "practice-14",
        title: "Medical SEO",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تحسين موقع طبي مع الاهتمام بدقة المعلومات ومراجعة المحتوى بواسطة مختصين وإظهار المؤهلات والمصادر.",
      },

      {
        id: "practice-15",
        title: "International SEO",
        url: "https://developers.google.com/search/docs/specialty/international",
        note: "إعداد موقع مصري يستهدف مصر والسعودية والإمارات من خلال تنظيم اللغات والدول وHreflang.",
      },

      {
        id: "practice-16",
        title: "Internal Linking Strategy",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "إنشاء هيكل ربط داخلي بين المقالات والخدمات والمنتجات وصفحات التصنيفات.",
      },

      {
        id: "practice-17",
        title: "Backlink Analysis",
        url: "https://ahrefs.com/",
        note: "تحليل النطاقات المرجعية والروابط الخلفية وتقييم مدى صلتها وجودتها.",
      },

      {
        id: "practice-18",
        title: "Core Web Vitals Optimization",
        url: "https://pagespeed.web.dev/",
        note: "تحليل وتحسين LCP وINP وCLS وتجربة الموقع على الهواتف المحمولة.",
      },

      {
        id: "practice-19",
        title: "Schema Markup Implementation",
        url: "https://validator.schema.org/",
        note: "تطبيق البيانات المنظمة المناسبة لنوع الصفحة والتحقق من صحة Schema Markup.",
      },

      {
        id: "practice-20",
        title: "Google Search Console Analysis",
        url: "https://search.google.com/search-console/",
        note: "تحليل النقرات والظهور وCTR ومتوسط الترتيب والصفحات والاستعلامات والدول.",
      },

      {
        id: "practice-21",
        title: "GA4 Organic Traffic Analysis",
        url: "https://analytics.google.com/",
        note: "تحليل جلسات البحث العضوي والمستخدمين والتحويلات والعملاء المحتملين والإيرادات.",
      },

      {
        id: "practice-22",
        title: "SEO Performance Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحة تقارير تربط Search Console وGA4 لمتابعة أداء SEO شهريًا.",
      },

      {
        id: "practice-23",
        title: "Website Migration",
        url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
        note: "تنفيذ خطة نقل موقع إلى نطاق جديد أو نظام إدارة محتوى مختلف مع مراجعة التحويلات وإشارات الفهرسة.",
      },

      {
        id: "practice-24",
        title: "YouTube SEO",
        url: "https://www.youtube.com/creators/",
        note: "تحسين عناوين الفيديوهات والأوصاف والصور المصغرة وتنظيم القناة واستهداف كلمات البحث.",
      },

      {
        id: "practice-25",
        title: "SEO Automation",
        url: "https://sheets.google.com/",
        note: "إنشاء جداول لمتابعة الكلمات المفتاحية والصفحات والنقرات والظهور والتغيرات الشهرية.",
      },

      {
        id: "practice-26",
        title: "AI Search Optimization",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        note: "تحسين جودة المحتوى وتنظيم المعلومات وتوضيح المصادر بما يساعد محركات البحث وتجارب البحث المدعومة بالذكاء الاصطناعي.",
      },

      {
        id: "practice-27",
        title: "SEO Portfolio Project",
        url: "https://search.google.com/search-console/",
        note: "إنشاء مشروع متكامل لموقع تجريبي أو موقع حقيقي بإذن مالكه، وتوثيق البحث والتحليل والتنفيذ والنتائج في Portfolio.",
      },
    ],
    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "انخفاض Organic Traffic",
        url: "https://search.google.com/search-console/",
        note: "مراجعة التغير حسب الصفحات والاستعلامات والدول والأجهزة، ومقارنة الفترات المتشابهة ومراجعة الموسمية والتحديثات والمنافسة.",
      },

      {
        id: "troubleshooting-2",
        title: "انخفاض Organic CTR",
        url: "https://search.google.com/search-console/",
        note: "تحليل العناوين والأوصاف ونية البحث ونوع نتائج SERP ومدى جاذبية ظهور الصفحة.",
      },

      {
        id: "troubleshooting-3",
        title: "عدم فهرسة الصفحات",
        url: "https://search.google.com/search-console/",
        note: "مراجعة Noindex وCanonical وRobots.txt وأكواد الاستجابة وجودة الصفحة وإمكانية اكتشافها.",
      },

      {
        id: "troubleshooting-4",
        title: "Duplicate Content",
        url: "https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls",
        note: "تحديد الصفحات المتشابهة ومراجعة Canonical والروابط الداخلية ومعالجة التكرار غير الضروري.",
      },

      {
        id: "troubleshooting-5",
        title: "Keyword Cannibalization",
        url: "https://search.google.com/search-console/",
        note: "تحليل الاستعلامات والصفحات المتنافسة وتحديد الصفحة الأنسب لكل نية بحث وإعادة تنظيم المحتوى عند الحاجة.",
      },

      {
        id: "troubleshooting-6",
        title: "بطء الموقع على الموبايل",
        url: "https://pagespeed.web.dev/",
        note: "تحليل الصور وJavaScript وCSS والخادم وموارد التحميل وتحسين Core Web Vitals.",
      },

      {
        id: "troubleshooting-7",
        title: "ضعف ظهور الكلمات العربية",
        url: "https://trends.google.com/trends/",
        note: "تحليل اختلافات الكتابة العربية والمرادفات واللهجات المصرية ونية البحث الفعلية.",
      },

      {
        id: "troubleshooting-8",
        title: "ضعف ترتيب الكلمات التجارية",
        url: "https://www.semrush.com/",
        note: "تحليل المنافسين وجودة صفحات الخدمات والمنتجات ومدى توافق المحتوى مع نية الشراء.",
      },

      {
        id: "troubleshooting-9",
        title: "ضعف Local SEO",
        url: "https://www.google.com/business/",
        note: "مراجعة بيانات النشاط التجاري والفئة والعنوان والخدمات والمراجعات والصفحات المحلية.",
      },

      {
        id: "troubleshooting-10",
        title: "عدم ظهور النشاط على Google Maps",
        url: "https://www.google.com/business/",
        note: "مراجعة أهلية النشاط والتحقق من الملف التجاري وصحة العنوان والفئة والالتزام بإرشادات Google.",
      },

      {
        id: "troubleshooting-11",
        title: "ضعف جودة Backlinks",
        url: "https://ahrefs.com/",
        note: "تحليل النطاقات المرجعية والروابط غير الطبيعية والتركيز على اكتساب إشارات وروابط تحريرية ذات صلة.",
      },

      {
        id: "troubleshooting-12",
        title: "انخفاض ترتيب الموقع بعد Google Update",
        url: "https://status.search.google.com/",
        note: "مقارنة تاريخ التغير بالتحديثات المعلنة وتحليل الصفحات والاستعلامات المتأثرة ومراجعة جودة المحتوى والجوانب التقنية.",
      },

      {
        id: "troubleshooting-13",
        title: "ضعف تحويل الزيارات العضوية",
        url: "https://analytics.google.com/",
        note: "تحليل صفحات الهبوط وتجربة المستخدم والأسعار وطرق الدفع والتواصل ودعوات اتخاذ الإجراء.",
      },

      {
        id: "troubleshooting-14",
        title: "ضعف ظهور صفحات المنتجات",
        url: "https://developers.google.com/search/docs/specialty/ecommerce",
        note: "تحسين وصف المنتج والصور والبيانات المنظمة والتصنيفات والربط الداخلي وتوافر المنتج.",
      },

      {
        id: "troubleshooting-15",
        title: "مشاكل Website Migration",
        url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
        note: "مراجعة Redirect 301 والروابط الداخلية وSitemap وCanonical وأخطاء الخادم ومتابعة الفهرسة.",
      },

      {
        id: "troubleshooting-16",
        title: "ضعف جودة المحتوى العربي",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة دقة المعلومات وأصالة المحتوى ووضوح اللغة وتغطية الموضوع وتجنب الحشو والتكرار.",
      },

      {
        id: "troubleshooting-17",
        title: "ضعف ظهور صفحات العقارات",
        url: "https://search.google.com/search-console/",
        note: "مراجعة صفحات المشروعات والمناطق والوحدات والأسعار وتجنب الصفحات المتشابهة التي لا تقدم قيمة مستقلة.",
      },

      {
        id: "troubleshooting-18",
        title: "ضعف ظهور المواقع الطبية",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "تحسين المصداقية ومراجعة المعلومات الطبية وإظهار مؤهلات المؤلف والمراجع الطبية الموثوقة.",
      },

      {
        id: "troubleshooting-19",
        title: "مشاكل Hreflang",
        url: "https://developers.google.com/search/docs/specialty/international/localized-versions",
        note: "مراجعة أكواد اللغة والدولة والروابط المتبادلة ووجود صفحات بديلة صالحة.",
      },

      {
        id: "troubleshooting-20",
        title: "أخطاء Schema Markup",
        url: "https://search.google.com/test/rich-results",
        note: "فحص البيانات المنظمة وتصحيح الخصائص المطلوبة ومراجعة توافقها مع سياسات Google.",
      },

      {
        id: "troubleshooting-21",
        title: "انخفاض جودة العملاء المحتملين",
        url: "https://analytics.google.com/",
        note: "تحليل الكلمات والصفحات ومصادر العملاء وربط بيانات SEO بمراحل تأهيل العملاء في CRM.",
      },

      {
        id: "troubleshooting-22",
        title: "ارتفاع Bounce Rate",
        url: "https://analytics.google.com/",
        note: "تحليل سلوك المستخدم ومصدر الزيارة وسرعة الصفحة ومدى توافق المحتوى مع نية البحث، مع عدم اعتبار Bounce Rate وحده مقياسًا للفشل.",
      },

      {
        id: "troubleshooting-23",
        title: "عدم دقة تقارير SEO",
        url: "https://lookerstudio.google.com/",
        note: "مراجعة ربط الأدوات والفترات الزمنية وتعريفات التحويلات والفلاتر واختلاف بيانات Search Console عن GA4.",
      },

      {
        id: "troubleshooting-24",
        title: "ضعف الزيارات من الكلمات غير المرتبطة بالعلامة التجارية",
        url: "https://search.google.com/search-console/",
        note: "تحليل Non-Branded Queries وتطوير محتوى يستهدف احتياجات الجمهور والكلمات التجارية والمعلوماتية الجديدة.",
      },

      {
        id: "troubleshooting-25",
        title: "انخفاض الظهور في AI Search",
        url: "https://developers.google.com/search/docs/appearance/ai-features",
        note: "مراجعة جودة المحتوى ودقته ووضوح المعلومات ومصداقية المصادر، دون الاعتماد على أساليب تضمن الظهور في إجابات الذكاء الاصطناعي.",
      },

      {
        id: "troubleshooting-26",
        title: "ضعف نتائج SEO رغم زيادة الزيارات",
        url: "https://analytics.google.com/",
        note: "مراجعة جودة الزيارات ومعدلات التحويل والعملاء الفعليين والإيرادات بدل الاعتماد على حجم الزيارات فقط.",
      },
    ],
    /* =======================================================
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ===================================================== */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة Google Search Console",
          url: "https://search.google.com/search-console/",
          note: "مراجعة النقرات والانطباعات ومتوسط الترتيب والكلمات والصفحات الأعلى أداءً.",
        },

        {
          id: "junior-day-2",
          title: "Keyword Research",
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "البحث عن الكلمات المفتاحية وتجميعها حسب الموضوع ونية البحث.",
        },

        {
          id: "junior-day-3",
          title: "تحسين صفحات الموقع",
          url: "https://developers.google.com/search/docs",
          note: "مراجعة Title Tags وMeta Descriptions والعناوين والمحتوى والروابط الداخلية.",
        },

        {
          id: "junior-day-4",
          title: "مراجعة المحتوى",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "مراجعة المقالات والصفحات والتأكد من وضوح المعلومات وتغطية احتياجات المستخدم.",
        },

        {
          id: "junior-day-5",
          title: "فحص الموقع تقنيًا",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "اكتشاف الروابط المعطلة والعناوين المكررة ومشكلات Status Codes.",
        },

        {
          id: "junior-day-6",
          title: "تحليل المنافسين",
          url: "https://ahrefs.com/",
          note: "مراجعة الكلمات المفتاحية والصفحات الأعلى أداءً وفرص المحتوى.",
        },

        {
          id: "junior-day-7",
          title: "مراجعة سرعة الموقع",
          url: "https://pagespeed.web.dev/",
          note: "فحص أداء الصفحات وCore Web Vitals وتسجيل المشكلات التي تحتاج إلى تحسين.",
        },

        {
          id: "junior-day-8",
          title: "إعداد تقارير SEO",
          url: "https://lookerstudio.google.com/",
          note: "تجميع بيانات الزيارات العضوية والنقرات والانطباعات والكلمات المفتاحية.",
        },
      ],
      senior: [
        {
          id: "senior-day-1",
          title: "تطوير استراتيجية SEO الشاملة",
          url: "https://developers.google.com/search",
          note: "وضع استراتيجية متكاملة تجمع Technical SEO وContent SEO وOff-Page SEO بما يتناسب مع أهداف النشاط التجاري.",
        },

        {
          id: "senior-day-2",
          title: "تخطيط SEO Roadmap",
          url: "https://search.google.com/search-console/",
          note: "تحديد المشكلات والفرص وترتيب الأولويات حسب التأثير والجهد والمخاطر.",
        },

        {
          id: "senior-day-3",
          title: "إدارة Technical SEO",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "مراجعة البنية التقنية والفهرسة والزحف والأداء والتنسيق مع المطورين.",
        },

        {
          id: "senior-day-4",
          title: "تطوير استراتيجية المحتوى",
          url: "https://www.semrush.com/",
          note: "تحديد التغطية الموضوعية والفرص التنافسية وتوزيع أولويات المحتوى.",
        },

        {
          id: "senior-day-5",
          title: "مراجعة الأداء والمنافسة",
          url: "https://ahrefs.com/",
          note: "تحليل الحصة العضوية والفرص والكلمات والصفحات والروابط لدى المنافسين.",
        },

        {
          id: "senior-day-6",
          title: "إدارة المشاريع التقنية",
          url: "https://developers.google.com/search/docs",
          note: "التنسيق مع فرق التطوير والمنتج لضمان تنفيذ تحسينات SEO بصورة صحيحة.",
        },

        {
          id: "senior-day-7",
          title: "إدارة Website Migration",
          url: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes",
          note: "الإشراف على انتقال المواقع ومراجعة Redirect Mapping ومراقبة الفهرسة.",
        },

        {
          id: "senior-day-8",
          title: "تطوير استراتيجية E-commerce SEO",
          url: "https://developers.google.com/search/docs/specialty/ecommerce",
          note: "تحسين بنية المتجر وصفحات المنتجات والتصنيفات وتجربة البحث العضوي.",
        },

        {
          id: "senior-day-9",
          title: "إدارة Local وInternational SEO",
          url: "https://developers.google.com/search/docs/specialty/international",
          note: "إدارة استراتيجية الأسواق المحلية والدولية واللغات والاستهداف الجغرافي.",
        },

        {
          id: "senior-day-10",
          title: "تحليل العائد على SEO",
          url: "https://analytics.google.com/",
          note: "ربط نتائج البحث العضوي بالعملاء والمبيعات والإيرادات والعائد على الاستثمار.",
        },

        {
          id: "senior-day-11",
          title: "إعداد تقارير الإدارة",
          url: "https://lookerstudio.google.com/",
          note: "عرض النتائج والمخاطر والفرص والتوقعات ومؤشرات الأداء أمام الإدارة.",
        },

        {
          id: "senior-day-12",
          title: "إدارة فريق SEO",
          url: "https://learningseo.io/",
          note: "توزيع المهام ومراجعة جودة التنفيذ وتطوير مهارات الفريق وتقييم الأداء.",
        },
      ],

      /* -------------------------------------------------------
       * AI-ASSISTED SEO SPECIALIST
       * ----------------------------------------------------- */

      aiAssisted: {
        research: {
          title: "AI-Assisted SEO Research",
          description: "استخدام AI في البحث عن الكلمات المفتاحية وفهم نية البحث وتحليل المنافسين واكتشاف فرص التحسين.",
          days: [
            {
              id: "seo-specialist-ai-research-1",
              title: "AI-Powered Keyword Research",
              url: "https://ahrefs.com/keyword-generator",
              note: "استخدام أدوات Keyword Research مع AI لتوسيع قوائم الكلمات وتجميعها حسب الموضوع وSearch Intent ودرجة الصلة بالبيزنس.",
            },
            {
              id: "seo-specialist-ai-research-2",
              title: "Search Intent Analysis",
              url: "https://chatgpt.com/",
              note: "تحليل نتائج SERP والأسئلة المرتبطة بالكلمات المفتاحية، وتصنيف نية البحث إلى Informational وNavigational وCommercial وTransactional.",
            },
            {
              id: "seo-specialist-ai-research-3",
              title: "Competitor SEO Research",
              url: "https://www.semrush.com/",
              note: "تحليل كلمات المنافسين وصفحاتهم ومحتواهم، واستخدام AI لتلخيص الفجوات والفرص التي يمكن استهدافها.",
            },
            {
              id: "seo-specialist-ai-research-4",
              title: "SERP & Content Opportunity Research",
              url: "https://www.google.com/",
              note: "تحليل شكل نتائج البحث والـ Featured Snippets وPeople Also Ask والصفحات المتصدرة، لتحديد نوع المحتوى الذي يلبي نية البحث.",
            },
            {
              id: "seo-specialist-ai-research-5",
              title: "Topic Clustering",
              url: "https://www.chatgpt.com/",
              note: "تجميع الكلمات المفتاحية المتشابهة في Topic Clusters وتحديد الكلمات التي يمكن استهدافها بصفحة واحدة والكلمات التي تحتاج صفحات منفصلة.",
            },
            {
              id: "seo-specialist-ai-research-6",
              title: "Backlink Prospect Research",
              url: "https://ahrefs.com/",
              note: "البحث عن المواقع ذات الصلة وفرص Digital PR والروابط المكتسبة لدى المنافسين، وتجهيز قائمة مواقع محتملة للمراجعة.",
            },
            {
              id: "seo-specialist-ai-research-7",
              title: "Local & International Search Research",
              url: "https://trends.google.com/",
              note: "مقارنة الطلب على الكلمات حسب الدول والمناطق واللغات، واكتشاف الاختلافات في سلوك البحث والمصطلحات المحلية.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted SEO Analysis",
          description: "تحليل بيانات الموقع واكتشاف المشكلات والفرص وتحويل النتائج إلى إجراءات تحسين.",
          days: [
            {
              id: "seo-specialist-ai-analysis-1",
              title: "Search Console Performance Analysis",
              url: "https://search.google.com/search-console/",
              note: "تحليل بيانات Queries وPages وClicks وImpressions وCTR وPosition، واستخدام AI لتفسير التغيرات وتحديد الصفحات التي تحتاج إلى تحقيق.",
            },
            {
              id: "seo-specialist-ai-analysis-2",
              title: "Technical SEO Crawl Analysis",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "تحليل ملفات Crawl Exports باستخدام AI لاكتشاف أنماط Broken Links وRedirect Chains وDuplicate Titles وMissing Metadata ومشكلات الفهرسة.",
            },
            {
              id: "seo-specialist-ai-analysis-3",
              title: "On-Page SEO Analysis",
              url: "https://chatgpt.com/",
              note: "مراجعة Title Tags وMeta Descriptions وHeadings وContent Structure وInternal Links، واقتراح تحسينات مرتبطة بنية البحث.",
            },
            {
              id: "seo-specialist-ai-analysis-4",
              title: "Content Quality & Search Intent Audit",
              url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
              note: "تحليل مدى تغطية الصفحة لاحتياجات المستخدم ودقة المعلومات ووضوح الإجابة، واكتشاف الفقرات الناقصة أو غير المفيدة.",
            },
            {
              id: "seo-specialist-ai-analysis-5",
              title: "Keyword Cannibalization Investigation",
              url: "https://search.google.com/search-console/",
              note: "تحليل الاستعلامات التي تظهر لأكثر من URL، ومراجعة الصفحات لتحديد ما إذا كان هناك تنافس فعلي على نفس نية البحث أم مجرد ظهور طبيعي لأكثر من صفحة.",
            },
            {
              id: "seo-specialist-ai-analysis-6",
              title: "Core Web Vitals Diagnosis",
              url: "https://pagespeed.web.dev/",
              note: "تحليل LCP وINP وCLS وبيانات PageSpeed، واستخدام AI لتفسير تقارير الأداء وتجهيز قائمة إصلاحات لفريق التطوير.",
            },
            {
              id: "seo-specialist-ai-analysis-7",
              title: "Backlink Profile Analysis",
              url: "https://ahrefs.com/",
              note: "تحليل الروابط المكتسبة والمفقودة وReferring Domains والـ Anchor Text، واكتشاف الأنماط غير الطبيعية التي تستحق مراجعة بشرية.",
            },
            {
              id: "seo-specialist-ai-analysis-8",
              title: "Organic Conversion Analysis",
              url: "https://analytics.google.com/",
              note: "تحليل سلوك المستخدم القادم من Organic Search ومراجعة Leads وPurchases وConversion Rate وربط أداء الصفحات بالأهداف التجارية.",
            },
          ],
        },

        production: {
          title: "AI-Assisted SEO Production",
          description: "استخدام AI لإنتاج مخرجات SEO اليومية وتحسين جودة التنفيذ وتسريع إعداد التسليمات.",
          days: [
            {
              id: "seo-specialist-ai-production-1",
              title: "SEO Content Brief Creation",
              url: "https://chatgpt.com/",
              note: "إنشاء Content Brief يتضمن Primary Keyword وSecondary Keywords وSearch Intent والعناوين المقترحة والأسئلة والمصادر ونقاط التغطية المطلوبة.",
            },
            {
              id: "seo-specialist-ai-production-2",
              title: "SEO Metadata Optimization",
              url: "https://chatgpt.com/",
              note: "إنشاء ومراجعة Title Tags وMeta Descriptions بناءً على محتوى الصفحة ونية البحث، مع مراجعة وضوح العنوان وتجنب التكرار والحشو.",
            },
            {
              id: "seo-specialist-ai-production-3",
              title: "Content Optimization & Refresh",
              url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
              note: "إعداد توصيات لتحديث المقالات القديمة وإضافة المعلومات الناقصة وتحسين هيكل المحتوى والروابط الداخلية دون إضافة معلومات غير موثقة.",
            },
            {
              id: "seo-specialist-ai-production-4",
              title: "Internal Linking Recommendations",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "تحليل الصفحات والروابط الداخلية واقتراح روابط سياقية مناسبة باستخدام محتوى الصفحات الفعلي والـ Anchor Text الملائم.",
            },
            {
              id: "seo-specialist-ai-production-5",
              title: "Structured Data & Schema Assistance",
              url: "https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data",
              note: "تجهيز مسودات JSON-LD المناسبة لنوع الصفحة، ومراجعة مطابقة البيانات المنظمة للمحتوى الظاهر وسياسات Google.",
            },
            {
              id: "seo-specialist-ai-production-6",
              title: "SEO Audit Documentation",
              url: "https://chatgpt.com/",
              note: "تحويل نتائج الفحص إلى SEO Audit Report يشمل المشكلة والدليل والصفحات المتأثرة والتأثير المحتمل والحل المقترح والأولوية.",
            },
            {
              id: "seo-specialist-ai-production-7",
              title: "SEO Reporting & Presentation",
              url: "https://lookerstudio.google.com/",
              note: "إعداد ملخصات أداء ورسوم وتقارير توضح النتائج والتغيرات والمهام المنفذة والمشكلات التي تحتاج إلى متابعة.",
            },
            {
              id: "seo-specialist-ai-production-8",
              title: "E-commerce SEO Content Optimization",
              url: "https://developers.google.com/search/docs/specialty/ecommerce",
              note: "إعداد توصيات لتحسين صفحات المنتجات والتصنيفات وأوصاف المنتجات وبيانات Product Structured Data بما يتوافق مع محتوى المتجر الحقيقي.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted SEO Automation",
          description: "أتمتة جمع البيانات والفحوصات والتقارير ومتابعة المهام المتكررة.",
          days: [
            {
              id: "seo-specialist-ai-automation-1",
              title: "Automated Keyword Data Collection",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يجمع بيانات الكلمات من مصادر وأدوات متصلة عبر APIs، ثم ينظمها ويصنفها في Google Sheets.",
            },
            {
              id: "seo-specialist-ai-automation-2",
              title: "Automated Technical SEO Checks",
              url: "https://n8n.io/",
              note: "ربط نتائج Crawling الدورية بـ Workflow يكتشف المشكلات الجديدة والمتكررة ويرسل تنبيهات للفريق المسؤول.",
            },
            {
              id: "seo-specialist-ai-automation-3",
              title: "SEO Performance Reporting Automation",
              url: "https://lookerstudio.google.com/",
              note: "أتمتة تحديث بيانات الأداء وإنشاء ملخصات دورية من Search Console وGA4 وإرسالها إلى الفريق.",
            },
            {
              id: "seo-specialist-ai-automation-4",
              title: "Content Optimization Workflow",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يستقبل رابط المقال وبياناته، ويجهز تقريرًا عن الكلمات والروابط الداخلية والمحتوى الذي يحتاج إلى مراجعة.",
            },
            {
              id: "seo-specialist-ai-automation-5",
              title: "Broken Link Monitoring",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "جدولة فحوصات الروابط ومقارنة النتائج وإرسال قائمة بالروابط المعطلة والصفحات المتأثرة.",
            },
            {
              id: "seo-specialist-ai-automation-6",
              title: "SEO Task Creation & Follow-up",
              url: "https://n8n.io/",
              note: "إنشاء مهام تلقائية في أداة إدارة المشروعات بناءً على نتائج الفحص، مع إضافة وصف المشكلة والأولوية والرابط المسؤول عنها.",
            },
            {
              id: "seo-specialist-ai-automation-7",
              title: "SEO Alert & Anomaly Detection",
              url: "https://n8n.io/",
              note: "مراقبة مؤشرات الأداء واكتشاف التغيرات غير المعتادة وإرسال إشعارات عند تجاوز حدود محددة، مع ضرورة التحقق من البيانات قبل اعتبار التغير مشكلة فعلية.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered SEO Specialist Apps",
          description: "بناء أدوات صغيرة مخصصة لتسهيل مهام SEO المتكررة وتحليل البيانات.",
          days: [
            {
              id: "seo-specialist-ai-app-1",
              title: "Keyword Research & Clustering Tool",
              url: "https://lovable.dev/",
              note: "بناء أداة تستقبل قائمة كلمات مفتاحية وتجمع الكلمات المتشابهة حسب الموضوع ونية البحث، مع إمكانية تصدير النتائج.",
            },
            {
              id: "seo-specialist-ai-app-2",
              title: "SEO Content Brief Generator",
              url: "https://bolt.new/",
              note: "بناء تطبيق لإنشاء Content Brief من الكلمة المفتاحية وبيانات SERP والمصادر، مع حقول للمراجعة والاعتماد.",
            },
            {
              id: "seo-specialist-ai-app-3",
              title: "On-Page SEO Checker",
              url: "https://replit.com/",
              note: "بناء أداة تستقبل URL أو محتوى HTML وتراجع عناصر On-Page مثل Title وDescription وHeadings وCanonical وImage Alt.",
            },
            {
              id: "seo-specialist-ai-app-4",
              title: "Technical SEO Audit Dashboard",
              url: "https://lovable.dev/",
              note: "بناء Dashboard تستورد نتائج Screaming Frog وتعرض المشكلات حسب نوعها وعدد الصفحات المتأثرة والأولوية.",
            },
            {
              id: "seo-specialist-ai-app-5",
              title: "Internal Link Suggestion Tool",
              url: "https://replit.com/",
              note: "بناء أداة تقارن محتوى الصفحات وتكتشف فرص الربط الداخلي، مع عرض الصفحة المصدر والصفحة المستهدفة والـ Anchor Text المقترح.",
            },
            {
              id: "seo-specialist-ai-app-6",
              title: "SEO Performance Analyzer",
              url: "https://lovable.dev/",
              note: "بناء تطبيق يستقبل بيانات Search Console وGA4 ويعرض تغيرات الأداء والصفحات المتراجعة وفرص التحسين.",
            },
            {
              id: "seo-specialist-ai-app-7",
              title: "SEO Audit Report Generator",
              url: "https://bolt.new/",
              note: "بناء أداة تحول نتائج التدقيق إلى تقرير منظم يتضمن المشكلة والدليل والتوصية والأولوية والمسؤول عن التنفيذ.",
            },
          ],
        },
      },

      /* -------------------------------------------------------
       * AI AGENT-BASED SEO SPECIALIST
       * ----------------------------------------------------- */

      aiAgent: {
        singleAgent: {
          title: "AI SEO Specialist Agent",
          description: "وكيل SEO ينفذ سلسلة من المهام المترابطة من جمع البيانات والتحليل إلى تجهيز التوصيات والتقارير، باستخدام الأدوات والصلاحيات المتاحة له.",
          days: [
            {
              id: "seo-specialist-agent-single-1",
              title: "Keyword Research Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع الكلمات المفتاحية من المصادر المتصلة ويصنفها حسب الموضوع ونية البحث ويجهز Keyword Research Sheet.",
            },
            {
              id: "seo-specialist-agent-single-2",
              title: "SERP Analysis Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل نتائج البحث المتاحة ويحدد نوع الصفحات المتصدرة والأسئلة والموضوعات التي يجب تغطيتها.",
            },
            {
              id: "seo-specialist-agent-single-3",
              title: "On-Page SEO Agent",
              url: "https://platform.openai.com/docs/",
              note: "يفحص عناصر الصفحة ويجهز توصيات لتحسين العناوين والـ Metadata والـ Headings والمحتوى والروابط الداخلية.",
            },
            {
              id: "seo-specialist-agent-single-4",
              title: "Technical SEO Audit Agent",
              url: "https://www.screamingfrog.co.uk/seo-spider/",
              note: "يحلل ملفات الزحف وتقارير الفهرسة ويصنف المشكلات التقنية ويجهز قائمة إصلاحات للمراجعة.",
            },
            {
              id: "seo-specialist-agent-single-5",
              title: "Content Optimization Agent",
              url: "https://platform.openai.com/docs/",
              note: "يراجع المحتوى مقابل Search Intent وContent Brief ويقترح التحديثات والفقرات والروابط التي تحتاج إلى تحسين.",
            },
            {
              id: "seo-specialist-agent-single-6",
              title: "Internal Linking Agent",
              url: "https://platform.openai.com/docs/",
              note: "يفحص الصفحات المتاحة ويحدد فرص الربط الداخلي ويجهز اقتراحات Anchor Text مع روابط الصفحات المقترحة.",
            },
            {
              id: "seo-specialist-agent-single-7",
              title: "Backlink Monitoring Agent",
              url: "https://ahrefs.com/",
              note: "يراجع بيانات الروابط المتاحة ويرصد الروابط الجديدة والمفقودة والتغيرات المهمة ويجهز تقريرًا للمراجعة.",
            },
            {
              id: "seo-specialist-agent-single-8",
              title: "SEO Performance Reporting Agent",
              url: "https://lookerstudio.google.com/",
              note: "يجمع مؤشرات الأداء ويقارن الفترات ويجهز ملخصًا يوضح التغيرات والصفحات والكلمات التي تحتاج إلى اهتمام.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent SEO Execution System",
          description: "مجموعة وكلاء متخصصين يتعاونون لتنفيذ مهام SEO، مع وكيل منسق يجمع النتائج ويراجع التعارضات قبل تسليمها للمتخصص المسؤول.",
          agents: {
            keywordResearchAgent: {
              title: "Keyword Research Agent",
              description: "مسؤول عن اكتشاف الكلمات المفتاحية وتصنيفها وتجميعها.",
              days: [
                {
                  id: "seo-specialist-agent-keyword-1",
                  title: "Keyword Discovery",
                  url: "https://ahrefs.com/keyword-generator",
                  note: "يجمع أفكار الكلمات المفتاحية ويحدد الفرص المرتبطة بموضوع الموقع.",
                },
                {
                  id: "seo-specialist-agent-keyword-2",
                  title: "Keyword Clustering",
                  url: "https://platform.openai.com/docs/",
                  note: "يجمع الكلمات المتقاربة ويصنفها حسب الموضوع ونية البحث والصفحة المناسبة.",
                },
              ],
            },

            serpAnalysisAgent: {
              title: "SERP & Search Intent Agent",
              description: "مسؤول عن فهم نتائج البحث ونية المستخدم.",
              days: [
                {
                  id: "seo-specialist-agent-serp-1",
                  title: "SERP Competitor Analysis",
                  url: "https://www.semrush.com/",
                  note: "يحلل الصفحات المتصدرة وأنواع النتائج والمنافسين لكل مجموعة كلمات.",
                },
                {
                  id: "seo-specialist-agent-serp-2",
                  title: "Search Intent Classification",
                  url: "https://platform.openai.com/docs/",
                  note: "يصنف نية البحث ويحدد نوع الصفحة والمعلومات التي يتوقع المستخدم العثور عليها.",
                },
              ],
            },

            technicalSEOAgent: {
              title: "Technical SEO Agent",
              description: "مسؤول عن فحص الموقع واكتشاف المشكلات التقنية.",
              days: [
                {
                  id: "seo-specialist-agent-technical-1",
                  title: "Website Crawl Analysis",
                  url: "https://www.screamingfrog.co.uk/seo-spider/",
                  note: "يفحص نتائج الزحف ويحدد أخطاء الروابط والـ Status Codes والـ Metadata والـ Canonicals.",
                },
                {
                  id: "seo-specialist-agent-technical-2",
                  title: "Indexation & Core Web Vitals Review",
                  url: "https://search.google.com/search-console/",
                  note: "يراجع بيانات الفهرسة وتقارير الأداء ويجهز قائمة بالمشكلات التي تحتاج إلى تدخل تقني.",
                },
              ],
            },

            contentOptimizationAgent: {
              title: "Content Optimization Agent",
              description: "مسؤول عن مراجعة المحتوى وتحسينه وفق نية البحث.",
              days: [
                {
                  id: "seo-specialist-agent-content-1",
                  title: "Content Gap Analysis",
                  url: "https://ahrefs.com/",
                  note: "يقارن محتوى الموقع بالمنافسين ويكتشف الموضوعات والنقاط غير المغطاة.",
                },
                {
                  id: "seo-specialist-agent-content-2",
                  title: "Content Refresh Recommendations",
                  url: "https://platform.openai.com/docs/",
                  note: "يراجع المقالات الحالية ويقترح تحديثات وتحسينات مدعومة بمصادر ومعلومات قابلة للتحقق.",
                },
              ],
            },

            internalLinkingAgent: {
              title: "Internal Linking Agent",
              description: "مسؤول عن تحليل بنية الروابط الداخلية واكتشاف فرص الربط.",
              days: [
                {
                  id: "seo-specialist-agent-linking-1",
                  title: "Internal Link Opportunity Discovery",
                  url: "https://www.screamingfrog.co.uk/seo-spider/",
                  note: "يكتشف الصفحات المعزولة والصفحات المهمة التي تحتاج إلى روابط داخلية إضافية.",
                },
                {
                  id: "seo-specialist-agent-linking-2",
                  title: "Anchor Text Recommendations",
                  url: "https://platform.openai.com/docs/",
                  note: "يقترح Anchor Text طبيعيًا ومرتبطًا بسياق الصفحة المستهدفة، مع تجنب التكرار المفرط.",
                },
              ],
            },

            offPageSEOAgent: {
              title: "Off-Page SEO Agent",
              description: "مسؤول عن مراقبة الروابط الخارجية وتحليل فرص Digital PR.",
              days: [
                {
                  id: "seo-specialist-agent-offpage-1",
                  title: "Backlink Profile Monitoring",
                  url: "https://ahrefs.com/",
                  note: "يراقب الروابط المكتسبة والمفقودة والنطاقات المرجعية ويحدد التغيرات المهمة.",
                },
                {
                  id: "seo-specialist-agent-offpage-2",
                  title: "Link Prospect Discovery",
                  url: "https://platform.openai.com/docs/",
                  note: "يجهز قائمة بمواقع وناشرين محتملين ذوي صلة بالموضوع، للمراجعة قبل أي تواصل أو طلب روابط.",
                },
              ],
            },

            analyticsAgent: {
              title: "SEO Analytics Agent",
              description: "مسؤول عن قياس أداء SEO واكتشاف التغيرات.",
              days: [
                {
                  id: "seo-specialist-agent-analytics-1",
                  title: "Organic Traffic Analysis",
                  url: "https://analytics.google.com/",
                  note: "يحلل الزيارات العضوية والتفاعل والتحويلات ويحدد الصفحات التي تغير أداؤها.",
                },
                {
                  id: "seo-specialist-agent-analytics-2",
                  title: "Search Performance Reporting",
                  url: "https://search.google.com/search-console/",
                  note: "يقارن بيانات Search Console عبر الفترات ويجهز تقارير عن Queries وPages وCTR وPosition.",
                },
              ],
            },

            supervisorAgent: {
              title: "SEO Supervisor & Orchestrator Agent",
              description: "ينسق بين الوكلاء المتخصصين ويتحقق من اكتمال النتائج ويجهز خطة التنفيذ.",
              days: [
                {
                  id: "seo-specialist-agent-supervisor-1",
                  title: "SEO Task Distribution",
                  url: "https://platform.openai.com/docs/",
                  note: "يستقبل مهمة SEO ويقسمها إلى مهام بحث وتحليل تقني ومحتوى وقياس، ثم يوزعها على الوكلاء.",
                },
                {
                  id: "seo-specialist-agent-supervisor-2",
                  title: "Cross-Agent Result Validation",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن نتائج الوكلاء ويتحقق من وجود أدلة وروابط ومصادر، ويكشف التناقضات قبل تجميع التقرير.",
                },
                {
                  id: "seo-specialist-agent-supervisor-3",
                  title: "SEO Action Plan Generation",
                  url: "https://asana.com/",
                  note: "يحول التوصيات المعتمدة إلى مهام مرتبة حسب الأولوية والجهد والتأثير والمسؤول عن التنفيذ.",
                },
                {
                  id: "seo-specialist-agent-supervisor-4",
                  title: "Final SEO Quality Review",
                  url: "https://platform.openai.com/docs/",
                  note: "يراجع اكتمال التسليمات ويحدد ما يحتاج إلى تحقق أو موافقة بشرية قبل النشر أو تعديل الموقع.",
                },
              ],
            },
          },
        },
      },

    },

    /* =======================================================
     * ROLE SKILLS
     * المهارات
     * ===================================================== */

    skills: [
      "SEO Strategy",

      "Technical SEO",

      "On-Page SEO",

      "Off-Page SEO",

      "Content SEO",

      "Keyword Research",

      "Search Intent Analysis",

      "Keyword Clustering",

      "Competitor Analysis",

      "Content Strategy",

      "Content Optimization",

      "Topic Clusters",

      "Topical Authority",

      "SEO Copywriting",

      "SEO Content Auditing",

      "Technical Website Auditing",

      "Crawling & Indexing",

      "Google Search Console",

      "Google Analytics 4",

      "XML Sitemaps",

      "Robots.txt",

      "Canonical Tags",

      "301 Redirects",

      "HTTP Status Codes",

      "Internal Linking",

      "Backlink Analysis",

      "Link Building",

      "Digital PR",

      "Schema Markup",

      "Structured Data",

      "Core Web Vitals",

      "PageSpeed Optimization",

      "JavaScript SEO",

      "Mobile SEO",

      "Local SEO",

      "E-commerce SEO",

      "International SEO",

      "Hreflang",

      "Image SEO",

      "Video SEO",

      "Programmatic SEO",

      "Enterprise SEO",

      "Website Migration",

      "Log File Analysis",

      "SERP Analysis",

      "Content Gap Analysis",

      "Content Decay Analysis",

      "Conversion Rate Optimization",

      "SEO Reporting",

      "Looker Studio",

      "Excel & Google Sheets",

      "Python for SEO",

      "SEO Automation",

      "AI Search Optimization",

      "Generative Engine Optimization",

      "Data Analysis",

      "Project Management",
    ],
  };
  /* =======================================================
   * ROLE UI — ARABIC & ENGLISH
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / تحسين محركات البحث",

      level: "الدور الوظيفي",

      title: "SEO Specialist",

      arabicTitle: "أخصائي تحسين محركات البحث",

      intro:
        "ملف مهني متكامل لتخصص SEO يجمع مصادر التعلم والأدوات والمفاهيم الفنية والتطبيقات العملية لتحسين ظهور المواقع في محركات البحث وزيادة الزيارات العضوية وتحقيق النمو.",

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
        "يعمل أخصائي تحسين محركات البحث على تطوير ظهور المواقع في نتائج البحث العضوية وزيادة الزيارات المستهدفة وتحسين فرص التحويل. يقوم بتحليل الكلمات المفتاحية ونية البحث وتحسين المحتوى والصفحات والبنية التقنية للموقع، ومراجعة الفهرسة والروابط الخلفية وتجربة المستخدم ومتابعة المنافسين، مع استخدام أدوات التحليل والتقارير لقياس النتائج وتطوير استراتيجية النمو العضوي.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير وتنفيذ استراتيجية SEO",

        "البحث عن الكلمات المفتاحية وتحليل نية البحث",

        "تحسين صفحات الموقع On-Page SEO",

        "تحسين البنية التقنية Technical SEO",

        "تطوير استراتيجية المحتوى Content SEO",

        "تحليل المنافسين والفجوات المحتوائية",

        "تحسين الروابط الداخلية والخارجية",

        "تحليل الروابط الخلفية Link Building",

        "تحسين الزحف والفهرسة",

        "تحسين Core Web Vitals وسرعة الموقع",

        "إدارة Schema Markup والبيانات المنظمة",

        "تحسين المواقع والمتاجر الإلكترونية",

        "تطوير Local SEO وInternational SEO",

        "تحليل Google Search Console وGA4",

        "إعداد تقارير الأداء العضوي",

        "ربط نتائج SEO بالعملاء والمبيعات والإيرادات",

        "متابعة تطورات AI Search وGenerative Search",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تجمع المكتبة بين المصادر الرسمية ومراجع التعلم والأدوات المهنية وأنواع SEO والمفاهيم الفنية ومؤشرات الأداء والمعادلات والتطبيقات العملية والمشاكل والحلول وأمثلة يوم العمل والمسار الوظيفي. تغطي المكتبة الجوانب التقنية والمحتوائية والاستراتيجية لتخصص SEO من المستوى المبتدئ حتى الإدارة المتقدمة.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تُعرض المنصات والقنوات والمجتمعات كمصادر مستقلة لتعلم SEO ومتابعة تحديثات محركات البحث والتسويق العضوي.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة SEO Specialist",

      dayIntro:
        "شاهدي أمثلة عملية لمهام أخصائي تحسين محركات البحث حسب المستوى الوظيفي.",

      junior: "Junior SEO Specialist",

      mid: "Mid-Level SEO Specialist",

      senior: "Senior SEO Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysMid: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تُدار مصادر التعلم والأدوات وأنواع SEO والمفاهيم ومؤشرات الأداء والمعادلات والتطبيقات العملية وأمثلة يوم العمل والمسار الوظيفي من البيانات الموجودة داخل ملف JavaScript.",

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

      crumb: "Marketing & Growth / Search Engine Optimization",

      level: "ROLE PROFILE",

      title: "SEO Specialist",

      arabicTitle: "SEO Specialist",

      intro:
        "A comprehensive professional library covering SEO learning resources, tools, technical concepts, practical projects, and strategies for improving organic search visibility, website traffic, and business growth.",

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
        "An SEO Specialist improves a website’s visibility in organic search results, attracts relevant traffic, and increases conversion opportunities. Responsibilities include keyword research, search intent analysis, content optimization, technical SEO, website architecture, indexing, backlink analysis, user experience, and competitor research. The role also involves using analytics and reporting tools to measure organic performance and develop sustainable growth strategies.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "SEO strategy development and execution",

        "Keyword research and search intent analysis",

        "On-Page SEO optimization",

        "Technical SEO and website architecture",

        "Content SEO and content strategy",

        "Competitor and content gap analysis",

        "Internal and external linking optimization",

        "Backlink analysis and link building",

        "Crawling and indexing optimization",

        "Core Web Vitals and website performance",

        "Schema Markup and structured data",

        "E-commerce SEO",

        "Local and International SEO",

        "Google Search Console and GA4 analytics",

        "Organic performance reporting",

        "Connecting SEO results with leads, sales, and revenue",

        "AI Search and Generative Search optimization",
      ],

      /* Organization */

      organize: "A complete professional library",

      organizeText:
        "The library combines official learning resources, professional tools, SEO types, technical concepts, performance metrics, formulas, practical projects, troubleshooting guides, daily work examples, and career progression. It covers technical, content, and strategic SEO from entry-level execution to advanced management.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore platforms, channels, and communities for learning SEO and following search engine and organic marketing developments.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an SEO Specialist",

      dayIntro:
        "Explore practical examples of SEO responsibilities at different career levels.",

      junior: "Junior SEO Specialist",

      mid: "Mid-Level SEO Specialist",

      senior: "Senior SEO Specialist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysMid: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "Learning resources, tools, SEO types, technical concepts, performance metrics, formulas, practical exercises, daily work examples, and career progression are managed through the data inside this JavaScript file.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * REGISTER PROFILE
   * تسجيل التخصص داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[SEO Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-seo-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[SEO Specialist] Failed to register profile.");

    return;
  }

  console.info("[SEO Specialist] Profile registered successfully.");
})();
