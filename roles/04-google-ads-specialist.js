(() => {
  "use strict";

  /*
   * =========================================================
   * GOOGLE ADS SPECIALIST — ROLE PROFILE
   * =========================================================
   *
   * 1. بيانات التخصص.
   * 2. مصادر التعلم الرسمية.
   * 3. الأدوات والمنصات.
   * 4. المفاهيم الفنية.
   * 5. مؤشرات الأداء والمعادلات.
   * 6. التطبيقات العملية.
   * 7. المشاكل والحلول.
   * 8. يوم العمل Junior / Mid / Senior.
   * 9. المهارات والمسار الوظيفي.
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
     * ===================================================== */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Google Skillshop",
        url: "https://skillshop.withgoogle.com/",
        note: "المصدر الرسمي للتعلم والحصول على شهادات Google Ads وGoogle Analytics.",
      },

      {
        id: "knowledge-2",
        title: "Google Ads Help Center",
        url: "https://support.google.com/google-ads/",
        note: "التوثيق الرسمي لإعداد الحملات وإدارة الحسابات وحل المشكلات.",
      },

      {
        id: "knowledge-3",
        title: "Google Ads Policies",
        url: "https://support.google.com/adspolicy/",
        note: "سياسات الإعلانات والمنتجات والخدمات والمحتوى المسموح به.",
      },

      {
        id: "knowledge-4",
        title: "Google Ads API",
        url: "https://developers.google.com/google-ads/api",
        note: "التوثيق البرمجي لإدارة الحملات والتقارير والبيانات الإعلانية.",
      },

      {
        id: "knowledge-5",
        title: "Google Ads Scripts",
        url: "https://developers.google.com/google-ads/scripts",
        note: "أتمتة المهام الإعلانية وإعداد التقارير وإدارة الحسابات باستخدام JavaScript.",
      },

      {
        id: "knowledge-6",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل سلوك المستخدم ومصادر الزيارات والتحويلات.",
      },

      {
        id: "knowledge-7",
        title: "Google Analytics Help",
        url: "https://support.google.com/analytics/",
        note: "مراجع إعداد GA4 وقياس الأحداث والتحويلات والتقارير.",
      },

      {
        id: "knowledge-8",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع وإعداد أحداث التحويل.",
      },

      {
        id: "knowledge-9",
        title: "Google Merchant Center",
        url: "https://merchants.google.com/",
        note: "إدارة بيانات المنتجات وموجز المنتجات ومتطلبات عرضها على Google.",
      },

      {
        id: "knowledge-10",
        title: "Google Search Central",
        url: "https://developers.google.com/search",
        note: "فهم محركات البحث والفهرسة وتحسين المواقع ونتائج البحث العضوية.",
      },

      {
        id: "knowledge-11",
        title: "Think with Google",
        url: "https://www.thinkwithgoogle.com/",
        note: "أبحاث سلوك المستهلك واتجاهات البحث والتسويق الرقمي.",
      },

      {
        id: "knowledge-12",
        title: "Google Ads Transparency Center",
        url: "https://adstransparency.google.com/",
        note: "الاطلاع على الإعلانات التي يعرضها المعلنون عبر خدمات Google.",
      },

      {
        id: "knowledge-13",
        title: "Google Ads Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "بحث الكلمات المفتاحية وتقدير أحجام البحث وتوقعات الحملات.",
      },

      {
        id: "knowledge-14",
        title: "Google Ads Optimization Score",
        url: "https://support.google.com/google-ads/answer/9061546",
        note: "فهم توصيات التحسين ودرجة التحسين داخل الحساب.",
      },

      {
        id: "knowledge-15",
        title: "Google Ads Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "إعداد وتتبع التحويلات وقياس النتائج الإعلانية.",
      },

      {
        id: "knowledge-16",
        title: "Google Ads Measurement",
        url: "https://support.google.com/google-ads/topic/3122885",
        note: "مراجع القياس والإسناد والتحويلات وتحليل الأداء.",
      },

      {
        id: "knowledge-17",
        title: "Google Ads YouTube Advertising",
        url: "https://ads.google.com/home/campaigns/video-ads/",
        note: "تعلم إعلانات الفيديو وYouTube واستراتيجيات الوصول والتفاعل.",
      },

      {
        id: "knowledge-18",
        title: "Google Ads Performance Max",
        url: "https://support.google.com/google-ads/answer/10724817",
        note: "التعرف على حملات Performance Max واستخدام الأصول وإشارات الجمهور.",
      },

      {
        id: "knowledge-19",
        title: "Google Ads Search Campaigns",
        url: "https://support.google.com/google-ads/answer/9510373",
        note: "إعداد حملات البحث وفهم الكلمات المفتاحية والإعلانات.",
      },

      {
        id: "knowledge-20",
        title: "Google Ads Display Campaigns",
        url: "https://support.google.com/google-ads/answer/2404190",
        note: "التعرف على إعلانات الشبكة الإعلانية والاستهداف والمواد الإبداعية.",
      },
    ],

    /* =======================================================
     * TOOLS
     * ===================================================== */

    tools: [
      {
        id: "tool-1",
        title: "Google Ads",
        url: "https://ads.google.com/",
        note: "إنشاء وإدارة وتحسين الحملات الإعلانية على Google.",
      },

      {
        id: "tool-2",
        title: "Google Ads Editor",
        url: "https://ads.google.com/home/tools/ads-editor/",
        note: "إدارة الحملات بشكل جماعي وتعديل الحسابات دون العمل على كل عنصر منفردًا.",
      },

      {
        id: "tool-3",
        title: "Google Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "اكتشاف الكلمات المفتاحية وتحليل حجم البحث وتقدير التكلفة.",
      },

      {
        id: "tool-4",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل الزيارات والتحويلات وسلوك المستخدم.",
      },

      {
        id: "tool-5",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة Tags وTriggers وVariables وتتبع الأحداث.",
      },

      {
        id: "tool-6",
        title: "Google Merchant Center",
        url: "https://merchants.google.com/",
        note: "إدارة بيانات المنتجات وربطها بحملات Shopping.",
      },

      {
        id: "tool-7",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء تقارير ولوحات أداء الحملات الإعلانية.",
      },

      {
        id: "tool-8",
        title: "Google Search Console",
        url: "https://search.google.com/search-console/",
        note: "تحليل ظهور الموقع في البحث العضوي ومقارنة الأداء المدفوع بالعضوي.",
      },

      {
        id: "tool-9",
        title: "Google Trends",
        url: "https://trends.google.com/",
        note: "تحليل اتجاهات البحث والاهتمام بالموضوعات والمنتجات.",
      },

      {
        id: "tool-10",
        title: "Google Ads Transparency Center",
        url: "https://adstransparency.google.com/",
        note: "البحث عن الإعلانات ومراجعة الأنشطة الإعلانية للمعلنين.",
      },

      {
        id: "tool-11",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "تنظيم بيانات الحملات وتحليل الكلمات المفتاحية وإعداد التقارير.",
      },

      {
        id: "tool-12",
        title: "Microsoft Excel",
        url: "https://www.microsoft.com/microsoft-365/excel",
        note: "تحليل البيانات وإعداد الجداول والتقارير المتقدمة.",
      },

      {
        id: "tool-13",
        title: "Semrush",
        url: "https://www.semrush.com/",
        note: "تحليل الكلمات المفتاحية والمنافسين وفرص البحث.",
      },

      {
        id: "tool-14",
        title: "Ahrefs",
        url: "https://ahrefs.com/",
        note: "تحليل الكلمات المفتاحية والمنافسين والبحث العضوي.",
      },

      {
        id: "tool-15",
        title: "Google PageSpeed Insights",
        url: "https://pagespeed.web.dev/",
        note: "قياس سرعة الموقع وتجربة المستخدم والأداء التقني.",
      },

      {
        id: "tool-16",
        title: "Hotjar",
        url: "https://www.hotjar.com/",
        note: "تحليل سلوك المستخدم داخل صفحات الهبوط.",
      },

      {
        id: "tool-17",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "إنشاء المواد البصرية للإعلانات والصور التسويقية.",
      },

      {
        id: "tool-18",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "المساعدة في تحليل الكلمات المفتاحية وكتابة الإعلانات والأفكار والتقارير.",
      },

      {
        id: "tool-19",
        title: "Google Ads Scripts",
        url: "https://developers.google.com/google-ads/scripts",
        note: "أتمتة مهام إدارة الحملات وإنشاء تنبيهات وتقارير مخصصة.",
      },

      {
        id: "tool-20",
        title: "Google Ads API",
        url: "https://developers.google.com/google-ads/api",
        note: "استخراج البيانات وإدارة الحسابات الإعلانية برمجيًا.",
      },
    ],
    /* =======================================================
     * PRACTICAL PROJECTS
     * ===================================================== */

    practice: [
      {
        id: "practice-1",
        title: "Google Ads Account Setup",
        url: "https://ads.google.com/",
        note: "إنشاء وتجهيز حساب Google Ads وفهم إعدادات الحساب والفوترة والصلاحيات.",
      },

      {
        id: "practice-2",
        title: "Search Campaign Setup",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء حملة Search تشمل الهدف والميزانية والموقع الجغرافي والمجموعات الإعلانية.",
      },

      {
        id: "practice-3",
        title: "Keyword Research Project",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "إعداد قائمة كلمات مفتاحية وتحليل حجم البحث والمنافسة والتكلفة المتوقعة.",
      },

      {
        id: "practice-4",
        title: "Search Intent Classification",
        url: "https://trends.google.com/",
        note: "تصنيف الكلمات إلى معلوماتية وتجارية وشرائية وتحديد الكلمات الأكثر ملاءمة للحملة.",
      },

      {
        id: "practice-5",
        title: "Negative Keywords List",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء قوائم كلمات سلبية لتقليل الظهور في عمليات البحث غير المناسبة.",
      },

      {
        id: "practice-6",
        title: "Responsive Search Ads",
        url: "https://support.google.com/google-ads/",
        note: "كتابة العناوين والأوصاف الإعلانية وتجهيز أصول متنوعة متوافقة مع نية البحث.",
      },

      {
        id: "practice-7",
        title: "Google Display Campaign",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء حملة Display وتجهيز الصور والرسائل وتحديد الجمهور والمواضع.",
      },

      {
        id: "practice-8",
        title: "Performance Max Campaign",
        url: "https://support.google.com/google-ads/answer/10724817",
        note: "إنشاء حملة Performance Max وتجهيز Asset Groups والأصول وإشارات الجمهور.",
      },

      {
        id: "practice-9",
        title: "Google Shopping Campaign",
        url: "https://merchants.google.com/",
        note: "ربط Merchant Center وتجهيز بيانات المنتجات وإنشاء حملة Shopping.",
      },

      {
        id: "practice-10",
        title: "YouTube Video Campaign",
        url: "https://ads.google.com/home/campaigns/video-ads/",
        note: "إعداد حملة فيديو وتحديد هدف المشاهدة أو الوصول أو الإجراء المطلوب.",
      },

      {
        id: "practice-11",
        title: "Demand Gen Campaign",
        url: "https://support.google.com/google-ads/",
        note: "إعداد حملة Demand Gen باستخدام الصور والفيديوهات والأصول المناسبة.",
      },

      {
        id: "practice-12",
        title: "Google Ads Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "إعداد قياس تحويلات الشراء وإرسال النماذج والاتصالات.",
      },

      {
        id: "practice-13",
        title: "GA4 and Google Ads Integration",
        url: "https://support.google.com/analytics/",
        note: "ربط Google Ads بـ GA4 وفهم مشاركة بيانات التحويلات والجماهير.",
      },

      {
        id: "practice-14",
        title: "Google Tag Manager Implementation",
        url: "https://tagmanager.google.com/",
        note: "تنفيذ Tags وTriggers وVariables لاختبار أحداث الموقع.",
      },

      {
        id: "practice-15",
        title: "Landing Page Audit",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة صفحة الهبوط وتجربة المستخدم ومدى تطابقها مع الإعلان.",
      },

      {
        id: "practice-16",
        title: "Competitor Analysis",
        url: "https://adstransparency.google.com/",
        note: "تحليل الإعلانات المتاحة للمنافسين ودراسة الرسائل والعروض.",
      },

      {
        id: "practice-17",
        title: "Auction Insights Analysis",
        url: "https://support.google.com/google-ads/",
        note: "تحليل المنافسة ونسب الظهور والتداخل مع المعلنين الآخرين.",
      },

      {
        id: "practice-18",
        title: "Bidding Strategy Experiment",
        url: "https://support.google.com/google-ads/",
        note: "مقارنة استراتيجيات المزايدة المناسبة باستخدام تجربة منظمة.",
      },

      {
        id: "practice-19",
        title: "Google Ads Reporting Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحة تقارير تشمل التكلفة والنقرات والتحويلات وCPA وROAS.",
      },

      {
        id: "practice-20",
        title: "E-commerce Performance Analysis",
        url: "https://analytics.google.com/",
        note: "تحليل المبيعات ومتوسط قيمة الطلب وقيمة التحويلات وربحية الحملات.",
      },

      {
        id: "practice-21",
        title: "Lead Generation Campaign",
        url: "https://ads.google.com/",
        note: "إنشاء حملة لجمع العملاء المحتملين وقياس جودة العملاء ونتائج المبيعات.",
      },

      {
        id: "practice-22",
        title: "Google Ads Editor Practice",
        url: "https://ads.google.com/home/tools/ads-editor/",
        note: "تنفيذ تعديلات جماعية على الحملات والكلمات المفتاحية والإعلانات.",
      },

      {
        id: "practice-23",
        title: "Google Ads Scripts Automation",
        url: "https://developers.google.com/google-ads/scripts",
        note: "إنشاء مشروع أتمتة تجريبي لإعداد تقارير ومراقبة مؤشرات الأداء.",
      },

      {
        id: "practice-24",
        title: "Offline Conversion Tracking",
        url: "https://support.google.com/google-ads/",
        note: "تصميم عملية لربط العملاء المحتملين بنتائج البيع الفعلية خارج الموقع.",
      },
    ],

    /* =======================================================
     * TROUBLESHOOTING
     * ===================================================== */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "ارتفاع Average CPC",
        url: "https://support.google.com/google-ads/",
        note: "تحليل المنافسة والكلمات المفتاحية والمزايدة وملاءمة الإعلان وجودة صفحة الهبوط.",
      },

      {
        id: "troubleshooting-2",
        title: "انخفاض CTR",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة نية البحث والعناوين والأوصاف والأصول الإعلانية ومدى صلة الإعلان بالكلمة.",
      },

      {
        id: "troubleshooting-3",
        title: "ارتفاع CPA",
        url: "https://analytics.google.com/",
        note: "تحليل تكلفة النقر ومعدل التحويل وجودة الزيارات والعرض وصفحة الهبوط.",
      },

      {
        id: "troubleshooting-4",
        title: "انخفاض ROAS",
        url: "https://analytics.google.com/",
        note: "مراجعة قيمة المبيعات ومتوسط قيمة الطلب وتكلفة الإعلان والهوامش والمرتجعات.",
      },

      {
        id: "troubleshooting-5",
        title: "الحملة لا تحصل على Impressions",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة حالة الحملة والكلمات المفتاحية وأهلية الإعلانات والميزانية والمزايدة والسياسات.",
      },

      {
        id: "troubleshooting-6",
        title: "انخفاض Search Impression Share",
        url: "https://support.google.com/google-ads/",
        note: "تحليل فرص الظهور المفقودة بسبب الميزانية أو ترتيب الإعلان.",
      },

      {
        id: "troubleshooting-7",
        title: "استنفاد الميزانية بسرعة",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة توزيع الميزانية والإنفاق اليومي واستراتيجية المزايدة وحجم الطلب.",
      },

      {
        id: "troubleshooting-8",
        title: "ضعف جودة الكلمات المفتاحية",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "مراجعة Search Terms وتحسين الكلمات وإضافة الكلمات السلبية.",
      },

      {
        id: "troubleshooting-9",
        title: "ضعف Quality Score",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة Expected CTR وAd Relevance وLanding Page Experience.",
      },

      {
        id: "troubleshooting-10",
        title: "مشكلات Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "فحص إعدادات التحويلات والأكواد ومصادر البيانات ووسوم التتبع.",
      },

      {
        id: "troubleshooting-11",
        title: "اختلاف بيانات Google Ads وGA4",
        url: "https://support.google.com/analytics/",
        note: "مراجعة Attribution وConversion Definitions وTime Zones وTracking Settings.",
      },

      {
        id: "troubleshooting-12",
        title: "رفض الإعلانات Disapproved Ads",
        url: "https://support.google.com/adspolicy/",
        note: "مراجعة السياسات والمحتوى والروابط وصفحات الهبوط وتقديم طلب مراجعة عند الحاجة.",
      },

      {
        id: "troubleshooting-13",
        title: "مشكلات Merchant Center",
        url: "https://merchants.google.com/",
        note: "مراجعة أخطاء المنتجات والأسعار والتوافر والصور وسياسات بيانات المنتجات.",
      },

      {
        id: "troubleshooting-14",
        title: "ضعف نتائج Performance Max",
        url: "https://support.google.com/google-ads/answer/10724817",
        note: "مراجعة أهداف التحويل والأصول وجودة بيانات المنتجات وقيمة التحويلات.",
      },

      {
        id: "troubleshooting-15",
        title: "ضعف جودة العملاء المحتملين",
        url: "https://analytics.google.com/",
        note: "تحليل كلمات البحث والصفحات والنماذج وربط التحويلات بجودة العملاء والمبيعات.",
      },

      {
        id: "troubleshooting-16",
        title: "انخفاض معدل التحويل",
        url: "https://www.hotjar.com/",
        note: "تحليل تجربة المستخدم وسرعة الموقع وتطابق الصفحة مع الإعلان.",
      },

      {
        id: "troubleshooting-17",
        title: "ضعف أداء إعلانات الفيديو",
        url: "https://ads.google.com/home/campaigns/video-ads/",
        note: "مراجعة بداية الفيديو والرسالة والجمهور ومدة الفيديو ومؤشرات المشاهدة.",
      },

      {
        id: "troubleshooting-18",
        title: "تذبذب أداء الحملات",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة التغيرات في الطلب والمنافسة والمزايدة والميزانية والتحويلات الموسمية.",
      },

      {
        id: "troubleshooting-19",
        title: "عدم تسجيل المبيعات الفعلية",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة عملية الشراء وأحداث التحويل وربط النظام التجاري بمصادر البيانات.",
      },

      {
        id: "troubleshooting-20",
        title: "إنفاق إعلاني بدون ربح",
        url: "https://analytics.google.com/",
        note: "مراجعة هامش الربح وتكاليف المنتج والشحن والضرائب والخصومات والمرتجعات.",
      },
    ],
    /* =======================================================
     * A DAY IN THE ROLE
     * ===================================================== */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة الحسابات والحملات",
          url: "https://ads.google.com/",
          note: "مراجعة حالة الحملات والميزانيات والإنفاق والنقرات والتحويلات.",
        },

        {
          id: "junior-day-2",
          title: "بحث الكلمات المفتاحية",
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "البحث عن الكلمات المفتاحية وتحليل حجم البحث وتحديد الكلمات المناسبة.",
        },

        {
          id: "junior-day-3",
          title: "مراجعة Search Terms",
          url: "https://support.google.com/google-ads/",
          note: "تحليل عبارات البحث الفعلية واكتشاف الكلمات غير المناسبة.",
        },

        {
          id: "junior-day-4",
          title: "إعداد الإعلانات",
          url: "https://ads.google.com/",
          note: "كتابة العناوين والأوصاف وتجهيز الأصول الإعلانية.",
        },

        {
          id: "junior-day-5",
          title: "متابعة مؤشرات الأداء",
          url: "https://ads.google.com/",
          note: "مراجعة CTR وCPC وCPA وConversions وROAS.",
        },

        {
          id: "junior-day-6",
          title: "مراجعة التحويلات",
          url: "https://tagmanager.google.com/",
          note: "التأكد من تسجيل أحداث التحويلات ومراجعة إعدادات التتبع.",
        },

        {
          id: "junior-day-7",
          title: "إعداد التقارير",
          url: "https://sheets.google.com/",
          note: "تجميع بيانات الحملات وتوثيق النتائج والتغيرات اليومية.",
        },

        {
          id: "junior-day-8",
          title: "متابعة بيانات المنتجات",
          url: "https://merchants.google.com/",
          note: "مراجعة المنتجات المرفوضة وأخطاء البيانات في Merchant Center.",
        },
      ],

      mid: [
        {
          id: "mid-day-1",
          title: "تحليل أداء الحملات",
          url: "https://ads.google.com/",
          note: "تحليل نتائج Search وDisplay وPerformance Max وتحديد فرص التحسين.",
        },

        {
          id: "mid-day-2",
          title: "تحسين استراتيجية الكلمات المفتاحية",
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "تطوير مجموعات الكلمات وتحليل نية البحث وإدارة الكلمات السلبية.",
        },

        {
          id: "mid-day-3",
          title: "إدارة استراتيجيات المزايدة",
          url: "https://support.google.com/google-ads/",
          note: "تقييم Manual CPC وMaximize Conversions وTarget CPA وTarget ROAS حسب الهدف.",
        },

        {
          id: "mid-day-4",
          title: "تحليل المنافسين",
          url: "https://adstransparency.google.com/",
          note: "متابعة الرسائل الإعلانية والعروض واستراتيجيات المنافسين.",
        },

        {
          id: "mid-day-5",
          title: "تحسين صفحات الهبوط",
          url: "https://pagespeed.web.dev/",
          note: "مراجعة سرعة الصفحات وتجربة المستخدم ومعدل التحويل.",
        },

        {
          id: "mid-day-6",
          title: "مراجعة إعدادات القياس",
          url: "https://analytics.google.com/",
          note: "مراجعة GA4 وGoogle Ads Conversion Tracking وGoogle Tag Manager.",
        },

        {
          id: "mid-day-7",
          title: "إدارة اختبارات الحملات",
          url: "https://support.google.com/google-ads/",
          note: "اختبار الإعلانات والمزايدات واستراتيجيات الحملات.",
        },

        {
          id: "mid-day-8",
          title: "إعداد تقارير الأداء",
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير تشمل الإنفاق والتحويلات والتكلفة والعائد.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تطوير استراتيجية Google Ads",
          url: "https://skillshop.withgoogle.com/",
          note: "تحديد أهداف النمو والقنوات والحملات والجمهور والميزانيات.",
        },

        {
          id: "senior-day-2",
          title: "التخطيط للميزانية الإعلانية",
          url: "https://ads.google.com/",
          note: "توزيع الميزانية حسب فرص النمو والربحية وأولويات النشاط التجاري.",
        },

        {
          id: "senior-day-3",
          title: "تحليل أداء الحساب بالكامل",
          url: "https://lookerstudio.google.com/",
          note: "مقارنة الحملات والقنوات ومؤشرات CAC وROAS وCPA وConversion Value.",
        },

        {
          id: "senior-day-4",
          title: "تطوير استراتيجية المزايدة",
          url: "https://support.google.com/google-ads/",
          note: "اختيار وتقييم استراتيجيات المزايدة وتحديد أهداف التحسين.",
        },

        {
          id: "senior-day-5",
          title: "إدارة استراتيجية الكلمات المفتاحية",
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "تحديد فرص البحث وتطوير هيكل الحساب وتوزيع الكلمات حسب نية العميل.",
        },

        {
          id: "senior-day-6",
          title: "مراجعة جودة القياس والتحويلات",
          url: "https://tagmanager.google.com/",
          note: "التأكد من سلامة بيانات التحويلات والإسناد والتكامل مع الأنظمة الأخرى.",
        },

        {
          id: "senior-day-7",
          title: "إدارة استراتيجية التجارة الإلكترونية",
          url: "https://merchants.google.com/",
          note: "تطوير استراتيجية Shopping وPerformance Max وتحليل ربحية المنتجات.",
        },

        {
          id: "senior-day-8",
          title: "اجتماع الإدارة وفريق المبيعات",
          url: "https://analytics.google.com/",
          note: "ربط النتائج الإعلانية بأهداف المبيعات والإيرادات والعملاء الفعليين.",
        },

        {
          id: "senior-day-9",
          title: "تطوير الأتمتة والتقارير",
          url: "https://developers.google.com/google-ads/scripts",
          note: "تطوير أنظمة التقارير والتنبيهات وأتمتة مهام إدارة الحسابات.",
        },

        {
          id: "senior-day-10",
          title: "إدارة الفريق وتطوير الأداء",
          url: "https://skillshop.withgoogle.com/",
          note: "تطوير مهارات الفريق ومراجعة جودة العمل ووضع معايير الأداء.",
        },
      ],
    },

    /* =======================================================
     * ROLE SKILLS
     * ===================================================== */

    skills: [
      "Google Ads Management",
      "Search Engine Marketing (SEM)",
      "Paid Search Advertising",
      "Campaign Strategy",
      "Google Search Campaigns",
      "Display Advertising",
      "Performance Max",
      "Google Shopping Ads",
      "YouTube Advertising",
      "Demand Gen Campaigns",
      "App Campaigns",
      "Keyword Research",
      "Search Intent Analysis",
      "Keyword Match Types",
      "Negative Keywords",
      "Search Terms Analysis",
      "Responsive Search Ads",
      "Ad Copywriting",
      "Ad Assets Optimization",
      "Quality Score Analysis",
      "Ad Rank Optimization",
      "Smart Bidding",
      "Budget Optimization",
      "Conversion Tracking",
      "Google Analytics 4",
      "Google Tag Manager",
      "Google Merchant Center",
      "Enhanced Conversions",
      "Offline Conversion Tracking",
      "Attribution Analysis",
      "Landing Page Optimization",
      "Conversion Rate Optimization",
      "E-commerce Advertising",
      "Lead Generation",
      "ROAS Optimization",
      "Performance Reporting",
      "Looker Studio",
      "Google Ads Editor",
      "Google Ads Scripts",
      "Google Ads API",
      "Data Analysis",
      "Marketing Automation",
      "Competitor Analysis",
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

      crumb: "التسويق والنمو / إعلانات محركات البحث",

      level: "الدور الوظيفي",

      title: "Google Ads Specialist",

      arabicTitle: "أخصائي إعلانات Google",

      intro:
        "ملف مهني متكامل لفهم وإدارة إعلانات Google، يشمل Search وDisplay وShopping وYouTube وPerformance Max، وبحث الكلمات المفتاحية وإدارة المزايدات وقياس التحويلات وتحليل الأداء وتحسين العائد الإعلاني.",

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
        "يخطط وينشئ ويدير ويحسن الحملات الإعلانية على منصات Google بهدف جذب العملاء المحتملين وتحقيق المبيعات وزيادة الزيارات والتحويلات. يتولى البحث عن الكلمات المفتاحية وتحليل نية البحث وكتابة الإعلانات وإدارة الميزانيات واستراتيجيات المزايدة وتتبع التحويلات وتحليل النتائج بهدف تحسين كفاءة الإنفاق وتحقيق أهداف النشاط التجاري.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "إعداد وإدارة حملات Google Ads بمختلف أنواعها",

        "البحث عن الكلمات المفتاحية وتحليل نية البحث",

        "إنشاء وتحسين إعلانات Search وDisplay وYouTube",

        "إدارة حملات Performance Max وShopping",

        "إدارة الميزانيات واستراتيجيات المزايدة",

        "تحليل جودة الإعلانات وQuality Score",

        "إعداد Conversion Tracking وGoogle Tag Manager",

        "تحليل الأداء باستخدام Google Analytics 4",

        "تحسين صفحات الهبوط ومعدلات التحويل",

        "قياس CPA وROAS وCTR وCPC وConversion Rate",

        "إعداد التقارير ولوحات متابعة الأداء",

        "ربط نتائج الحملات بالمبيعات والربحية والنمو",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تجمع المكتبة بين المصادر الرسمية والمعرفة الفنية وأنواع الحملات والأدوات ومؤشرات الأداء والمعادلات والتطبيقات العملية والمشكلات الشائعة وأمثلة يوم العمل والمسار الوظيفي. تم تصميمها لتغطي المهارات المطلوبة من المستوى المبتدئ حتى الإدارة المتقدمة لحملات Google Ads.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تُعرض المنصات والقنوات والمجتمعات كمصادر مستقلة لتعلم Google Ads ومتابعة تحديثات الإعلانات الرقمية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Google Ads Specialist",

      dayIntro:
        "شاهدي أمثلة عملية لمهام أخصائي إعلانات Google حسب المستوى الوظيفي.",

      junior: "Junior Google Ads Specialist",

      mid: "Mid-Level Google Ads Specialist",

      senior: "Senior Google Ads Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysMid: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تُدار مصادر التعلم والأدوات وأنواع الحملات والمفاهيم ومؤشرات الأداء والمعادلات والتطبيقات العملية وأمثلة يوم العمل من البيانات الموجودة داخل ملف JavaScript.",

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

      crumb: "Marketing & Growth / Search Advertising",

      level: "ROLE PROFILE",

      title: "Google Ads Specialist",

      arabicTitle: "Google Ads Specialist",

      intro:
        "A comprehensive professional library covering Google Ads campaign management, Search, Display, Shopping, YouTube, Performance Max, keyword research, bidding strategies, conversion tracking, analytics, and performance optimization.",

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
        "Plans, creates, manages, and optimizes advertising campaigns across Google platforms to generate qualified leads, drive sales, increase website traffic, and achieve measurable business outcomes. Responsibilities include keyword research, search intent analysis, ad copywriting, budget management, bidding strategies, conversion tracking, and performance analysis.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Google Ads campaign setup and management",

        "Keyword research and search intent analysis",

        "Search, Display, and YouTube advertising",

        "Performance Max and Shopping campaigns",

        "Budget management and bidding strategies",

        "Ad quality and Quality Score analysis",

        "Conversion tracking and Google Tag Manager",

        "Performance analysis using Google Analytics 4",

        "Landing page and conversion rate optimization",

        "CPA, ROAS, CTR, CPC, and Conversion Rate analysis",

        "Performance reporting and dashboards",

        "Connecting advertising performance with sales and profitability",
      ],

      /* Organization */

      organize: "A complete professional library",

      organizeText:
        "The library combines official learning resources, technical knowledge, campaign types, tools, performance metrics, formulas, practical projects, troubleshooting, daily work examples, and career progression. It is designed to cover the skills required from entry-level campaign execution to advanced Google Ads management.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore platforms, channels, and communities for learning Google Ads and following digital advertising developments.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Google Ads Specialist",

      dayIntro:
        "Explore practical examples of Google advertising responsibilities at different career levels.",

      junior: "Junior Google Ads Specialist",

      mid: "Mid-Level Google Ads Specialist",

      senior: "Senior Google Ads Specialist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysMid: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "Learning resources, tools, campaign types, concepts, performance metrics, formulas, practical exercises, and daily work examples are managed through the data inside this JavaScript file.",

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
      "[Google Ads Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-google-ads-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Google Ads Specialist] Failed to register profile.");

    return;
  }

  console.info("[Google Ads Specialist] Profile registered successfully.");
})();
