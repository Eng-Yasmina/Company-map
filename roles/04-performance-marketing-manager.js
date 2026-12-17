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
          id: "community-1",
          title: "Cheatsheet",
          url: "media/performance_marketing_manager",
          note: "	تفتكري الخطوات والمصطلحات بسرعة أثناء الشغل.",
        },
        {
          id: "community-2",
          title: "Detailed SOP",
          url: "https://chatgpt.com/c/6b211884-ec60-83ea-a07e-2b142e61d067",
          note: "تعرفي تنفذي كل مهمة خطوة بخطوة.",
        },

        {
          id: "community-3",
          title: "Realistic Workday",
          url: "https://chatgpt.com/c/6b211f75-1378-83ea-aff8-f1a43929c8e1",
          note: "	تفهمي ترتيب يوم العمل والتواصل مع الفريق.",
        },

        {
          id: "community-4",
          title: "Practical Exercises",
          url: "https://chatgpt.com/c/6b212067-bf18-83ea-9861-e99bc8ad1c75",
          note: "	تتدربي على اتخاذ القرارات بنفسك.",
        },

        {
          id: "community-5",
          title: "Case Study",
          url: "https://chatgpt.com/c/6b21217e-644c-83ea-aa00-4261aa30c1a0",
          note: "مناقشة مشكلات البحث والفهرسة والمحتوى مع مجتمع مشرفي المواقع.",
        },

        {
          id: "community-6",
          title: "Decision-Making Playbook",
          url: "https://chatgpt.com/c/6b2121fe-d894-83ea-9300-5e386d0d5c20",
          note: "هيعلمك تتصرفي لما البيانات تكون متناقضة، أو العميل يطلب حاجة مش مناسبة، أو تكتشفي مشكلة مش عارفة سببها.",
        },
        {
          id: "community-7",
          title: "Blueprint",
          url: "https://chatgpt.com/c/6b20f638-b490-83e8-a666-9b7d2e3367fe",
          note: "tabs in each tool",
        },
        {
          id: "community-8",
          title: "Files Prompt",
          url: "https://chatgpt.com/c/6b2127a3-8fd4-83ea-8ce5-84e1ee68e3f0",
          note: "tabs in each tool",
        },
        {
          id: "community-9",
          title: "TRAINING PROMPT",
          url: "https://chatgpt.com/c/6b212d46-0bbc-83ea-9205-7ad43ee6d62a",
          note: "هيعلمك تتصرفي لما البيانات تكون متناقضة، أو العميل يطلب حاجة مش مناسبة، أو تكتشفي مشكلة مش عارفة سببها.",
        },
        {
          id: "source-community-10",
          title: "PPC Chat",
          url: "https://www.ppcchat.com/",
          note: "مجتمع متخصص في مناقشة PPC والإعلانات المدفوعة وتبادل الخبرات.",
        },
        {
          id: "source-community-11",
          title: "r/PPC",
          url: "https://www.reddit.com/r/PPC/",
          note: "مناقشات وتجارب عملية حول إدارة الحملات الإعلانية وتحسين الأداء.",
        },
        {
          id: "source-community-12",
          title: "r/FacebookAds",
          url: "https://www.reddit.com/r/FacebookAds/",
          note: "مجتمع لمناقشة Meta Ads واستراتيجيات الاستهداف وتحسين الحملات.",
        },
        {
          id: "source-community-13",
          title: "r/GoogleAds",
          url: "https://www.reddit.com/r/GoogleAds/",
          note: "مناقشات حول Google Ads وإدارة الميزانيات ومشكلات الحملات.",
        },
        {
          id: "source-community-14",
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

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Performance Marketing Strategy",
          year: null,
          url: "",
          note: "بناء استراتيجية تسويق قائمة على النتائج التجارية، وتحديد أهداف الإيرادات والعملاء الجدد والمبيعات، واختيار القنوات الإعلانية المناسبة وتوزيع الميزانية بينها وفق الأولويات.",
        },
        {
          id: "before-2",
          title: "Customer Acquisition Funnel",
          year: null,
          url: "",
          note: "تحليل رحلة العميل من Awareness إلى Consideration ثم Conversion وRetention، وتحديد دور كل قناة إعلانية في جذب العملاء وتحويلهم والاحتفاظ بهم.",
        },
        {
          id: "before-3",
          title: "Media Planning",
          year: null,
          url: "",
          note: "تخطيط القنوات الإعلانية والميزانيات والجمهور والرسائل والفترات الزمنية، وتحديد دور كل منصة في تحقيق أهداف الحملة قبل بدء الإنفاق.",
        },
        {
          id: "before-4",
          title: "Audience Research",
          year: null,
          url: "",
          note: "دراسة شرائح العملاء واحتياجاتهم وسلوكهم الشرائي ومشكلاتهم ودوافع الشراء، وإنشاء Personas تساعد في اختيار القنوات والرسائل الإعلانية المناسبة.",
        },
        {
          id: "before-5",
          title: "Channel Mix Optimization",
          year: null,
          url: "",
          note: "تحديد المزيج المناسب من القنوات مثل Google وMeta وTikTok وLinkedIn وSnapchat، ومقارنة مساهمة كل قناة في الوصول والعملاء والإيرادات.",
        },
        {
          id: "before-6",
          title: "Budget Allocation",
          year: null,
          url: "",
          note: "توزيع الميزانية التسويقية بين القنوات والحملات وفق الأداء والفرص المتاحة وأهداف النشاط التجاري، بدل توزيع الإنفاق بالتساوي دون تحليل.",
        },
        {
          id: "before-7",
          title: "Budget Pacing",
          year: null,
          url: "",
          note: "متابعة سرعة استهلاك الميزانية اليومية والشهرية ومقارنتها بالخطة، واكتشاف الإنفاق الزائد أو الأقل من المتوقع واتخاذ قرارات التعديل.",
        },
        {
          id: "before-8",
          title: "Marketing Attribution",
          year: null,
          url: "",
          note: "تحليل مساهمة القنوات ونقاط التواصل المختلفة في تحقيق التحويل، وفهم الفرق بين First-Touch وLast-Touch وData-Driven Attribution، وعدم الاعتماد على تقرير منصة واحدة فقط.",
        },
        {
          id: "before-9",
          title: "Incrementality Testing",
          year: null,
          url: "",
          note: "قياس التحويلات الإضافية التي حققتها الحملة فعلًا مقارنة بما كان سيحدث بدون الإعلان، باستخدام تجارب مثل Holdout Groups أو Geo Experiments عندما تكون مناسبة.",
        },
        {
          id: "before-10",
          title: "A/B Testing",
          year: null,
          url: "",
          note: "اختبار نسخ مختلفة من الإعلانات والجمهور والعروض وصفحات الهبوط، ومقارنة النتائج وفق فرضية واضحة وحجم بيانات كافٍ لتجنب القرارات المبنية على الصدفة.",
        },
        {
          id: "before-11",
          title: "Creative Performance Analysis",
          year: null,
          url: "",
          note: "تحليل أداء الـ Creatives من حيث الـ Hook والرسالة والتصميم والفيديو والعرض والـ CTA، وتحديد العناصر التي تجذب الجمهور وتحقق تحويلات ذات جودة.",
        },
        {
          id: "before-12",
          title: "Conversion Rate Optimization",
          year: null,
          url: "",
          note: "تحسين تجربة المستخدم وصفحات الهبوط ومسار الشراء والنماذج لتقليل نقاط التسرب وزيادة نسبة الزوار الذين يتحولون إلى Leads أو عملاء.",
        },
        {
          id: "before-13",
          title: "Unit Economics",
          year: null,
          url: "",
          note: "تحليل اقتصاديات الوحدة الواحدة من النشاط التجاري، مثل تكلفة اكتساب العميل ومتوسط قيمة الطلب وهامش المساهمة والقيمة المتوقعة للعميل، لتحديد إذا كان النمو مربحًا.",
        },
        {
          id: "before-14",
          title: "CAC",
          year: null,
          url: "",
          note: "Customer Acquisition Cost: تكلفة اكتساب عميل جديد. Formula: Total Sales and Marketing Acquisition Costs / Number of New Customers. يجب تحديد التكاليف والفترة الزمنية الداخلة في الحساب.",
        },
        {
          id: "before-15",
          title: "LTV",
          year: null,
          url: "",
          note: "Customer Lifetime Value: القيمة المالية المتوقعة من العميل طوال فترة علاقته بالنشاط التجاري. تُحسب وفق نموذج العمل وتكرار الشراء ومتوسط قيمة الطلب وهامش الربح ومعدل الاحتفاظ.",
        },
        {
          id: "before-16",
          title: "ROAS",
          year: null,
          url: "",
          note: "Return On Ad Spend: الإيرادات المنسوبة للإعلانات مقارنة بالإنفاق الإعلاني. Formula: Attributed Revenue / Ad Spend. مثال: إيرادات 500 دولار مقابل إنفاق 100 دولار تعني ROAS = 5x، ولا تعني بالضرورة تحقيق ربح.",
        },
        {
          id: "before-17",
          title: "MER",
          year: null,
          url: "",
          note: "Marketing Efficiency Ratio: مقارنة إجمالي إيرادات النشاط التجاري بإجمالي الإنفاق التسويقي. Formula: Total Revenue / Total Marketing Spend. يساعد في تقييم كفاءة التسويق ككل وليس منصة إعلانية واحدة.",
        },
        {
          id: "before-18",
          title: "ROI",
          year: null,
          url: "",
          note: "Return On Investment: قياس العائد على الاستثمار بعد احتساب الربح والتكاليف. Formula: ((Net Profit - Investment Cost) / Investment Cost) * 100. يجب تحديد التكاليف الداخلة في الحساب بوضوح.",
        },
        {
          id: "before-19",
          title: "Contribution Margin",
          year: null,
          url: "",
          note: "هامش المساهمة: الإيرادات المتبقية بعد خصم التكاليف المتغيرة المرتبطة بالبيع. يساعد في تحديد المبلغ المتاح لتغطية تكاليف التسويق والتشغيل وتحقيق الربح.",
        },
        {
          id: "before-20",
          title: "Forecasting",
          year: null,
          url: "",
          note: "توقع النتائج المستقبلية للحملات باستخدام البيانات التاريخية والميزانية ومعدلات التحويل ومتوسط تكلفة الاكتساب، وإعداد سيناريوهات متحفظة ومتوسطة ومتفائلة.",
        },
        {
          id: "before-21",
          title: "Cohort Analysis",
          year: null,
          url: "",
          note: "تقسيم العملاء إلى مجموعات حسب تاريخ الاكتساب أو مصدر الحملة أو السلوك، ومتابعة الاحتفاظ والشراء المتكرر والإيرادات بمرور الوقت.",
        },
        {
          id: "before-22",
          title: "Marketing KPI Reporting",
          year: null,
          url: "",
          note: "إعداد تقارير دورية تجمع الإنفاق والوصول والنقرات والعملاء والتحويلات والإيرادات والربحية، مع مقارنة النتائج بالأهداف والفترات السابقة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/microsoft-365/excel",
          note: "تحليل البيانات التسويقية والمالية، وبناء Forecasts ونماذج الميزانيات وحساب CAC وROAS وROI، واستخدام Pivot Tables وPower Query لمقارنة أداء القنوات.",
        },
        {
          id: "tool-2",
          title: "Google Ads",
          year: 2000,
          url: "https://ads.google.com/",
          note: "إدارة حملات البحث والشبكة الإعلانية وShopping وYouTube وPerformance Max، ومتابعة الإنفاق والتحويلات وتكلفة اكتساب العملاء والعائد الإعلاني.",
        },
        {
          id: "tool-3",
          title: "Salesforce Marketing Cloud",
          year: 2000,
          url: "https://www.salesforce.com/marketing/",
          note: "إدارة الحملات متعددة القنوات وأتمتة التواصل مع العملاء وتحليل Customer Journeys وربط الأنشطة التسويقية ببيانات CRM. يرجع تاريخ المنتج الحالي إلى منظومة ExactTarget التي استحوذت عليها Salesforce.",
        },
        {
          id: "tool-4",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل مصادر الزيارات وسلوك المستخدم والأحداث والتحويلات والإيرادات، ومقارنة أداء القنوات التسويقية. الإصدار المستخدم حاليًا هو Google Analytics 4.",
        },
        {
          id: "tool-5",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "إدارة الميزانيات وبيانات الحملات ومؤشرات الأداء، وإنشاء تقارير مشتركة مع الفريق واستخدام المعادلات والرسوم البيانية لمقارنة القنوات.",
        },
        {
          id: "tool-6",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة أكواد التتبع والأحداث والتحويلات باستخدام Tags وTriggers وVariables، وربط منصات الإعلانات وأدوات التحليل بالموقع والتطبيق.",
        },
        {
          id: "tool-7",
          title: "HubSpot Marketing Hub",
          year: 2006,
          url: "https://www.hubspot.com/products/marketing",
          note: "إدارة العملاء المحتملين والتسويق الآلي والبريد الإلكتروني وصفحات الهبوط، وربط الحملات بمراحل المبيعات وقياس أداء التسويق.",
        },
        {
          id: "tool-8",
          title: "LinkedIn Campaign Manager",
          year: 2008,
          url: "https://www.linkedin.com/campaignmanager/",
          note: "إدارة حملات B2B واستهداف الشركات وصناع القرار والمهنيين حسب المسمى الوظيفي والقطاع وحجم الشركة والخصائص المهنية المتاحة.",
        },
        {
          id: "tool-9",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "تحليل المنافسين والكلمات المفتاحية وأداء البحث العضوي والإعلانات، واكتشاف فرص القنوات والموضوعات التي يمكن أن تدعم استراتيجية الاستحواذ.",
        },
        {
          id: "tool-10",
          title: "Similarweb",
          year: 2007,
          url: "https://www.similarweb.com/",
          note: "تحليل المنافسين ومصادر الزيارات والحضور الرقمي وتقدير حركة المواقع، ومقارنة القنوات التي يعتمد عليها المنافسون.",
        },
        {
          id: "tool-11",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "إدارة مهام فريق التسويق ومتابعة المشروعات ومواعيد إطلاق الحملات وتوزيع المسؤوليات ومراجعة تقدم العمل.",
        },
        {
          id: "tool-12",
          title: "Unbounce",
          year: 2009,
          url: "https://unbounce.com/",
          note: "إنشاء صفحات هبوط للحملات الإعلانية واختبار نسخ مختلفة من الصفحات وتحسين معدلات التحويل دون الحاجة إلى تطوير كل صفحة من الصفر.",
        },
        {
          id: "tool-13",
          title: "Optimizely",
          year: 2010,
          url: "https://www.optimizely.com/",
          note: "إدارة تجارب A/B Testing والتجارب الرقمية، ومقارنة نسخ صفحات الويب والتجارب المختلفة بهدف تحسين تجربة المستخدم ومعدلات التحويل.",
        },
        {
          id: "tool-14",
          title: "VWO",
          year: 2010,
          url: "https://vwo.com/",
          note: "اختبار صفحات الهبوط والتجارب التسويقية وتحليل سلوك المستخدم، ومقارنة التغييرات في التصميم والمحتوى وقياس تأثيرها على Conversion Rate.",
        },
        {
          id: "tool-15",
          title: "AppsFlyer",
          year: 2011,
          url: "https://www.appsflyer.com/",
          note: "قياس أداء حملات التطبيقات وتحليل عمليات التثبيت والأحداث والإيرادات، ومقارنة مصادر اكتساب المستخدمين ومتابعة جودة المستخدمين بعد التثبيت.",
        },
        {
          id: "tool-16",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "تنظيم المهام الإعلانية ومتابعة مراحل تنفيذ الحملات والمشروعات، وتنسيق العمل بين فريق التسويق والتصميم والمحتوى.",
        },
        {
          id: "tool-17",
          title: "Zapier",
          year: 2011,
          url: "https://zapier.com/",
          note: "أتمتة العمليات التسويقية وربط التطبيقات، مثل نقل بيانات العملاء المحتملين من النماذج الإعلانية إلى CRM وإرسال إشعارات ومتابعة المهام.",
        },
        {
          id: "tool-18",
          title: "Google BigQuery",
          year: 2011,
          url: "https://cloud.google.com/bigquery",
          note: "تخزين وتحليل كميات كبيرة من بيانات التسويق والإعلانات باستخدام SQL، ودمج بيانات القنوات والمبيعات والعملاء لإعداد تحليلات وتقارير متقدمة.",
        },
        {
          id: "tool-19",
          title: "Adjust",
          year: 2012,
          url: "https://www.adjust.com/",
          note: "تحليل حملات التطبيقات وقياس التحويلات ومصادر اكتساب المستخدمين، ومتابعة الأحداث داخل التطبيق وقياس أداء الحملات عبر القنوات.",
        },
        {
          id: "tool-20",
          title: "Make",
          year: 2012,
          url: "https://www.make.com/",
          note: "إنشاء Workflows مرئية لربط أدوات التسويق والإعلانات وCRM وقواعد البيانات، وأتمتة نقل البيانات والتقارير والمهام المتكررة.",
        },
        {
          id: "tool-21",
          title: "Supermetrics",
          year: 2013,
          url: "https://supermetrics.com/",
          note: "استخراج بيانات الحملات من منصات الإعلانات والتحليلات المختلفة، وتجميعها في Google Sheets أو Looker Studio أو مستودعات البيانات لإعداد تقارير موحدة.",
        },
        {
          id: "tool-22",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إعداد التصاميم الإعلانية والعروض التقديمية والمواد البصرية للحملات، وتجهيز Creatives بمقاسات تناسب منصات الإعلان المختلفة.",
        },
        {
          id: "tool-23",
          title: "Snapchat Ads Manager",
          year: 2014,
          url: "https://forbusiness.snapchat.com/",
          note: "إنشاء وإدارة حملات Snapchat وتحليل الأداء والوصول إلى الجمهور، ومتابعة الإنفاق والتحويلات وأداء إعلانات الفيديو والـ Stories.",
        },
        {
          id: "tool-24",
          title: "Pinterest Ads",
          year: 2014,
          url: "https://ads.pinterest.com/",
          note: "إدارة الحملات الإعلانية على Pinterest للوصول إلى الجمهور المهتم بالمنتجات والأفكار، وتحسين الزيارات والتحويلات ومتابعة أداء الـ Pins الإعلانية.",
        },
        {
          id: "tool-25",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "تحليل سلوك المستخدمين على صفحات الهبوط باستخدام Heatmaps وتسجيلات الجلسات والاستبيانات، واكتشاف مشكلات تجربة الاستخدام التي تؤثر على التحويل.",
        },
        {
          id: "tool-26",
          title: "Funnel.io",
          year: 2014,
          url: "https://funnel.io/",
          note: "تجميع وتنظيم بيانات التسويق والإعلانات من مصادر متعددة، وتحويلها إلى بيانات موحدة قابلة للتحليل وإعداد التقارير ومقارنة أداء القنوات.",
        },
        {
          id: "tool-27",
          title: "Meta Ads Manager",
          year: 2007,
          url: "https://adsmanager.facebook.com/",
          note: "إدارة حملات Facebook وInstagram ومتابعة الميزانيات والجمهور والتحويلات والأداء، وتحليل نتائج الحملات وتحسين الإنفاق والـ Creatives.",
        },
        {
          id: "tool-28",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "التعاون مع فرق التصميم ومراجعة الـ Creatives والإعلانات وصفحات الهبوط، وإضافة الملاحظات ومتابعة التعديلات قبل إطلاق الحملات.",
        },
        {
          id: "tool-29",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق استراتيجيات التسويق وخطط الحملات والاجتماعات وتقارير الأداء، وإنشاء قواعد بيانات لتنظيم الأفكار والـ Briefs والمهام.",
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
          title: "TikTok Ads Manager",
          year: 2017,
          url: "https://ads.tiktok.com/",
          note: "إنشاء وإدارة حملات TikTok ومتابعة النتائج وتحسين الإعلانات والجمهور، وقياس أداء الفيديوهات والتحويلات وتكلفة اكتساب العملاء.",
        },
        {
          id: "tool-32",
          title: "Triple Whale",
          year: 2018,
          url: "https://www.triplewhale.com/",
          note: "تحليل أداء التجارة الإلكترونية وقياس الإيرادات والإعلانات ومؤشرات الربحية، وتجميع بيانات المتجر والقنوات التسويقية لمتابعة أداء النشاط التجاري.",
        },
        {
          id: "tool-33",
          title: "Northbeam",
          year: 2019,
          url: "https://www.northbeam.io/",
          note: "تحليل Marketing Attribution وقياس أداء القنوات التسويقية للعلامات التجارية، ومساعدة فرق النمو على فهم مساهمة القنوات في الإيرادات واتخاذ قرارات توزيع الميزانية.",
        },
        {
          id: "tool-34",
          title: "Microsoft Clarity",
          year: 2020,
          url: "https://clarity.microsoft.com/",
          note: "تحليل تسجيلات الجلسات وHeatmaps وفهم سلوك الزوار ومشكلات التحويل، واكتشاف نقاط الاحتكاك في صفحات الهبوط ومسارات الشراء.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Google Performance Max",
          year: 2021,
          url: "https://support.google.com/google-ads/answer/10724817",
          note: "نوع حملات يعتمد على Google AI للوصول إلى العملاء عبر قنوات Google المختلفة، مثل Search وYouTube وDisplay وDiscover وGmail وMaps، مع استخدام أهداف التحويل والميزانية والمواد الإعلانية التي يوفرها المعلن.",
        },
        {
          id: "ai-2",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحليل بيانات الحملات والجمهور والمنافسين، وإعداد استراتيجيات توزيع الميزانيات، وتوليد أفكار الـ Creatives، ومراجعة تقارير الأداء وبناء Forecasts وتلخيص فرص التحسين.",
        },
        {
          id: "ai-3",
          title: "Meta Advantage+",
          year: 2022,
          url: "https://www.facebook.com/business/ads/advantage-plus",
          note: "حلول Meta المعتمدة على الذكاء الاصطناعي والأتمتة لتحسين جوانب من استهداف الجمهور وتوزيع الميزانية وتوصيل الإعلانات وتحسين الحملات، حسب نوع الحملة والميزات المتاحة.",
        },
        {
          id: "ai-4",
          title: "AdCreative.ai",
          year: 2022,
          url: "https://www.adcreative.ai/",
          note: "توليد أفكار وتصميمات ونسخ إعلانية بمساعدة الذكاء الاصطناعي، وتجهيز Variations متعددة للـ Creatives لاختبار الرسائل والتصميمات على القنوات الإعلانية.",
        },
        {
          id: "ai-5",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "تحليل تقارير التسويق وملفات البيانات، وتلخيص أبحاث السوق والمنافسين، وتوليد أفكار الحملات والـ Creatives، والمساعدة في إعداد تقارير وتوصيات أداء.",
        },
        {
          id: "ai-6",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل ملفات الأداء والبيانات الطويلة، ومراجعة استراتيجيات التسويق، وإعداد خطط الاختبار وForecasts، والمساعدة في بناء تحليلات وScripts لأتمتة المهام التسويقية.",
        },
        {
          id: "ai-7",
          title: "TikTok Smart+",
          year: 2024,
          url: "https://ads.tiktok.com/",
          note: "حلول حملات مؤتمتة تعتمد على TikTok AI للمساعدة في إدارة جوانب من الاستهداف والمزايدة والـ Creatives وتحسين الأداء، مع متابعة النتائج وفق أهداف الحملة.",
        },
      ],
    },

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
      aiAssisted: {
        research: {
          title: "AI-Assisted Performance Marketing Research",
          description:
            "استخدام الذكاء الاصطناعي في أبحاث السوق والقنوات والجمهور واكتشاف فرص النمو وتطوير استراتيجية الأداء التسويقي.",
          days: [
            {
              id: "ai-research-1",
              title: "Market and Growth Opportunity Research",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن اتجاهات السوق والطلب والمنافسين وفرص النمو، ويجمع المعلومات من مصادر متعددة لتحديد فرص اكتساب عملاء جدد أو التوسع في أسواق مختلفة.",
            },
            {
              id: "ai-research-2",
              title: "Paid Media Channel Research",
              url: "https://www.thinkwithgoogle.com/",
              note: "يقارن القنوات الإعلانية مثل Google وMeta وTikTok وLinkedIn من حيث الجمهور وطبيعة الطلب والفرص التسويقية، ويساعد في تقييم القنوات المناسبة لأهداف النشاط التجاري.",
            },
            {
              id: "ai-research-3",
              title: "Customer Acquisition Research",
              url: "https://chatgpt.com/",
              note: "يحلل بيانات العملاء والمبيعات ومصادر الاكتساب لفهم دوافع الشراء والاعتراضات وخصائص العملاء الأعلى قيمة، وتحديد فرص تحسين استراتيجية اكتساب العملاء.",
            },
            {
              id: "ai-research-4",
              title: "Competitor Media Strategy Research",
              url: "https://www.facebook.com/ads/library/",
              note: "يدرس الإعلانات والعروض والرسائل التسويقية للمنافسين على المنصات المتاحة، ويقارن أساليب اكتساب العملاء والتمركز التسويقي.",
            },
            {
              id: "ai-research-5",
              title: "Industry Benchmark Research",
              url: "https://www.wordstream.com/",
              note: "يجمع مؤشرات وتقارير مرجعية عن تكاليف الإعلانات ومعدلات التحويل وأداء القنوات حسب الصناعة، ويستخدمها كنقاط مقارنة استرشادية وليس كأهداف ثابتة لكل نشاط.",
            },
            {
              id: "ai-research-6",
              title: "Customer Lifetime Value Research",
              url: "https://www.shopify.com/blog/customer-lifetime-value",
              note: "يبحث في طرق قياس CLV وتحليل سلوك الشراء المتكرر والاحتفاظ بالعملاء، لفهم القيمة طويلة المدى للعملاء وتأثيرها على قرارات الاكتساب.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Performance Marketing Analysis",
          description:
            "استخدام AI في تحليل أداء القنوات والميزانيات والربحية والإسناد التسويقي والتنبؤ بالنتائج ودعم القرارات الإدارية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Cross-Channel Performance Analysis",
              url: "https://analytics.google.com/",
              note: "يحلل بيانات Google وMeta وTikTok والقنوات الأخرى، ويقارن الإنفاق والتحويلات والإيرادات ومساهمة كل قناة في تحقيق الأهداف التجارية.",
            },
            {
              id: "ai-analysis-2",
              title: "Marketing Profitability Analysis",
              url: "https://lookerstudio.google.com/",
              note: "يربط الإنفاق الإعلاني بالإيرادات وهوامش الربح والمرتجعات والخصومات وتكاليف التشغيل المتاحة، لتقييم الربحية الفعلية بدل الاعتماد على ROAS وحده.",
            },
            {
              id: "ai-analysis-3",
              title: "Customer Acquisition Cost Analysis",
              url: "https://chatgpt.com/",
              note: "يحلل CAC حسب القناة والحملة وشريحة العملاء، ويقارن تكلفة اكتساب العملاء الجدد بقيمتهم التجارية وجودة العملاء الناتجين عن كل مصدر.",
            },
            {
              id: "ai-analysis-4",
              title: "Marketing Attribution Analysis",
              url: "https://support.google.com/analytics/answer/10596866",
              note: "يحلل مساهمة القنوات ونقاط التفاعل المختلفة في رحلة العميل، ويقارن نماذج الإسناد لفهم تأثير كل قناة على التحويلات والإيرادات.",
            },
            {
              id: "ai-analysis-5",
              title: "Incrementality and Lift Analysis",
              url: "https://support.google.com/google-ads/",
              note: "يساعد في تحليل نتائج تجارب Incrementality وConversion Lift لتقدير التحويلات الإضافية التي ساهمت الحملات في تحقيقها، والتمييز بينها وبين التحويلات التي كانت ستحدث دون الإعلان.",
            },
            {
              id: "ai-analysis-6",
              title: "Marketing Budget Allocation Analysis",
              url: "https://lookerstudio.google.com/",
              note: "يحلل العائد والتكلفة والقدرة الاستيعابية لكل قناة، ويقارن سيناريوهات توزيع الميزانية لتحديد أفضل استخدام للاستثمار التسويقي.",
            },
            {
              id: "ai-analysis-7",
              title: "Performance Forecasting",
              url: "https://cloud.google.com/bigquery",
              note: "يستخدم البيانات التاريخية والاتجاهات الموسمية والإنفاق السابق لبناء توقعات للإنفاق والتحويلات والإيرادات، مع توضيح الافتراضات ونطاق عدم اليقين.",
            },
            {
              id: "ai-analysis-8",
              title: "Marketing Funnel and Conversion Analysis",
              url: "https://clarity.microsoft.com/",
              note: "يحلل انتقال العملاء بين مراحل الـ Funnel من الزيارة إلى التسجيل أو الشراء، ويكتشف نقاط التسرب ومشكلات صفحات الهبوط وتجربة المستخدم التي تؤثر على كفاءة الإنفاق.",
            },
            {
              id: "ai-analysis-9",
              title: "Campaign Saturation and Diminishing Returns Analysis",
              url: "https://adsmanager.facebook.com/",
              note: "يحلل العلاقة بين زيادة الإنفاق والنتائج الإضافية، ويبحث عن علامات تشبع الجمهور أو ارتفاع تكلفة الاكتساب أو انخفاض العائد عند التوسع.",
            },
            {
              id: "ai-analysis-10",
              title: "Marketing Performance Executive Insights",
              url: "https://lookerstudio.google.com/",
              note: "يحول بيانات الأداء إلى ملخص إداري يوضح أسباب التغيرات في النتائج والمخاطر والفرص والقرارات المقترحة، مع الفصل بين الحقائق والفرضيات.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Performance Marketing Production",
          description:
            "استخدام الذكاء الاصطناعي في إعداد الخطط التسويقية والتقارير والتوقعات والـ Briefs والمواد اللازمة لإدارة أداء القنوات.",
          days: [
            {
              id: "ai-production-1",
              title: "Performance Marketing Strategy Development",
              url: "https://chatgpt.com/",
              note: "يستخدم AI للمساعدة في إعداد استراتيجية أداء تشمل الأهداف التجارية ومؤشرات القياس والقنوات والجمهور والميزانية وأولويات النمو.",
            },
            {
              id: "ai-production-2",
              title: "Media Plan Development",
              url: "https://lookerstudio.google.com/",
              note: "يجهز Media Plan يوضح توزيع الميزانية على القنوات والحملات ومراحل الـ Funnel، مع تحديد الأهداف والتوقعات ومؤشرات قياس الأداء.",
            },
            {
              id: "ai-production-3",
              title: "Marketing Budget Scenarios",
              url: "https://sheets.google.com/",
              note: "يبني سيناريوهات مختلفة للميزانية، مثل زيادة الإنفاق أو خفضه أو إعادة توزيعه بين القنوات، ويقارن النتائج المتوقعة وفق افتراضات واضحة.",
            },
            {
              id: "ai-production-4",
              title: "Performance Forecast and Business Targets",
              url: "https://cloud.google.com/bigquery",
              note: "يجهز توقعات الإنفاق والعملاء والإيرادات والتحويلات بناءً على البيانات التاريخية والأهداف التجارية والموسمية.",
            },
            {
              id: "ai-production-5",
              title: "Executive Performance Reporting",
              url: "https://gamma.app/",
              note: "يحول نتائج القنوات والميزانيات والربحية والتوقعات إلى عروض وتقارير تنفيذية توضح الأداء الفعلي والانحرافات والقرارات المطلوبة.",
            },
            {
              id: "ai-production-6",
              title: "Creative Strategy Brief Development",
              url: "https://chatgpt.com/",
              note: "يحول نتائج تحليل الإعلانات والجمهور إلى Creative Briefs تتضمن الرسائل والزوايا الإعلانية والـ Hooks والـ Formats والفرضيات المطلوب اختبارها.",
            },
            {
              id: "ai-production-7",
              title: "Growth Experiment Roadmap",
              url: "https://www.notion.com/",
              note: "ينظم فرص النمو في صورة تجارب مرتبة حسب التأثير المتوقع والتكلفة وسهولة التنفيذ، مع تحديد المسؤول والموعد ومقياس النجاح لكل تجربة.",
            },
            {
              id: "ai-production-8",
              title: "Marketing Performance Review Documentation",
              url: "https://www.notion.com/",
              note: "يوثق نتائج مراجعات الأداء والقرارات الإدارية وأسباب تغيير الميزانيات والدروس المستفادة من الحملات، لتسهيل الرجوع إليها في التخطيط المستقبلي.",
            },
          ],
        },

        automation: {
          title: "AI Performance Marketing Automation",
          description:
            "أتمتة عمليات متابعة الأداء والتقارير والميزانيات وربط منصات الإعلان والتحليلات وCRM لدعم الإدارة واتخاذ القرارات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Cross-Platform Marketing Data Integration",
              url: "https://n8n.io/",
              note: "يربط مصادر بيانات الإعلانات والتحليلات وCRM وقواعد البيانات في Workflow موحد لتجميع مؤشرات الأداء وتقليل العمل اليدوي.",
            },
            {
              id: "ai-automation-2",
              title: "Automated Executive Performance Reports",
              url: "https://lookerstudio.google.com/",
              note: "يجهز تقارير دورية تجمع الإنفاق والتحويلات والإيرادات ومؤشرات الربحية عبر القنوات، ويرسل ملخصات الأداء للإدارة.",
            },
            {
              id: "ai-automation-3",
              title: "Budget Pacing Monitoring",
              url: "https://n8n.io/",
              note: "يتابع معدل استهلاك الميزانية مقارنة بالخطة والفترة الزمنية، ويرسل تنبيهات عند وجود إنفاق أسرع أو أبطأ من المستهدف.",
            },
            {
              id: "ai-automation-4",
              title: "Performance Anomaly Detection",
              url: "https://cloud.google.com/bigquery",
              note: "يراقب مؤشرات الحملات ويكتشف التغيرات غير المعتادة في الإنفاق أو التحويلات أو CPA أو الإيرادات، ثم يرسل تنبيهًا للفريق لمراجعة السبب.",
            },
            {
              id: "ai-automation-5",
              title: "CRM and Revenue Feedback Integration",
              url: "https://www.hubspot.com/",
              note: "يربط بيانات العملاء المحتملين والصفقات والإيرادات بمصادر الحملات، لتوفير رؤية عن جودة العملاء والعائد التجاري للقنوات.",
            },
            {
              id: "ai-automation-6",
              title: "Marketing Experiment Workflow",
              url: "https://www.make.com/",
              note: "ينظم دورة التجارب التسويقية من تسجيل الفرضية وتحديد المسؤول إلى متابعة التنفيذ وتوثيق النتائج والقرار النهائي.",
            },
            {
              id: "ai-automation-7",
              title: "Automated Lead Quality Reporting",
              url: "https://n8n.io/",
              note: "يجمع بيانات جودة العملاء من CRM ونتائج الحملات، ويجهز تقارير تقارن معدلات التأهيل والإغلاق وقيمة العملاء حسب القناة.",
            },
            {
              id: "ai-automation-8",
              title: "Marketing Team Workflow Automation",
              url: "https://asana.com/",
              note: "ينظم المهام والموافقات والمواعيد بين فرق Media Buying وAnalytics وCreative وSales، ويرسل تحديثات تلقائية عن المهام المتأخرة أو المعطلة.",
            },
          ],
        },

        appBuilder: {
          title: "AI Performance Marketing App Builder",
          description:
            "استخدام منصات AI لبناء أدوات داخلية تساعد مدير الأداء التسويقي في متابعة القنوات والميزانيات والربحية والتوقعات والتجارب.",
          days: [
            {
              id: "ai-app-1",
              title: "Performance Marketing Command Center",
              url: "https://lovable.dev/",
              note: "يبني لوحة مركزية تعرض أداء جميع القنوات والإنفاق والإيرادات والتحويلات وCAC وROAS، مع فلاتر حسب السوق والحملة والفترة.",
            },
            {
              id: "ai-app-2",
              title: "Marketing Budget Allocation Planner",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا لتوزيع الميزانيات بين القنوات والحملات، ومقارنة سيناريوهات الإنفاق وتوقع تأثير كل سيناريو على الأهداف.",
            },
            {
              id: "ai-app-3",
              title: "Profitability and Unit Economics Calculator",
              url: "https://replit.com/",
              note: "يبني أداة لحساب CAC وCLV وContribution Margin وBreak-even ROAS وفق بيانات النشاط التجاري، لمساعدة المدير في تقييم حدود الإنفاق المقبولة.",
            },
            {
              id: "ai-app-4",
              title: "Marketing Forecasting Dashboard",
              url: "https://lovable.dev/",
              note: "ينشئ تطبيقًا لمقارنة النتائج الفعلية بالتوقعات والأهداف، وعرض سيناريوهات مختلفة للإنفاق والعملاء والإيرادات.",
            },
            {
              id: "ai-app-5",
              title: "Growth Experiment Management App",
              url: "https://bolt.new/",
              note: "يبني أداة لإدارة تجارب النمو، تشمل الفرضيات والأولويات والنتائج والتأثير الفعلي والدروس المستفادة.",
            },
            {
              id: "ai-app-6",
              title: "Channel Performance Comparison Tool",
              url: "https://replit.com/",
              note: "ينشئ تطبيقًا لمقارنة القنوات التسويقية حسب الإنفاق والعملاء الجدد والإيرادات والربحية وجودة العملاء، مع توضيح اختلاف طرق الإسناد بين المنصات.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Performance Marketing Manager Agent",
          description:
            "وكيل ذكي يساعد مدير الأداء التسويقي في متابعة القنوات والميزانيات والربحية والتوقعات والتنسيق بين الفرق، ويحول البيانات إلى توصيات وعمليات قابلة للمراجعة.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Marketing Performance Intelligence Agent",
              url: "https://platform.openai.com/docs/",
              note: "يجمع مؤشرات الأداء من مصادر البيانات المتصلة ويحلل التغيرات في الإنفاق والتحويلات والإيرادات ويقدم ملخصًا عن حالة الأداء التسويقي.",
            },
            {
              id: "ai-agent-single-2",
              title: "Budget Allocation Decision Support Agent",
              url: "https://n8n.io/",
              note: "يقارن أداء القنوات والميزانيات والربحية ويقترح سيناريوهات لإعادة توزيع الإنفاق، مع عرض الافتراضات والمخاطر قبل اعتماد القرار.",
            },
            {
              id: "ai-agent-single-3",
              title: "Marketing Forecasting Agent",
              url: "https://cloud.google.com/bigquery",
              note: "يحلل البيانات التاريخية والموسمية والإنفاق الحالي لإعداد توقعات للعملاء والتحويلات والإيرادات، ويحدث التوقعات عند وصول بيانات جديدة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Profitability Monitoring Agent",
              url: "https://lookerstudio.google.com/",
              note: "يراقب مؤشرات CAC وROAS وهامش المساهمة والربحية المتاحة، وينبه المدير عند اقتراب القنوات أو الحملات من حدود الأداء المحددة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Attribution and Incrementality Analysis Agent",
              url: "https://analytics.google.com/",
              note: "يراجع بيانات الإسناد ونتائج التجارب المتاحة ويشرح الفروق بين مساهمة القنوات والتحويلات الإضافية، مع توضيح حدود كل طريقة قياس.",
            },
            {
              id: "ai-agent-single-6",
              title: "Growth Opportunity Discovery Agent",
              url: "https://chatgpt.com/",
              note: "يحلل بيانات القنوات والجمهور والمنتجات والعملاء لاكتشاف فرص النمو، ويحولها إلى فرضيات وتجارب قابلة للقياس والترتيب حسب الأولوية.",
            },
            {
              id: "ai-agent-single-7",
              title: "Executive Reporting Agent",
              url: "https://gamma.app/",
              note: "يعد تقارير وعروضًا للإدارة توضح الأداء والإنفاق والربحية والتوقعات والمخاطر والتوصيات، مع ربط كل استنتاج بمصدر بياناته.",
            },
            {
              id: "ai-agent-single-8",
              title: "Marketing Operations Coordination Agent",
              url: "https://asana.com/",
              note: "يتابع المهام بين فرق الإعلانات والتحليلات والتصميم والمبيعات، ويكتشف التأخير أو الاعتماديات التي قد تؤثر على تنفيذ خطة الأداء.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Performance Marketing Management System",
          description:
            "نظام من وكلاء متخصصين يتعاونون في تحليل الأداء والتخطيط المالي والتوقعات والربحية والقياس وإدارة النمو، تحت إشراف وكيل رئيسي يجمع النتائج ويرفع التوصيات لمدير الأداء التسويقي.",
          agents: {
            marketResearchAgent: {
              title: "Market and Growth Research Agent",
              description:
                "مسؤول عن دراسة السوق والمنافسين والجمهور وفرص التوسع في القنوات والأسواق.",
              days: [
                {
                  id: "ai-agent-market-1",
                  title: "Market Opportunity Analysis",
                  url: "https://www.perplexity.ai/",
                  note: "يجمع بيانات عن السوق والطلب والمنافسين والاتجاهات، ويحدد فرص النمو التي يمكن اختبارها من خلال القنوات المدفوعة.",
                },
                {
                  id: "ai-agent-market-2",
                  title: "Channel Expansion Research",
                  url: "https://www.thinkwithgoogle.com/",
                  note: "يدرس فرص التوسع إلى قنوات إعلانية وأسواق جديدة، ويقارن مدى ملاءمتها للجمهور والمنتج والميزانية المتاحة.",
                },
              ],
            },

            channelPerformanceAgent: {
              title: "Cross-Channel Performance Agent",
              description:
                "مسؤول عن تجميع وتحليل أداء القنوات الإعلانية المختلفة ومقارنة نتائجها.",
              days: [
                {
                  id: "ai-agent-channel-1",
                  title: "Multi-Channel KPI Monitoring",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع مؤشرات Meta وGoogle وTikTok وغيرها، ويقارن الإنفاق والوصول والتحويلات والتكلفة والعائد لكل قناة.",
                },
                {
                  id: "ai-agent-channel-2",
                  title: "Channel Contribution Analysis",
                  url: "https://analytics.google.com/",
                  note: "يحلل مساهمة القنوات في رحلة العميل والإيرادات، مع مراعاة اختلاف Attribution Models وطرق تسجيل التحويلات.",
                },
              ],
            },

            budgetAgent: {
              title: "Marketing Budget Allocation Agent",
              description:
                "مسؤول عن تحليل الميزانية الإعلانية ومقارنة سيناريوهات توزيع الإنفاق بين القنوات.",
              days: [
                {
                  id: "ai-agent-budget-1",
                  title: "Budget Pacing Analysis",
                  url: "https://sheets.google.com/",
                  note: "يقارن الإنفاق الفعلي بالميزانية المخططة ويكتشف القنوات التي تستهلك الميزانية بمعدل أعلى أو أقل من المتوقع.",
                },
                {
                  id: "ai-agent-budget-2",
                  title: "Budget Reallocation Scenarios",
                  url: "https://chatgpt.com/",
                  note: "يبني سيناريوهات لإعادة توزيع الإنفاق وفق الأداء والربحية والقدرة الاستيعابية لكل قناة، ويعرض أثر كل سيناريو المتوقع.",
                },
              ],
            },

            profitabilityAgent: {
              title: "Marketing Profitability Agent",
              description:
                "مسؤول عن تحليل الربحية واقتصاديات اكتساب العملاء وربط نتائج الإعلان بالقيمة التجارية.",
              days: [
                {
                  id: "ai-agent-profit-1",
                  title: "Customer Acquisition Economics",
                  url: "https://www.shopify.com/blog/customer-acquisition-cost",
                  note: "يحلل CAC وCLV وتكاليف الاكتساب حسب القناة وشريحة العملاء، ويقارن تكلفة الحصول على العميل بالقيمة المتوقعة منه.",
                },
                {
                  id: "ai-agent-profit-2",
                  title: "Revenue and Contribution Margin Analysis",
                  url: "https://lookerstudio.google.com/",
                  note: "يربط بيانات الإعلان بالإيرادات والخصومات والمرتجعات والتكاليف المتاحة لتحليل هامش المساهمة والربحية بعد الإنفاق التسويقي.",
                },
              ],
            },

            forecastingAgent: {
              title: "Performance Forecasting Agent",
              description:
                "مسؤول عن بناء التوقعات وتحليل السيناريوهات ومتابعة تحقيق الأهداف التجارية.",
              days: [
                {
                  id: "ai-agent-forecast-1",
                  title: "Revenue and Acquisition Forecasting",
                  url: "https://cloud.google.com/bigquery",
                  note: "يستخدم البيانات التاريخية والاتجاهات الموسمية والإنفاق الحالي لبناء توقعات للعملاء والتحويلات والإيرادات.",
                },
                {
                  id: "ai-agent-forecast-2",
                  title: "Target Variance Analysis",
                  url: "https://lookerstudio.google.com/",
                  note: "يقارن الأداء الفعلي بالأهداف والتوقعات ويحدد أسباب الانحرافات والقرارات التي قد تساعد في معالجة الفجوة.",
                },
              ],
            },

            attributionAgent: {
              title: "Attribution and Incrementality Agent",
              description:
                "مسؤول عن مراجعة نماذج الإسناد وقياس أثر الحملات الإضافي وجودة بيانات التحويلات.",
              days: [
                {
                  id: "ai-agent-attribution-1",
                  title: "Marketing Attribution Review",
                  url: "https://support.google.com/analytics/answer/10596866",
                  note: "يقارن مساهمة القنوات وفق نماذج الإسناد المختلفة، ويحدد تأثير طريقة القياس على قرارات توزيع الميزانية.",
                },
                {
                  id: "ai-agent-attribution-2",
                  title: "Incrementality Experiment Analysis",
                  url: "https://support.google.com/google-ads/",
                  note: "يحلل نتائج تجارب Lift وIncrementality المتاحة لتقدير الأثر الإضافي للحملات على التحويلات والمبيعات.",
                },
              ],
            },

            creativeStrategyAgent: {
              title: "Creative Strategy Agent",
              description:
                "مسؤول عن تحليل أداء المواد الإعلانية وتطوير استراتيجية الاختبارات الإبداعية عبر القنوات.",
              days: [
                {
                  id: "ai-agent-creative-1",
                  title: "Creative Performance Insights",
                  url: "https://adsmanager.facebook.com/",
                  note: "يقارن أداء الإعلانات والرسائل والـ Hooks والـ Formats، ويحدد الأنماط الإبداعية المرتبطة بأفضل نتائج على مستوى القنوات.",
                },
                {
                  id: "ai-agent-creative-2",
                  title: "Creative Testing Roadmap",
                  url: "https://www.notion.com/",
                  note: "ينظم خطة اختبارات الكرياتيف ويحدد الفرضيات والأولويات والنتائج المطلوبة بالتنسيق مع فرق المحتوى والتصميم والإعلانات.",
                },
              ],
            },

            growthExperimentAgent: {
              title: "Growth Experiment Agent",
              description:
                "مسؤول عن اكتشاف فرص النمو وتصميم التجارب وقياس نتائجها وترتيب فرص التحسين.",
              days: [
                {
                  id: "ai-agent-growth-1",
                  title: "Growth Hypothesis Generation",
                  url: "https://chatgpt.com/",
                  note: "يحلل بيانات الأداء وسلوك العملاء ويقترح فرضيات لتحسين الاكتساب والتحويل والاحتفاظ بالعملاء.",
                },
                {
                  id: "ai-agent-growth-2",
                  title: "Experiment Prioritization and Evaluation",
                  url: "https://www.notion.com/",
                  note: "يرتب التجارب وفق التأثير المتوقع والثقة وسهولة التنفيذ، ثم يوثق نتائجها والدروس المستفادة والقرارات التالية.",
                },
              ],
            },

            operationsAgent: {
              title: "Marketing Operations Agent",
              description:
                "مسؤول عن تنسيق العمليات والمهام والتقارير بين فرق الأداء والتحليلات والإبداع والمبيعات.",
              days: [
                {
                  id: "ai-agent-operations-1",
                  title: "Marketing Workflow Coordination",
                  url: "https://asana.com/",
                  note: "يتابع المهام والمواعيد والمسؤوليات بين الفرق، ويحدد المهام المتأخرة والاعتماديات التي قد تؤثر على تحقيق الأهداف.",
                },
                {
                  id: "ai-agent-operations-2",
                  title: "Marketing Data Integration",
                  url: "https://n8n.io/",
                  note: "ينسق تدفقات نقل البيانات بين منصات الإعلان والتحليلات وCRM والتقارير، ويراقب فشل عمليات التكامل.",
                },
              ],
            },

            supervisorAgent: {
              title: "Performance Marketing Supervisor Agent",
              description:
                "الوكيل الرئيسي الذي ينسق الوكلاء المتخصصين ويجمع نتائج التحليل والتخطيط المالي والتوقعات والربحية في صورة قرارات وتوصيات إدارية.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Performance Management Coordination",
                  url: "https://n8n.io/",
                  note: "يستقبل الأهداف التجارية ويقسم العمل إلى مهام بحث وتحليل ومراجعة ميزانية وتوقعات وقياس، ثم يوزعها على الوكلاء ويتابع اكتمالها.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Executive Performance Decision Report",
                  url: "https://gamma.app/",
                  note: "يجمع نتائج الوكلاء في تقرير تنفيذي يوضح الأداء والربحية والانحرافات والمخاطر وفرص النمو والقرارات المقترحة لمدير الأداء التسويقي.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Strategic Goal Tracking",
                  url: "https://lookerstudio.google.com/",
                  note: "يتابع تقدم القنوات والفرق نحو الأهداف الشهرية والربع سنوية، ويحدد الفجوات التي تتطلب تدخلًا إداريًا أو إعادة ترتيب الأولويات.",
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
