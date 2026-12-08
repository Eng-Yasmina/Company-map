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

    tools: [
      {
        id: "tool-1",
        title: "Google Search Console",
        url: "https://search.google.com/search-console/",
        note: "متابعة ظهور الموقع والنقرات والانطباعات ومتوسط الترتيب والفهرسة.",
      },

      {
        id: "tool-2",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل الزيارات العضوية والتفاعل والتحويلات.",
      },

      {
        id: "tool-3",
        title: "Google Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "اكتشاف الكلمات المفتاحية وتقدير أحجام البحث.",
      },

      {
        id: "tool-4",
        title: "Google Trends",
        url: "https://trends.google.com/",
        note: "تحليل اتجاهات البحث والموسمية والاهتمامات.",
      },

      {
        id: "tool-5",
        title: "Google PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
        note: "قياس أداء الموقع ومؤشرات Core Web Vitals.",
      },

      {
        id: "tool-6",
        title: "Lighthouse",
        url: "https://developer.chrome.com/docs/lighthouse",
        note: "فحص الأداء وإمكانية الوصول وأفضل ممارسات صفحات الويب وSEO.",
      },

      {
        id: "tool-7",
        title: "Screaming Frog SEO Spider",
        url: "https://www.screamingfrog.co.uk/seo-spider/",
        note: "فحص الصفحات والروابط والعناوين والوصف وStatus Codes.",
      },

      {
        id: "tool-8",
        title: "Ahrefs",
        url: "https://ahrefs.com/",
        note: "تحليل الروابط الخلفية والكلمات المفتاحية والمنافسين والفرص العضوية.",
      },

      {
        id: "tool-9",
        title: "Semrush",
        url: "https://www.semrush.com/",
        note: "بحث الكلمات المفتاحية وتحليل المنافسين ومتابعة ترتيب الكلمات.",
      },

      {
        id: "tool-10",
        title: "Moz Pro",
        url: "https://moz.com/products/pro",
        note: "تحليل الكلمات المفتاحية والروابط ومؤشرات الموقع.",
      },

      {
        id: "tool-11",
        title: "Ubersuggest",
        url: "https://neilpatel.com/ubersuggest/",
        note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وأفكار المحتوى.",
      },

      {
        id: "tool-12",
        title: "AnswerThePublic",
        url: "https://answerthepublic.com/",
        note: "اكتشاف أسئلة المستخدمين والموضوعات المرتبطة بالكلمات المفتاحية.",
      },

      {
        id: "tool-13",
        title: "AlsoAsked",
        url: "https://alsoasked.com/",
        note: "تحليل الأسئلة المرتبطة بعمليات البحث وبناء مجموعات المحتوى.",
      },

      {
        id: "tool-14",
        title: "Keyword Tool",
        url: "https://keywordtool.io/",
        note: "استخراج أفكار الكلمات المفتاحية من محركات ومنصات مختلفة.",
      },

      {
        id: "tool-15",
        title: "Rich Results Test",
        url: "https://search.google.com/test/rich-results",
        note: "اختبار البيانات المنظمة المؤهلة لنتائج البحث الغنية.",
      },

      {
        id: "tool-16",
        title: "Schema Markup Validator",
        url: "https://validator.schema.org/",
        note: "التحقق من صحة تركيب Schema Markup.",
      },

      {
        id: "tool-17",
        title: "Bing Webmaster Tools",
        url: "https://www.bing.com/webmasters/",
        note: "تحليل أداء الموقع وفهرسته على محرك Bing.",
      },

      {
        id: "tool-18",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحات وتقارير SEO وربط مصادر البيانات.",
      },

      {
        id: "tool-19",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "تنظيم الكلمات المفتاحية وخطط المحتوى وتحليل البيانات.",
      },

      {
        id: "tool-20",
        title: "WordPress",
        url: "https://wordpress.org/",
        note: "إدارة المحتوى والصفحات وإعدادات تحسين محركات البحث.",
      },

      {
        id: "tool-21",
        title: "Yoast SEO",
        url: "https://yoast.com/",
        note: "مساعدة محرري WordPress في إعدادات SEO الأساسية.",
      },

      {
        id: "tool-22",
        title: "Rank Math",
        url: "https://rankmath.com/",
        note: "إدارة إعدادات SEO وSchema وSitemaps داخل WordPress.",
      },

      {
        id: "tool-23",
        title: "Sitebulb",
        url: "https://sitebulb.com/",
        note: "تحليل المواقع تقنيًا واكتشاف مشكلات الزحف والبنية الداخلية.",
      },

      {
        id: "tool-24",
        title: "GTmetrix",
        url: "https://gtmetrix.com/",
        note: "تحليل سرعة تحميل صفحات الموقع وأدائها.",
      },

      {
        id: "tool-25",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        note: "خدمات CDN والأمان وتحسين توصيل المحتوى.",
      },

      {
        id: "tool-26",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "المساعدة في تجميع الكلمات المفتاحية وتصنيف نية البحث وتحليل البيانات وتخطيط المحتوى ومراجعة الأفكار.",
      },

      {
        id: "tool-27",
        title: "Google Colab",
        url: "https://colab.research.google.com/",
        note: "تحليل بيانات SEO باستخدام Python وتنفيذ عمليات معالجة البيانات.",
      },

      {
        id: "tool-28",
        title: "Google Sheets Apps Script",
        url: "https://developers.google.com/apps-script",
        note: "أتمتة التقارير والمهام المتكررة باستخدام JavaScript.",
      },

      {
        id: "tool-29",
        title: "URL Inspection Tool",
        url: "https://support.google.com/webmasters/answer/9012289",
        note: "فحص حالة فهرسة صفحات محددة داخل Google Search Console.",
      },

      {
        id: "tool-30",
        title: "Robots.txt Tester Documentation",
        url: "https://developers.google.com/search/docs/crawling-indexing/robots/intro",
        note: "فهم قواعد Robots.txt وتأثيرها على الزحف.",
      },
      {
        id: "tool-31",
        title: "Organic Clicks",
        formula: "Total clicks from organic search",
        note: `عدد النقرات القادمة من نتائج البحث المجانية.`,
      },

      {
        id: "tool-32",
        title: "Organic Impressions",
        formula: "Total organic search impressions",
        note: `عدد مرات ظهور الموقع في نتائج البحث.
          formula:Total organic search impressions.
        for example, if a page appears in the search results for multiple queries or multiple times for the same query, each appearance counts as an impression.
        ده معناه لو الصفحة ظهرت في نتائج البحث لأكثر من استعلام أو أكثر من مرة لنفس الاستعلام، كل ظهور بيحسب كـ Impression.
        ده يعتبر مؤشر مهم لقياس مدى انتشار الموقع في نتائج البحث وكمية الظهور اللي بيحصل للصفحات المختلفة.
        ده يعتبر metric مهم جدًا لمتابعة أداء SEO ومعرفة مدى وصول المحتوى للجمهور المستهدف.`,
      },

      {
        id: "tool-33",
        title: "Organic CTR",
        formula: "(Clicks / Impressions) * 100",
        note: `نسبة النقرات إلى مرات الظهور.
          formula:(Clicks / Impressions) * 100.
          for example, if a page has 1000 Impressions and 50 Clicks, then CTR = (50 / 1000) * 100 = 5%.
        ده معناه لو حصل 1000 Impression و50 Click، يبقى CTR = (50 / 1000) * 100 = 5%.
        CTR ده مؤشر مهم جدًا لقياس مدى جاذبية العناوين والأوصاف في نتائج البحث.
        لو CTR منخفض، ده ممكن يكون معناه إن العنوان أو الوصف مش جذاب كفاية أو مش واضح للمستخدمين.
        لازم نتابع CTR لكل صفحة أو لكل استعلام ونقارنها بالمتوسطات الصناعية أو المنافسين عشان نعرف إذا محتاجين تحسينات.
        ده يعتبر metric مهم جدًا لتحسين أداء SEO وزيادة عدد الزيارات العضوية للموقع.`,
      },

      {
        id: "tool-34",
        title: "Average Position",
        formula: "Average search result position",
        note: `متوسط موضع ظهور الموقع للكلمات والاستعلامات في Google.
          formula:Average search result position.
          for example, if a page appears in the search results for multiple queries, each query has a specific position, and the average calculates the mean of those positions.
        ده معناه لو الصفحة ظهرت في نتائج البحث لمجموعة من الاستعلامات، كل استعلام له موضع معين، المتوسط ده بيحسب متوسط المواضع دي.
        لو المتوسط أقل من 10، ده معناه إن الموقع غالبًا بيظهر في الصفحة الأولى لنتائج البحث.
        لو المتوسط أكبر من 10، ده معناه إن الموقع غالبًا بيظهر في الصفحات الثانية أو الثالثة.
        لازم نتابع Average Position لكل صفحة ولكل استعلام ونقارنها بالمتوسطات الصناعية أو المنافسين عشان نعرف إذا محتاجين تحسينات.
        ده يعتبر metric مهم جدًا لتحسين ترتيب الموقع وزيادة الظهور في نتائج البحث.`,
      },

      {
        id: "tool-35",
        title: "Organic Sessions",
        formula: "Sessions from Organic Search",
        note: `عدد جلسات الزيارات القادمة من البحث العضوي.
          formula:Sessions from Organic Search.
          for example, if a user visits a website from organic search results, each visit is counted as an organic session.
        ده معناه عدد المرات اللي المستخدمين دخلوا فيها الموقع من نتائج البحث المجانية.
        لو المستخدم دخل الموقع أكتر من مرة، كل مرة بتحسب كجلسة جديدة.
        لازم نتابع Organic Sessions بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في الزيارات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى جذب الموقع للزوار من محركات البحث.`,
      },

      {
        id: "tool-36",
        title: "Organic Users",
        formula: "Users from Organic Search",
        note: `عدد المستخدمين القادمين من البحث العضوي.
          formula:Users from Organic Search.
          for example, if a user visits a website from organic search results, each visit is counted as an organic user.
        ده معناه عدد المستخدمين اللي دخلوا على الموقع من نتائج البحث المجانية.
        لازم نتابع Organic Users بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في الزيارات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى جذب الموقع للزوار من محركات البحث.`,
      },

      {
        id: "tool-37",
        title: "Organic Conversion Rate",
        formula: "(Organic Conversions / Organic Sessions) * 100",
        note: `نسبة التحويلات الناتجة عن جلسات البحث العضوي.
          formula:(Organic Conversions / Organic Sessions) * 100.
        for example, if a website has 1000 Organic Sessions and 50 Organic Conversions, then Organic Conversion Rate = (50 / 1000) * 100 = 5%.
        ده معناه لو حصل 1000 Organic Sessions و50 Organic Conversions، يبقى Organic Conversion Rate = (50 / 1000) * 100 = 5%.
        لازم نتابع Organic Conversion Rate بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في التحويلات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في تحويل الزوار العضويين لعملاء أو مشتركين.`,
      },

      {
        id: "tool-38",
        title: "Organic Leads",
        formula: "Total qualified organic leads",
        note: `عدد العملاء المحتملين الناتجين عن البحث العضوي.
          formula:Total qualified organic leads.
          for example, if a website has 1000 qualified organic leads, then Total qualified organic leads = 1000.
        ده معناه عدد العملاء المحتملين اللي تم جمعهم من خلال زيارات البحث العضوي.
        لازم نتابع Organic Leads بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في العملاء المحتملين العضويين.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب العملاء المحتملين من محركات البحث.`,
      },

      {
        id: "tool-39",
        title: "Organic Revenue (EGP)",
        formula: "Total attributed organic revenue",
        note: `إجمالي الإيرادات المنسوبة للبحث العضوي بالجنيه المصري.
          formula:Total attributed organic revenue.
        for example, if a website has generated 10000 EGP in revenue from organic search, then Total attributed organic revenue = 10000 EGP.
        ده معناه إجمالي الإيرادات اللي تم الحصول عليها من خلال الزيارات العضوية.
        لازم نتابع Organic Revenue بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في الإيرادات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الإيرادات من محركات البحث.`,
      },

      {
        id: "tool-40",
        title: "SEO ROI",
        formula: "((Organic Revenue - SEO Investment) / SEO Investment) * 100",
        note: `العائد على الاستثمار في SEO.
          formula:((Organic Revenue - SEO Investment) / SEO Investment) * 100.
        for example, if a website has generated 10000 EGP in Organic Revenue and spent 2000 EGP on SEO Investment, then SEO ROI = ((10000 - 2000) / 2000) * 100 = 400%.
        ده معناه العائد الذي حصل عليه الموقع من خلال الاستثمار في SEO.
        لازم نتابع SEO ROI بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في العائد على الاستثمار.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الاستثمار في SEO.`,
      },

      {
        id: "tool-41",
        title: "Cost Per Organic Lead (EGP)",
        formula: "Total SEO Investment / Organic Leads",
        note: `متوسط الاستثمار المحسوب لكل عميل محتمل من SEO.
          formula:Total SEO Investment / Organic Leads.
          for example, if a website has spent 2000 EGP on SEO Investment and generated 100 Organic Leads, then Cost Per Organic Lead = 2000 / 100 = 20 EGP.
        ده معناه متوسط الاستثمار الذي يتم إنفاقه لكل عميل محتمل جُمع من خلال الزيارات العضوية.
        لازم نتابع Cost Per Organic Lead بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في تكلفة جذب العملاء المحتملين العضويين.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الاستثمار في جذب العملاء المحتملين من محركات البحث.`,
      },

      {
        id: "tool-42",
        title: "Organic Traffic Growth",
        formula:
          "((Current Traffic - Previous Traffic) / Previous Traffic) * 100",
        note: `معدل نمو الزيارات العضوية مقارنة بالفترة السابقة.
          formula:((Current Traffic - Previous Traffic) / Previous Traffic) * 100.
        for example, if a website had 1000 Organic Sessions in the previous month and 1500 Organic Sessions in the current month, then Organic Traffic Growth = ((1500 - 1000) / 1000) * 100 = 50%.
        ده معناه لو كان عندنا 1000 زيارة عضوية في الشهر الماضي و1500 زيارة عضوية في الشهر الحالي، يبقى Organic Traffic Growth = ((1500 - 1000) / 1000) * 100 = 50%.
        لازم نتابع Organic Traffic Growth بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في الزيارات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الزيارات العضوية من محركات البحث.`,
      },

      {
        id: "tool-43",
        title: "Organic Traffic Share",
        formula: "(Organic Sessions / Total Sessions) * 100",
        note: `نسبة الزيارات العضوية من إجمالي زيارات الموقع.
          formula:(Organic Sessions / Total Sessions) * 100.
        for example, if a website has 1500 Organic Sessions and 5000 Total Sessions, then Organic Traffic Share = (1500 / 5000) * 100 = 30%.
        ده معناه نسبة الزيارات العضوية من إجمالي زيارات الموقع.
        لازم نتابع Organic Traffic Share بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في الزيارات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الزيارات العضوية من محركات البحث.`,
      },

      {
        id: "tool-44",
        title: "Revenue Per Organic Session",
        formula: "Organic Revenue / Organic Sessions",
        note: `متوسط الإيرادات بالجنيه المصري لكل جلسة عضوية.
          formula:Organic Revenue / Organic Sessions.
        for example, if a website has generated 10000 EGP in Organic Revenue and had 2000 Organic Sessions, then Revenue Per Organic Session = 10000 / 2000 = 5 EGP.
        ده معناه متوسط الإيرادات اللي يتم كسبها من كل جلسة عضوية.
        لازم نتابع Revenue Per Organic Session بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في الإيرادات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الإيرادات من محركات البحث.`,
      },

      {
        id: "tool-45",
        title: "Keyword Ranking Improvement",
        formula: "Previous Position - Current Position",
        note: `مقدار التحسن في ترتيب الكلمة المفتاحية، مع مراعاة أن الرقم الأقل أفضل.
          formula:Previous Position - Current Position.
        for example, if a keyword was ranked 10 in the previous month and is ranked 5 in the current month, then Keyword Ranking Improvement = 10 - 5 = 5.
        ده معناه لو كانت الكلمة المفتاحية في الشهر الماضي في المركز 10 وفي الشهر الحالي في المركز 5، يبقى Keyword Ranking Improvement = 10 - 5 = 5.
        لازم نتابع Keyword Ranking Improvement بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في ترتيب الكلمات المفتاحية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في تحسين ترتيب الكلمات المفتاحية في محركات البحث.`,
      },

      {
        id: "tool-46",
        title: "Indexed Pages",
        formula: "Total indexed eligible URLs",
        note: `عدد صفحات الموقع المفهرسة.
          formula:Total indexed eligible URLs.
          for example, if a website has 1000 eligible pages and 800 of them are indexed by search engines, then Indexed Pages = 800.
        ده معناه عدد الصفحات اللي تم فهرستها بواسطة محركات البحث.
        لازم نتابع Indexed Pages بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في عدد الصفحات المفهرسة.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في تحسين فهرسة الصفحات في محركات البحث.`,
      },

      {
        id: "tool-47",
        title: "Indexation Rate",
        formula: "(Indexed Eligible Pages / Total Eligible Pages) * 100",
        note: `نسبة الصفحات المؤهلة التي تمت فهرستها.
          formula:(Indexed Eligible Pages / Total Eligible Pages) * 100.
        for example, if a website has 1000 eligible pages and 800 of them are indexed by search engines, then Indexation Rate = (800 / 1000) * 100 = 80%.
        ده معناه نسبة الصفحات المؤهلة التي تمت فهرستها من إجمالي الصفحات المؤهلة.
        لازم نتابع Indexation Rate بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في فهرسة الصفحات.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في تحسين فهرسة الصفحات في محركات البحث.`,
      },

      {
        id: "tool-48",
        title: "Backlinks",
        formula: "Total discovered backlinks",
        note: `إجمالي الروابط الخلفية التي ترصدها أداة التحليل.
        formula:Total discovered backlinks.
        for example, if a website has 500 discovered backlinks, then Backlinks = 500.
        ده معناه عدد الروابط الخلفية اللي تم اكتشافها بواسطة أدوات التحليل.
        لازم نتابع Backlinks بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في عدد الروابط الخلفية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الروابط الخلفية من مواقع أخرى.`,
      },

      {
        id: "tool-49",
        title: "Referring Domains",
        formula: "Total unique referring domains",
        note: `عدد النطاقات المختلفة التي تشير إلى الموقع.
        formula:Total unique referring domains.
        for example, if a website has 100 unique referring domains, then Referring Domains = 100.
        ده معناه عدد النطاقات المختلفة اللي تشير إلى الموقع من خلال الروابط الخلفية.
        لازم نتابع Referring Domains بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في عدد النطاقات المرجعية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الروابط الخلفية من نطاقات مختلفة.`,
      },

      {
        id: "tool-50",
        title: "Engagement Rate",
        formula: "(Engaged Sessions / Total Sessions) * 100",
        note: `نسبة الجلسات المتفاعلة وفق تعريف Google Analytics 4.
        formula:(Engaged Sessions / Total Sessions) * 100.
        for example, if a website has 1000 Total Sessions and 600 Engaged Sessions, then Engagement Rate = (600 / 1000) * 100 = 60%.
        ده معناه نسبة الجلسات اللي فيها تفاعل من إجمالي الجلسات.
        لازم نتابع Engagement Rate بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في التفاعل مع الموقع.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب التفاعل من الزوار العضويين.`,
      },

      {
        id: "tool-51",
        title: "Non-Branded Organic Clicks",
        formula: "Organic clicks excluding brand queries",
        note: `النقرات الناتجة عن الكلمات غير المرتبطة باسم العلامة التجارية.
        formula:Organic clicks excluding brand queries.
        for example, if a website has 1000 Organic Clicks and 200 of them are from brand queries, then Non-Branded Organic Clicks = 1000 - 200 = 800.
        ده معناه عدد النقرات اللي جاية من البحث العضوي للكلمات المفتاحية اللي مش مرتبطة باسم الشركة أو العلامة التجارية.
        لازم نتابع Non-Branded Organic Clicks بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في النقرات العضوية غير المرتبطة بالعلامة التجارية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الزوار العضويين من البحث غير المرتبط بالعلامة التجارية.`,
      },

      {
        id: "tool-52",
        title: "Branded Organic Clicks",
        formula: "Organic clicks from brand queries",
        note: `النقرات الناتجة عن البحث باسم الشركة أو العلامة التجارية.
        formula:Organic clicks from brand queries.
        for example, if a website has 1000 Organic Clicks and 200 of them are from brand queries, then Branded Organic Clicks = 200.
        ده معناه عدد النقرات اللي جاية من البحث العضوي باسم الشركة أو العلامة التجارية.
        لازم نتابع Branded Organic Clicks بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في النقرات العضوية المرتبطة بالعلامة التجارية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب الزوار العضويين من البحث المرتبط بالعلامة التجارية.`,
      },

      {
        id: "tool-53",
        title: "Local SEO Actions",
        formula: "Calls + Website Clicks + Direction Requests",
        note: `التفاعلات مع ملف النشاط التجاري المحلي، بحسب البيانات المتاحة.
        formula:Calls + Website Clicks + Direction Requests.
        for example, if a local business profile received 50 Calls, 100 Website Clicks, and 30 Direction Requests, then Local SEO Actions = 50 + 100 + 30 = 180.
        ده معناه عدد التفاعلات اللي حصلت مع ملف النشاط التجاري المحلي على Google، زي المكالمات، والنقرات على الموقع، وطلبات الاتجاهات.
        لازم نتابع Local SEO Actions بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في التفاعلات مع النشاط التجاري المحلي.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية النشاط التجاري المحلي في جذب العملاء المحتملين من البحث المحلي.`,
      },

      {
        id: "tool-54",
        title: "Core Web Vitals",
        formula: "LCP + INP + CLS",
        note: `متابعة مؤشرات تجربة المستخدم الأساسية وفق قياسات Google.
        formula:LCP + INP + CLS.
        for example, if a website has LCP = 2.5s, INP = 100ms, and CLS = 0.1, then Core Web Vitals = LCP + INP + CLS.
        ده معناه متابعة مؤشرات تجربة المستخدم الأساسية زي Largest Contentful Paint (LCP)، وInteraction to Next Paint (INP)، وCumulative Layout Shift (CLS).
        لازم نتابع Core Web Vitals بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في جودة تجربة المستخدم على الموقع.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في تقديم تجربة مستخدم جيدة للزوار العضويين.`,
      },

      {
        id: "tool-55",
        title: "Cost of SEO (EGP)",
        formula: "Content + Technical + Tools + Labor + Other Costs",
        note: `إجمالي تكلفة أنشطة SEO بالجنيه المصري.
        formula:Content + Technical + Tools + Labor + Other Costs.
        for example, if a website spent 1000 EGP on Content, 500 EGP on Technical, 200 EGP on Tools, 300 EGP on Labor, and 100 EGP on Other Costs, then Cost of SEO = 1000 + 500 + 200 + 300 + 100 = 2100 EGP.
        ده معناه إجمالي تكلفة أنشطة SEO بما في ذلك المحتوى، والجوانب التقنية، والأدوات، والعمالة، والتكاليف الأخرى.
        لازم نتابع Cost of SEO بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في تكلفة أنشطة SEO.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الاستثمار في تحسين محركات البحث.`,
      },

      {
        id: "tool-56",
        title: "Organic Sales",
        formula: "Total sales attributed to organic search",
        note: `عدد عمليات البيع المنسوبة إلى البحث العضوي.
        formula:Total sales attributed to organic search.
        for example, if a website generated 10000 EGP in Organic Revenue and had 2000 Organic Sessions, then Revenue Per Organic Session = 10000 / 2000 = 5 EGP.
        ده معناه عدد عمليات البيع اللي مرتبطه بالبحث العضوي.
        لازم نتابع Organic Sales بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في المبيعات العضوية.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في تحويل الزوار العضويين إلى عملاء.`,
      },

      {
        id: "tool-57",
        title: "Organic Lead Growth",
        formula: "((Current Leads - Previous Leads) / Previous Leads) * 100",
        note: `معدل نمو العملاء المحتملين من البحث العضوي.
        formula:((Current Leads - Previous Leads) / Previous Leads) * 100.
        for example, if a website had 100 Organic Leads in the previous month and 150 Organic Leads in the current month, then Organic Lead Growth = ((150 - 100) / 100) * 100 = 50%.
        ده معناه لو كان عندنا 100 عميل محتمل عضوي في الشهر الماضي و150 عميل محتمل عضوي في الشهر الحالي، يبقى Organic Lead Growth = ((150 - 100) / 100) * 100 = 50%.
        لازم نتابع Organic Lead Growth بشكل دوري ونقارنها بالفترات السابقة عشان نعرف إذا فيه نمو أو انخفاض في العملاء المحتملين العضويين.
        ده يعتبر metric مهم جدًا لقياس أداء SEO ومعرفة مدى فعالية الموقع في جذب العملاء المحتملين من محركات البحث.`,
      },
    ],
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

      mid: [
        {
          id: "mid-day-1",
          title: "تحليل أداء الموقع العضوي",
          url: "https://search.google.com/search-console/",
          note: "تحليل الأداء حسب الاستعلامات والصفحات والأجهزة والدول ومقارنة الفترات.",
        },

        {
          id: "mid-day-2",
          title: "تطوير Keyword Strategy",
          url: "https://www.semrush.com/",
          note: "تطوير مجموعات الكلمات المفتاحية وربطها بأهداف الصفحات ورحلة العميل.",
        },

        {
          id: "mid-day-3",
          title: "إدارة Content Strategy",
          url: "https://ahrefs.com/",
          note: "تحديد أولويات الموضوعات وبناء Topic Clusters وتطوير خطة المحتوى.",
        },

        {
          id: "mid-day-4",
          title: "تنفيذ Technical SEO Audit",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "تحليل الزحف والفهرسة والروابط الداخلية وCanonical وRedirects.",
        },

        {
          id: "mid-day-5",
          title: "تحسين Internal Linking",
          url: "https://www.screamingfrog.co.uk/seo-spider/",
          note: "تحديد الصفحات المهمة والصفحات المعزولة وفرص الربط السياقي.",
        },

        {
          id: "mid-day-6",
          title: "تحليل Backlink Profile",
          url: "https://ahrefs.com/",
          note: "متابعة النطاقات المرجعية والروابط المكتسبة والمفقودة وفرص العلاقات الرقمية.",
        },

        {
          id: "mid-day-7",
          title: "مراجعة Core Web Vitals",
          url: "https://pagespeed.web.dev/",
          note: "تحليل مؤشرات الأداء وتجربة المستخدم والتنسيق مع فريق التطوير.",
        },

        {
          id: "mid-day-8",
          title: "تحليل المنافسين والفجوات",
          url: "https://www.semrush.com/",
          note: "اكتشاف فرص الكلمات والموضوعات والصفحات غير المغطاة.",
        },

        {
          id: "mid-day-9",
          title: "تحليل التحويلات العضوية",
          url: "https://analytics.google.com/",
          note: "مراجعة أداء الزيارات العضوية من حيث العملاء المحتملين والمبيعات والإيرادات.",
        },

        {
          id: "mid-day-10",
          title: "إعداد تقارير الأداء",
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير توضح تقدم الأهداف والمشكلات والأولويات وخطة العمل.",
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
