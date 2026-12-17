(() => {
  "use strict";

  /* =========================================================
   * 1. Performance Marketing Specialist DATA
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
          note: "شروحات Google الرسمية حول إعلانات البحث وPerformance Max وقياس الحملات وتحسين النتائج.",
        },
        {
          id: "source-yt-2",
          title: "Meta for Business",
          url: "https://www.youtube.com/@metaforbusiness",
          note: "تعلم إعلانات Facebook وInstagram وMeta Ads Manager وإدارة الحملات الإعلانية.",
        },
        {
          id: "source-yt-3",
          title: "MeasureSchool",
          url: "https://www.youtube.com/@MeasureSchool",
          note: "شروحات متقدمة في Google Tag Manager وGA4 وConversion Tracking وData Analytics.",
        },
        {
          id: "source-yt-4",
          title: "Surfside PPC",
          url: "https://www.youtube.com/@SurfsidePPC",
          note: "تطبيقات عملية في Google Ads وMicrosoft Ads وPaid Search وإدارة الميزانيات.",
        },
        {
          id: "source-yt-5",
          title: "Solutions 8",
          url: "https://www.youtube.com/@Solutions8",
          note: "استراتيجيات Google Ads وتحسين الحملات وPerformance Max وتحليل نتائج الإعلانات.",
        },
        {
          id: "source-yt-6",
          title: "Ben Heath",
          url: "https://www.youtube.com/@BenHeath",
          note: "تعلم Meta Ads وإدارة الحملات الإعلانية وتحسين تكلفة الحصول على العملاء.",
        },
        {
          id: "source-yt-7",
          title: "Analytics Mania",
          url: "https://www.youtube.com/@AnalyticsMania",
          note: "شرح Google Analytics 4 وGoogle Tag Manager وEvent Tracking وConversion Measurement.",
        },
        {
          id: "source-yt-8",
          title: "CXL",
          url: "https://www.youtube.com/@CXL",
          note: "محتوى متخصص في Conversion Rate Optimization وGrowth Marketing والتجارب التسويقية.",
        },
        {
          id: "source-yt-9",
          title: "Neil Patel",
          url: "https://www.youtube.com/@neilpatel",
          note: "استراتيجيات التسويق الرقمي والإعلانات المدفوعة وتحليل الأداء والنمو.",
        },
        {
          id: "source-yt-10",
          title: "HubSpot Marketing",
          url: "https://www.youtube.com/@HubSpotMarketing",
          note: "تعلم التسويق الرقمي وLead Generation وMarketing Automation وتحسين مسار التحويل.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Meta for Business",
          url: "https://www.facebook.com/MetaforBusiness/",
          note: "متابعة تحديثات Meta Ads وأفضل ممارسات الإعلان على منصات Meta.",
        },
        {
          id: "source-fb-2",
          title: "Google Ads",
          url: "https://www.facebook.com/GoogleAds/",
          note: "متابعة أخبار Google Ads والمنتجات الإعلانية والتحديثات.",
        },
        {
          id: "source-fb-3",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot/",
          note: "محتوى التسويق الرقمي وتوليد العملاء وتحسين الأداء التسويقي.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Meta for Business",
          url: "https://www.instagram.com/metaforbusiness/",
          note: "محتوى تعليمي وتحديثات حول إعلانات Meta واستراتيجيات الحملات.",
        },
        {
          id: "source-ig-2",
          title: "Google Ads",
          url: "https://www.instagram.com/googleads/",
          note: "متابعة منتجات Google الإعلانية وأحدث الممارسات.",
        },
        {
          id: "source-ig-3",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "نصائح التسويق الرقمي وتحسين الحملات والنمو.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "TikTok for Business",
          url: "https://www.tiktok.com/@tiktokforbusiness",
          note: "تعلم TikTok Ads وإعداد الحملات الإعلانية واستراتيجيات الوصول والتحويل.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Google Ads Community",
          url: "https://support.google.com/google-ads/community",
          note: "مجتمع لمناقشة مشكلات Google Ads والحملات الإعلانية وقياس التحويلات.",
        },
        {
          id: "source-community-2",
          title: "Measure Slack Community",
          url: "https://measure.chat/",
          note: "مجتمع متخصص في Analytics وMeasurement وTracking وتحليل البيانات التسويقية.",
        },
        {
          id: "source-community-3",
          title: "Reddit PPC",
          url: "https://www.reddit.com/r/PPC/",
          note: "مناقشات وتجارب عملية حول Paid Advertising وGoogle Ads وMeta Ads.",
        },
        {
          id: "source-community-4",
          title: "Reddit Google Ads",
          url: "https://www.reddit.com/r/googleads/",
          note: "مجتمع متخصص في إدارة حملات Google Ads وحل مشكلات الإعلانات.",
        },
        {
          id: "source-community-5",
          title: "Reddit Facebook Ads",
          url: "https://www.reddit.com/r/FacebookAds/",
          note: "مناقشات حول Meta Ads والاستهداف والميزانيات وتحسين الحملات.",
        },
        {
          id: "source-community-6",
          title: "GrowthHackers",
          url: "https://growthhackers.com/",
          note: "مجتمع لمناقشة Growth Marketing وتجارب النمو وتحسين معدلات التحويل.",
        },
        {
          id: "source-community-7",
          title: "Warrior Forum",
          url: "https://www.warriorforum.com/",
          note: "مناقشات حول التسويق الإلكتروني والإعلانات المدفوعة واكتساب العملاء.",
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
        url: "https://www.shopify.com/blog/performance-marketing",
        note: "فهم التسويق القائم على الأداء وكيفية ربط الإنفاق الإعلاني بنتائج قابلة للقياس مثل المبيعات والعملاء المحتملين والتحويلات.",
      },

      {
        id: "knowledge-2",
        title: "Paid Advertising Fundamentals",
        url: "https://skillshop.withgoogle.com/",
        note: "أساسيات الإعلانات المدفوعة وأنواع الحملات والمزايدة والاستهداف وإدارة الميزانيات.",
      },

      {
        id: "knowledge-3",
        title: "Google Ads Fundamentals",
        url: "https://support.google.com/google-ads/",
        note: "فهم بنية حساب Google Ads والحملات والمجموعات الإعلانية والكلمات المفتاحية والإعلانات والمزايدات.",
      },

      {
        id: "knowledge-4",
        title: "Meta Ads Fundamentals",
        url: "https://www.facebook.com/business/learn",
        note: "فهم Meta Ads Manager وإنشاء الحملات الإعلانية على Facebook وInstagram وتحديد أهداف التسويق.",
      },

      {
        id: "knowledge-5",
        title: "Campaign Objectives",
        url: "https://www.facebook.com/business/ads/ad-objectives",
        note: "اختيار أهداف الحملات المناسبة مثل Awareness وTraffic وEngagement وLeads وSales.",
      },

      {
        id: "knowledge-6",
        title: "Audience Targeting",
        url: "https://support.google.com/google-ads/answer/2497941",
        note: "فهم الاستهداف الديموغرافي والجغرافي والسلوكي والاهتمامات والجماهير المخصصة.",
      },

      {
        id: "knowledge-7",
        title: "Keyword Research for PPC",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "تحليل الكلمات المفتاحية ونية البحث وحجم البحث والمنافسة وتكلفة النقرة المتوقعة.",
      },

      {
        id: "knowledge-8",
        title: "Bidding Strategies",
        url: "https://support.google.com/google-ads/answer/2472725",
        note: "فهم استراتيجيات المزايدة مثل Maximize Clicks وMaximize Conversions وTarget CPA وTarget ROAS.",
      },

      {
        id: "knowledge-9",
        title: "Marketing Funnel",
        url: "https://www.hubspot.com/marketing-funnel",
        note: "فهم مراحل رحلة العميل من Awareness إلى Consideration ثم Conversion وRetention.",
      },

      {
        id: "knowledge-10",
        title: "Conversion Tracking",
        url: "https://support.google.com/google-ads/answer/1722022",
        note: "قياس الإجراءات المهمة مثل عمليات الشراء وإرسال النماذج والمكالمات والتسجيلات.",
      },

      {
        id: "knowledge-11",
        title: "Google Analytics 4",
        url: "https://support.google.com/analytics/",
        note: "تحليل مصادر الزيارات وسلوك المستخدمين والأحداث والتحويلات وأداء الحملات التسويقية.",
      },

      {
        id: "knowledge-12",
        title: "Google Tag Manager",
        url: "https://developers.google.com/tag-platform/tag-manager",
        note: "إدارة أكواد التتبع وTags وTriggers وVariables وقياس الأحداث دون تعديل الكود في كل مرة.",
      },

      {
        id: "knowledge-13",
        title: "Meta Pixel",
        url: "https://www.facebook.com/business/tools/meta-pixel",
        note: "فهم Meta Pixel واستخدامه لقياس نشاط الزوار والتحويلات على المواقع.",
      },

      {
        id: "knowledge-14",
        title: "Conversions API",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
        note: "فهم إرسال أحداث التحويل من الخادم إلى Meta لتحسين دقة القياس ودعم Pixel.",
      },

      {
        id: "knowledge-15",
        title: "UTM Parameters",
        url: "https://support.google.com/analytics/answer/10917952",
        note: "استخدام معاملات UTM لتحديد مصادر الحملات والوسائط الإعلانية وأسماء الحملات داخل أدوات التحليل.",
      },

      {
        id: "knowledge-16",
        title: "Key Performance Indicators (KPIs)",
        url: "https://support.google.com/google-ads/answer/2404032",
        note: "اختيار مؤشرات الأداء المناسبة وفق أهداف الحملة مثل CPC وCTR وCPA وROAS وConversion Rate.",
      },

      {
        id: "knowledge-17",
        title: "Cost Per Click (CPC)",
        url: "https://support.google.com/google-ads/answer/116495",
        note: "فهم تكلفة النقرة والعوامل المؤثرة فيها وكيفية تحليلها وتحسينها.",
      },

      {
        id: "knowledge-18",
        title: "Click-Through Rate (CTR)",
        url: "https://support.google.com/google-ads/answer/2615875",
        note: "قياس نسبة النقرات إلى مرات الظهور وتقييم جاذبية الإعلانات وملاءمتها للجمهور.",
      },

      {
        id: "knowledge-19",
        title: "Cost Per Acquisition (CPA)",
        url: "https://support.google.com/google-ads/",
        note: "حساب تكلفة الحصول على عميل أو تحويل وتقييم كفاءة الإنفاق الإعلاني.",
      },

      {
        id: "knowledge-20",
        title: "Return on Ad Spend (ROAS)",
        url: "https://support.google.com/google-ads/",
        note: "قياس الإيرادات الناتجة عن الإعلانات مقارنة بالإنفاق الإعلاني.",
      },

      {
        id: "knowledge-21",
        title: "Return on Investment (ROI)",
        url: "https://www.investopedia.com/terms/r/returnoninvestment.asp",
        note: "قياس العائد على الاستثمار مع مراعاة التكاليف والإيرادات المرتبطة بالنشاط التسويقي.",
      },

      {
        id: "knowledge-22",
        title: "Conversion Rate Optimization (CRO)",
        url: "https://cxl.com/blog/conversion-rate-optimization/",
        note: "تحسين تجربة المستخدم وصفحات الهبوط والنماذج لزيادة نسبة الزوار الذين ينفذون الإجراء المطلوب.",
      },

      {
        id: "knowledge-23",
        title: "Landing Page Optimization",
        url: "https://unbounce.com/landing-page/",
        note: "تصميم وتحسين صفحات الهبوط بما يتوافق مع الرسالة الإعلانية والجمهور المستهدف وهدف التحويل.",
      },

      {
        id: "knowledge-24",
        title: "A/B Testing",
        url: "https://vwo.com/ab-testing/",
        note: "مقارنة نسخ مختلفة من الإعلانات أو صفحات الهبوط أو العناصر التسويقية لتحديد الأفضل بناءً على البيانات.",
      },

      {
        id: "knowledge-25",
        title: "Remarketing & Retargeting",
        url: "https://support.google.com/google-ads/answer/2453998",
        note: "إعادة استهداف المستخدمين الذين تفاعلوا مع الموقع أو التطبيق أو المحتوى الإعلاني وفق إعدادات الخصوصية والموافقات المطلوبة.",
      },

      {
        id: "knowledge-26",
        title: "Performance Max Campaigns",
        url: "https://support.google.com/google-ads/answer/10724817",
        note: "فهم حملات Performance Max التي تستخدم تقنيات Google للوصول إلى العملاء عبر قنواتها الإعلانية.",
      },

      {
        id: "knowledge-27",
        title: "Shopping Ads & E-commerce Advertising",
        url: "https://support.google.com/merchants/",
        note: "إدارة إعلانات المنتجات وفهم Product Feed وMerchant Center وتحسين ظهور المنتجات.",
      },

      {
        id: "knowledge-28",
        title: "TikTok Ads",
        url: "https://ads.tiktok.com/business/learn",
        note: "فهم TikTok Ads Manager وأنواع الحملات واستراتيجيات الاستهداف وقياس النتائج.",
      },

      {
        id: "knowledge-29",
        title: "LinkedIn Ads",
        url: "https://business.linkedin.com/marketing-solutions",
        note: "إدارة حملات B2B واستهداف الشركات وصناع القرار وجمع العملاء المحتملين.",
      },

      {
        id: "knowledge-30",
        title: "Microsoft Advertising",
        url: "https://about.ads.microsoft.com/",
        note: "فهم إعلانات البحث والتسوق على شبكة Microsoft وإدارة الحملات وتحليل الأداء.",
      },

      {
        id: "knowledge-31",
        title: "Creative Testing",
        url: "https://www.facebook.com/business/ads",
        note: "اختبار زوايا الرسائل الإعلانية والصور والفيديوهات والعناوين والـ Hooks لتحسين نتائج الحملات.",
      },

      {
        id: "knowledge-32",
        title: "Marketing Attribution",
        url: "https://support.google.com/analytics/answer/10596866",
        note: "فهم نماذج Attribution وكيفية توزيع قيمة التحويل بين نقاط الاتصال المختلفة في رحلة العميل.",
      },

      {
        id: "knowledge-33",
        title: "Customer Lifetime Value (CLV)",
        url: "https://www.shopify.com/blog/customer-lifetime-value",
        note: "تقدير القيمة الإجمالية المتوقعة من العميل خلال فترة علاقته بالشركة.",
      },

      {
        id: "knowledge-34",
        title: "Customer Acquisition Cost (CAC)",
        url: "https://www.shopify.com/blog/customer-acquisition-cost",
        note: "حساب تكلفة اكتساب العملاء وربطها بقيمة العميل والربحية.",
      },

      {
        id: "knowledge-35",
        title: "Marketing Budget Allocation",
        url: "https://support.google.com/google-ads/",
        note: "توزيع الميزانيات بين القنوات والحملات والجماهير وفق الأهداف والنتائج والربحية.",
      },

      {
        id: "knowledge-36",
        title: "Marketing Automation",
        url: "https://www.hubspot.com/products/marketing/automation",
        note: "أتمتة عمليات التسويق والمتابعة وتقسيم العملاء وإدارة مسارات التواصل.",
      },

      {
        id: "knowledge-37",
        title: "Lead Generation",
        url: "https://www.hubspot.com/marketing/lead-generation",
        note: "استراتيجيات جذب العملاء المحتملين وجمع بياناتهم وتأهيلهم وتحسين جودة Leads.",
      },

      {
        id: "knowledge-38",
        title: "E-commerce Performance Marketing",
        url: "https://www.shopify.com/blog/ecommerce-marketing",
        note: "إدارة حملات المتاجر الإلكترونية وتحليل المبيعات ومتوسط قيمة الطلب ومعدل التحويل وربحية المنتجات.",
      },

      {
        id: "knowledge-39",
        title: "Marketing Data Analysis",
        url: "https://support.google.com/looker-studio/",
        note: "تحليل بيانات الحملات وربط مصادر البيانات وتحويل الأرقام إلى قرارات تسويقية.",
      },

      {
        id: "knowledge-40",
        title: "Privacy & Advertising Measurement",
        url: "https://www.google.com/about/company/user-consent-policy/",
        note: "فهم تأثير الخصوصية وموافقات المستخدمين وقيود التتبع على قياس الحملات والإعلانات الرقمية.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات الاحترافية
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Traditional Media Planning",
          year: null,
          url: "",
          note: "تخطيط الحملات الإعلانية باستخدام الصحف والمجلات والراديو والتلفزيون واللوحات الإعلانية، وتحديد الجمهور والميزانية ومواعيد النشر والتكلفة المتوقعة قبل ظهور منصات الإعلان الرقمية.",
        },
        {
          id: "before-2",
          title: "Manual Audience Research",
          year: null,
          url: "",
          note: "دراسة الجمهور من خلال المقابلات واستبيانات العملاء وملاحظات فرق المبيعات وخدمة العملاء، لفهم الاحتياجات والاعتراضات ودوافع الشراء وبناء شرائح العملاء.",
        },
        {
          id: "before-3",
          title: "Manual Media Buying",
          year: null,
          url: "",
          note: "التفاوض المباشر مع الصحف والقنوات الإذاعية والتلفزيونية وأصحاب المساحات الإعلانية لحجز المساحات وتحديد الأسعار ومواعيد عرض الإعلانات ومتابعة تنفيذ الاتفاقات.",
        },
        {
          id: "before-4",
          title: "Manual Campaign Tracking",
          year: null,
          url: "",
          note: "قياس نتائج الحملات باستخدام أكواد الخصم وأرقام الهواتف المخصصة ونماذج الاستفسارات وسجلات المبيعات، وربط العملاء بمصدر الإعلان يدويًا.",
        },
        {
          id: "before-5",
          title: "Manual Budget Allocation",
          year: null,
          url: "",
          note: "توزيع الميزانية بين القنوات والحملات باستخدام الجداول الورقية والحسابات اليدوية، ومقارنة التكلفة بالنتائج لتحديد القنوات التي تستحق زيادة الإنفاق.",
        },
        {
          id: "before-6",
          title: "Manual A/B Testing",
          year: null,
          url: "",
          note: "اختبار نسختين من الإعلان أو العرض أو الرسالة التسويقية عن طريق تقسيم الجمهور ومقارنة النتائج يدويًا، قبل انتشار أدوات الاختبارات الرقمية.",
        },
        {
          id: "before-7",
          title: "Manual Sales & Revenue Reporting",
          year: null,
          url: "",
          note: "تجميع أرقام المبيعات والإيرادات وتكاليف الحملات من الفواتير وسجلات المبيعات وتقارير الفرق المختلفة، ثم حساب مؤشرات الأداء والربحية يدويًا.",
        },
        {
          id: "before-8",
          title: "Direct Response Marketing",
          year: null,
          url: "",
          note: "تصميم حملات هدفها دفع الجمهور إلى إجراء قابل للقياس، مثل الاتصال أو إرسال طلب أو استخدام كوبون أو الشراء، بدل الاكتفاء بقياس الانتشار والوعي بالعلامة التجارية.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/microsoft-365/excel",
          note: "تحليل بيانات الإعلانات والميزانيات والإيرادات، وبناء Forecasts ونماذج CAC وROAS وROI، واستخدام Pivot Tables وPower Query لمقارنة أداء القنوات والحملات.",
        },
        {
          id: "tool-2",
          title: "Google Ads",
          year: 2000,
          url: "https://ads.google.com/",
          note: "إنشاء وإدارة حملات Search وDisplay وVideo وShopping وPerformance Max، ومتابعة الإنفاق والتحويلات وتكلفة النتائج وتحسين أداء الإعلانات.",
        },
        {
          id: "tool-3",
          title: "Mailchimp",
          year: 2001,
          url: "https://mailchimp.com/",
          note: "إنشاء وإدارة حملات البريد الإلكتروني وتقسيم الجمهور ومتابعة معدلات الفتح والنقر والتحويل، وربط البريد الإلكتروني باستراتيجية اكتساب العملاء والاحتفاظ بهم.",
        },
        {
          id: "tool-4",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل الزيارات ومصادر الاكتساب وسلوك المستخدم والأحداث والتحويلات والإيرادات. الإصدار المستخدم حاليًا هو Google Analytics 4.",
        },
        {
          id: "tool-5",
          title: "Google Search Ads 360",
          year: 2006,
          url: "https://marketingplatform.google.com/about/search-ads-360/",
          note: "إدارة وتحسين حملات البحث المدفوعة على نطاق واسع، ومتابعة الأداء والمزايدات والميزانيات عبر محركات البحث والحسابات الإعلانية.",
        },
        {
          id: "tool-6",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "إدارة ميزانيات الحملات وبيانات الأداء، واستخدام المعادلات والرسوم البيانية والجداول المحورية لإعداد تقارير ومقارنة نتائج القنوات.",
        },
        {
          id: "tool-7",
          title: "HubSpot Marketing Hub",
          year: 2006,
          url: "https://www.hubspot.com/products/marketing",
          note: "إدارة العملاء المحتملين وMarketing Automation وحملات البريد الإلكتروني وصفحات الهبوط، وربط الأنشطة التسويقية بمراحل المبيعات وقياس نتائجها.",
        },
        {
          id: "tool-8",
          title: "Microsoft Advertising",
          year: 2006,
          url: "https://ads.microsoft.com/",
          note: "إنشاء وإدارة حملات البحث المدفوعة على شبكة Microsoft، واستهداف الجمهور ومتابعة النقرات والتحويلات وتكلفة اكتساب العملاء.",
        },
        {
          id: "tool-9",
          title: "Meta Ads Manager",
          year: 2007,
          url: "https://www.facebook.com/adsmanager/",
          note: "إدارة حملات Facebook وInstagram وإنشاء الإعلانات وتحديد الجمهور والميزانيات ومتابعة الأداء والتحويلات وتحسين الإنفاق الإعلاني.",
        },
        {
          id: "tool-10",
          title: "LinkedIn Campaign Manager",
          year: 2008,
          url: "https://www.linkedin.com/campaignmanager/",
          note: "إدارة حملات B2B واستهداف الشركات والمهنيين وصناع القرار حسب الوظيفة والقطاع وحجم الشركة، وجمع العملاء المحتملين ومتابعة نتائج الحملات.",
        },
        {
          id: "tool-11",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "تحليل المنافسين والكلمات المفتاحية والإعلانات ونتائج البحث، واكتشاف فرص التسويق الرقمي ومصادر الزيارات التي يمكن أن تدعم استراتيجية اكتساب العملاء.",
        },
        {
          id: "tool-12",
          title: "Unbounce",
          year: 2009,
          url: "https://unbounce.com/",
          note: "إنشاء وتحسين Landing Pages للحملات الإعلانية، وتجربة نسخ مختلفة من الصفحات والعروض بهدف رفع معدلات التحويل.",
        },
        {
          id: "tool-13",
          title: "VWO",
          year: 2009,
          url: "https://vwo.com/",
          note: "تنفيذ تجارب A/B Testing وتحليل سلوك المستخدم واختبار عناصر صفحات الهبوط، وقياس تأثير التغييرات على Conversion Rate.",
        },
        {
          id: "tool-14",
          title: "Optimizely",
          year: 2010,
          url: "https://www.optimizely.com/",
          note: "إدارة تجارب A/B Testing والتجارب الرقمية، ومقارنة نسخ الصفحات والعناصر التسويقية لتحسين تجربة المستخدم ومعدلات التحويل.",
        },
        {
          id: "tool-15",
          title: "Google Merchant Center",
          year: 2010,
          url: "https://merchants.google.com/",
          note: "إدارة بيانات المنتجات وProduct Feeds ومراجعة الأسعار والتوفر والصور، وتجهيز المنتجات للظهور في إعلانات Shopping والقنوات التجارية التابعة لـ Google.",
        },
        {
          id: "tool-16",
          title: "Google BigQuery",
          year: 2011,
          url: "https://cloud.google.com/bigquery",
          note: "تخزين وتحليل مجموعات كبيرة من بيانات التسويق والإعلانات باستخدام SQL، ودمج بيانات الحملات والمبيعات والعملاء لإعداد تحليلات وتقارير متقدمة.",
        },
        {
          id: "tool-17",
          title: "AppsFlyer",
          year: 2011,
          url: "https://www.appsflyer.com/",
          note: "قياس أداء حملات التطبيقات وتحليل اكتساب المستخدمين وعمليات التثبيت والأحداث والإيرادات، ومقارنة مصادر الاكتساب وقياس Mobile Attribution.",
        },
        {
          id: "tool-18",
          title: "Klaviyo",
          year: 2012,
          url: "https://www.klaviyo.com/",
          note: "إدارة حملات Email Marketing وSMS Marketing وأتمتة التواصل مع عملاء المتاجر الإلكترونية، وتقسيم الجمهور حسب سلوك الشراء ومتابعة الإيرادات الناتجة عن الحملات.",
        },
        {
          id: "tool-19",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة Tags وTriggers وVariables وتنفيذ أنظمة التتبع وقياس التحويلات، وربط أدوات التحليل والإعلانات بأحداث الموقع والتطبيق دون تعديل الكود في كل مرة.",
        },
        {
          id: "tool-20",
          title: "Google Keyword Planner",
          year: 2013,
          url: "https://ads.google.com/home/tools/keyword-planner/",
          note: "البحث عن الكلمات المفتاحية وتحليل حجم البحث وتقديرات تكلفة النقر والمنافسة، واستخدام النتائج في تخطيط حملات Search وتقدير الميزانيات.",
        },
        {
          id: "tool-21",
          title: "Supermetrics",
          year: 2013,
          url: "https://supermetrics.com/",
          note: "استخراج بيانات الحملات من المنصات الإعلانية والتحليلات المختلفة وربطها بأدوات التقارير. يمكن استخدام Supermetrics for Google Sheets لسحب البيانات مباشرة إلى Google Sheets.",
        },
        {
          id: "tool-22",
          title: "Snapchat Ads Manager",
          year: 2014,
          url: "https://forbusiness.snapchat.com/",
          note: "إنشاء وإدارة حملات Snapchat الإعلانية واستهداف الجمهور وقياس النتائج، ومتابعة أداء إعلانات الفيديو والـ Stories والتحويلات.",
        },
        {
          id: "tool-23",
          title: "Pinterest Ads",
          year: 2014,
          url: "https://ads.pinterest.com/",
          note: "إنشاء حملات Pinterest للترويج للمنتجات والمحتوى، والوصول إلى جمهور يبحث عن أفكار ومنتجات وزيادة الزيارات والتحويلات.",
        },
        {
          id: "tool-24",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "تحليل سلوك المستخدمين من خلال Heatmaps وSession Recordings وFeedback، واكتشاف نقاط الاحتكاك في صفحات الهبوط التي قد تؤثر على التحويل.",
        },
        {
          id: "tool-25",
          title: "Funnel.io",
          year: 2014,
          url: "https://funnel.io/",
          note: "تجميع وتنظيم بيانات التسويق والإعلانات من مصادر متعددة، وتوحيد البيانات وتجهيزها للتحليل وإعداد تقارير الأداء.",
        },
        {
          id: "tool-26",
          title: "Branch",
          year: 2014,
          url: "https://www.branch.io/",
          note: "قياس وتحليل حملات تطبيقات الموبايل وتحسين تجربة الانتقال من الإعلان إلى التطبيق، باستخدام Deep Linking وAttribution لفهم مصادر اكتساب المستخدمين.",
        },
        {
          id: "tool-27",
          title: "Google Skillshop",
          year: 2017,
          url: "https://skillshop.withgoogle.com/",
          note: "التعلم والحصول على شهادات Google Ads وGoogle Analytics والمنتجات التسويقية، والتدرب على مفاهيم إعداد الحملات وقياس الأداء وتحسين النتائج.",
        },
        {
          id: "tool-28",
          title: "TikTok Ads Manager",
          year: 2017,
          url: "https://ads.tiktok.com/",
          note: "إنشاء وإدارة حملات TikTok وتحليل النتائج وتحسين الاستهداف والإعلانات، ومتابعة الإنفاق والتحويلات وأداء الفيديوهات الإعلانية.",
        },
        {
          id: "tool-29",
          title: "Ahrefs",
          year: 2010,
          url: "https://ahrefs.com/",
          note: "تحليل المنافسين والكلمات المفتاحية والبحث العضوي والروابط الخلفية، واستخدام البيانات لفهم فرص النمو في القنوات التسويقية.",
        },
        {
          id: "tool-30",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء Dashboards وتقارير تفاعلية لمتابعة الإنفاق والإيرادات والتحويلات ومؤشرات الأداء، وربط مصادر البيانات المتاحة في لوحة موحدة.",
        },
        {
          id: "tool-31",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "التعاون مع فرق التصميم وتجهيز نماذج صفحات الهبوط والإعلانات والواجهات، ومراجعة الـ Creatives وإضافة الملاحظات قبل إطلاق الحملات.",
        },
        {
          id: "tool-32",
          title: "Adobe Express",
          year: 2021,
          url: "https://www.adobe.com/express/",
          note: "إنتاج التصميمات والمواد الإعلانية ومحتوى منصات التواصل الاجتماعي، وتجهيز نسخ بصرية متعددة للحملات بمقاسات تناسب قنوات الإعلان.",
        },
        {
          id: "tool-33",
          title: "Triple Whale",
          year: 2021,
          url: "https://www.triplewhale.com/",
          note: "تحليل أداء متاجر التجارة الإلكترونية والإعلانات والإيرادات ومؤشرات الربحية، وتجميع بيانات المتجر والقنوات التسويقية لمتابعة أداء النشاط التجاري.",
        },
        {
          id: "tool-34",
          title: "Northbeam",
          year: 2019,
          url: "https://www.northbeam.io/",
          note: "تحليل أداء قنوات التسويق وMarketing Attribution وقياس تأثير الإنفاق الإعلاني، ومساعدة العلامات التجارية على فهم مساهمة القنوات في الإيرادات.",
        },
        {
          id: "tool-35",
          title: "Microsoft Clarity",
          year: 2020,
          url: "https://clarity.microsoft.com/",
          note: "تحليل تفاعل المستخدمين مع صفحات الهبوط والمواقع باستخدام Heatmaps وتسجيلات الجلسات، واكتشاف مشكلات الاستخدام ونقاط التسرب في رحلة التحويل.",
        },
        {
          id: "tool-36",
          title: "Zapier",
          year: 2011,
          url: "https://zapier.com/",
          note: "أتمتة المهام وربط منصات الإعلانات والتحليلات وأدوات إدارة العملاء، مثل نقل بيانات Leads إلى CRM وإرسال إشعارات وتقارير تلقائية.",
        },
        {
          id: "tool-37",
          title: "Make",
          year: 2012,
          url: "https://www.make.com/",
          note: "إنشاء Workflows لأتمتة نقل البيانات والمهام التسويقية وربط الأدوات المختلفة، مثل مزامنة بيانات الحملات والعملاء وإعداد تقارير دورية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Google Performance Max",
          year: 2021,
          url: "https://support.google.com/google-ads/answer/10724817",
          note: "نوع حملات يعتمد على Google AI للوصول إلى العملاء عبر قنوات Google المختلفة، مثل Search وYouTube وDisplay وDiscover وGmail وMaps، باستخدام أهداف التحويل والميزانية والمواد الإعلانية التي يوفرها المعلن.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحليل بيانات الحملات والجمهور والمنافسين، وتوليد أفكار الـ Creatives والرسائل الإعلانية، ومراجعة تقارير الأداء وبناء Forecasts والمساعدة في إعداد خطط الاختبار وتوزيع الميزانيات.",
        },
        {
          id: "ai-3",
          title: "Meta Advantage+",
          year: 2022,
          url: "https://www.facebook.com/business/ads/advantage-plus",
          note: "مجموعة حلول Meta المعتمدة على الذكاء الاصطناعي والأتمتة لتحسين جوانب من استهداف الجمهور وتوزيع الميزانية وتوصيل الإعلانات والـ Creatives، حسب نوع الحملة والميزات المتاحة.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل تقارير التسويق وملفات البيانات، وتلخيص أبحاث السوق والمنافسين، وتوليد أفكار الحملات والـ Creatives، والمساعدة في إعداد تقارير وتوصيات لتحسين الأداء.",
        },
        {
          id: "ai-5",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل ملفات الأداء والبيانات الطويلة، ومراجعة استراتيجيات التسويق، وإعداد خطط الاختبار والـ Forecasts، والمساعدة في كتابة Scripts لتحليل البيانات وأتمتة المهام.",
        },
        {
          id: "ai-6",
          title: "TikTok Smart+",
          year: 2024,
          url: "https://ads.tiktok.com/",
          note: "حل إعلاني يعتمد على الأتمتة والذكاء الاصطناعي للمساعدة في إدارة جوانب من الاستهداف والـ Creatives وتوزيع الإعلانات وتحسين الأداء، مع متابعة النتائج وفق هدف الحملة.",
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
        title: "Complete Performance Marketing Campaign",
        url: "https://www.facebook.com/business/ads",
        note: "إنشاء وإدارة حملة إعلانية متكاملة بهدف تحقيق نتائج قابلة للقياس، بداية من تحديد الهدف والجمهور والميزانية وحتى تحليل النتائج وتحسين الأداء.",
      },
      {
        id: "practice-2",
        title: "Meta Ads Campaign Setup",
        url: "https://www.facebook.com/business/ads",
        note: "إنشاء حملات إعلانية على Facebook وInstagram باستخدام Ads Manager، وتحديد الأهداف والجماهير والميزانيات وأماكن ظهور الإعلانات.",
      },
      {
        id: "practice-3",
        title: "Google Search Ads Campaign",
        url: "https://ads.google.com/",
        note: "إنشاء حملات Google Search لاستهداف العملاء الذين يبحثون عن المنتجات والخدمات، مع إعداد الكلمات المفتاحية والإعلانات واستراتيجيات المزايدة.",
      },
      {
        id: "practice-4",
        title: "Google Display & YouTube Ads",
        url: "https://ads.google.com/",
        note: "إنشاء حملات Display وYouTube للوصول إلى الجمهور المستهدف وزيادة الوعي بالعلامة التجارية وتحقيق أهداف التسويق.",
      },
      {
        id: "practice-5",
        title: "TikTok Ads Campaign",
        url: "https://ads.tiktok.com/",
        note: "إنشاء حملات TikTok Ads واختبار الفيديوهات الإعلانية والجماهير المختلفة وتحليل تكلفة النتائج.",
      },
      {
        id: "practice-6",
        title: "Campaign Budget Allocation",
        url: "https://support.google.com/google-ads/",
        note: "توزيع الميزانية الإعلانية بين المنصات والحملات بناءً على الأداء والعائد المتوقع وأهداف النشاط التجاري.",
      },
      {
        id: "practice-7",
        title: "Audience Research & Targeting",
        url: "https://www.facebook.com/business/learn",
        note: "تحليل الجمهور المستهدف وتحديد الخصائص الديموغرافية والاهتمامات والسلوكيات وإنشاء Custom Audiences وLookalike Audiences.",
      },
      {
        id: "practice-8",
        title: "Conversion Tracking Setup",
        url: "https://support.google.com/tagmanager/",
        note: "إعداد وتتبع التحويلات مثل عمليات الشراء وإرسال النماذج والاتصالات والتسجيلات باستخدام أدوات التتبع المناسبة.",
      },
      {
        id: "practice-9",
        title: "Google Analytics 4 Integration",
        url: "https://analytics.google.com/",
        note: "ربط الحملات الإعلانية بـ GA4 وتحليل مصادر الزيارات وسلوك المستخدمين والأحداث والتحويلات.",
      },
      {
        id: "practice-10",
        title: "Google Tag Manager Implementation",
        url: "https://tagmanager.google.com/",
        note: "إعداد Tags وTriggers وVariables لتتبع الأحداث والتحويلات دون الحاجة إلى تعديل الكود في كل مرة.",
      },
      {
        id: "practice-11",
        title: "Meta Pixel Implementation",
        url: "https://www.facebook.com/business/tools/meta-pixel",
        note: "تثبيت Meta Pixel وإعداد أحداث القياس ومراجعة تسجيل عمليات الشراء وإضافة المنتجات إلى السلة.",
      },
      {
        id: "practice-12",
        title: "Conversions API Setup",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
        note: "فهم وتطبيق Conversions API لتحسين إرسال بيانات الأحداث والتحويلات من الخادم إلى Meta.",
      },
      {
        id: "practice-13",
        title: "A/B Testing Campaigns",
        url: "https://www.optimizely.com/",
        note: "اختبار أكثر من نسخة للإعلانات أو صفحات الهبوط أو العروض التسويقية ومقارنة النتائج بناءً على مؤشرات أداء واضحة.",
      },
      {
        id: "practice-14",
        title: "Landing Page Optimization",
        url: "https://unbounce.com/",
        note: "تحسين صفحات الهبوط من حيث العنوان والعرض والمحتوى والتصميم وسرعة التحميل ووضوح Call To Action لزيادة معدل التحويل.",
      },
      {
        id: "practice-15",
        title: "Creative Testing",
        url: "https://www.facebook.com/business/ads",
        note: "اختبار الصور والفيديوهات والعناوين والرسائل الإعلانية المختلفة لمعرفة العناصر الأكثر تأثيرًا في النتائج.",
      },
      {
        id: "practice-16",
        title: "Remarketing Campaign",
        url: "https://ads.google.com/",
        note: "إنشاء حملات إعادة استهداف للأشخاص الذين زاروا الموقع أو تفاعلوا مع المنتجات ولم يكملوا عملية الشراء.",
      },
      {
        id: "practice-17",
        title: "E-commerce Performance Marketing",
        url: "https://www.shopify.com/",
        note: "إدارة الحملات الإعلانية لمتجر إلكتروني وتحليل المبيعات وقيمة الطلب ومتوسط تكلفة الشراء والعائد على الإنفاق الإعلاني.",
      },
      {
        id: "practice-18",
        title: "ROAS & ROI Analysis",
        url: "https://support.google.com/google-ads/",
        note: "حساب وتحليل ROAS وROI وربط الإنفاق الإعلاني بالعائد الفعلي والربحية.",
      },
      {
        id: "practice-19",
        title: "Lead Generation Campaign",
        url: "https://www.facebook.com/business/ads",
        note: "إنشاء حملات Lead Generation لجمع بيانات العملاء المحتملين وتحليل جودة العملاء وتكلفة الحصول على كل Lead.",
      },
      {
        id: "practice-20",
        title: "Performance Marketing Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboard لمتابعة الإنفاق والوصول والنقرات والتحويلات وCPA وROAS ونتائج الحملات عبر المنصات.",
      },
      {
        id: "practice-21",
        title: "UTM Tracking Implementation",
        url: "https://ga-dev-tools.google/campaign-url-builder/",
        note: "إنشاء UTM Parameters لتحديد مصادر الحملات والوسائط الإعلانية والتمييز بين نتائج الإعلانات المختلفة.",
      },
      {
        id: "practice-22",
        title: "Marketing Funnel Optimization",
        url: "https://www.hubspot.com/",
        note: "تصميم وتحليل مراحل التسويق من الوعي والاهتمام إلى التحويل والشراء وإعادة الاستهداف.",
      },
      {
        id: "practice-23",
        title: "Mobile App Performance Campaign",
        url: "https://ads.google.com/",
        note: "إنشاء حملات لاكتساب مستخدمي التطبيقات وتحليل Install Rate وتكلفة التثبيت والأحداث داخل التطبيق.",
      },
      {
        id: "practice-24",
        title: "Competitor Advertising Analysis",
        url: "https://www.facebook.com/ads/library/",
        note: "تحليل إعلانات المنافسين والرسائل التسويقية والعروض والكرياتيف المستخدم لاستخراج فرص تحسين الحملات.",
      },
      {
        id: "practice-25",
        title: "Performance Marketing Strategy",
        url: "https://www.thinkwithgoogle.com/",
        note: "إعداد استراتيجية أداء متكاملة تتضمن الأهداف والميزانية والجمهور والقنوات ومؤشرات الأداء وخطة التحسين.",
      },
      {
        id: "practice-26",
        title: "Marketing Automation",
        url: "https://www.hubspot.com/products/marketing",
        note: "تطبيق Automation في متابعة العملاء المحتملين وإرسال الرسائل التسويقية وربط مراحل التحويل.",
      },
      {
        id: "practice-27",
        title: "Customer Acquisition Cost Analysis",
        url: "https://www.shopify.com/blog/customer-acquisition-cost",
        note: "حساب وتحليل CAC ومقارنة تكلفة اكتساب العملاء بين الحملات والمنصات المختلفة.",
      },
      {
        id: "practice-28",
        title: "Customer Lifetime Value Analysis",
        url: "https://www.shopify.com/blog/customer-lifetime-value",
        note: "تحليل CLV لفهم القيمة طويلة الأجل للعملاء وتقييم جدوى الإنفاق على اكتساب عملاء جدد.",
      },
      {
        id: "practice-29",
        title: "Performance Marketing for Egyptian Market",
        url: "https://www.facebook.com/business/ads",
        note: "تنفيذ حملات تستهدف السوق المصري مع مراعاة سلوك المستهلك والقدرة الشرائية وطرق الدفع والتوصيل والمناطق الجغرافية.",
      },
      {
        id: "practice-30",
        title: "Performance Marketing Portfolio Project",
        url: "https://lookerstudio.google.com/",
        note: "تنفيذ مشروع تطبيقي متكامل يتضمن إعداد الحملات وتحليل البيانات وتحسين الأداء وإعداد تقارير موثقة بالنتائج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "High Cost Per Click (CPC)",
        url: "https://support.google.com/google-ads/",
        note: "تحليل المنافسة وجودة الإعلانات والكلمات المفتاحية والجمهور واستراتيجيات المزايدة لتحديد أسباب ارتفاع تكلفة النقرة.",
      },
      {
        id: "troubleshooting-2",
        title: "High Cost Per Acquisition (CPA)",
        url: "https://www.facebook.com/business/ads",
        note: "مراجعة الجمهور والكرياتيف وصفحة الهبوط ومعدل التحويل وتكلفة الإعلانات لتحديد أسباب ارتفاع تكلفة اكتساب العميل.",
      },
      {
        id: "troubleshooting-3",
        title: "Low ROAS",
        url: "https://support.google.com/google-ads/",
        note: "تحليل قيمة المبيعات وتكلفة الحملات ومتوسط قيمة الطلب ومعدلات التحويل لتحديد أسباب انخفاض العائد على الإنفاق الإعلاني.",
      },
      {
        id: "troubleshooting-4",
        title: "Low Conversion Rate",
        url: "https://analytics.google.com/",
        note: "مراجعة تجربة المستخدم وصفحة الهبوط والعرض التسويقي وسرعة الموقع ومدى تطابق الإعلان مع احتياجات الجمهور.",
      },
      {
        id: "troubleshooting-5",
        title: "Meta Pixel Not Tracking Events",
        url: "https://www.facebook.com/business/tools/meta-pixel",
        note: "مراجعة تثبيت Pixel وإعداد الأحداث واختبار Event Manager والتحقق من عدم وجود تعارض بين أكواد التتبع.",
      },
      {
        id: "troubleshooting-6",
        title: "Google Ads Conversion Tracking Issues",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة Conversion Actions وGoogle Tag Manager وإعدادات Attribution والتأكد من تسجيل التحويلات بصورة صحيحة.",
      },
      {
        id: "troubleshooting-7",
        title: "Campaign Not Spending Budget",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة حالة الحملة والمزايدات والجمهور والاستهداف والميزانية وأهلية الإعلانات للظهور.",
      },
      {
        id: "troubleshooting-8",
        title: "Ad Rejection",
        url: "https://transparency.meta.com/policies/ad-standards/",
        note: "مراجعة سياسات المنصة ونصوص الإعلانات والصور وصفحات الهبوط وتعديل العناصر المخالفة وفق سياسات الإعلان.",
      },
      {
        id: "troubleshooting-9",
        title: "High Frequency & Ad Fatigue",
        url: "https://www.facebook.com/business/ads",
        note: "تحليل Frequency ومؤشرات تراجع التفاعل وتجديد الكرياتيف واختبار رسائل وجماهير مختلفة.",
      },
      {
        id: "troubleshooting-10",
        title: "Low Quality Leads",
        url: "https://www.facebook.com/business/ads",
        note: "مراجعة إعدادات الجمهور ونموذج جمع البيانات والرسائل الإعلانية وآلية تأهيل العملاء المحتملين بالتعاون مع فريق المبيعات.",
      },
      {
        id: "troubleshooting-11",
        title: "Landing Page Loading Slowly",
        url: "https://pagespeed.web.dev/",
        note: "تحليل سرعة صفحة الهبوط وتحسين الصور والملفات البرمجية والخادم وتجربة المستخدم على الموبايل.",
      },
      {
        id: "troubleshooting-12",
        title: "High Clicks but No Conversions",
        url: "https://analytics.google.com/",
        note: "مراجعة جودة الزيارات وتطابق الإعلان مع صفحة الهبوط وسهولة إتمام عملية الشراء أو إرسال النموذج.",
      },
      {
        id: "troubleshooting-13",
        title: "Mismatch Between Ad Platform and GA4 Data",
        url: "https://support.google.com/analytics/",
        note: "مراجعة Attribution Models وUTM Parameters ونوافذ الإسناد وإعدادات التوقيت واختلاف طرق احتساب التحويلات.",
      },
      {
        id: "troubleshooting-14",
        title: "Duplicate Conversion Tracking",
        url: "https://tagmanager.google.com/",
        note: "فحص إعدادات Tags والأحداث والتأكد من عدم تسجيل التحويل نفسه أكثر من مرة.",
      },
      {
        id: "troubleshooting-15",
        title: "Incorrect UTM Parameters",
        url: "https://ga-dev-tools.google/campaign-url-builder/",
        note: "مراجعة Source وMedium وCampaign والتأكد من توحيد أسماء الحملات وعدم وجود أخطاء في الروابط.",
      },
      {
        id: "troubleshooting-16",
        title: "Audience Saturation",
        url: "https://www.facebook.com/business/ads",
        note: "تحليل حجم الجمهور والتكرار وتراجع الأداء واختبار شرائح جديدة من العملاء المحتملين.",
      },
      {
        id: "troubleshooting-17",
        title: "Unexpected Increase in Ad Spend",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة إعدادات الميزانية واستراتيجيات المزايدة والتغييرات الأخيرة وسجل الحساب ومراقبة الإنفاق.",
      },
      {
        id: "troubleshooting-18",
        title: "Low Quality Score",
        url: "https://support.google.com/google-ads/",
        note: "تحسين ارتباط الإعلان بالكلمات المفتاحية وتجربة صفحة الهبوط ومكونات الإعلان.",
      },
      {
        id: "troubleshooting-19",
        title: "Shopping Ads Product Disapproval",
        url: "https://support.google.com/merchants/",
        note: "مراجعة بيانات المنتجات والأسعار والمخزون والصور وسياسات Google Merchant Center.",
      },
      {
        id: "troubleshooting-20",
        title: "Remarketing Audience Not Populating",
        url: "https://support.google.com/google-ads/",
        note: "مراجعة أكواد التتبع وتعريف الجماهير وشروط الإدراج وحجم الجمهور وفترة الاحتفاظ بالبيانات.",
      },
      {
        id: "troubleshooting-21",
        title: "Poor Mobile Conversion Performance",
        url: "https://pagespeed.web.dev/",
        note: "تحليل تجربة الموبايل وسرعة الموقع وسهولة التنقل وإتمام الدفع ووضوح الأزرار.",
      },
      {
        id: "troubleshooting-22",
        title: "Payment Failure on Landing Page",
        url: "https://analytics.google.com/",
        note: "مراجعة خطوات الدفع ورسائل الخطأ وطرق الدفع المتاحة والتنسيق مع فريق التطوير لمعالجة المشكلات.",
      },
      {
        id: "troubleshooting-23",
        title: "A/B Test Inconclusive Results",
        url: "https://www.optimizely.com/",
        note: "مراجعة حجم العينة ومدة الاختبار والاختلاف بين النسخ والتأكد من وجود بيانات كافية قبل اتخاذ القرار.",
      },
      {
        id: "troubleshooting-24",
        title: "Low Video Ad Engagement",
        url: "https://ads.tiktok.com/",
        note: "تحليل بداية الفيديو والرسالة الإعلانية والمدة والجمهور ومعدلات المشاهدة والتفاعل.",
      },
      {
        id: "troubleshooting-25",
        title: "Campaign Performance Drop",
        url: "https://analytics.google.com/",
        note: "مقارنة الأداء بالفترات السابقة ومراجعة التغييرات في الميزانية والجمهور والكرياتيف والمنافسة والموسمية.",
      },
      {
        id: "troubleshooting-26",
        title: "Attribution Discrepancies",
        url: "https://support.google.com/analytics/",
        note: "مراجعة نماذج Attribution ونوافذ الإسناد ومصادر البيانات والاختلاف بين المنصات في احتساب التحويلات.",
      },
      {
        id: "troubleshooting-27",
        title: "Meta Ads Learning Limited",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة حجم بيانات التحويل والميزانية وبنية مجموعات الإعلانات وتجنب التعديلات المتكررة التي تؤثر على استقرار التعلم.",
      },
      {
        id: "troubleshooting-28",
        title: "Incorrect Campaign Reporting",
        url: "https://lookerstudio.google.com/",
        note: "مراجعة مصادر البيانات وعمليات الربط والفلاتر والتواريخ ومعادلات حساب مؤشرات الأداء داخل التقارير.",
      },
      {
        id: "troubleshooting-29",
        title: "High Customer Acquisition Cost",
        url: "https://www.shopify.com/blog/customer-acquisition-cost",
        note: "تحليل تكلفة الإعلانات ومعدلات التحويل ومتوسط قيمة الطلب والقنوات التسويقية وتحسين كفاءة اكتساب العملاء.",
      },
      {
        id: "troubleshooting-30",
        title: "Performance Marketing Budget Inefficiency",
        url: "https://lookerstudio.google.com/",
        note: "تحليل توزيع الميزانية بين الحملات والمنصات ومقارنة النتائج الفعلية بالأهداف وإعادة تخصيص الإنفاق بناءً على الأداء والربحية.",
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
          title: "مراجعة أداء الحملات الإعلانية",
          url: "https://www.facebook.com/business/ads",
          note: "متابعة الحملات على Meta وGoogle Ads ومراجعة الإنفاق والوصول والنقرات والتحويلات وتكلفة النتائج.",
        },
        {
          id: "junior-day-2",
          title: "متابعة Google Ads",
          url: "https://ads.google.com/",
          note: "مراجعة حملات Search وDisplay ومتابعة الكلمات المفتاحية والإعلانات والميزانيات.",
        },
        {
          id: "junior-day-3",
          title: "متابعة Meta Ads Manager",
          url: "https://www.facebook.com/business/ads",
          note: "مراجعة أداء حملات Facebook وInstagram ومتابعة نتائج Ad Sets والإعلانات المختلفة.",
        },
        {
          id: "junior-day-4",
          title: "تحليل مؤشرات الأداء KPIs",
          url: "https://lookerstudio.google.com/",
          note: "متابعة CTR وCPC وCPM وCPA وROAS ومقارنة النتائج بالأهداف المحددة.",
        },
        {
          id: "junior-day-5",
          title: "مراجعة الميزانيات الإعلانية",
          url: "https://ads.google.com/",
          note: "متابعة الإنفاق اليومي والتأكد من توافق الميزانيات مع الخطة الإعلانية.",
        },
        {
          id: "junior-day-6",
          title: "مراجعة الإعلانات والكرياتيف",
          url: "https://www.facebook.com/business/ads",
          note: "متابعة الصور والفيديوهات والعناوين والنصوص الإعلانية وتحديد الإعلانات ذات الأداء الأفضل.",
        },
        {
          id: "junior-day-7",
          title: "تحليل الجمهور المستهدف",
          url: "https://www.facebook.com/business/learn",
          note: "مراجعة نتائج شرائح الجمهور والاهتمامات والمناطق الجغرافية وتحليل جودة الزيارات.",
        },
        {
          id: "junior-day-8",
          title: "فحص Conversion Tracking",
          url: "https://tagmanager.google.com/",
          note: "التأكد من تسجيل الأحداث والتحويلات ومراجعة أدوات التتبع بالتعاون مع الفريق المختص.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة Google Analytics 4",
          url: "https://analytics.google.com/",
          note: "تحليل مصادر الزيارات وسلوك المستخدمين والأحداث والنتائج الناتجة عن الحملات.",
        },
        {
          id: "junior-day-10",
          title: "إعداد تقرير أداء يومي",
          url: "https://lookerstudio.google.com/",
          note: "تجميع نتائج الحملات وتسجيل الإنفاق والتحويلات والتغيرات المهمة ومشاركتها مع الفريق.",
        },
        {
          id: "junior-day-11",
          title: "مراجعة صفحات الهبوط",
          url: "https://pagespeed.web.dev/",
          note: "فحص صفحات الهبوط والتأكد من عمل الروابط والنماذج وسرعة التحميل وتجربة الموبايل.",
        },
        {
          id: "junior-day-12",
          title: "متابعة المنافسين",
          url: "https://www.facebook.com/ads/library/",
          note: "مراجعة إعلانات المنافسين والعروض والرسائل التسويقية والكرياتيف المستخدم.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إدارة استراتيجية Performance Marketing",
          url: "https://www.thinkwithgoogle.com/",
          note: "تحديد أهداف الحملات والقنوات المناسبة والميزانيات ومؤشرات الأداء وخطة تحقيق النتائج التجارية.",
        },
        {
          id: "senior-day-2",
          title: "تخطيط وتوزيع الميزانيات",
          url: "https://ads.google.com/",
          note: "توزيع الإنفاق بين المنصات والحملات بناءً على الأداء التاريخي والعائد المتوقع وأهداف النمو.",
        },
        {
          id: "senior-day-3",
          title: "تحليل ROAS وCAC وLTV",
          url: "https://analytics.google.com/",
          note: "تحليل العائد الإعلاني وتكلفة اكتساب العملاء والقيمة طويلة الأجل للعملاء لتقييم ربحية الحملات.",
        },
        {
          id: "senior-day-4",
          title: "إدارة الحملات متعددة المنصات",
          url: "https://www.facebook.com/business/ads",
          note: "الإشراف على الحملات عبر Meta وGoogle وTikTok وغيرها وتحقيق التكامل بين القنوات.",
        },
        {
          id: "senior-day-5",
          title: "مراجعة استراتيجية الاستهداف",
          url: "https://www.facebook.com/business/learn",
          note: "تحليل شرائح الجمهور والعملاء الحاليين والمحتملين وتطوير استراتيجيات الاستهداف وإعادة الاستهداف.",
        },
        {
          id: "senior-day-6",
          title: "قيادة Creative Testing",
          url: "https://www.facebook.com/business/ads",
          note: "وضع خطة لاختبار الرسائل التسويقية والفيديوهات والصور والعروض وتحديد الكرياتيف الأكثر تحقيقًا للأهداف.",
        },
        {
          id: "senior-day-7",
          title: "تحسين Conversion Funnel",
          url: "https://www.hubspot.com/",
          note: "تحليل رحلة العميل من مشاهدة الإعلان إلى إتمام التحويل وتحديد نقاط التسرب وفرص تحسين معدلات التحويل.",
        },
        {
          id: "senior-day-8",
          title: "اجتماع مع فريق المبيعات",
          url: "https://www.hubspot.com/",
          note: "مراجعة جودة العملاء المحتملين ومعدلات إغلاق الصفقات والتنسيق لتحسين جودة الحملات.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Tracking & Attribution",
          url: "https://tagmanager.google.com/",
          note: "مراجعة منظومة التتبع وGA4 وMeta Pixel وConversions API ونماذج إسناد التحويلات.",
        },
        {
          id: "senior-day-10",
          title: "إدارة A/B Testing",
          url: "https://www.optimizely.com/",
          note: "تخطيط تجارب منظمة للإعلانات وصفحات الهبوط والعروض وتحليل النتائج لاتخاذ قرارات مبنية على البيانات.",
        },
        {
          id: "senior-day-11",
          title: "تحليل أداء المنافسين والسوق",
          url: "https://www.facebook.com/ads/library/",
          note: "متابعة أنشطة المنافسين والعروض والأسعار والكرياتيف والتغيرات في السوق لتحديد فرص النمو.",
        },
        {
          id: "senior-day-12",
          title: "إدارة Performance Dashboard",
          url: "https://lookerstudio.google.com/",
          note: "الإشراف على تقارير الأداء وربط مصادر البيانات ومتابعة KPIs والنتائج التجارية للإدارة.",
        },
        {
          id: "senior-day-13",
          title: "تحليل انخفاض الأداء",
          url: "https://analytics.google.com/",
          note: "تحديد أسباب تراجع النتائج من خلال تحليل الجمهور والميزانية والكرياتيف والمنافسة ومعدلات التحويل.",
        },
        {
          id: "senior-day-14",
          title: "تحسين Marketing Automation",
          url: "https://www.hubspot.com/products/marketing",
          note: "مراجعة عمليات متابعة العملاء المحتملين وأتمتة التواصل وتحسين انتقال العملاء بين مراحل التسويق والمبيعات.",
        },
        {
          id: "senior-day-15",
          title: "إدارة فريق Performance Marketing",
          url: "https://asana.com/",
          note: "توزيع المهام ومراجعة أداء الفريق وتحديد الأولويات ومتابعة تنفيذ خطط الحملات والتحسين.",
        },
        {
          id: "senior-day-16",
          title: "إعداد Performance Marketing Roadmap",
          url: "https://asana.com/",
          note: "وضع خطة تطوير طويلة الأجل تتضمن أهداف النمو والميزانيات والقنوات والتجارب ومشروعات تحسين الأداء.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Performance Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي للبحث عن الجمهور والمنافسين والكلمات المفتاحية والفرص الإعلانية، وتجهيز معلومات تساعد في تحسين الحملات.",
          days: [
            {
              id: "ai-research-1",
              title: "تحليل إعلانات المنافسين",
              url: "https://www.facebook.com/ads/library/",
              note: "يجمع إعلانات المنافسين من Meta Ad Library ويستخدم AI لتصنيف الرسائل التسويقية والعروض والـ Creative Angles واستخراج أفكار قابلة للاختبار.",
            },
            {
              id: "ai-research-2",
              title: "اكتشاف فرص الكلمات المفتاحية",
              url: "https://ads.google.com/home/tools/keyword-planner/",
              note: "يستخدم Keyword Planner مع AI لتجميع الكلمات المفتاحية حسب نية البحث والموضوع والفرصة الإعلانية، مع مراجعة حجم البحث والمنافسة يدويًا.",
            },
            {
              id: "ai-research-3",
              title: "تحليل الجمهور واحتياجات العملاء",
              url: "https://chatgpt.com/",
              note: "يحلل تعليقات العملاء ومراجعات المنتجات وبيانات الجمهور لاستخراج المشكلات والاعتراضات ودوافع الشراء، ثم يحولها إلى فرضيات لاستهداف الحملات.",
            },
            {
              id: "ai-research-4",
              title: "البحث عن Creative Angles جديدة",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن اتجاهات السوق وسلوك العملاء وأفكار الرسائل الإعلانية، ويستخدم النتائج لاقتراح زوايا إعلانية جديدة بدل تكرار نفس الكرياتيف.",
            },
            {
              id: "ai-research-5",
              title: "تحليل عروض المنافسين",
              url: "https://www.thinkwithgoogle.com/",
              note: "يستخدم AI في تنظيم معلومات العروض والأسعار والرسائل التسويقية التي يجمعها من السوق، ومقارنتها بعرض المنتج الحالي لاكتشاف فرص التحسين.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Performance Analysis",
          description:
            "استخدام AI في تحليل بيانات الحملات ومؤشرات الأداء واكتشاف المشكلات والفرص، مع الاعتماد على البيانات الفعلية قبل اتخاذ قرارات التحسين.",
          days: [
            {
              id: "ai-analysis-1",
              title: "تحليل أداء الحملات الإعلانية",
              url: "https://lookerstudio.google.com/",
              note: "يحلل تقارير Meta وGoogle Ads باستخدام AI لاكتشاف التغيرات في CTR وCPC وCPA وROAS ومقارنة النتائج بالأهداف المحددة.",
            },
            {
              id: "ai-analysis-2",
              title: "اكتشاف أسباب ارتفاع CPA",
              url: "https://chatgpt.com/",
              note: "يقدم بيانات الإنفاق والتحويلات والجمهور والكرياتيف إلى AI للمساعدة في تحديد احتمالات ارتفاع تكلفة الاكتساب، ثم يختبر الأسباب على الحسابات الفعلية.",
            },
            {
              id: "ai-analysis-3",
              title: "تحليل أداء الكرياتيف",
              url: "https://www.facebook.com/business/ads",
              note: "يقارن نتائج الصور والفيديوهات والرسائل الإعلانية ويستخدم AI لتجميع الأنماط المشتركة بين الإعلانات الأفضل أداءً، مع مراعاة اختلاف الجمهور والميزانية.",
            },
            {
              id: "ai-analysis-4",
              title: "تحليل Conversion Funnel",
              url: "https://analytics.google.com/",
              note: "يستخدم AI لمراجعة بيانات رحلة العميل من الزيارة إلى التحويل، وتحديد المراحل التي يحدث فيها أكبر تسرب للمستخدمين.",
            },
            {
              id: "ai-analysis-5",
              title: "تحليل جودة العملاء المحتملين",
              url: "https://www.hubspot.com/",
              note: "يربط نتائج الحملات ببيانات CRM لتحليل جودة الـ Leads ومعدلات التأهيل والإغلاق، بدل الاعتماد على عدد العملاء المحتملين فقط.",
            },
            {
              id: "ai-analysis-6",
              title: "إعداد تقارير الأداء وتفسير النتائج",
              url: "https://lookerstudio.google.com/",
              note: "يستخدم AI لتلخيص تقارير الحملات وتفسير التغيرات المهمة وإعداد ملاحظات واضحة عن الأداء، مع مراجعة الأرقام والمصادر قبل مشاركة التقرير.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Campaign Production",
          description:
            "استخدام أدوات AI لتسريع تجهيز الإعلانات والكرياتيف والـ Copy والـ Reports، مع مراجعة المحتوى قبل نشره.",
          days: [
            {
              id: "ai-production-1",
              title: "كتابة Ad Copy Variations",
              url: "https://chatgpt.com/",
              note: "يجهز عدة نسخ من النصوص والعناوين الإعلانية بناءً على الجمهور والعرض والـ Marketing Angle، ثم يختار النسخ المناسبة للاختبار.",
            },
            {
              id: "ai-production-2",
              title: "إنشاء Creative Concepts",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يستخدم Firefly لتوليد أفكار وصور إعلانية أولية تساعد في تجهيز اتجاهات بصرية مختلفة قبل تنفيذ التصميم النهائي.",
            },
            {
              id: "ai-production-3",
              title: "إنتاج فيديوهات إعلانية قصيرة",
              url: "https://runwayml.com/",
              note: "يستخدم أدوات AI لتجهيز لقطات ومشاهد فيديو أولية وتجربة أفكار إعلانية قصيرة، ثم يراجع ملاءمتها للمنتج والمنصة.",
            },
            {
              id: "ai-production-4",
              title: "تجهيز نسخ إعلانية متعددة",
              url: "https://www.canva.com/",
              note: "يستخدم Canva وأدوات AI لتجهيز مقاسات ونسخ مختلفة من التصميم الإعلاني بما يناسب Placements مثل Stories وFeed وReels.",
            },
            {
              id: "ai-production-5",
              title: "إعداد Campaign Brief",
              url: "https://chatgpt.com/",
              note: "يحول تفاصيل الحملة والجمهور والهدف والعرض إلى Brief واضح لفريق التصميم والمحتوى، يتضمن الرسائل المطلوبة والـ Creative Variations.",
            },
            {
              id: "ai-production-6",
              title: "إعداد تقارير وعروض الأداء",
              url: "https://www.gamma.app/",
              note: "يستخدم AI لتحويل نتائج الحملات والتحليلات إلى عرض تقديمي منظم يوضح النتائج والملاحظات والتوصيات.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Marketing Automation",
          description:
            "استخدام AI مع أدوات الأتمتة لربط منصات الإعلانات والتحليلات وCRM والتقارير وتقليل الأعمال اليدوية المتكررة.",
          days: [
            {
              id: "ai-automation-1",
              title: "أتمتة تجميع بيانات الحملات",
              url: "https://n8n.io/",
              note: "يبني Workflow لجمع بيانات الحملات من مصادرها المتاحة وربطها في مكان واحد لتسهيل مراجعة الإنفاق والنتائج.",
            },
            {
              id: "ai-automation-2",
              title: "إعداد تقارير أداء تلقائية",
              url: "https://www.make.com/",
              note: "يربط مصادر البيانات وجداول التقارير لإرسال ملخص دوري عن الإنفاق والتحويلات ومؤشرات الأداء إلى الفريق.",
            },
            {
              id: "ai-automation-3",
              title: "مراقبة تغيرات أداء الحملات",
              url: "https://n8n.io/",
              note: "ينشئ Workflow لمراجعة مؤشرات محددة وإرسال تنبيهات عند حدوث تغير غير معتاد في الإنفاق أو التحويلات أو تكلفة النتائج.",
            },
            {
              id: "ai-automation-4",
              title: "تصنيف العملاء المحتملين",
              url: "https://www.hubspot.com/",
              note: "يربط نماذج استقبال العملاء المحتملين مع CRM ويستخدم AI لتصنيف الطلبات حسب البيانات المتاحة وإرسالها إلى الفريق المناسب.",
            },
            {
              id: "ai-automation-5",
              title: "متابعة Creative Testing",
              url: "https://www.notion.so/",
              note: "ينظم نتائج اختبارات الإعلانات والكرياتيف في قاعدة بيانات، ويستخدم AI لتلخيص النتائج وتسجيل الأفكار التي تحتاج إلى اختبار جديد.",
            },
            {
              id: "ai-automation-6",
              title: "إنشاء ملخصات أسبوعية للحملات",
              url: "https://n8n.io/",
              note: "يجمع نتائج الأسبوع ويحولها إلى ملخص تلقائي يتضمن أهم التغيرات والحملات التي تحتاج إلى مراجعة، دون تنفيذ تعديلات على الميزانيات تلقائيًا.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Performance Tools",
          description:
            "استخدام منصات بناء التطبيقات بمساعدة AI لإنشاء أدوات داخلية تساعد في متابعة الحملات وتحليل البيانات وتنظيم اختبارات الأداء.",
          days: [
            {
              id: "ai-app-1",
              title: "بناء Performance Dashboard",
              url: "https://lovable.dev/",
              note: "ينشئ Dashboard لعرض الإنفاق والتحويلات وCPA وROAS ومقارنة نتائج المنصات المختلفة باستخدام مصادر بيانات متصلة فعليًا.",
            },
            {
              id: "ai-app-2",
              title: "بناء Campaign Budget Calculator",
              url: "https://bolt.new/",
              note: "يبني أداة لحساب توزيع الميزانية وتقدير النتائج المتوقعة بناءً على افتراضات مثل CPA وCPC ومعدل التحويل، مع توضيح أنها تقديرات وليست ضمانًا للنتائج.",
            },
            {
              id: "ai-app-3",
              title: "إنشاء Creative Testing Tracker",
              url: "https://replit.com/",
              note: "ينشئ تطبيقًا لتسجيل نسخ الإعلانات والكرياتيف والجمهور ومدة الاختبار والنتائج، ومقارنة التجارب السابقة.",
            },
            {
              id: "ai-app-4",
              title: "بناء Campaign Performance Analyzer",
              url: "https://replit.com/",
              note: "يبني أداة تستقبل بيانات الحملات وتعرض مقارنة بين النتائج وتساعد في اكتشاف الحملات التي تحتاج إلى مراجعة.",
            },
            {
              id: "ai-app-5",
              title: "إنشاء Lead Quality Dashboard",
              url: "https://lovable.dev/",
              note: "يبني لوحة تربط بيانات العملاء المحتملين بمصادر الحملات ومراحل البيع، لمقارنة جودة العملاء الناتجين عن كل قناة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Performance Marketing Agent",
          description:
            "وكيل AI ينفذ مهام مترابطة في البحث وتحليل الحملات وتجهيز التقارير ومتابعة الأداء من خلال مصادر البيانات والأدوات المصرح له باستخدامها.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Competitor Research Agent",
              url: "https://n8n.io/",
              note: "يجمع معلومات إعلانات المنافسين والعروض والرسائل التسويقية من المصادر المتاحة، ويصنفها ويجهز تقريرًا بالفرص والأفكار الجديدة.",
            },
            {
              id: "ai-agent-single-2",
              title: "Campaign Performance Agent",
              url: "https://platform.openai.com/docs/",
              note: "يقرأ بيانات الحملات المتصلة به ويحلل الإنفاق والتحويلات ومؤشرات الأداء، ثم يحدد الحملات التي تحتاج إلى مراجعة ويشرح أسباب التنبيه.",
            },
            {
              id: "ai-agent-single-3",
              title: "Budget Monitoring Agent",
              url: "https://n8n.io/",
              note: "يراقب معدلات الإنفاق مقارنة بالميزانية المحددة وفترة الحملة، ويرسل تنبيهات عند وجود تجاوز أو احتمال عدم استغلال الميزانية.",
            },
            {
              id: "ai-agent-single-4",
              title: "Creative Testing Agent",
              url: "https://www.langchain.com/",
              note: "يتابع نتائج اختبارات الكرياتيف ويقارن الإعلانات وفق مؤشرات محددة، ويجهز تقريرًا عن النسخ التي تستحق اختبارًا إضافيًا.",
            },
            {
              id: "ai-agent-single-5",
              title: "Conversion Tracking Agent",
              url: "https://developers.google.com/tag-platform/tag-manager",
              note: "يراجع سجلات وأحداث التتبع المتاحة ويبحث عن مؤشرات مثل غياب الأحداث أو اختلاف البيانات بين المصادر، ثم يرفع المشكلات للفريق التقني.",
            },
            {
              id: "ai-agent-single-6",
              title: "Lead Quality Agent",
              url: "https://www.hubspot.com/",
              note: "يربط بيانات الحملات بمعلومات CRM ويحلل مراحل العملاء المحتملين وجودتهم، ثم يحدد مصادر الحملات التي تحقق Leads أكثر قابلية للتحول إلى عملاء.",
            },
            {
              id: "ai-agent-single-7",
              title: "Performance Reporting Agent",
              url: "https://n8n.io/",
              note: "يجمع تقارير المنصات ويجهز ملخصًا يوميًا أو أسبوعيًا يوضح الإنفاق والنتائج والتغيرات المهمة والمشكلات التي تحتاج إلى تدخل.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Performance Marketing System",
          description:
            "نظام يضم عدة Agents متخصصة تتعاون في تنفيذ دورة عمل Performance Marketing، من البحث وتحليل البيانات إلى متابعة الحملات وتجهيز التقارير. يحتاج النظام إلى تكاملات وصلاحيات مناسبة، مع اعتماد الإنسان لأي تغييرات مؤثرة على الحملات والميزانيات.",
          agents: {
            researchAgent: {
              title: "Market & Competitor Research Agent",
              description:
                "مسؤول عن جمع وتحليل معلومات السوق والمنافسين والجمهور والفرص الإعلانية.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "جمع إعلانات المنافسين",
                  url: "https://www.facebook.com/ads/library/",
                  note: "يجمع الإعلانات المتاحة للمنافسين ويصنفها حسب نوع العرض والرسالة والكرياتيف والمنصة.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "تحليل الجمهور واحتياجاته",
                  url: "https://chatgpt.com/",
                  note: "يحلل بيانات الجمهور وتعليقات العملاء والمراجعات لاستخراج دوافع الشراء والاعتراضات والاحتياجات المتكررة.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "اكتشاف فرص السوق",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع معلومات عن اتجاهات السوق والعروض والمنافسة ويقدم ملخصًا بالفرص المحتملة للحملات.",
                },
              ],
            },

            campaignStrategyAgent: {
              title: "Campaign Strategy Agent",
              description:
                "مسؤول عن تحويل أهداف النشاط التجاري ونتائج البحث إلى مقترحات للحملات والقنوات والرسائل الإعلانية.",
              days: [
                {
                  id: "ai-agent-strategy-1",
                  title: "اقتراح Campaign Structure",
                  url: "https://chatgpt.com/",
                  note: "يقترح تقسيم الحملات والمجموعات الإعلانية وفق الهدف والجمهور والميزانية، مع مراعاة اختلاف إعدادات كل منصة.",
                },
                {
                  id: "ai-agent-strategy-2",
                  title: "تجهيز Media Plan",
                  url: "https://www.notion.so/",
                  note: "ينظم القنوات والميزانيات والأهداف وفترات التشغيل ومؤشرات القياس في خطة إعلانية قابلة للمراجعة.",
                },
                {
                  id: "ai-agent-strategy-3",
                  title: "اقتراح Creative Testing Plan",
                  url: "https://chatgpt.com/",
                  note: "يقترح فرضيات للاختبار تشمل الرسائل والعروض والصور والفيديوهات والجمهور، ويحدد مؤشرات تقييم كل تجربة.",
                },
              ],
            },

            performanceAnalysisAgent: {
              title: "Performance Analysis Agent",
              description:
                "مسؤول عن قراءة بيانات الحملات ومقارنة النتائج واكتشاف التغيرات والمشكلات في الأداء.",
              days: [
                {
                  id: "ai-agent-performance-1",
                  title: "تحليل نتائج المنصات",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع مؤشرات Meta وGoogle Ads والمنصات المتصلة ويقارن الإنفاق والتحويلات وتكلفة النتائج.",
                },
                {
                  id: "ai-agent-performance-2",
                  title: "اكتشاف Performance Anomalies",
                  url: "https://n8n.io/",
                  note: "يراقب تغيرات مؤشرات الأداء ويحدد الحالات غير المعتادة التي تحتاج إلى مراجعة، مثل ارتفاع CPA أو انخفاض التحويلات.",
                },
                {
                  id: "ai-agent-performance-3",
                  title: "تحليل Funnel Performance",
                  url: "https://analytics.google.com/",
                  note: "يحلل مراحل رحلة المستخدم ويحدد أماكن التسرب بين النقر على الإعلان وزيارة الصفحة وإتمام التحويل.",
                },
              ],
            },

            budgetAgent: {
              title: "Budget Monitoring Agent",
              description:
                "مسؤول عن مراقبة الإنفاق الإعلاني ومقارنة الميزانيات بالخطة والنتائج.",
              days: [
                {
                  id: "ai-agent-budget-1",
                  title: "مراقبة Budget Pacing",
                  url: "https://n8n.io/",
                  note: "يقارن الإنفاق الفعلي بالميزانية والمدة المتبقية للحملة ويرسل تنبيهات عند وجود انحراف عن الخطة.",
                },
                {
                  id: "ai-agent-budget-2",
                  title: "تحليل كفاءة الإنفاق",
                  url: "https://lookerstudio.google.com/",
                  note: "يقارن تكلفة النتائج والعائد بين الحملات والقنوات، ويجهز اقتراحات لمراجعة توزيع الإنفاق.",
                },
                {
                  id: "ai-agent-budget-3",
                  title: "إعداد Budget Scenarios",
                  url: "https://chatgpt.com/",
                  note: "يجهز سيناريوهات تقديرية لزيادة أو خفض الميزانية وفق بيانات الأداء والافتراضات المتاحة، دون اعتبارها توقعات مؤكدة.",
                },
              ],
            },

            creativeAgent: {
              title: "Creative Performance Agent",
              description:
                "مسؤول عن تحليل الكرياتيف الإعلاني واقتراح أفكار ونسخ جديدة بناءً على نتائج الاختبارات.",
              days: [
                {
                  id: "ai-agent-creative-1",
                  title: "تحليل Creative Performance",
                  url: "https://www.facebook.com/business/ads",
                  note: "يقارن نتائج الإعلانات ويحدد الأنماط المرتبطة بالأداء الأفضل وفق البيانات المتاحة.",
                },
                {
                  id: "ai-agent-creative-2",
                  title: "توليد Ad Copy Variations",
                  url: "https://chatgpt.com/",
                  note: "ينشئ نسخًا إعلانية متعددة بناءً على الجمهور والمنتج والـ Creative Angles المقترحة.",
                },
                {
                  id: "ai-agent-creative-3",
                  title: "اقتراح Creative Concepts",
                  url: "https://www.adobe.com/products/firefly.html",
                  note: "يقترح اتجاهات بصرية وأفكارًا أولية للإعلانات يمكن لفريق التصميم تطويرها واختبارها.",
                },
              ],
            },

            trackingAgent: {
              title: "Tracking & Attribution Agent",
              description:
                "مسؤول عن متابعة جودة بيانات التتبع والتحويلات ومقارنة مصادر القياس المتاحة.",
              days: [
                {
                  id: "ai-agent-tracking-1",
                  title: "مراجعة Conversion Events",
                  url: "https://analytics.google.com/",
                  note: "يراجع الأحداث والتحويلات المسجلة في GA4 ويبحث عن الأحداث المفقودة أو التغيرات غير المعتادة.",
                },
                {
                  id: "ai-agent-tracking-2",
                  title: "مراجعة Tag Configuration",
                  url: "https://tagmanager.google.com/",
                  note: "يفحص إعدادات Tags وTriggers والبيانات المتاحة من خلال صلاحيات القراءة، ويرفع أي مشكلة محتملة للفريق التقني.",
                },
                {
                  id: "ai-agent-tracking-3",
                  title: "مقارنة Attribution Data",
                  url: "https://support.google.com/analytics/",
                  note: "يقارن بيانات الإسناد بين GA4 والمنصات الإعلانية ويوضح أسباب اختلاف الأرقام المحتملة، مع مراعاة اختلاف نماذج الإسناد.",
                },
              ],
            },

            leadQualityAgent: {
              title: "Lead Quality Agent",
              description:
                "مسؤول عن ربط نتائج الحملات بجودة العملاء المحتملين ومراحل انتقالهم داخل عملية البيع.",
              days: [
                {
                  id: "ai-agent-leads-1",
                  title: "تصنيف العملاء المحتملين",
                  url: "https://www.hubspot.com/",
                  note: "يحلل بيانات العملاء المحتملين المتاحة في CRM ويصنفهم وفق معايير التأهيل التي يحددها فريق التسويق والمبيعات.",
                },
                {
                  id: "ai-agent-leads-2",
                  title: "تحليل Lead-to-Customer Rate",
                  url: "https://www.hubspot.com/",
                  note: "يربط مصادر الحملات بمراحل البيع ويقارن معدلات تحول العملاء المحتملين إلى عملاء فعليين.",
                },
                {
                  id: "ai-agent-leads-3",
                  title: "إعداد Feedback للحملات",
                  url: "https://n8n.io/",
                  note: "يرسل ملخصًا لفريق التسويق عن جودة Leads القادمة من كل حملة، لدعم تحسين الاستهداف والرسائل الإعلانية.",
                },
              ],
            },

            reportingAgent: {
              title: "Performance Reporting Agent",
              description:
                "مسؤول عن تجميع نتائج الوكلاء والبيانات وتحويلها إلى تقارير واضحة للفريق والإدارة.",
              days: [
                {
                  id: "ai-agent-reporting-1",
                  title: "تجميع تقارير الحملات",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع بيانات الأداء من المصادر المتصلة ويجهز تقريرًا موحدًا للإنفاق والنتائج ومؤشرات كل قناة.",
                },
                {
                  id: "ai-agent-reporting-2",
                  title: "تلخيص التغيرات والتوصيات",
                  url: "https://chatgpt.com/",
                  note: "يستقبل نتائج تحليل الأداء والميزانيات والكرياتيف ويحولها إلى ملخص يوضح ما حدث وما يحتاج إلى مراجعة.",
                },
                {
                  id: "ai-agent-reporting-3",
                  title: "إعداد Weekly Performance Report",
                  url: "https://n8n.io/",
                  note: "ينظم عملية إعداد التقرير الأسبوعي وإرساله إلى الأشخاص المعنيين بعد مراجعة البيانات واعتمادها.",
                },
              ],
            },

            supervisorAgent: {
              title: "Performance Marketing Supervisor Agent",
              description:
                "ينسق العمل بين الوكلاء المتخصصين ويتابع اكتمال التحليلات والتقارير ويجمع النتائج في صورة واحدة تساعد الـ Specialist على اتخاذ القرار.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "تنسيق مهام Performance Agents",
                  url: "https://www.langchain.com/",
                  note: "يوزع المهام بين وكلاء البحث وتحليل الأداء والميزانيات والكرياتيف والتتبع، ويتابع تسليم النتائج المطلوبة.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "مراجعة تناسق نتائج التحليل",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن نتائج الوكلاء ويكشف التعارضات المحتملة، مثل اختلاف بيانات التحويلات أو توصيات الميزانية عن نتائج الأداء الفعلية.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "إعداد Performance Action Plan",
                  url: "https://n8n.io/",
                  note: "يجمع الملاحظات والتوصيات في قائمة مهام مرتبة حسب الأولوية، ويعرض القرارات المقترحة على الـ Specialist لاعتمادها.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Social Media Manager
     * ----------------------------------------------------- */

    skills: [
      "Performance Marketing Strategy",
      "Paid Advertising",
      "Meta Ads Manager",
      "Facebook & Instagram Ads",
      "Google Ads",
      "Google Search Ads",
      "Google Display Ads",
      "YouTube Ads",
      "TikTok Ads",
      "Campaign Setup & Management",
      "Campaign Budget Optimization",
      "Audience Research & Targeting",
      "Custom Audiences",
      "Lookalike Audiences",
      "Remarketing & Retargeting",
      "Conversion Tracking",
      "Meta Pixel",
      "Conversions API",
      "Google Tag Manager",
      "Google Analytics 4",
      "UTM Tracking",
      "Marketing Attribution",
      "Conversion Rate Optimization",
      "Landing Page Optimization",
      "A/B Testing",
      "Creative Testing",
      "Ad Copy Evaluation",
      "Marketing Funnel Optimization",
      "Lead Generation",
      "E-commerce Advertising",
      "Mobile App Advertising",
      "ROAS Analysis",
      "ROI Analysis",
      "CPA & CPC Optimization",
      "CPM & CTR Analysis",
      "Customer Acquisition Cost",
      "Customer Lifetime Value",
      "Marketing Automation",
      "Performance Reporting",
      "Looker Studio",
      "Data Analysis",
      "Excel & Google Sheets",
      "Competitor Analysis",
      "Marketing Budget Forecasting",
      "Problem Solving",
      "Strategic Thinking",
      "Communication & Reporting",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Social Media Manager
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / التسويق بالأداء",

      level: "الدور الوظيفي",

      title: "Performance Marketing Specialist",

      arabicTitle: "أخصائي التسويق بالأداء",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات الاحترافية والمشروعات التطبيقية والمشكلات والحلول وأمثلة يوم العمل لفهم وإدارة الحملات الإعلانية المدفوعة وتحقيق نتائج تسويقية قابلة للقياس.",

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
        "يتولى تخطيط وإدارة وتحسين الحملات الإعلانية المدفوعة عبر المنصات الرقمية مثل Meta وGoogle وTikTok بهدف تحقيق نتائج تجارية قابلة للقياس. يعمل على تحليل الجمهور وتوزيع الميزانيات واختبار الإعلانات وتحسين معدلات التحويل وقياس ROAS وCPA وROI، مع الاعتماد على البيانات لاتخاذ القرارات وتحسين كفاءة الإنفاق الإعلاني.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تخطيط وإدارة الحملات الإعلانية المدفوعة",

        "إدارة حملات Meta Ads وGoogle Ads وTikTok Ads",

        "تحليل الجمهور وتحديد استراتيجيات الاستهداف",

        "توزيع الميزانيات وتحسين الإنفاق الإعلاني",

        "إعداد Conversion Tracking وMarketing Attribution",

        "تحليل ROAS وROI وCPA وCPC وCTR",

        "اختبار الإعلانات والكرياتيف باستخدام A/B Testing",

        "تحسين صفحات الهبوط ومعدلات التحويل",

        "إدارة Remarketing وRetargeting Campaigns",

        "تحليل البيانات وإعداد تقارير الأداء",

        "تحسين Customer Acquisition Cost",

        "تطوير استراتيجيات النمو وتحقيق الأهداف التجارية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة ليوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل لتسهيل إدارتها وتحديثها.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات الرسمية والخبراء والمجتمعات المتخصصة في Performance Marketing والإعلانات المدفوعة وتحليل البيانات وتحسين الحملات.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Performance Marketing Specialist",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لأخصائي التسويق بالأداء حسب مستوى الخبرة، بداية من متابعة الحملات وتحليل النتائج وحتى وضع الاستراتيجيات وإدارة الميزانيات وتحسين الأداء.",

      junior: "Junior Performance Marketing Specialist",

      senior: "Senior Performance Marketing Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التسويقية والأدوات الإعلانية والتطبيقات العملية والمشكلات والحلول ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    en: {
      library: "Role library",

      close: "Close profile",

      crumb: "Marketing & Growth / Performance Marketing",

      level: "ROLE PROFILE",

      title: "Performance Marketing Specialist",

      arabicTitle: "Performance Marketing Specialist",

      intro:
        "A professional resource library covering learning materials, industry references, advertising tools, practical projects, troubleshooting guides, and daily responsibilities for managing paid campaigns and achieving measurable marketing results.",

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
        "Plans, manages, and optimizes paid advertising campaigns across digital platforms such as Meta, Google, and TikTok to achieve measurable business results. Analyzes audiences, allocates budgets, tests advertising creatives, improves conversion rates, and measures ROAS, CPA, and ROI using data-driven decisions to maximize advertising efficiency.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Paid advertising campaign planning and management",

        "Meta Ads, Google Ads, and TikTok Ads management",

        "Audience research and targeting strategies",

        "Advertising budget allocation and optimization",

        "Conversion tracking and marketing attribution",

        "ROAS, ROI, CPA, CPC, and CTR analysis",

        "Ad creative testing and A/B testing",

        "Landing page and conversion rate optimization",

        "Remarketing and retargeting campaigns",

        "Performance data analysis and reporting",

        "Customer acquisition cost optimization",

        "Growth marketing strategies and business objectives",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, educational channels, knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file for easy maintenance and updates.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official channels, industry experts, and professional communities covering Performance Marketing, paid advertising, data analysis, and campaign optimization.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Performance Marketing Specialist",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of a Performance Marketing Specialist at different experience levels, from campaign monitoring and performance analysis to strategic planning, budget management, and optimization.",

      junior: "Junior Performance Marketing Specialist",

      senior: "Senior Performance Marketing Specialist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines marketing knowledge, advertising tools, practical projects, troubleshooting guides, performance metrics, and daily work examples in one place.",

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
      "[Performance Marketing Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-performance-marketing-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error(
      "[Performance Marketing Specialist] Failed to register profile.",
    );

    return;
  }

  console.info(
    "[Performance Marketing Specialist] Profile registered successfully.",
  );
})();
