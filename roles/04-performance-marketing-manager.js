(() => {
  "use strict";

  /* =========================================================
   * 1. Performance Marketing Manager DATA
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
          title: "Google Ads",
          url: "https://www.youtube.com/@GoogleAds",
          note: "مصدر رسمي لتعلم استراتيجيات Google Ads وإدارة الحملات وتحسين الأداء الإعلاني.",
        },
        {
          id: "source-yt-2",
          title: "Meta for Business",
          url: "https://www.youtube.com/@MetaforBusiness",
          note: "شروحات وأخبار Meta Ads وإدارة الحملات الإعلانية على Facebook وInstagram.",
        },
        {
          id: "source-yt-3",
          title: "MeasureSchool",
          url: "https://www.youtube.com/@MeasureSchool",
          note: "تعلم Tracking وGoogle Tag Manager وGA4 وConversion Measurement.",
        },
        {
          id: "source-yt-4",
          title: "Surfside PPC",
          url: "https://www.youtube.com/@SurfsidePPC",
          note: "شروحات عملية في Google Ads وMeta Ads وYouTube Ads وإدارة الحملات المدفوعة.",
        },
        {
          id: "source-yt-5",
          title: "Solutions 8",
          url: "https://www.youtube.com/@Solutions8",
          note: "استراتيجيات متقدمة لإدارة Google Ads وتحسين ROAS وأداء الحملات.",
        },
        {
          id: "source-yt-6",
          title: "Common Thread Collective",
          url: "https://www.youtube.com/@CommonThreadCo",
          note: "محتوى متخصص في نمو التجارة الإلكترونية وتحليل الأداء الإعلاني والربحية.",
        },
        {
          id: "source-yt-7",
          title: "MeasureMinds",
          url: "https://www.youtube.com/@MeasureMinds",
          note: "محتوى عن التحليلات الرقمية وMarketing Attribution وقياس الأداء.",
        },
        {
          id: "source-yt-8",
          title: "Neil Patel",
          url: "https://www.youtube.com/@neilpatel",
          note: "استراتيجيات التسويق الرقمي والنمو وتحليل الحملات واكتساب العملاء.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Meta for Business",
          url: "https://www.facebook.com/MetaforBusiness/",
          note: "متابعة تحديثات Meta الإعلانية وأدوات الحملات وقياس النتائج.",
        },
        {
          id: "source-fb-2",
          title: "Google Ads",
          url: "https://www.facebook.com/GoogleAds/",
          note: "أخبار وتحديثات Google Ads والمنتجات الإعلانية.",
        },
        {
          id: "source-fb-3",
          title: "MeasureSchool",
          url: "https://www.facebook.com/MeasureSchool/",
          note: "محتوى متخصص في Digital Analytics وTracking.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Meta for Business",
          url: "https://www.instagram.com/metaforbusiness/",
          note: "متابعة تحديثات وأخبار التسويق والإعلانات على منصات Meta.",
        },
        {
          id: "source-ig-2",
          title: "Google Ads",
          url: "https://www.instagram.com/googleads/",
          note: "محتوى تعليمي وتحديثات خاصة بمنصة Google Ads.",
        },
        {
          id: "source-ig-3",
          title: "Neil Patel",
          url: "https://www.instagram.com/neilpatel/",
          note: "نصائح التسويق الرقمي وتحسين الأداء والنمو.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "TikTok for Business",
          url: "https://www.tiktok.com/@tiktokforbusiness",
          note: "مصدر رسمي لتعلم TikTok Ads واستراتيجيات الحملات الإعلانية.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "PPC Chat",
          url: "https://www.ppcchat.com/",
          note: "مجتمع متخصص في مناقشة PPC والإعلانات المدفوعة وتبادل الخبرات.",
        },
        {
          id: "source-community-2",
          title: "r/PPC",
          url: "https://www.reddit.com/r/PPC/",
          note: "مناقشات وتجارب عملية حول إدارة الحملات الإعلانية وتحسين الأداء.",
        },
        {
          id: "source-community-3",
          title: "r/FacebookAds",
          url: "https://www.reddit.com/r/FacebookAds/",
          note: "مجتمع لمناقشة Meta Ads واستراتيجيات الاستهداف وتحسين الحملات.",
        },
        {
          id: "source-community-4",
          title: "r/GoogleAds",
          url: "https://www.reddit.com/r/GoogleAds/",
          note: "مناقشات حول Google Ads وإدارة الميزانيات ومشكلات الحملات.",
        },
        {
          id: "source-community-5",
          title: "Measure Slack Community",
          url: "https://www.measure.chat/",
          note: "مجتمع متخصص في Digital Analytics وMeasurement وMarketing Attribution.",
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
        title: "Performance Marketing Fundamentals",
        url: "https://www.wordstream.com/performance-marketing",
        note: "فهم التسويق بالأداء ونماذج الدفع والقياس وتحقيق الأهداف التجارية من الحملات الإعلانية.",
      },

      {
        id: "knowledge-2",
        title: "Marketing Strategy",
        url: "https://www.coursera.org/learn/marketing-strategy",
        note: "تطوير الاستراتيجية التسويقية وربط أهداف الإعلانات بأهداف الشركة والنمو والإيرادات.",
      },

      {
        id: "knowledge-3",
        title: "Paid Media Strategy",
        url: "https://www.thinkwithgoogle.com/",
        note: "تخطيط وإدارة القنوات الإعلانية المدفوعة وتوزيع الميزانيات وفق أهداف النشاط التجاري.",
      },

      {
        id: "knowledge-4",
        title: "Meta Ads Strategy",
        url: "https://www.facebook.com/business/ads",
        note: "إدارة الحملات الإعلانية على Facebook وInstagram وفهم أهداف الحملات وأنظمة تحسين التسليم.",
      },

      {
        id: "knowledge-5",
        title: "Google Ads Strategy",
        url: "https://ads.google.com/home/",
        note: "إدارة Search وDisplay وShopping وYouTube وPerformance Max لتحقيق أهداف التسويق.",
      },

      {
        id: "knowledge-6",
        title: "TikTok Advertising",
        url: "https://ads.tiktok.com/business/",
        note: "فهم TikTok Ads Manager وإدارة الحملات وتحليل النتائج وتحسين الكرياتيف.",
      },

      {
        id: "knowledge-7",
        title: "Campaign Budget Management",
        url: "https://support.google.com/google-ads/",
        note: "تخطيط الميزانيات وتوزيع الإنفاق بين الحملات والقنوات وفق الأولويات والأداء والربحية.",
      },

      {
        id: "knowledge-8",
        title: "Media Planning & Buying",
        url: "https://www.iab.com/",
        note: "فهم تخطيط الوسائط الإعلانية وشراء المساحات وتوزيع الميزانيات وإدارة القنوات.",
      },

      {
        id: "knowledge-9",
        title: "Marketing Funnel",
        url: "https://www.hubspot.com/marketing",
        note: "تصميم وإدارة مراحل رحلة العميل من الوعي والاهتمام إلى التحويل والاحتفاظ.",
      },

      {
        id: "knowledge-10",
        title: "Customer Acquisition Cost (CAC)",
        url: "https://www.shopify.com/blog/customer-acquisition-cost",
        note: "قياس تكلفة اكتساب العميل وتحليل كفاءة الإنفاق الإعلاني مقارنة بالعائد التجاري.",
      },

      {
        id: "knowledge-11",
        title: "Customer Lifetime Value (CLV)",
        url: "https://www.shopify.com/blog/customer-lifetime-value",
        note: "قياس القيمة الإجمالية المتوقعة للعميل خلال علاقته بالنشاط التجاري.",
      },

      {
        id: "knowledge-12",
        title: "ROAS & ROI",
        url: "https://support.google.com/google-ads/",
        note: "فهم العائد على الإنفاق الإعلاني والعائد على الاستثمار والفرق بين الإيرادات والأرباح.",
      },

      {
        id: "knowledge-13",
        title: "Marketing Attribution",
        url: "https://support.google.com/analytics/answer/10596866",
        note: "فهم نماذج Attribution وتوزيع الفضل في التحويلات بين القنوات ونقاط التواصل المختلفة.",
      },

      {
        id: "knowledge-14",
        title: "Google Analytics 4",
        url: "https://support.google.com/analytics/",
        note: "تحليل سلوك المستخدمين ومصادر الزيارات والأحداث والتحويلات وأداء الحملات.",
      },

      {
        id: "knowledge-15",
        title: "Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "إعداد وقياس التحويلات وربط النتائج الإعلانية بالأهداف التجارية.",
      },

      {
        id: "knowledge-16",
        title: "Meta Pixel & Conversions API",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
        note: "فهم آليات قياس الأحداث والتحويلات وربط بيانات الموقع بمنظومة Meta الإعلانية.",
      },

      {
        id: "knowledge-17",
        title: "Google Tag Manager",
        url: "https://support.google.com/tagmanager/",
        note: "إدارة Tags وTriggers وVariables وإعداد أنظمة تتبع الأحداث والتحويلات.",
      },

      {
        id: "knowledge-18",
        title: "Conversion Rate Optimization",
        url: "https://cxl.com/blog/conversion-rate-optimization/",
        note: "تحسين معدلات التحويل من خلال تحليل سلوك المستخدم واختبار صفحات الهبوط وتجربة المستخدم.",
      },

      {
        id: "knowledge-19",
        title: "A/B Testing",
        url: "https://www.optimizely.com/optimization-glossary/ab-testing/",
        note: "تصميم التجارب ومقارنة نسخ الإعلانات وصفحات الهبوط والعناصر التسويقية.",
      },

      {
        id: "knowledge-20",
        title: "Creative Strategy",
        url: "https://www.facebook.com/business/learn",
        note: "تطوير استراتيجيات الكرياتيف الإعلاني والرسائل التسويقية والزوايا الإبداعية.",
      },

      {
        id: "knowledge-21",
        title: "Audience Segmentation",
        url: "https://www.hubspot.com/marketing",
        note: "تقسيم الجمهور حسب السلوك والاهتمامات والخصائص الديموغرافية ومرحلة الشراء.",
      },

      {
        id: "knowledge-22",
        title: "Remarketing & Retargeting",
        url: "https://support.google.com/google-ads/",
        note: "إعادة استهداف المستخدمين الذين تفاعلوا سابقًا مع الموقع أو التطبيق أو الإعلانات.",
      },

      {
        id: "knowledge-23",
        title: "E-commerce Performance Marketing",
        url: "https://www.shopify.com/blog",
        note: "إدارة الحملات الإعلانية للمتاجر الإلكترونية وتحليل الإيرادات والطلبات ومتوسط قيمة الطلب.",
      },

      {
        id: "knowledge-24",
        title: "Lead Generation Strategy",
        url: "https://blog.hubspot.com/marketing/lead-generation",
        note: "تطوير استراتيجيات جذب العملاء المحتملين وتحسين جودة Leads وتكلفة الحصول عليها.",
      },

      {
        id: "knowledge-25",
        title: "Landing Page Optimization",
        url: "https://unbounce.com/landing-page-articles/",
        note: "تحسين صفحات الهبوط والرسائل والعناصر البصرية والنماذج بهدف رفع معدلات التحويل.",
      },

      {
        id: "knowledge-26",
        title: "Marketing Data Analysis",
        url: "https://www.ga4.com/",
        note: "تحليل مؤشرات الأداء واستخراج الرؤى التسويقية واتخاذ قرارات مبنية على البيانات.",
      },

      {
        id: "knowledge-27",
        title: "Marketing Dashboard & Reporting",
        url: "https://lookerstudio.google.com/",
        note: "تصميم لوحات متابعة تجمع مؤشرات الحملات والميزانيات والتحويلات والإيرادات.",
      },

      {
        id: "knowledge-28",
        title: "Forecasting & Budget Planning",
        url: "https://www.investopedia.com/terms/f/forecasting.asp",
        note: "توقع نتائج الحملات والإنفاق والإيرادات ووضع خطط الميزانيات المستقبلية.",
      },

      {
        id: "knowledge-29",
        title: "Marketing Automation",
        url: "https://www.hubspot.com/products/marketing",
        note: "أتمتة العمليات التسويقية وإدارة العملاء المحتملين والتواصل ومتابعة رحلة العميل.",
      },

      {
        id: "knowledge-30",
        title: "Incrementality Testing",
        url: "https://www.thinkwithgoogle.com/",
        note: "قياس التأثير الإضافي الحقيقي للإعلانات وفهم النتائج التي لم تكن لتحدث دون الحملة.",
      },

      {
        id: "knowledge-31",
        title: "Privacy & Consent Management",
        url: "https://www.iab.com/",
        note: "فهم تأثير الخصوصية وموافقة المستخدم على جمع البيانات وقياس الحملات الإعلانية.",
      },

      {
        id: "knowledge-32",
        title: "Marketing Team Management",
        url: "https://www.atlassian.com/team-playbook",
        note: "إدارة فرق الأداء والتنسيق مع فرق التصميم والمحتوى والمبيعات والتطوير.",
      },

      {
        id: "knowledge-33",
        title: "Performance Marketing KPIs",
        url: "https://www.wordstream.com/blog/ws/2017/06/28/marketing-metrics",
        note: "فهم مؤشرات CPM وCPC وCTR وCPA وCAC وROAS وROI وConversion Rate.",
      },

      {
        id: "knowledge-34",
        title: "Marketing Strategy for Egyptian Market",
        url: "https://www.thinkwithgoogle.com/",
        note: "تحليل سلوك المستهلك المصري والموسمية والمنافسة والقوة الشرائية وتكييف الاستراتيجيات الإعلانية للسوق المحلي.",
      },

      {
        id: "knowledge-35",
        title: "Omnichannel Marketing",
        url: "https://www.salesforce.com/marketing/",
        note: "تنسيق تجربة العميل بين القنوات الرقمية المختلفة وربط الإعلانات بالمبيعات ونقاط التواصل.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات الاحترافية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Meta Ads Manager",
        url: "https://adsmanager.facebook.com/",
        note: "إدارة حملات Facebook وInstagram ومراقبة الميزانيات والجمهور والتحويلات والأداء.",
      },

      {
        id: "tool-2",
        title: "Google Ads",
        url: "https://ads.google.com/",
        note: "إدارة حملات البحث والشبكة الإعلانية وShopping وYouTube وPerformance Max.",
      },

      {
        id: "tool-3",
        title: "TikTok Ads Manager",
        url: "https://ads.tiktok.com/",
        note: "إنشاء وإدارة حملات TikTok ومتابعة النتائج وتحسين الإعلانات والجمهور.",
      },

      {
        id: "tool-4",
        title: "LinkedIn Campaign Manager",
        url: "https://www.linkedin.com/campaignmanager/",
        note: "إدارة حملات B2B واستهداف الشركات وصناع القرار والعملاء المحترفين.",
      },

      {
        id: "tool-5",
        title: "Snapchat Ads Manager",
        url: "https://forbusiness.snapchat.com/",
        note: "إدارة حملات Snapchat وتحليل الأداء والوصول إلى الجمهور المستهدف.",
      },

      {
        id: "tool-6",
        title: "Pinterest Ads",
        url: "https://ads.pinterest.com/",
        note: "إدارة الحملات الإعلانية على Pinterest وتحسين الوصول والزيارات والتحويلات.",
      },

      {
        id: "tool-7",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل مصادر الزيارات وسلوك المستخدمين والأحداث والتحويلات وأداء الحملات.",
      },

      {
        id: "tool-8",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع والأحداث والتحويلات وربط أدوات التحليل والإعلانات.",
      },

      {
        id: "tool-9",
        title: "Google Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboards وتقارير تفاعلية لمتابعة الإنفاق والإيرادات ومؤشرات الأداء.",
      },

      {
        id: "tool-10",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "إدارة الميزانيات وتحليل البيانات ومتابعة أداء الحملات وإعداد تقارير العمل.",
      },

      {
        id: "tool-11",
        title: "Microsoft Excel",
        url: "https://www.microsoft.com/microsoft-365/excel",
        note: "تحليل البيانات المالية والتسويقية وإعداد Forecasts وتقارير الأداء.",
      },

      {
        id: "tool-12",
        title: "Supermetrics",
        url: "https://supermetrics.com/",
        note: "استخراج بيانات الحملات من المنصات الإعلانية وربطها بالتقارير ولوحات المتابعة.",
      },

      {
        id: "tool-13",
        title: "Funnel.io",
        url: "https://funnel.io/",
        note: "تجميع وتنظيم بيانات التسويق والإعلانات من مصادر متعددة.",
      },

      {
        id: "tool-14",
        title: "Triple Whale",
        url: "https://www.triplewhale.com/",
        note: "تحليل أداء التجارة الإلكترونية وقياس الإيرادات والإعلانات ومؤشرات الربحية.",
      },

      {
        id: "tool-15",
        title: "Northbeam",
        url: "https://www.northbeam.io/",
        note: "تحليل Marketing Attribution وقياس أداء القنوات التسويقية للعلامات التجارية.",
      },

      {
        id: "tool-16",
        title: "AppsFlyer",
        url: "https://www.appsflyer.com/",
        note: "قياس أداء حملات التطبيقات وتحليل عمليات التثبيت والأحداث والإيرادات.",
      },

      {
        id: "tool-17",
        title: "Adjust",
        url: "https://www.adjust.com/",
        note: "تحليل حملات التطبيقات وقياس التحويلات ومصادر اكتساب المستخدمين.",
      },

      {
        id: "tool-18",
        title: "Hotjar",
        url: "https://www.hotjar.com/",
        note: "تحليل سلوك المستخدمين على صفحات الهبوط واكتشاف مشكلات تجربة الاستخدام.",
      },

      {
        id: "tool-19",
        title: "Microsoft Clarity",
        url: "https://clarity.microsoft.com/",
        note: "تحليل تسجيلات الجلسات وHeatmaps وفهم سلوك الزوار ومشكلات التحويل.",
      },

      {
        id: "tool-20",
        title: "Optimizely",
        url: "https://www.optimizely.com/",
        note: "إدارة تجارب A/B Testing وتحسين تجربة المستخدم ومعدلات التحويل.",
      },

      {
        id: "tool-21",
        title: "VWO",
        url: "https://vwo.com/",
        note: "اختبار صفحات الهبوط وتحليل سلوك المستخدم وتحسين Conversion Rate.",
      },

      {
        id: "tool-22",
        title: "Unbounce",
        url: "https://unbounce.com/",
        note: "إنشاء وتحسين Landing Pages للحملات الإعلانية دون الحاجة إلى تطوير كامل.",
      },

      {
        id: "tool-23",
        title: "HubSpot Marketing Hub",
        url: "https://www.hubspot.com/products/marketing",
        note: "إدارة العملاء المحتملين والتسويق الآلي وقياس أداء الحملات وربط التسويق بالمبيعات.",
      },

      {
        id: "tool-24",
        title: "Salesforce Marketing Cloud",
        url: "https://www.salesforce.com/marketing/",
        note: "إدارة الحملات متعددة القنوات وأتمتة التسويق وتحليل رحلة العميل.",
      },

      {
        id: "tool-25",
        title: "Semrush",
        url: "https://www.semrush.com/",
        note: "تحليل المنافسين والكلمات المفتاحية واستراتيجيات التسويق الرقمي.",
      },

      {
        id: "tool-26",
        title: "Similarweb",
        url: "https://www.similarweb.com/",
        note: "تحليل المنافسين ومصادر الزيارات والحضور الرقمي وتقدير حركة المواقع.",
      },

      {
        id: "tool-27",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "إعداد التصاميم الإعلانية والعروض التقديمية والمواد البصرية للحملات.",
      },

      {
        id: "tool-28",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "التعاون مع فرق التصميم ومراجعة الكرياتيف والإعلانات وصفحات الهبوط.",
      },

      {
        id: "tool-29",
        title: "Asana",
        url: "https://asana.com/",
        note: "إدارة مهام فريق التسويق ومتابعة المشروعات ومواعيد إطلاق الحملات.",
      },

      {
        id: "tool-30",
        title: "Trello",
        url: "https://trello.com/",
        note: "تنظيم المهام الإعلانية ومتابعة مراحل تنفيذ الحملات والمشروعات.",
      },

      {
        id: "tool-31",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "توثيق استراتيجيات التسويق وخطط الحملات والاجتماعات وتقارير الأداء.",
      },

      {
        id: "tool-32",
        title: "Zapier",
        url: "https://zapier.com/",
        note: "أتمتة العمليات التسويقية وربط المنصات الإعلانية وأدوات إدارة العملاء.",
      },

      {
        id: "tool-33",
        title: "Make",
        url: "https://www.make.com/",
        note: "إنشاء Workflows لربط أدوات التسويق وتحليل البيانات وأتمتة المهام.",
      },

      {
        id: "tool-34",
        title: "Google BigQuery",
        url: "https://cloud.google.com/bigquery",
        note: "تحليل كميات كبيرة من بيانات التسويق والإعلانات وربط مصادر البيانات.",
      },

      {
        id: "tool-35",
        title: "Google Ads Editor",
        url: "https://ads.google.com/home/tools/ads-editor/",
        note: "إدارة وتعديل حملات Google Ads بشكل جماعي والعمل على الحسابات بكفاءة.",
      },

      {
        id: "tool-36",
        title: "Meta Events Manager",
        url: "https://business.facebook.com/events_manager/",
        note: "مراجعة أحداث التحويل وMeta Pixel وConversions API وجودة بيانات القياس.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشروعات
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Full-Funnel Performance Marketing Strategy",
        url: "https://www.thinkwithgoogle.com/",
        note: "إنشاء استراتيجية تسويق بالأداء متكاملة لنشاط تجاري مصري تشمل Awareness وConsideration وConversion وRetention، مع تحديد القنوات والأهداف والميزانيات ومؤشرات الأداء.",
      },
      {
        id: "practice-2",
        title: "Multi-Channel Media Planning",
        url: "https://www.facebook.com/business/ads",
        note: "إعداد Media Plan لتوزيع الميزانية بين Meta وGoogle وTikTok وSnapchat وفق طبيعة الجمهور وأهداف النشاط التجاري.",
      },
      {
        id: "practice-3",
        title: "Annual Marketing Budget Planning",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء خطة ميزانية إعلانية سنوية تتضمن التوزيع الشهري والموسمية والتوقعات ومؤشرات الربحية.",
      },
      {
        id: "practice-4",
        title: "Meta Ads Account Management",
        url: "https://adsmanager.facebook.com/",
        note: "إدارة حساب إعلاني متكامل على Meta يشمل Campaign Structure وAd Sets وAds والجمهور والميزانيات واستراتيجية التحسين.",
      },
      {
        id: "practice-5",
        title: "Google Ads Campaign Management",
        url: "https://ads.google.com/",
        note: "إنشاء وإدارة حملات Search وDisplay وShopping وYouTube وPerformance Max وتحليل نتائج كل حملة.",
      },
      {
        id: "practice-6",
        title: "TikTok Ads Growth Strategy",
        url: "https://ads.tiktok.com/",
        note: "إنشاء استراتيجية إعلانية على TikTok تشمل اختبار الكرياتيف والجمهور والميزانيات وتحليل تكلفة اكتساب العملاء.",
      },
      {
        id: "practice-7",
        title: "Performance Marketing for E-commerce",
        url: "https://www.shopify.com/blog",
        note: "إدارة استراتيجية إعلانات لمتجر إلكتروني مصري تشمل المنتجات والتصنيفات والمبيعات ومتوسط قيمة الطلب والربحية.",
      },
      {
        id: "practice-8",
        title: "Lead Generation Campaign Strategy",
        url: "https://blog.hubspot.com/marketing/lead-generation",
        note: "تصميم استراتيجية حملات Lead Generation لشركة عقارات أو عيادات أو شركة خدمات، مع قياس جودة العملاء المحتملين وليس عددهم فقط.",
      },
      {
        id: "practice-9",
        title: "Marketing Attribution Project",
        url: "https://support.google.com/analytics/answer/10596866",
        note: "إنشاء نموذج لقياس مساهمة القنوات الإعلانية المختلفة في تحقيق التحويلات ومقارنة نتائج Attribution Models.",
      },
      {
        id: "practice-10",
        title: "Conversion Tracking Implementation",
        url: "https://tagmanager.google.com/",
        note: "إعداد نظام تتبع متكامل باستخدام GA4 وGoogle Tag Manager وMeta Pixel وConversions API لقياس الأحداث والتحويلات.",
      },
      {
        id: "practice-11",
        title: "Marketing Performance Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboard للإدارة تعرض الإنفاق والإيرادات والتحويلات وROAS وCPA وCAC وأداء كل قناة إعلانية.",
      },
      {
        id: "practice-12",
        title: "ROAS & Profitability Analysis",
        url: "https://www.shopify.com/blog/roas",
        note: "تحليل ربحية الحملات الإعلانية من خلال ربط الإيرادات بتكاليف الإعلانات وتكاليف المنتجات والشحن والخصومات والمرتجعات.",
      },
      {
        id: "practice-13",
        title: "Customer Acquisition Cost Optimization",
        url: "https://www.shopify.com/blog/customer-acquisition-cost",
        note: "تحليل تكلفة اكتساب العملاء لكل قناة وحملة وتحديد فرص خفض CAC دون التأثير السلبي على جودة العملاء أو حجم المبيعات.",
      },
      {
        id: "practice-14",
        title: "Customer Lifetime Value Analysis",
        url: "https://www.shopify.com/blog/customer-lifetime-value",
        note: "تحليل القيمة العمرية للعملاء ومقارنة CAC مع CLV وتطوير استراتيجية اكتساب عملاء مربحين على المدى الطويل.",
      },
      {
        id: "practice-15",
        title: "Creative Testing Framework",
        url: "https://www.facebook.com/business/learn",
        note: "إنشاء نظام لاختبار زوايا الإعلانات والرسائل التسويقية والفيديوهات والصور وHooks وتحديد الكرياتيف الأكثر تأثيرًا.",
      },
      {
        id: "practice-16",
        title: "A/B Testing Campaigns",
        url: "https://www.optimizely.com/optimization-glossary/ab-testing/",
        note: "تصميم تجارب منظمة لمقارنة الإعلانات وصفحات الهبوط والعروض والجمهور وتحديد النتائج ذات الدلالة العملية.",
      },
      {
        id: "practice-17",
        title: "Landing Page Optimization",
        url: "https://unbounce.com/landing-page-articles/",
        note: "تحليل صفحات الهبوط وتحسين العناوين والعروض والنماذج والأزرار وتجربة المستخدم لرفع Conversion Rate.",
      },
      {
        id: "practice-18",
        title: "Remarketing Strategy",
        url: "https://support.google.com/google-ads/",
        note: "إنشاء استراتيجية Retargeting تستهدف زوار الموقع والعملاء السابقين ومستخدمي التطبيق وفق سلوكهم ومرحلة الشراء.",
      },
      {
        id: "practice-19",
        title: "Marketing Forecasting Model",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء نموذج توقعات للإنفاق والتحويلات والإيرادات باستخدام بيانات الحملات السابقة والميزانية والأهداف المستقبلية.",
      },
      {
        id: "practice-20",
        title: "Seasonal Campaign Planning",
        url: "https://www.thinkwithgoogle.com/",
        note: "إعداد خطة حملات للمواسم المصرية مثل رمضان والعيد والجمعة البيضاء وموسم العودة للمدارس مع توزيع الميزانيات ومراحل الإطلاق.",
      },
      {
        id: "practice-21",
        title: "Marketing Team Management",
        url: "https://asana.com/",
        note: "إدارة فريق Performance Marketing وتوزيع المسؤوليات ومتابعة الحملات والتنسيق مع فرق التصميم والمحتوى والمبيعات.",
      },
      {
        id: "practice-22",
        title: "Agency & Client Performance Reporting",
        url: "https://lookerstudio.google.com/",
        note: "إعداد تقارير إدارية للعملاء أو الإدارة العليا توضح النتائج والإنفاق والإنجازات والمشكلات والتوصيات القادمة.",
      },
      {
        id: "practice-23",
        title: "Incrementality Testing Project",
        url: "https://www.thinkwithgoogle.com/",
        note: "تصميم تجربة لقياس الزيادة الحقيقية في المبيعات الناتجة عن الحملات الإعلانية ومقارنة مجموعات الاختبار والتحكم.",
      },
      {
        id: "practice-24",
        title: "Marketing Automation Workflow",
        url: "https://zapier.com/",
        note: "إنشاء Workflow يربط الإعلانات ونماذج العملاء المحتملين وCRM والبريد الإلكتروني لتسريع متابعة العملاء وتحسين كفاءة الفريق.",
      },
      {
        id: "practice-25",
        title: "Cross-Channel Performance Analysis",
        url: "https://analytics.google.com/",
        note: "مقارنة أداء Meta وGoogle وTikTok والقنوات الأخرى من حيث التكلفة والتحويلات والإيرادات وجودة العملاء.",
      },
      {
        id: "practice-26",
        title: "Marketing Crisis Management",
        url: "https://ads.google.com/",
        note: "إعداد خطة للتعامل مع انخفاض الأداء المفاجئ أو ارتفاع التكاليف أو توقف الحملات أو مشكلات التتبع والقياس.",
      },
      {
        id: "practice-27",
        title: "Business Growth & Scaling Strategy",
        url: "https://www.shopify.com/blog",
        note: "إعداد خطة Scaling لحساب إعلاني ناجح تشمل زيادة الميزانية تدريجيًا واختبار القنوات الجديدة والحفاظ على الربحية.",
      },
      {
        id: "practice-28",
        title: "Performance Marketing for Real Estate",
        url: "https://www.facebook.com/business/ads",
        note: "إنشاء استراتيجية حملات لشركة عقارات مصرية تستهدف العملاء حسب المنطقة والميزانية ونوع الوحدة، مع قياس Qualified Leads والمبيعات.",
      },
      {
        id: "practice-29",
        title: "Performance Marketing for Healthcare",
        url: "https://ads.google.com/",
        note: "إعداد خطة حملات لمؤسسة طبية تشمل إدارة الطلبات والحجوزات وقياس تكلفة الحجز وجودة العملاء مع مراعاة سياسات الإعلانات والخصوصية.",
      },
      {
        id: "practice-30",
        title: "Performance Marketing Portfolio Project",
        url: "https://lookerstudio.google.com/",
        note: "تنفيذ مشروع متكامل لحساب إعلاني حقيقي بإذن مالكه أو بيانات تجريبية، يشمل الاستراتيجية والميزانية والحملات والتحليل والتقارير والنتائج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Sudden Increase in CPA",
        url: "https://ads.google.com/",
        note: "تحليل تغيرات المنافسة والجمهور والكرياتيف ومعدلات التحويل والميزانية وتحديد مصدر ارتفاع تكلفة اكتساب العميل.",
      },
      {
        id: "troubleshooting-2",
        title: "ROAS Decline",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة الإيرادات ومتوسط قيمة الطلب وتكاليف الإعلانات والتحويلات والمرتجعات ومقارنة أداء الحملات والفترات المختلفة.",
      },
      {
        id: "troubleshooting-3",
        title: "Low Conversion Rate",
        url: "https://analytics.google.com/",
        note: "تحليل رحلة المستخدم وصفحات الهبوط وسرعة الموقع والعروض والنماذج ومصادر الزيارات لتحديد أسباب ضعف التحويل.",
      },
      {
        id: "troubleshooting-4",
        title: "High CPC",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة المنافسة وجودة الإعلانات والاستهداف والكلمات المفتاحية واستراتيجية المزايدة ومدى ملاءمة الإعلان للجمهور.",
      },
      {
        id: "troubleshooting-5",
        title: "High CPM",
        url: "https://www.facebook.com/business/help",
        note: "تحليل المنافسة وتداخل الجمهور وجودة الكرياتيف ومواضع العرض وموسمية السوق وتكلفة الوصول.",
      },
      {
        id: "troubleshooting-6",
        title: "Low CTR",
        url: "https://www.facebook.com/business/learn",
        note: "مراجعة الرسائل الإعلانية والعناوين والصور والفيديوهات ومدى ارتباط الكرياتيف باحتياجات الجمهور.",
      },
      {
        id: "troubleshooting-7",
        title: "Poor Lead Quality",
        url: "https://blog.hubspot.com/marketing/lead-generation",
        note: "مراجعة استهداف الجمهور ونموذج جمع البيانات ورسالة الإعلان ومعايير تأهيل العملاء وربط نتائج المبيعات بمصادر الحملات.",
      },
      {
        id: "troubleshooting-8",
        title: "Meta Ads Learning Limited",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة حجم بيانات التحويلات وميزانية مجموعة الإعلانات وهيكل الحملات والتعديلات المتكررة، وتجنب التغييرات غير الضرورية.",
      },
      {
        id: "troubleshooting-9",
        title: "Google Ads Disapproved Ads",
        url: "https://support.google.com/adspolicy/",
        note: "مراجعة سبب رفض الإعلان وسياسات Google Ads والصفحة المقصودة والادعاءات التسويقية وإجراء التعديلات المطلوبة.",
      },
      {
        id: "troubleshooting-10",
        title: "Meta Ad Account Restrictions",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة Account Quality والإشعارات والسياسات والتحقق من النشاط التجاري واتباع إجراءات المراجعة الرسمية.",
      },
      {
        id: "troubleshooting-11",
        title: "Tracking Data Mismatch",
        url: "https://tagmanager.google.com/",
        note: "مقارنة بيانات المنصات الإعلانية مع GA4 ونظام المبيعات وفحص إعدادات الأحداث وUTM ونوافذ Attribution واختلاف طرق العد.",
      },
      {
        id: "troubleshooting-12",
        title: "Meta Pixel Not Tracking Events",
        url: "https://developers.facebook.com/docs/meta-pixel/",
        note: "مراجعة تثبيت Pixel وإعداد الأحداث واستخدام Meta Pixel Helper وEvents Manager والتأكد من إرسال البيانات بشكل صحيح.",
      },
      {
        id: "troubleshooting-13",
        title: "Conversions API Deduplication Issues",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
        note: "مراجعة Event ID وآلية إزالة الأحداث المكررة والتأكد من اتساق أحداث المتصفح والخادم.",
      },
      {
        id: "troubleshooting-14",
        title: "Google Ads Conversion Tracking Errors",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "فحص Conversion Actions وGoogle Tag Manager وTag Assistant وإعدادات التحويل وتسجيل الأحداث.",
      },
      {
        id: "troubleshooting-15",
        title: "GA4 Traffic Attribution Problems",
        url: "https://support.google.com/analytics/",
        note: "مراجعة UTM Parameters وإعدادات القنوات ومصادر الزيارات وReferral Exclusions ونماذج Attribution.",
      },
      {
        id: "troubleshooting-16",
        title: "Landing Page Loading Issues",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة الصفحة وCore Web Vitals وأخطاء الخادم والموارد البرمجية وتأثيرها على تجربة المستخدم والتحويلات.",
      },
      {
        id: "troubleshooting-17",
        title: "Ad Fatigue",
        url: "https://www.facebook.com/business/learn",
        note: "مراجعة تكرار ظهور الإعلانات وتغير CTR وCPA وتفاعل الجمهور، وتجديد الكرياتيف والزوايا الإعلانية عند الحاجة.",
      },
      {
        id: "troubleshooting-18",
        title: "Audience Overlap",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة تقسيم الجمهور وهيكل الحملات وتداخل شرائح الاستهداف لتقليل المنافسة الداخلية غير الضرورية.",
      },
      {
        id: "troubleshooting-19",
        title: "Campaign Budget Overspending",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة إعدادات الميزانية والإنفاق الفعلي وحدود الحساب وتوزيع الميزانيات وآليات التحكم في الإنفاق.",
      },
      {
        id: "troubleshooting-20",
        title: "Campaign Under Delivery",
        url: "https://ads.tiktok.com/help/",
        note: "فحص الموافقات والميزانية والمزايدة والجمهور والجدولة وحالة الحساب وأهلية الإعلانات للتسليم.",
      },
      {
        id: "troubleshooting-21",
        title: "High Cart Abandonment Rate",
        url: "https://www.shopify.com/blog/shopping-cart-abandonment",
        note: "تحليل خطوات الدفع وتكاليف الشحن وطرق الدفع والثقة في المتجر وسهولة إتمام الطلب.",
      },
      {
        id: "troubleshooting-22",
        title: "Low E-commerce Profitability",
        url: "https://www.shopify.com/blog/profit-margin",
        note: "مراجعة هامش الربح وتكلفة المنتج والشحن والخصومات والمرتجعات وتكاليف اكتساب العملاء بدل الاعتماد على ROAS وحده.",
      },
      {
        id: "troubleshooting-23",
        title: "High Lead Generation Cost",
        url: "https://www.facebook.com/business/ads",
        note: "تحليل استهداف الجمهور والكرياتيف وصفحات الهبوط ونماذج العملاء ومعدل تأهيل العملاء المحتملين.",
      },
      {
        id: "troubleshooting-24",
        title: "Poor Marketing Attribution",
        url: "https://support.google.com/analytics/answer/10596866",
        note: "مراجعة مصادر البيانات ونماذج Attribution وفترات الإسناد وتوحيد تعريف التحويلات بين المنصات.",
      },
      {
        id: "troubleshooting-25",
        title: "Organic and Paid Traffic Data Discrepancy",
        url: "https://analytics.google.com/",
        note: "مراجعة تعريف القنوات وUTM وإعدادات التتبع والفترات الزمنية والفلاتر ومقارنة مصادر البيانات.",
      },
      {
        id: "troubleshooting-26",
        title: "Seasonal Performance Decline",
        url: "https://www.thinkwithgoogle.com/",
        note: "تحليل التغير الموسمي والطلب والمنافسة والقوة الشرائية ومقارنة الأداء بالفترات المماثلة.",
      },
      {
        id: "troubleshooting-27",
        title: "Scaling Campaigns Without Losing Profitability",
        url: "https://www.facebook.com/business/help",
        note: "تحليل السعة المتاحة للجمهور والكرياتيف والمخزون والربحية والنتائج الحدية قبل توسيع الميزانيات.",
      },
      {
        id: "troubleshooting-28",
        title: "Marketing Dashboard Data Errors",
        url: "https://lookerstudio.google.com/",
        note: "مراجعة مصادر البيانات والحقول المحسوبة والفلاتر وتحديث البيانات وربط المنصات الإعلانية.",
      },
      {
        id: "troubleshooting-29",
        title: "Poor Alignment Between Marketing and Sales",
        url: "https://www.hubspot.com/sales",
        note: "توحيد تعريف Lead المؤهل ومعايير الجودة وآلية المتابعة وربط بيانات الحملات بنتائج فريق المبيعات.",
      },
      {
        id: "troubleshooting-30",
        title: "Sudden Drop in Overall Marketing Performance",
        url: "https://analytics.google.com/",
        note: "إجراء تحليل شامل للقنوات والحملات والتتبع والموقع والمخزون والمنافسة والموسمية وتغييرات المنصات لتحديد السبب الجذري.",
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
          title: "متابعة أداء الحملات الإعلانية",
          url: "https://adsmanager.facebook.com/",
          note: "مراجعة الحملات النشطة على Meta وGoogle ومتابعة الإنفاق والظهور والنقرات والتحويلات والتأكد من عدم وجود مشكلات في التسليم.",
        },
        {
          id: "junior-day-2",
          title: "مراجعة مؤشرات الأداء اليومية",
          url: "https://analytics.google.com/",
          note: "متابعة CPC وCPM وCTR وCPA وROAS ومقارنة النتائج بالأهداف المحددة للحملات.",
        },
        {
          id: "junior-day-3",
          title: "فحص الميزانيات والإنفاق",
          url: "https://ads.google.com/",
          note: "مراجعة الميزانيات اليومية ومعدلات الإنفاق والتأكد من توزيع الميزانية بصورة مناسبة بين الحملات.",
        },
        {
          id: "junior-day-4",
          title: "تحليل الجمهور والاستهداف",
          url: "https://www.facebook.com/business/ads",
          note: "مراجعة شرائح الجمهور ونتائج الاستهداف وتحليل أداء المناطق والفئات المختلفة.",
        },
        {
          id: "junior-day-5",
          title: "مراجعة الكرياتيف الإعلاني",
          url: "https://www.canva.com/",
          note: "متابعة أداء الصور والفيديوهات والإعلانات المختلفة وتسجيل أفضل الرسائل والزوايا الإبداعية.",
        },
        {
          id: "junior-day-6",
          title: "متابعة نتائج Google Ads",
          url: "https://ads.google.com/",
          note: "مراجعة الكلمات المفتاحية وSearch Terms والإعلانات والمزايدات ونتائج الحملات.",
        },
        {
          id: "junior-day-7",
          title: "فحص Conversion Tracking",
          url: "https://tagmanager.google.com/",
          note: "التأكد من تسجيل الأحداث والتحويلات بشكل صحيح ومقارنة البيانات بين أدوات القياس.",
        },
        {
          id: "junior-day-8",
          title: "تحليل صفحات الهبوط",
          url: "https://clarity.microsoft.com/",
          note: "مراجعة تجربة المستخدم وسلوك الزوار ونماذج التواصل والأزرار ومشكلات إتمام التحويل.",
        },
        {
          id: "junior-day-9",
          title: "إعداد تقارير الأداء",
          url: "https://lookerstudio.google.com/",
          note: "تجميع بيانات الحملات والميزانيات والتحويلات وإعداد تقرير يومي أو أسبوعي.",
        },
        {
          id: "junior-day-10",
          title: "متابعة المنافسين",
          url: "https://www.facebook.com/ads/library/",
          note: "مراجعة الإعلانات النشطة للمنافسين وتحليل العروض والرسائل التسويقية والكرياتيف.",
        },
        {
          id: "junior-day-11",
          title: "تنفيذ اختبارات إعلانية",
          url: "https://www.facebook.com/business/learn",
          note: "متابعة اختبارات الكرياتيف والجمهور والعناوين وتسجيل نتائج كل تجربة.",
        },
        {
          id: "junior-day-12",
          title: "اجتماع متابعة فريق التسويق",
          url: "https://asana.com/",
          note: "مناقشة حالة الحملات والمهام المفتوحة واحتياجات التصميم والمحتوى ومتابعة تنفيذ التوصيات.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إدارة استراتيجية Performance Marketing",
          url: "https://www.thinkwithgoogle.com/",
          note: "مراجعة الأهداف التجارية وتحديد أولويات القنوات الإعلانية واستراتيجيات النمو والتحويل والاحتفاظ بالعملاء.",
        },
        {
          id: "senior-day-2",
          title: "مراجعة الأداء الإجمالي للقنوات",
          url: "https://analytics.google.com/",
          note: "تحليل نتائج Meta وGoogle وTikTok والقنوات الأخرى ومقارنة مساهمة كل قناة في الإيرادات والعملاء الجدد.",
        },
        {
          id: "senior-day-3",
          title: "إدارة الميزانية التسويقية",
          url: "https://lookerstudio.google.com/",
          note: "مراجعة الإنفاق الفعلي مقابل المخطط وإعادة توزيع الميزانيات بناءً على الأداء والربحية والأهداف التجارية.",
        },
        {
          id: "senior-day-4",
          title: "تحليل الربحية وROAS",
          url: "https://www.shopify.com/blog/roas",
          note: "تحليل الإيرادات وهامش الربح وتكلفة اكتساب العملاء ومتوسط قيمة الطلب والمرتجعات لتقييم الأداء التجاري الحقيقي.",
        },
        {
          id: "senior-day-5",
          title: "إدارة فريق Performance Marketing",
          url: "https://asana.com/",
          note: "توزيع المسؤوليات على أعضاء الفريق ومراجعة المهام ومتابعة الأداء وتطوير مهارات المتخصصين.",
        },
        {
          id: "senior-day-6",
          title: "اجتماع مع الإدارة العليا",
          url: "https://lookerstudio.google.com/",
          note: "عرض نتائج التسويق والإنفاق والإيرادات والتوقعات والمخاطر والفرص والتوصيات الاستراتيجية.",
        },
        {
          id: "senior-day-7",
          title: "تطوير Media Plan",
          url: "https://www.iab.com/",
          note: "إعداد أو تحديث خطة الوسائط الإعلانية وتوزيع الميزانية بين القنوات والجمهور والمراحل المختلفة من Funnel.",
        },
        {
          id: "senior-day-8",
          title: "تحليل Marketing Attribution",
          url: "https://support.google.com/analytics/answer/10596866",
          note: "مراجعة مساهمة القنوات ونماذج الإسناد وتحليل رحلة العميل وتحسين قرارات توزيع الميزانية.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Conversion Tracking Infrastructure",
          url: "https://tagmanager.google.com/",
          note: "التأكد من دقة منظومة القياس والتتبع ومراجعة GA4 وMeta Pixel وConversions API والتنسيق مع فريق التطوير.",
        },
        {
          id: "senior-day-10",
          title: "إدارة Creative Strategy",
          url: "https://www.facebook.com/business/learn",
          note: "التنسيق مع فريق التصميم والمحتوى لتطوير زوايا إعلانية جديدة وخطة اختبار الكرياتيف وتحليل النتائج.",
        },
        {
          id: "senior-day-11",
          title: "مراجعة استراتيجية اكتساب العملاء",
          url: "https://www.shopify.com/blog/customer-acquisition-cost",
          note: "تحليل CAC وCLV وجودة العملاء ومعدلات التحويل وتطوير خطط تحسين كفاءة اكتساب العملاء.",
        },
        {
          id: "senior-day-12",
          title: "إدارة حملات Scaling",
          url: "https://adsmanager.facebook.com/",
          note: "تقييم فرص التوسع في الحملات الناجحة وزيادة الاستثمار الإعلاني مع مراقبة الربحية وجودة النتائج.",
        },
        {
          id: "senior-day-13",
          title: "مراجعة Forecasting & Business Targets",
          url: "https://lookerstudio.google.com/",
          note: "مقارنة الأداء الفعلي بالتوقعات والأهداف الشهرية والربع سنوية وتحديث توقعات الإنفاق والإيرادات.",
        },
        {
          id: "senior-day-14",
          title: "إدارة الحملات الموسمية",
          url: "https://www.thinkwithgoogle.com/",
          note: "تخطيط الحملات الكبرى مثل رمضان والعيد والجمعة البيضاء وتحديد المراحل والميزانيات والعروض والأهداف.",
        },
        {
          id: "senior-day-15",
          title: "مراجعة Performance Marketing Dashboard",
          url: "https://lookerstudio.google.com/",
          note: "مراجعة لوحات الإدارة ومؤشرات الأداء والإنفاق والإيرادات والتحويلات واكتشاف الانحرافات والفرص.",
        },
        {
          id: "senior-day-16",
          title: "التنسيق مع فريق المبيعات",
          url: "https://www.hubspot.com/sales",
          note: "مراجعة جودة العملاء المحتملين ومعدلات الإغلاق وقيمة الصفقات وربط نتائج الحملات بالإيرادات الفعلية.",
        },
        {
          id: "senior-day-17",
          title: "إدارة Marketing Automation",
          url: "https://zapier.com/",
          note: "مراجعة أنظمة أتمتة التسويق وربط مصادر العملاء المحتملين مع CRM وعمليات المتابعة وتحسين كفاءة العمل.",
        },
        {
          id: "senior-day-18",
          title: "تحليل Incrementality & Growth Opportunities",
          url: "https://www.thinkwithgoogle.com/",
          note: "تقييم التأثير الإضافي للحملات وتحليل فرص النمو والقنوات الجديدة وتحسين توزيع الاستثمارات التسويقية.",
        },
        {
          id: "senior-day-19",
          title: "إدارة العلاقات مع المنصات والوكالات",
          url: "https://www.facebook.com/business/",
          note: "التواصل مع ممثلي المنصات الإعلانية والوكالات والشركاء لمراجعة الأداء والتحديثات وفرص التطوير.",
        },
        {
          id: "senior-day-20",
          title: "تطوير Performance Marketing Roadmap",
          url: "https://asana.com/",
          note: "وضع خطة تطوير طويلة المدى تشمل تحسين القياس والاستراتيجيات الإعلانية والتقنيات والموارد وأهداف النمو.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Social Media Manager
     * ----------------------------------------------------- */

    skills: [
      "Performance Marketing Strategy",

      "Paid Media Management",

      "Google Ads Management",

      "Meta Ads Management",

      "TikTok Ads Management",

      "LinkedIn Ads Management",

      "Campaign Planning & Execution",

      "Media Buying",

      "Budget Allocation & Forecasting",

      "ROAS Optimization",

      "ROI Analysis",

      "CAC & LTV Analysis",

      "CPA & CPL Optimization",

      "Conversion Rate Optimization (CRO)",

      "Marketing Funnel Optimization",

      "Customer Acquisition Strategy",

      "Lead Generation Strategy",

      "E-commerce Growth Strategy",

      "Retargeting & Remarketing",

      "Audience Segmentation",

      "Customer Journey Analysis",

      "A/B & Multivariate Testing",

      "Landing Page Optimization",

      "Creative Performance Analysis",

      "Ad Copy & Creative Strategy",

      "Marketing Attribution",

      "GA4 & Conversion Tracking",

      "Google Tag Manager",

      "Meta Pixel & Conversions API",

      "Looker Studio Reporting",

      "Marketing Analytics",

      "Data-Driven Decision Making",

      "Campaign Performance Reporting",

      "Team Leadership & Management",

      "Agency & Client Management",

      "Marketing Technology Management",

      "Cross-Channel Marketing",

      "Competitive Analysis",

      "Performance Marketing Forecasting",

      "Strategic Planning",

      "Team Development & Coaching",

      "Problem Solving",

      "Revenue Growth Management",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Social Media Manager
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / إدارة التسويق بالأداء",

      level: "الدور الوظيفي",

      title: "Performance Marketing Manager",

      arabicTitle: "مدير التسويق بالأداء",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات الاحترافية والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء لفهم وإدارة استراتيجيات التسويق بالأداء وتحقيق النمو وزيادة العائد على الاستثمار.",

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
        "يتولى وضع وإدارة استراتيجية التسويق بالأداء لتحقيق أهداف النمو والمبيعات واكتساب العملاء، ويشرف على الحملات الإعلانية المدفوعة عبر المنصات المختلفة، ويدير الميزانيات ويوزعها، ويتابع مؤشرات الأداء مثل ROAS وROI وCAC وCPA، ويعمل على تحسين معدلات التحويل وكفاءة الإنفاق الإعلاني، بالإضافة إلى قيادة فريق التسويق وتحليل البيانات واتخاذ القرارات المبنية على النتائج.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "وضع استراتيجية التسويق بالأداء وربطها بأهداف العمل.",

        "إدارة الحملات الإعلانية عبر Google وMeta وTikTok وLinkedIn.",

        "تخطيط الميزانيات الإعلانية وتوزيع الإنفاق بين القنوات.",

        "تحسين ROAS وROI وCPA وCAC ومؤشرات الربحية.",

        "إدارة استراتيجيات اكتساب العملاء وزيادة المبيعات.",

        "تحسين Marketing Funnels ومعدلات التحويل.",

        "إدارة Retargeting وRemarketing واستراتيجيات إعادة الاستهداف.",

        "تحليل الجمهور وتقسيم الشرائح وتحسين الاستهداف.",

        "إدارة A/B Testing واختبار الإعلانات وصفحات الهبوط.",

        "تحليل Attribution وCustomer Journey.",

        "إدارة Conversion Tracking باستخدام GA4 وGTM وPixels.",

        "تحليل الأداء وإعداد التقارير ولوحات المعلومات.",

        "قيادة فريق Performance Marketing وتطوير مهاراته.",

        "التنسيق مع فرق التصميم والمحتوى والمبيعات والتطوير.",

        "التخطيط للنمو وتوقع النتائج والإيرادات.",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Performance Marketing والإعلانات المدفوعة وتحليل البيانات وإدارة الحملات وتحقيق النمو.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Performance Marketing Manager",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات الإدارية والاستراتيجية لمدير التسويق بالأداء، من متابعة الحملات والميزانيات إلى قيادة الفرق وتحقيق أهداف النمو والإيرادات.",

      junior: "Junior Performance Marketing Manager",

      senior: "Senior Performance Marketing Manager",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة والاستراتيجيات والأدوات والمشروعات التطبيقية والمشكلات والحلول ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Marketing & Growth / Performance Marketing Management",

      level: "ROLE PROFILE",

      title: "Performance Marketing Manager",

      arabicTitle: "Performance Marketing Manager",

      intro:
        "A professional resource library covering learning materials, industry references, marketing tools, practical projects, troubleshooting, and performance metrics for managing paid media strategies, driving customer acquisition, and maximizing marketing profitability.",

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
        "Develops and leads performance marketing strategies to achieve business growth, revenue, and customer acquisition goals. Oversees paid advertising campaigns across multiple platforms, manages marketing budgets, optimizes ROAS, ROI, CAC, and CPA, improves conversion rates and advertising efficiency, leads performance marketing teams, analyzes campaign data, and drives data-informed business decisions.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Performance marketing strategy and business goal alignment",

        "Google Ads, Meta Ads, TikTok Ads, and LinkedIn Ads management",

        "Marketing budget planning and cross-channel allocation",

        "ROAS, ROI, CPA, CAC, and profitability optimization",

        "Customer acquisition and revenue growth strategies",

        "Marketing funnel and conversion rate optimization",

        "Retargeting and remarketing strategy",

        "Audience segmentation and targeting optimization",

        "A/B testing and landing page experimentation",

        "Marketing attribution and customer journey analysis",

        "Conversion tracking using GA4, GTM, and advertising pixels",

        "Performance analytics and executive reporting",

        "Performance marketing team leadership and development",

        "Cross-functional collaboration with creative, content, sales, and development teams",

        "Growth planning, forecasting, and revenue optimization",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering Performance Marketing, paid advertising, marketing analytics, campaign management, and business growth.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Performance Marketing Manager",

      dayIntro:
        "Explore the daily responsibilities and strategic management activities of a Performance Marketing Manager, from campaign and budget optimization to team leadership and revenue growth.",

      junior: "Junior Performance Marketing Manager",

      senior: "Senior Performance Marketing Manager",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines marketing knowledge, strategic frameworks, professional tools, practical projects, troubleshooting, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Performance Marketing Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-performance-marketing-manager",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error(
      "[Performance Marketing Manager] Failed to register profile.",
    );

    return;
  }

  console.info(
    "[Performance Marketing Manager] Profile registered successfully.",
  );
})();
