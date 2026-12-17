(() => {
  "use strict";

  /*
   * =========================================================
   * FACEBOOK ADS SPECIALIST — ROLE PROFILE
   * =========================================================
   *
   * 1. بيانات التخصص.
   * 2. مصادر التعلم.
   * 3. الأدوات والمنصات.
   * 4. المفاهيم الفنية.
   * 5. مؤشرات الأداء والمعادلات.
   * 6. التطبيقات العملية.
   * 7. المشاكل والحلول.
   * 8. يوم العمل Junior / Mid / Senior.
   * 9. المسار الوظيفي.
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
        title: "Meta Blueprint",
        url: "https://www.facebook.com/business/learn",
        note: "المصدر الرسمي لتعلم إعلانات Meta وإدارة الحملات والاستهداف وتحليل الأداء.",
      },

      {
        id: "knowledge-2",
        title: "Meta Business Help Center",
        url: "https://www.facebook.com/business/help",
        note: "التوثيق الرسمي لإعداد الحسابات الإعلانية وحل المشكلات والسياسات.",
      },

      {
        id: "knowledge-3",
        title: "Meta Ads Guide",
        url: "https://www.facebook.com/business/ads-guide",
        note: "مواصفات الإعلانات وأشكال المحتوى والمواضع الإعلانية.",
      },

      {
        id: "knowledge-4",
        title: "Meta Advertising Standards",
        url: "https://transparency.meta.com/policies/ad-standards/",
        note: "سياسات ومعايير الإعلانات على منصات Meta.",
      },

      {
        id: "knowledge-5",
        title: "Meta Pixel Documentation",
        url: "https://developers.facebook.com/docs/meta-pixel/",
        note: "شرح Meta Pixel وتتبع الأحداث والتحويلات.",
      },

      {
        id: "knowledge-6",
        title: "Conversions API",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
        note: "إرسال بيانات الأحداث من الخادم إلى Meta لدعم القياس.",
      },

      {
        id: "knowledge-7",
        title: "Meta Events Manager",
        url: "https://www.facebook.com/events_manager2/",
        note: "إدارة مصادر البيانات والأحداث ومراقبة جودة التتبع.",
      },

      {
        id: "knowledge-8",
        title: "Meta Marketing API",
        url: "https://developers.facebook.com/docs/marketing-apis/",
        note: "التوثيق الفني لإدارة الحملات والبيانات برمجياً.",
      },

      {
        id: "knowledge-9",
        title: "Meta Ad Library",
        url: "https://www.facebook.com/ads/library/",
        note: "تحليل إعلانات المنافسين والأفكار الإبداعية والعروض.",
      },

      {
        id: "knowledge-10",
        title: "Meta Business Portfolio",
        url: "https://business.facebook.com/",
        note: "إدارة الأصول التجارية والحسابات الإعلانية والصلاحيات.",
      },

      {
        id: "knowledge-11",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل الزيارات والتحويلات وسلوك المستخدم.",
      },

      {
        id: "knowledge-12",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع وأحداث التحويل.",
      },

      {
        id: "knowledge-13",
        title: "Think with Google",
        url: "https://www.thinkwithgoogle.com/",
        note: "أبحاث سلوك المستهلك واتجاهات التسويق.",
      },

      {
        id: "knowledge-14",
        title: "CXL",
        url: "https://cxl.com/",
        note: "التعلم المتقدم في تحسين التحويلات والتجارب التسويقية.",
      },

      {
        id: "knowledge-15",
        title: "MeasureSchool",
        url: "https://measureschool.com/",
        note: "تعلم التتبع والتحليلات وGoogle Tag Manager.",
      },
    ],

    /* =======================================================
     * TOOLS
     * ===================================================== */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Campaign Structure",
          year: null,
          url: "",
          note: "فهم مستويات الحملة الإعلانية: Campaign لتحديد الهدف والإعدادات العامة، Ad Set لتحديد الجمهور والميزانية والـ Placements، وAd لتحديد التصميم والنص والرابط. ده الهيكل الأساسي لتنظيم الحملات على Meta.",
        },
        {
          id: "before-2",
          title: "Campaign Objectives",
          year: null,
          url: "",
          note: "اختيار هدف الحملة بناءً على النتيجة التجارية المطلوبة، مثل Awareness وTraffic وEngagement وLeads وSales وApp Promotion. اختيار الهدف بيحدد نوع النتائج اللي النظام هيحاول تحسينها.",
        },
        {
          id: "before-3",
          title: "Audience Research",
          year: null,
          url: "",
          note: "دراسة العملاء المثاليين واحتياجاتهم ومشكلاتهم ودوافع الشراء واعتراضاتهم، وتحويل المعلومات دي إلى شرائح جمهور ورسائل إعلانية مناسبة.",
        },
        {
          id: "before-4",
          title: "Core Audiences",
          year: null,
          url: "",
          note: "تحديد الجمهور باستخدام خيارات الاستهداف المتاحة مثل الموقع الجغرافي والسن والخصائص الديموغرافية والاهتمامات، مع مراعاة التغييرات والقيود الحالية في خيارات Meta.",
        },
        {
          id: "before-5",
          title: "Custom Audiences",
          year: null,
          url: "",
          note: "إنشاء جماهير مخصصة بالاعتماد على مصادر بيانات مؤهلة، مثل قوائم العملاء وزوار الموقع ومستخدمي التطبيق والمتفاعلين مع حسابات وصفحات النشاط التجاري.",
        },
        {
          id: "before-6",
          title: "Lookalike Audiences",
          year: null,
          url: "",
          note: "إنشاء جمهور مشابه لجمهور مصدره النشاط التجاري، بهدف الوصول إلى أشخاص جدد يتشابهون في خصائصهم مع العملاء أو المستخدمين الحاليين، عند توفر الأهلية.",
        },
        {
          id: "before-7",
          title: "Retargeting",
          year: null,
          url: "",
          note: "إعادة استهداف الأشخاص الذين زاروا الموقع أو شاهدوا منتجات أو أضافوا منتجات للسلة أو تفاعلوا مع النشاط التجاري، برسائل وعروض مناسبة للمرحلة التي وصلوا إليها.",
        },
        {
          id: "before-8",
          title: "Ad Placements",
          year: null,
          url: "",
          note: "اختيار أماكن ظهور الإعلانات مثل Facebook Feed وInstagram Feed وStories وReels وMessenger، وفهم الفرق في أبعاد التصميم وسلوك الجمهور بين كل Placement.",
        },
        {
          id: "before-9",
          title: "Creative Strategy",
          year: null,
          url: "",
          note: "بناء استراتيجية المحتوى الإعلاني من خلال تحديد الرسالة والـ Hook والـ Visual والـ Offer والـ CTA، وتجهيز زوايا إعلانية متعددة تناسب احتياجات الجمهور ومراحل الشراء.",
        },
        {
          id: "before-10",
          title: "Conversion Funnel",
          year: null,
          url: "",
          note: "فهم رحلة العميل من Awareness إلى Consideration ثم Conversion وRetention، وتحديد نوع الإعلان والرسالة والجمهور المناسب لكل مرحلة.",
        },
        {
          id: "before-11",
          title: "Meta Pixel",
          year: null,
          url: "",
          note: "فهم آلية تتبع تفاعلات المستخدم على الموقع وإرسال أحداث مثل PageView وViewContent وAddToCart وInitiateCheckout وPurchase إلى Meta لقياس التحويلات وتحسين الحملات.",
        },
        {
          id: "before-12",
          title: "Conversions API",
          year: null,
          url: "",
          note: "فهم إرسال أحداث التحويل من الخادم Server إلى Meta مباشرةً، إلى جانب Browser Events، لتحسين مشاركة بيانات الأحداث وقياس النتائج عند تطبيق الإعدادات بشكل صحيح.",
        },
        {
          id: "before-13",
          title: "Event Match Quality",
          year: null,
          url: "",
          note: "فهم مؤشر جودة مطابقة بيانات الأحداث مع حسابات مستخدمي Meta. مراجعة البيانات المسموح بمشاركتها وطريقة إرسالها لتحسين إمكانية المطابقة، مع الالتزام بسياسات الخصوصية والموافقة المطلوبة.",
        },
        {
          id: "before-14",
          title: "A/B Testing",
          year: null,
          url: "",
          note: "اختبار متغير واحد أو مجموعة متغيرات بطريقة منظمة، مثل الجمهور أو التصميم أو النص أو العرض أو صفحة الهبوط، ومقارنة النتائج لتحديد الاختيار الأفضل.",
        },
        {
          id: "before-15",
          title: "Budget Optimization",
          year: null,
          url: "",
          note: "إدارة الميزانية على مستوى الحملة أو مجموعة الإعلانات، وفهم الفرق بين Campaign Budget Optimization وAd Set Budget Optimization، وتوزيع الإنفاق بناءً على نتائج الاختبار والأداء.",
        },
        {
          id: "before-16",
          title: "Campaign Scaling",
          year: null,
          url: "",
          note: "توسيع الحملات الناجحة تدريجيًا من خلال زيادة الميزانية أو توسيع الجمهور أو اختبار Creatives جديدة، مع مراقبة تكلفة الاستحواذ والربحية وعدم الاعتماد على حجم الإنفاق وحده.",
        },
        {
          id: "before-17",
          title: "Attribution",
          year: null,
          url: "",
          note: "فهم كيفية إسناد التحويلات للإعلانات وفق Attribution Settings وConversion Windows، والفرق بين نتائج Meta وبيانات Analytics وبيانات المبيعات الفعلية.",
        },
        {
          id: "before-18",
          title: "Learning Phase",
          year: null,
          url: "",
          note: "فهم مرحلة التعلم التي يستخدم فيها نظام Meta بيانات النتائج لتحسين توصيل الإعلان، والعوامل التي قد تعيد مجموعة الإعلانات إلى مرحلة التعلم، مثل التعديلات الكبيرة أو عدم كفاية بيانات التحويل.",
        },
        {
          id: "before-19",
          title: "Ad Auction",
          year: null,
          url: "",
          note: "فهم آلية مزاد الإعلانات والعوامل التي تؤثر على فرص ظهور الإعلان، ومنها قيمة المزايدة ومعدل الإجراء المتوقع وجودة الإعلان وتجربة المستخدم.",
        },
        {
          id: "before-20",
          title: "Creative Fatigue",
          year: null,
          url: "",
          note: "التعرف على تراجع استجابة الجمهور للإعلان مع تكرار عرضه، ومراجعة مؤشرات مثل Frequency وCTR وCPA، ثم اختبار زوايا ورسائل وتصميمات جديدة.",
        },
        {
          id: "before-21",
          title: "Landing Page Optimization",
          year: null,
          url: "",
          note: "تحسين صفحة الهبوط من حيث سرعة التحميل ووضوح العرض وتوافق الصفحة مع الإعلان وسهولة إتمام الإجراء، ومراجعة تجربة المستخدم على الموبايل قبل زيادة الإنفاق.",
        },
        {
          id: "before-22",
          title: "Lead Quality",
          year: null,
          url: "",
          note: "تقييم جودة العملاء المحتملين من خلال مدى جديتهم وملاءمتهم للمنتج وإمكانية تحويلهم إلى عملاء فعليين، بالتعاون مع فريق المبيعات بدل الاعتماد على عدد الـ Leads فقط.",
        },
        {
          id: "before-23",
          title: "CPM",
          year: null,
          url: "",
          note: "Cost Per 1,000 Impressions: تكلفة الحصول على ألف ظهور للإعلان. Formula: (Ad Spend / Impressions) * 1000. مثال: إنفاق 50 دولارًا مقابل 10,000 ظهور يعني CPM = 5 دولارات.",
        },
        {
          id: "before-24",
          title: "CPC",
          year: null,
          url: "",
          note: "Cost Per Click: متوسط تكلفة النقرة. Formula: Ad Spend / Clicks. مثال: إنفاق 50 دولارًا مقابل 100 نقرة يعني CPC = 0.50 دولار.",
        },
        {
          id: "before-25",
          title: "CTR",
          year: null,
          url: "",
          note: "Click-Through Rate: نسبة النقر إلى الظهور. Formula: (Clicks / Impressions) * 100. مثال: 5 نقرات من 100 ظهور تعني CTR = 5%. لازم تحديد نوع CTR المستخدم، مثل Link CTR أو Outbound CTR أو All CTR.",
        },
        {
          id: "before-26",
          title: "CPA",
          year: null,
          url: "",
          note: "Cost Per Acquisition: تكلفة الحصول على عملية التحويل أو الإجراء المطلوب. Formula: Ad Spend / Number of Attributed Conversions. مثال: إنفاق 50 دولارًا مقابل 10 تحويلات يعني CPA = 5 دولارات.",
        },
        {
          id: "before-27",
          title: "CPL",
          year: null,
          url: "",
          note: "Cost Per Lead: متوسط تكلفة الحصول على عميل محتمل. Formula: Ad Spend / Number of Leads. مثال: إنفاق 50 دولارًا مقابل 20 Lead يعني CPL = 2.50 دولار.",
        },
        {
          id: "before-28",
          title: "ROAS",
          year: null,
          url: "",
          note: "Return On Ad Spend: الإيرادات المنسوبة للإعلانات مقارنة بالإنفاق الإعلاني. Formula: Attributed Revenue / Ad Spend. مثال: إيرادات 200 دولار مقابل إنفاق 50 دولارًا تعني ROAS = 4x. ده لا يعني صافي الربح.",
        },
        {
          id: "before-29",
          title: "ROI",
          year: null,
          url: "",
          note: "Return On Investment: العائد على الاستثمار بعد مقارنة الربح الناتج بتكلفة الاستثمار. Formula: ((Net Profit - Investment Cost) / Investment Cost) * 100. لازم تحديد التكاليف الداخلة في الحساب.",
        },
        {
          id: "before-30",
          title: "Frequency",
          year: null,
          url: "",
          note: "متوسط عدد مرات ظهور الإعلان لكل شخص تم الوصول إليه. Formula: Impressions / Reach. مثال: 10,000 ظهور و5,000 شخص تم الوصول إليهم يعني Frequency = 2.",
        },
        {
          id: "before-31",
          title: "Reach",
          year: null,
          url: "",
          note: "عدد الأشخاص أو الحسابات الفريدة التي وصل إليها الإعلان مرة واحدة على الأقل خلال الفترة المحددة. يختلف عن Impressions لأنه لا يحسب إجمالي مرات الظهور.",
        },
        {
          id: "before-32",
          title: "Impressions",
          year: null,
          url: "",
          note: "إجمالي عدد مرات ظهور الإعلان، بما فيها مرات ظهور متعددة للشخص نفسه. يُستخدم مع Reach لفهم حجم التوزيع ومتوسط التكرار.",
        },
        {
          id: "before-33",
          title: "CVR",
          year: null,
          url: "",
          note: "Conversion Rate: معدل التحويل. Formula: (Number of Conversions / Number of Visitors or Clicks) * 100. مثال: 50 عملية شراء من 1,000 زائر تعني معدل تحويل 5%. لازم تحديد المقام المستخدم في التقرير.",
        },
        {
          id: "before-34",
          title: "AOV",
          year: null,
          url: "",
          note: "Average Order Value: متوسط قيمة الطلب. Formula: Total Revenue / Number of Orders. مثال: إيرادات 1,000 دولار من 50 طلبًا تعني AOV = 20 دولارًا.",
        },
        {
          id: "before-35",
          title: "CAC",
          year: null,
          url: "",
          note: "Customer Acquisition Cost: متوسط تكلفة اكتساب عميل جديد. Formula: Total Sales and Marketing Acquisition Costs / Number of New Customers. مثال: تكلفة 500 دولار مقابل 100 عميل جديد تعني CAC = 5 دولارات.",
        },
        {
          id: "before-36",
          title: "LTV",
          year: null,
          url: "",
          note: "Customer Lifetime Value: القيمة المالية المتوقعة من العميل طوال فترة علاقته بالنشاط التجاري. تُحسب بطرق مختلفة حسب نموذج العمل، ويمكن تقديرها باستخدام متوسط قيمة الطلب وتكرار الشراء ومتوسط مدة الاحتفاظ بالعميل.",
        },
        {
          id: "before-37",
          title: "MER",
          year: null,
          url: "",
          note: "Marketing Efficiency Ratio: مقارنة إجمالي إيرادات النشاط التجاري بإجمالي الإنفاق التسويقي. Formula: Total Revenue / Total Marketing Spend. يختلف عن ROAS لأنه يقارن الإيرادات بإجمالي التسويق وليس بحملة إعلانية واحدة فقط.",
        },
        {
          id: "before-38",
          title: "Hook Rate",
          year: null,
          url: "",
          note: "مؤشر يوضح قدرة بداية الفيديو على جذب الانتباه. يمكن حسابه في بعض التقارير باستخدام (3-Second Video Plays / Impressions) * 100، لكن التعريف وطريقة الحساب قد يختلفان حسب المنصة وأداة القياس.",
        },
        {
          id: "before-39",
          title: "Hold Rate",
          year: null,
          url: "",
          note: "مؤشر يوضح مدى استمرار المشاهد في مشاهدة الفيديو بعد البداية. تختلف معادلته حسب التعريف المستخدم، مثل مقارنة مشاهدات مدة معينة بمشاهدات البداية؛ لذلك يجب توثيق مدة المشاهدة ومصدر البيانات قبل المقارنة.",
        },
        {
          id: "before-40",
          title: "Cost Per Result",
          year: null,
          url: "",
          note: "متوسط تكلفة النتيجة التي تم اختيارها كهدف للحملة. Formula: Amount Spent / Number of Results. نوع النتيجة يختلف حسب الهدف، مثل الرسائل أو Leads أو عمليات الشراء.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1987,
          url: "https://www.microsoft.com/microsoft-365/excel",
          note: "تحليل بيانات الحملات وإنشاء التقارير والجداول المحورية Pivot Tables، وحساب مؤشرات الأداء ومقارنة النتائج بين الحملات والفترات المختلفة.",
        },
        {
          id: "tool-2",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل زيارات الموقع وسلوك المستخدم ومصادر الزيارات والتحويلات. الإصدار المستخدم حاليًا هو Google Analytics 4، ويمكن ربط بياناته بنتائج الحملات الإعلانية.",
        },
        {
          id: "tool-3",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تنظيم بيانات الحملات وحساب مؤشرات الأداء وإنشاء تقارير مشتركة مع الفريق، ومتابعة الميزانيات والنتائج باستخدام المعادلات والرسوم البيانية.",
        },
        {
          id: "tool-4",
          title: "HubSpot CRM",
          year: 2006,
          url: "https://www.hubspot.com/",
          note: "إدارة العملاء المحتملين ومتابعة مراحل المبيعات وتسجيل تفاعلات العملاء وربط نتائج الحملات بفرص البيع والعملاء الذين تحولوا إلى مشترين.",
        },
        {
          id: "tool-5",
          title: "Unbounce",
          year: 2009,
          url: "https://unbounce.com/",
          note: "إنشاء صفحات هبوط للحملات الإعلانية دون الحاجة إلى تطوير الصفحة من الصفر، وتجربة نسخ مختلفة من الصفحات وتحسين معدلات التحويل.",
        },
        {
          id: "tool-6",
          title: "Klaviyo",
          year: 2012,
          url: "https://www.klaviyo.com/",
          note: "إدارة التسويق عبر البريد الإلكتروني والرسائل النصية للمتاجر الإلكترونية، وتقسيم العملاء وإعداد Flows للترحيب واستعادة السلات ومتابعة ما بعد الشراء.",
        },
        {
          id: "tool-7",
          title: "Google Tag Manager",
          year: 2012,
          url: "https://tagmanager.google.com/",
          note: "إدارة أكواد التتبع والأحداث من خلال Tags وTriggers وVariables، وربط Meta Pixel وGoogle Analytics وأدوات التحليل دون الحاجة إلى تعديل الكود في كل مرة.",
        },
        {
          id: "tool-8",
          title: "Meta Ads Manager",
          year: 2012,
          url: "https://adsmanager.facebook.com/",
          note: "الأداة الأساسية لإنشاء وإدارة وتحليل الحملات الإعلانية على Facebook وInstagram وباقي مواضع Meta، والتحكم في الأهداف والجمهور والميزانية والإعلانات وقياس النتائج.",
        },
        {
          id: "tool-9",
          title: "Meta Business Suite",
          year: 2020,
          url: "https://business.facebook.com/",
          note: "إدارة صفحات Facebook وحسابات Instagram والرسائل والتعليقات والمحتوى المجدول وبعض الأصول التجارية، ومتابعة التفاعل وإدارة التواصل اليومي.",
        },
        {
          id: "tool-10",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "إعداد التصميمات الإعلانية والصور والـ Carousels والمواد البصرية للحملات، وتجهيز مقاسات مختلفة تناسب Feed وStories وReels.",
        },
        {
          id: "tool-11",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "تحليل تجربة المستخدم داخل صفحات الهبوط باستخدام Heatmaps وتسجيلات الجلسات والاستبيانات، واكتشاف العوائق التي قد تمنع الزائر من إتمام التحويل.",
        },
        {
          id: "tool-12",
          title: "Meta Events Manager",
          year: 2015,
          url: "https://www.facebook.com/events_manager2/",
          note: "إدارة مصادر البيانات مثل Meta Pixel وConversions API، ومراجعة الأحداث المستلمة وتشخيص مشكلات التتبع ومتابعة جودة إعدادات التحويل.",
        },
        {
          id: "tool-13",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "التعاون مع المصممين ومراجعة تصميمات الإعلانات والـ Creatives وصفحات الهبوط، وإضافة الملاحظات ومراجعة النماذج قبل تسليمها للتنفيذ.",
        },
        {
          id: "tool-14",
          title: "Meta Pixel Helper",
          year: 2016,
          url: "https://chromewebstore.google.com/detail/meta-pixel-helper/",
          note: "إضافة لمتصفح Chrome تساعد في فحص Meta Pixel على صفحات الموقع، والتأكد من إطلاق الأحداث واكتشاف بعض أخطاء التثبيت أو التكرار.",
        },
        {
          id: "tool-15",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء لوحات تقارير تفاعلية لمتابعة الإنفاق والنتائج والتحويلات ومؤشرات الأداء، وربط مصادر البيانات المتاحة في Dashboard واحدة.",
        },
        {
          id: "tool-16",
          title: "Meta Ad Library",
          year: 2018,
          url: "https://www.facebook.com/ads/library/",
          note: "البحث عن الإعلانات النشطة التي تنشرها الصفحات على منصات Meta، ودراسة رسائل المنافسين وزواياهم الإعلانية وأنواع الـ Creatives والعروض المستخدمة.",
        },
        {
          id: "tool-17",
          title: "Triple Whale",
          year: 2019,
          url: "https://www.triplewhale.com/",
          note: "تحليل أداء التسويق وإيرادات التجارة الإلكترونية من خلال لوحات وتقارير تجمع بيانات المتجر والقنوات التسويقية، ومتابعة مؤشرات مثل MER وCAC وROAS.",
        },
        {
          id: "tool-18",
          title: "CapCut",
          year: 2020,
          url: "https://www.capcut.com/",
          note: "تحرير فيديوهات الإعلانات وReels، وإضافة النصوص والترجمة والمؤثرات والانتقالات وتجهيز نسخ متعددة من الفيديو لاختبار الـ Creatives.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تحليل الجمهور والمنافسين، وبناء زوايا إعلانية وCreative Briefs، وكتابة نسخ الإعلانات والـ Hooks، واقتراح اختبارات A/B، وتحليل تقارير الحملات واستخلاص فرص التحسين.",
        },
        {
          id: "ai-2",
          title: "AdCreative.ai",
          year: 2022,
          url: "https://www.adcreative.ai/",
          note: "توليد أفكار وتصميمات إعلانية ونسخ تسويقية بمساعدة الذكاء الاصطناعي، وتجهيز Variations متعددة للـ Creatives بهدف اختبار الرسائل والتصميمات الإعلانية.",
        },
        {
          id: "ai-3",
          title: "Meta Advantage+",
          year: 2022,
          url: "https://www.facebook.com/business/ads/advantage-plus",
          note: "حلول Meta المعتمدة على الأتمتة والذكاء الاصطناعي لتحسين جوانب من إعداد الحملات وتوزيع الميزانية والوصول للجمهور وتوليد أو تحسين بعض عناصر الإعلانات، حسب نوع الحملة والميزات المتاحة.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل تقارير الحملات وملفات البيانات، ودراسة المنافسين، وتوليد أفكار إعلانية ونسخ متعددة، وإعداد ملخصات وتوصيات لتحسين الأداء.",
        },
        {
          id: "ai-5",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل ملفات الحملات وتقارير الأداء الطويلة، ومراجعة استراتيجية الإعلانات، وبناء Personas وCustomer Journeys، وصياغة Creative Testing Plans وتوصيات مبنية على البيانات المتاحة.",
        },
      ],
    },

    /* =======================================================
     * PRACTICAL PROJECTS
     * ===================================================== */
    practice: [
      {
        id: "practice-1",
        title: "Meta Business Portfolio Setup",
        url: "https://www.facebook.com/business/help",
        note: "إعداد بيئة عمل تجريبية تشمل الأصول التجارية والصلاحيات والحساب الإعلاني.",
      },

      {
        id: "practice-2",
        title: "Create a Campaign Structure",
        url: "https://www.facebook.com/business/learn",
        note: "تصميم حملة تتضمن Campaign وAd Sets وAds وفق هدف واضح.",
      },

      {
        id: "practice-3",
        title: "Audience Research Project",
        url: "https://www.facebook.com/ads/library/",
        note: "تحليل الجمهور واحتياجاته ومشكلاته ودوافع الشراء.",
      },

      {
        id: "practice-4",
        title: "Competitor Ad Analysis",
        url: "https://www.facebook.com/ads/library/",
        note: "تحليل الإعلانات والعروض والرسائل التسويقية للمنافسين.",
      },

      {
        id: "practice-5",
        title: "Creative Testing Plan",
        url: "https://www.facebook.com/business/learn",
        note: "إنشاء خطة اختبار لزوايا ورسائل وتصميمات إعلانية مختلفة.",
      },

      {
        id: "practice-6",
        title: "Meta Pixel Implementation",
        url: "https://developers.facebook.com/docs/meta-pixel/",
        note: "فهم إعداد Pixel واختبار أحداث PageView وViewContent وAddToCart وPurchase.",
      },

      {
        id: "practice-7",
        title: "Conversions API Integration",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
        note: "دراسة تكامل Conversions API ومطابقة الأحداث وإزالة التكرار.",
      },

      {
        id: "practice-8",
        title: "Lead Generation Campaign",
        url: "https://www.facebook.com/business/ads",
        note: "تصميم حملة لجمع العملاء المحتملين وتحديد معايير الجودة.",
      },

      {
        id: "practice-9",
        title: "E-commerce Sales Campaign",
        url: "https://www.facebook.com/business/ads",
        note: "بناء حملة لمتجر إلكتروني وقياس المبيعات وROAS.",
      },

      {
        id: "practice-10",
        title: "Retargeting Strategy",
        url: "https://www.facebook.com/business/learn",
        note: "تصميم استراتيجية إعادة استهداف للجمهور المتفاعل.",
      },

      {
        id: "practice-11",
        title: "A/B Testing Experiment",
        url: "https://www.facebook.com/business/learn",
        note: "مقارنة متغيرات إعلانية محددة باستخدام فرضية ومقياس نجاح.",
      },

      {
        id: "practice-12",
        title: "Campaign Performance Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحة تعرض الإنفاق والظهور والنقرات والتحويلات والعائد.",
      },

      {
        id: "practice-13",
        title: "Landing Page Audit",
        url: "https://www.hotjar.com/",
        note: "تقييم سرعة الصفحة وتجربة المستخدم ووضوح العرض.",
      },

      {
        id: "practice-14",
        title: "Lead Quality Analysis",
        url: "https://www.hubspot.com/",
        note: "ربط بيانات الحملات بجودة العملاء ونتائج المبيعات.",
      },

      {
        id: "practice-15",
        title: "Scaling Strategy Simulation",
        url: "https://www.facebook.com/business/learn",
        note: "إعداد خطة افتراضية لتوسيع حملة ناجحة مع مراعاة الربحية.",
      },

      {
        id: "practice-16",
        title: "Monthly Media Buying Report",
        url: "https://lookerstudio.google.com/",
        note: "إعداد تقرير شهري يشرح النتائج والمشكلات والتوصيات.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "ارتفاع تكلفة النتائج CPA",
        url: "https://www.facebook.com/business/help",
        note: "تحليل الجمهور والعرض والإبداع الإعلاني ومعدل التحويل وجودة الصفحة.",
      },

      {
        id: "troubleshooting-2",
        title: "انخفاض CTR",
        url: "https://www.facebook.com/ads/library/",
        note: "مراجعة قوة الرسالة والـ Hook والتصميم ومدى ملاءمة الإعلان للجمهور.",
      },

      {
        id: "troubleshooting-3",
        title: "ارتفاع CPM",
        url: "https://www.facebook.com/business/help",
        note: "تحليل المنافسة والجمهور والمواضع وجودة الإعلان والتغيرات الموسمية.",
      },

      {
        id: "troubleshooting-4",
        title: "ضعف ROAS",
        url: "https://analytics.google.com/",
        note: "مراجعة الإيرادات ومتوسط قيمة الطلب ومعدل التحويل والهوامش والتتبع.",
      },

      {
        id: "troubleshooting-5",
        title: "ارتفاع Frequency وانخفاض النتائج",
        url: "https://www.facebook.com/ads/library/",
        note: "تقييم تشبع الجمهور والإرهاق الإعلاني وتحديث المواد الإبداعية.",
      },

      {
        id: "troubleshooting-6",
        title: "الإعلان لا ينفق الميزانية",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة حالة الحساب والإعلان والمزايدة والميزانية والجمهور والجدولة.",
      },

      {
        id: "troubleshooting-7",
        title: "رفض الإعلان Ad Rejected",
        url: "https://transparency.meta.com/policies/ad-standards/",
        note: "مراجعة سياسات الإعلانات والمحتوى والصفحة المقصودة.",
      },

      {
        id: "troubleshooting-8",
        title: "مشكلات Meta Pixel",
        url: "https://developers.facebook.com/docs/meta-pixel/",
        note: "فحص تركيب الكود ومصدر البيانات والأحداث من Events Manager.",
      },

      {
        id: "troubleshooting-9",
        title: "تكرار أحداث التحويل",
        url: "https://developers.facebook.com/docs/marketing-api/conversions-api/",
        note: "مراجعة Deduplication ومطابقة Event ID بين Pixel وConversions API.",
      },

      {
        id: "troubleshooting-10",
        title: "اختلاف نتائج Meta عن GA4",
        url: "https://support.google.com/analytics/",
        note: "مراجعة Attribution Windows وUTM والمنطقة الزمنية وتعريف التحويل.",
      },

      {
        id: "troubleshooting-11",
        title: "عملاء محتملون بجودة ضعيفة",
        url: "https://www.facebook.com/business/ads",
        note: "تحسين العرض ونموذج البيانات وأسئلة التأهيل وربط النتائج بالمبيعات.",
      },

      {
        id: "troubleshooting-12",
        title: "انخفاض معدل التحويل",
        url: "https://www.hotjar.com/",
        note: "مراجعة تجربة المستخدم وسرعة الصفحة ووضوح العرض وسهولة الشراء.",
      },

      {
        id: "troubleshooting-13",
        title: "تراجع الأداء بعد تعديل الحملة",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة التعديلات وتأثيرها على مرحلة التعلم واستقرار الأداء.",
      },

      {
        id: "troubleshooting-14",
        title: "ضعف نتائج الإعلانات الجديدة",
        url: "https://www.facebook.com/ads/library/",
        note: "مراجعة الفرضية الإبداعية والرسالة والجمهور والعرض.",
      },

      {
        id: "troubleshooting-15",
        title: "ارتفاع المبيعات دون ربحية",
        url: "https://analytics.google.com/",
        note: "تحليل هامش الربح وتكلفة المنتج والشحن والخصومات والمرتجعات.",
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
          title: "مراجعة الحسابات الإعلانية",
          url: "https://adsmanager.facebook.com/",
          note: "مراجعة حالة الحملات والإعلانات والميزانيات والإنفاق والنتائج اليومية.",
        },

        {
          id: "junior-day-2",
          title: "إعداد الحملات الإعلانية",
          url: "https://adsmanager.facebook.com/",
          note: "تنفيذ الحملات وفق الخطة واختيار الهدف والجمهور والمواضع والإعلانات.",
        },

        {
          id: "junior-day-3",
          title: "البحث عن إعلانات المنافسين",
          url: "https://www.facebook.com/ads/library/",
          note: "تحليل العروض والرسائل والتصميمات الإعلانية.",
        },

        {
          id: "junior-day-4",
          title: "متابعة مؤشرات الأداء",
          url: "https://adsmanager.facebook.com/",
          note: "متابعة CPM وCTR وCPC وCPA وROAS وتسجيل التغيرات.",
        },

        {
          id: "junior-day-5",
          title: "التنسيق مع فريق التصميم",
          url: "https://www.canva.com/",
          note: "تجهيز Brief للإعلانات ومتابعة التصميمات والفيديوهات.",
        },

        {
          id: "junior-day-6",
          title: "إعداد تقرير الأداء",
          url: "https://sheets.google.com/",
          note: "تجميع نتائج الحملات والميزانيات والتحويلات.",
        },

        {
          id: "junior-day-7",
          title: "مراجعة التتبع",
          url: "https://www.facebook.com/events_manager2/",
          note: "التأكد من استقبال الأحداث الأساسية وتوثيق مشكلات القياس.",
        },
      ],
      senior: [
        {
          id: "senior-day-1",
          title: "وضع استراتيجية Media Buying",
          url: "https://www.facebook.com/business/learn",
          note: "تحديد أهداف النمو والجمهور والميزانية وهيكل الحملات.",
        },

        {
          id: "senior-day-2",
          title: "تخطيط وتوزيع الميزانيات",
          url: "https://adsmanager.facebook.com/",
          note: "توزيع الإنفاق وفق الربحية والفرص والأهداف التجارية.",
        },

        {
          id: "senior-day-3",
          title: "قيادة استراتيجية Creative Testing",
          url: "https://www.facebook.com/ads/library/",
          note: "تحديد زوايا التسويق والرسائل وفرضيات الاختبار.",
        },

        {
          id: "senior-day-4",
          title: "تطوير استراتيجية Scaling",
          url: "https://adsmanager.facebook.com/",
          note: "إدارة نمو الحملات مع الحفاظ على كفاءة الإنفاق والربحية.",
        },

        {
          id: "senior-day-5",
          title: "مراجعة Attribution",
          url: "https://analytics.google.com/",
          note: "مقارنة مصادر البيانات وفهم الفروقات بين Meta وGA4 وبيانات المبيعات.",
        },

        {
          id: "senior-day-6",
          title: "اجتماع الإدارة والمبيعات",
          url: "https://www.hubspot.com/",
          note: "مناقشة الأداء التجاري وجودة العملاء وتوقعات النمو.",
        },

        {
          id: "senior-day-7",
          title: "بناء تقارير الأداء الاستراتيجية",
          url: "https://lookerstudio.google.com/",
          note: "عرض مؤشرات الربحية والنمو وكفاءة الإنفاق والتوصيات.",
        },

        {
          id: "senior-day-8",
          title: "إدارة الفريق وتطوير العمليات",
          url: "https://www.facebook.com/business/learn",
          note: "تطوير إجراءات العمل ومعايير الجودة ومتابعة أداء الفريق.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Ads Research",
          description:
            "استخدام الذكاء الاصطناعي في تحليل المنافسين والجمهور والعروض الإعلانية واكتشاف فرص تحسين الحملات على Meta.",
          days: [
            {
              id: "ai-research-1",
              title: "Competitor Ads Research",
              url: "https://www.facebook.com/ads/library/",
              note: "يحلل إعلانات المنافسين من حيث الرسائل التسويقية والـ Hooks والعروض والـ Creative Formats، ويصنف الأنماط المتكررة لاستخراج أفكار يمكن اختبارها.",
            },
            {
              id: "ai-research-2",
              title: "Audience Research and Customer Insights",
              url: "https://chatgpt.com/",
              note: "يحلل بيانات العملاء ومراجعات المنتجات وأسئلة الجمهور لاكتشاف الاحتياجات والاعتراضات والدوافع الشرائية التي يمكن استخدامها في بناء زوايا إعلانية.",
            },
            {
              id: "ai-research-3",
              title: "Advertising Angle Research",
              url: "https://www.perplexity.ai/",
              note: "يبحث عن أفكار وزوايا تسويقية مناسبة للمنتج والسوق، ويجمع معلومات عن المنافسين والعروض واتجاهات الجمهور لدعم Creative Strategy.",
            },
            {
              id: "ai-research-4",
              title: "Creative Trend Research",
              url: "https://www.facebook.com/ads/library/",
              note: "يراجع أشكال الإعلانات المستخدمة في السوق مثل UGC وTestimonials وProduct Demonstrations وProblem-Solution Ads، ويحدد الأفكار المناسبة للاختبار.",
            },
            {
              id: "ai-research-5",
              title: "Customer Persona and Buying Motivation Research",
              url: "https://www.notion.com/",
              note: "ينظم نتائج أبحاث الجمهور في Personas تشمل الاحتياجات والاعتراضات والسلوك الشرائي والرسائل التي قد تؤثر في قرار الشراء.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Ads Analysis",
          description:
            "استخدام AI لتحليل أداء حملات Meta Ads واكتشاف المشكلات والفرص وتحسين كفاءة الإنفاق الإعلاني.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Meta Ads Performance Analysis",
              url: "https://adsmanager.facebook.com/",
              note: "يحلل بيانات الحملات والإعلانات مثل CPM وCTR وCPC وCPA وROAS، ويقارن النتائج بالأهداف والفترات السابقة لاكتشاف التغيرات المهمة.",
            },
            {
              id: "ai-analysis-2",
              title: "Ad Creative Performance Analysis",
              url: "https://adsmanager.facebook.com/",
              note: "يقارن أداء الصور والفيديوهات والـ Hooks والـ Copy والـ Formats لتحديد العناصر الإبداعية المرتبطة بأفضل نتائج، مع مراعاة اختلاف الجمهور والميزانية.",
            },
            {
              id: "ai-analysis-3",
              title: "Audience Performance Analysis",
              url: "https://adsmanager.facebook.com/",
              note: "يحلل نتائج شرائح الجمهور والـ Retargeting والـ Lookalike Audiences عند استخدامها، ويحدد الفروق في تكلفة الوصول والتحويل وجودة النتائج.",
            },
            {
              id: "ai-analysis-4",
              title: "Ad Funnel Drop-off Analysis",
              url: "https://analytics.google.com/",
              note: "يربط نتائج الإعلانات بسلوك المستخدم بعد النقر، ويحلل مراحل Landing Page View وAdd to Cart وInitiate Checkout وPurchase لاكتشاف أماكن فقدان العملاء.",
            },
            {
              id: "ai-analysis-5",
              title: "CPA and ROAS Trend Analysis",
              url: "https://lookerstudio.google.com/",
              note: "يتابع تغير تكلفة الحصول على العميل والعائد على الإنفاق الإعلاني عبر الزمن، ويساعد في اكتشاف تراجع الأداء أو تحسن الكفاءة.",
            },
            {
              id: "ai-analysis-6",
              title: "Attribution and Conversion Data Analysis",
              url: "https://www.facebook.com/events_manager2/",
              note: "يقارن بيانات Meta Pixel وConversions API وGA4 وبيانات المبيعات الفعلية، ويبحث عن اختلافات القياس ومشكلات تسجيل الأحداث ونسب المطابقة.",
            },
            {
              id: "ai-analysis-7",
              title: "Budget and Scaling Opportunity Analysis",
              url: "https://adsmanager.facebook.com/",
              note: "يحلل أداء الحملات ومعدلات الإنفاق والنتائج لتحديد الحملات التي يمكن اختبار زيادة ميزانيتها فيها دون افتراض أن الأداء الحالي سيستمر بنفس الكفاءة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Ads Production",
          description:
            "استخدام أدوات الذكاء الاصطناعي في إنتاج وتطوير الإعلانات والـ Creatives والنسخ الإعلانية المخصصة لحملات Meta.",
          days: [
            {
              id: "ai-production-1",
              title: "Ad Copy and Headline Generation",
              url: "https://chatgpt.com/",
              note: "ينشئ نسخًا إعلانية متعددة وHeadlines وPrimary Text وفق المنتج والجمهور والـ Marketing Angle، ثم يراجعها لاختيار الرسائل المناسبة للاختبار.",
            },
            {
              id: "ai-production-2",
              title: "Creative Concept Generation",
              url: "https://www.adobe.com/products/firefly.html",
              note: "يحول الأفكار التسويقية إلى Creative Concepts ومراجع بصرية للإعلانات، مع تحديد الرسالة والـ Visual Direction والـ CTA.",
            },
            {
              id: "ai-production-3",
              title: "Ad Image Production",
              url: "https://www.canva.com/",
              note: "يجهز تصميمات إعلانية بمقاسات تناسب Facebook وInstagram Feed وStories وReels، ويطور Variations لاختبار الرسائل والتصميمات.",
            },
            {
              id: "ai-production-4",
              title: "UGC Video Ad Production",
              url: "https://runwayml.com/",
              note: "يستخدم أدوات AI للمساعدة في إعداد أفكار ومشاهد أولية للفيديوهات الإعلانية، وتطوير نسخ قصيرة تناسب Reels وStories، مع مراجعة واقعية المحتوى وعدم اختلاق شهادات عملاء.",
            },
            {
              id: "ai-production-5",
              title: "Ad Video Editing and Variations",
              url: "https://www.capcut.com/",
              note: "يجهز نسخًا مختلفة من الفيديو الإعلاني بتغيير البداية والـ Hook والترجمة والإيقاع والـ CTA لاختبار تأثير كل عنصر على الأداء.",
            },
            {
              id: "ai-production-6",
              title: "Creative Testing Asset Preparation",
              url: "https://www.canva.com/",
              note: "ينظم مجموعة إعلانات للاختبار تشمل اختلافات في الصور والفيديوهات والرسائل والعروض، مع تسمية كل نسخة وتوثيق الفرضية التي تختبرها.",
            },
            {
              id: "ai-production-7",
              title: "Ad Creative Localization",
              url: "https://www.deepl.com/",
              note: "يجهز نسخًا إعلانية بلغات ولهجات مختلفة حسب السوق المستهدف، مع مراجعة المصطلحات والعروض والرسائل لتناسب الجمهور المحلي.",
            },
          ],
        },

        automation: {
          title: "AI Ads Automation",
          description:
            "أتمتة متابعة حملات Meta Ads وتجهيز التقارير والتنبيهات وربط بيانات الإعلانات بمصادر التسويق والمبيعات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automated Meta Ads Reporting",
              url: "https://n8n.io/",
              note: "يربط بيانات الحملات بمصادر التقارير ويجهز تحديثات دورية لمؤشرات الإنفاق والوصول والنقرات والتحويلات وROAS.",
            },
            {
              id: "ai-automation-2",
              title: "Ad Performance Alert Automation",
              url: "https://n8n.io/",
              note: "ينشئ تنبيهات عند تجاوز CPA حدًا معينًا أو انخفاض ROAS أو توقف الإنفاق أو حدوث تغير غير معتاد في نتائج الحملات.",
            },
            {
              id: "ai-automation-3",
              title: "Creative Testing Tracker",
              url: "https://sheets.google.com/",
              note: "ينظم نتائج اختبارات الإعلانات تلقائيًا في جدول يتضمن Creative ID والـ Hook والجمهور والميزانية والنتائج والقرار النهائي.",
            },
            {
              id: "ai-automation-4",
              title: "Lead Ads CRM Integration",
              url: "https://www.hubspot.com/",
              note: "يربط Meta Lead Ads بنظام CRM لنقل بيانات العملاء المحتملين وتصنيفهم وتوجيههم إلى فريق المبيعات ومتابعة جودة الـ Leads.",
            },
            {
              id: "ai-automation-5",
              title: "Automated Lead Quality Feedback",
              url: "https://n8n.io/",
              note: "يربط نتائج متابعة العملاء من CRM ببيانات الحملات لتجميع مؤشرات جودة الـ Leads والصفقات الناتجة عنها، ومساعدة الفريق في تقييم مصادر العملاء.",
            },
            {
              id: "ai-automation-6",
              title: "Campaign Monitoring Workflow",
              url: "https://www.make.com/",
              note: "يبني Workflow لمتابعة حالة الحملات والميزانيات والنتائج وإرسال ملخصات دورية للفريق عند تحقق شروط محددة.",
            },
            {
              id: "ai-automation-7",
              title: "Ad Creative Production Workflow",
              url: "https://n8n.io/",
              note: "ينظم انتقال الـ Creative Brief من فريق التسويق إلى التصميم والمراجعة والاعتماد، مع حفظ نسخ الإعلانات وربطها بالحملات التي ستستخدمها.",
            },
          ],
        },

        appBuilder: {
          title: "AI Ads App Builder",
          description:
            "استخدام منصات AI لبناء أدوات داخلية تساعد متخصص إعلانات Meta في إدارة الحملات وتحليل النتائج وتنظيم اختبارات الإعلانات.",
          days: [
            {
              id: "ai-app-1",
              title: "Meta Ads Performance Dashboard",
              url: "https://lovable.dev/",
              note: "يبني لوحة تحكم تجمع بيانات الحملات وتعرض الإنفاق وCPM وCTR وCPC وCPA وROAS مع فلاتر حسب الحملة والإعلان والفترة الزمنية.",
            },
            {
              id: "ai-app-2",
              title: "Creative Testing Management Tool",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا لتنظيم تجارب الإعلانات وتسجيل الـ Hooks والـ Angles والـ Creatives والجمهور والنتائج والنسخ الفائزة.",
            },
            {
              id: "ai-app-3",
              title: "Ad Budget Calculator",
              url: "https://replit.com/",
              note: "يبني أداة لحساب توزيع الميزانية ومقارنة سيناريوهات الإنفاق وتقدير النتائج بناءً على افتراضات واضحة وبيانات الحملات السابقة.",
            },
            {
              id: "ai-app-4",
              title: "Campaign Naming Generator",
              url: "https://lovable.dev/",
              note: "ينشئ أداة لتوليد Naming Conventions موحدة للحملات والـ Ad Sets والإعلانات، بما يسهل قراءة التقارير وتحليل الأداء.",
            },
            {
              id: "ai-app-5",
              title: "Lead Quality Tracking Dashboard",
              url: "https://replit.com/",
              note: "يبني لوحة تربط نتائج الحملات بجودة العملاء المحتملين ومراحل البيع داخل CRM، بدل الاعتماد على عدد الـ Leads وحده.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Facebook Ads Agent",
          description:
            "وكيل ذكي يساعد متخصص Meta Ads في البحث وتحليل الحملات ومتابعة الأداء وتنظيم الاختبارات، ويمكنه تنفيذ إجراءات داخل الحساب عند منحه صلاحيات مناسبة.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Competitor Ads Research Agent",
              url: "https://www.facebook.com/ads/library/",
              note: "يجمع أمثلة إعلانات المنافسين ويصنفها حسب الرسائل والـ Hooks والعروض والـ Formats، ثم يقدم ملخصًا بأفكار يمكن اختبارها.",
            },
            {
              id: "ai-agent-single-2",
              title: "Campaign Performance Analyst Agent",
              url: "https://adsmanager.facebook.com/",
              note: "يقرأ بيانات الحملات المتاحة ويحلل مؤشرات CPM وCTR وCPC وCPA وROAS، ثم يحدد الإعلانات التي تحتاج إلى مراجعة.",
            },
            {
              id: "ai-agent-single-3",
              title: "Creative Testing Agent",
              url: "https://www.facebook.com/ads/library/",
              note: "ينظم اختبارات الـ Creatives ويقارن أداء الـ Hooks والرسائل والتصميمات، ويجهز توصيات للاختبارات التالية بناءً على النتائج.",
            },
            {
              id: "ai-agent-single-4",
              title: "Campaign Optimization Agent",
              url: "https://adsmanager.facebook.com/",
              note: "يفحص أداء الحملات وفق قواعد محددة ويقترح تغييرات في الميزانية والجمهور والإعلانات، ولا ينفذ التغييرات المؤثرة على الإنفاق إلا بصلاحية وموافقة معتمدة.",
            },
            {
              id: "ai-agent-single-5",
              title: "Pixel and Tracking Diagnostic Agent",
              url: "https://www.facebook.com/events_manager2/",
              note: "يراجع بيانات الأحداث ومشكلات استقبال التحويلات ومؤشرات جودة المطابقة المتاحة، ويجهز تقريرًا بالمشكلات التي تحتاج إلى تدخل تقني.",
            },
            {
              id: "ai-agent-single-6",
              title: "Ads Reporting Agent",
              url: "https://lookerstudio.google.com/",
              note: "يجمع مؤشرات الأداء ويجهز تقريرًا يوميًا أو أسبوعيًا يوضح الإنفاق والنتائج والـ CPA والـ ROAS وأهم التغيرات والتوصيات.",
            },
            {
              id: "ai-agent-single-7",
              title: "Lead Quality Analysis Agent",
              url: "https://www.hubspot.com/",
              note: "يربط بيانات الإعلانات بمعلومات العملاء داخل CRM لتحليل جودة الـ Leads ومعدلات التحول إلى فرص بيع أو عملاء فعليين.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Facebook Ads System",
          description:
            "نظام من وكلاء متخصصين يتعاونون في البحث وبناء استراتيجية الإعلانات وإنتاج الـ Creatives ومتابعة الأداء وتحسين الحملات، تحت إشراف وكيل رئيسي.",
          agents: {
            researchAgent: {
              title: "Competitor Research Agent",
              description:
                "مسؤول عن دراسة المنافسين والإعلانات والعروض والرسائل التسويقية المستخدمة في السوق.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Competitor Ad Collection",
                  url: "https://www.facebook.com/ads/library/",
                  note: "يجمع أمثلة الإعلانات المتاحة للمنافسين وينظمها حسب المنتج والرسالة والـ Creative Format والعرض.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Advertising Angle Discovery",
                  url: "https://chatgpt.com/",
                  note: "يحلل بيانات السوق والجمهور لاستخراج زوايا إعلانية وفرضيات تسويقية جديدة يمكن اختبارها.",
                },
              ],
            },

            audienceAgent: {
              title: "Audience Research Agent",
              description:
                "مسؤول عن تحليل الجمهور المستهدف ودوافع الشراء والاعتراضات وسلوك العملاء.",
              days: [
                {
                  id: "ai-agent-audience-1",
                  title: "Customer Persona Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحلل بيانات العملاء والمراجعات والتفاعلات لإنشاء شرائح جمهور توضح الاحتياجات والدوافع والاعتراضات الشرائية.",
                },
                {
                  id: "ai-agent-audience-2",
                  title: "Lead Quality Insights",
                  url: "https://www.hubspot.com/",
                  note: "يراجع بيانات العملاء المحتملين ونتائج التواصل والمبيعات لاكتشاف خصائص الشرائح التي تحقق جودة أعلى.",
                },
              ],
            },

            strategyAgent: {
              title: "Media Buying Strategy Agent",
              description:
                "مسؤول عن تحويل أهداف النشاط التجاري وبيانات الجمهور إلى استراتيجية حملات Meta Ads وهيكل اختبارات واضح.",
              days: [
                {
                  id: "ai-agent-strategy-1",
                  title: "Campaign Structure Planning",
                  url: "https://adsmanager.facebook.com/",
                  note: "يقترح هيكل الحملات والـ Ad Sets والإعلانات وفق الهدف التسويقي وطبيعة المنتج ومرحلة الـ Funnel.",
                },
                {
                  id: "ai-agent-strategy-2",
                  title: "Budget Allocation Planning",
                  url: "https://chatgpt.com/",
                  note: "يحلل الميزانية والأهداف والنتائج التاريخية ليقترح سيناريوهات توزيع الإنفاق بين الحملات والاختبارات.",
                },
              ],
            },

            creativeAgent: {
              title: "Ad Creative Agent",
              description:
                "مسؤول عن تطوير الأفكار والرسائل والنسخ الإعلانية والـ Creative Briefs.",
              days: [
                {
                  id: "ai-agent-creative-1",
                  title: "Ad Copy and Hook Generation",
                  url: "https://chatgpt.com/",
                  note: "يجهز Hooks وPrimary Text وHeadlines وCTA Variations تتناسب مع الجمهور والـ Marketing Angle.",
                },
                {
                  id: "ai-agent-creative-2",
                  title: "Creative Brief Preparation",
                  url: "https://www.canva.com/",
                  note: "يحول الفكرة الإعلانية إلى Brief واضح يحدد الرسالة والـ Visual Direction والـ Format والـ CTA المطلوب من فريق التصميم.",
                },
              ],
            },

            productionAgent: {
              title: "Ad Production Agent",
              description:
                "مسؤول عن تجهيز نسخ أولية من المواد الإعلانية وتنظيم ملفات الـ Creatives.",
              days: [
                {
                  id: "ai-agent-production-1",
                  title: "Ad Image and Video Preparation",
                  url: "https://www.adobe.com/products/firefly.html",
                  note: "يساعد في إنتاج أفكار وصور ومشاهد أولية للإعلانات، مع الالتزام بمتطلبات المنتج والهوية البصرية ومراجعة المخرجات قبل الاستخدام.",
                },
                {
                  id: "ai-agent-production-2",
                  title: "Creative Variations Preparation",
                  url: "https://www.capcut.com/",
                  note: "يجهز نسخًا مختلفة من الفيديوهات الإعلانية لتجربة بدايات ورسائل ومدد وCTA مختلفة.",
                },
              ],
            },

            performanceAgent: {
              title: "Ads Performance Agent",
              description:
                "مسؤول عن متابعة مؤشرات الحملات واكتشاف تراجع الأداء واقتراح إجراءات التحسين.",
              days: [
                {
                  id: "ai-agent-performance-1",
                  title: "Campaign KPI Monitoring",
                  url: "https://adsmanager.facebook.com/",
                  note: "يتابع مؤشرات الحملات والإعلانات ويقارنها بالأهداف والحدود المحددة لاكتشاف المشكلات مبكرًا.",
                },
                {
                  id: "ai-agent-performance-2",
                  title: "Ad Set and Creative Optimization",
                  url: "https://adsmanager.facebook.com/",
                  note: "يحلل أداء الـ Ad Sets والـ Creatives ويقترح الإعلانات التي تحتاج إلى تعديل أو اختبار بديل أو مراجعة الميزانية.",
                },
              ],
            },

            trackingAgent: {
              title: "Tracking and Attribution Agent",
              description:
                "مسؤول عن مراجعة قياس التحويلات ومقارنة بيانات Meta مع مصادر القياس الأخرى.",
              days: [
                {
                  id: "ai-agent-tracking-1",
                  title: "Meta Pixel Events Monitoring",
                  url: "https://www.facebook.com/events_manager2/",
                  note: "يتابع استقبال أحداث Pixel مثل ViewContent وAddToCart وInitiateCheckout وPurchase، ويرصد الأحداث المفقودة أو المكررة.",
                },
                {
                  id: "ai-agent-tracking-2",
                  title: "Conversion Attribution Review",
                  url: "https://analytics.google.com/",
                  note: "يقارن بيانات Meta Ads مع GA4 وبيانات المبيعات، ويشرح الفروق المحتملة الناتجة عن Attribution Windows أو اختلاف طرق القياس.",
                },
              ],
            },

            supervisorAgent: {
              title: "Facebook Ads Supervisor Agent",
              description:
                "الوكيل الرئيسي الذي يوزع المهام على الوكلاء المتخصصين ويجمع النتائج ويقدم توصيات لتحسين أداء الحساب الإعلاني.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "Ads Workflow Coordination",
                  url: "https://n8n.io/",
                  note: "يستقبل أهداف الحملات ويقسم العمل إلى بحث واستراتيجية وإنتاج وتحليل وتتبع، ثم ينسق تنفيذ المهام بين الوكلاء.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Campaign Performance Decision Report",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع تقارير الوكلاء في ملخص موحد يوضح أداء الحساب والمشكلات والفرص والاختبارات المقترحة، ويرفع القرارات المؤثرة على الميزانية للمختص البشري.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات التي تظهر في بطاقة النظرة العامة
     * ----------------------------------------------------- */

    skills: [
      "Meta Ads Management",
      "Media Buying",
      "Performance Marketing",
      "Campaign Strategy",
      "Campaign Structure",
      "Audience Research",
      "Audience Targeting",
      "Retargeting",
      "Advantage+ Campaigns",
      "Budget Optimization",
      "Campaign Scaling",
      "Creative Strategy",
      "Ad Copywriting",
      "A/B Testing",
      "Meta Pixel",
      "Conversions API",
      "Events Manager",
      "Conversion Tracking",
      "Marketing Analytics",
      "Performance Reporting",
      "Landing Page Optimization",
      "Conversion Rate Optimization",
      "E-commerce Advertising",
      "Lead Generation",
      "ROAS Optimization",
      "Customer Acquisition",
      "Attribution Analysis",
      "Competitor Research",
      "Marketing Funnel",
      "Data Analysis",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة الأدوار",
      close: "إغلاق الملف",
      crumb: "التسويق والنمو / الإعلانات والأداء",
      level: "الدور الوظيفي",

      title: "Facebook Ads Specialist",
      arabicTitle: "أخصائي إعلانات فيسبوك",

      intro:
        "ملف مهني متكامل لفهم وإدارة إعلانات Meta، يشمل Media Buying واستراتيجيات الحملات والاستهداف والتتبع وتحليل البيانات وتحسين الأداء وتحقيق النمو.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في حياته",

      roleSummary: "ماذا يفعل؟",

      roleSummaryText:
        "يتولى تخطيط وإنشاء وإدارة وتحسين الحملات الإعلانية على منصات Meta مثل Facebook وInstagram، بهدف تحقيق نتائج تجارية قابلة للقياس، مثل المبيعات والعملاء المحتملين وزيادة الوعي، من خلال تحليل البيانات واختبار الإعلانات وإدارة الميزانيات.",

      focus: "محاور الدور",

      focusItems: [
        "إعداد وإدارة الحملات الإعلانية على Meta",
        "تحليل الجمهور وبناء استراتيجيات الاستهداف",
        "إدارة الميزانيات وتحسين تكلفة النتائج",
        "اختبار الإعلانات والتصميمات والرسائل التسويقية",
        "إعداد Meta Pixel وConversions API ومتابعة الأحداث",
        "تحليل مؤشرات الأداء مثل CPA وROAS وCTR وCPM",
        "تحسين صفحات الهبوط ومعدلات التحويل",
        "توسيع الحملات الناجحة مع الحفاظ على الربحية",
        "إعداد التقارير وربط نتائج الإعلانات بالأهداف التجارية",
      ],

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تجمع المكتبة بين المصادر الرسمية والمعرفة الفنية والأدوات ومؤشرات الأداء والمعادلات والتطبيقات العملية والمشكلات الشائعة وأمثلة يوم العمل والمسار الوظيفي.",

      sourceTitle: "المصادر المرئية والمراجع",
      sourceHelp:
        "تُعرض المنصات والقنوات والمجتمعات كمصادر مستقلة لتعلم Meta Ads ومتابعة مستجدات الإعلانات الرقمية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",
      channelCount: "مصدر",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر في تبويب جديد",

      dayTitle: "يوم في حياة Facebook Ads Specialist",
      dayIntro:
        "شاهدي أمثلة عملية لمهام أخصائي إعلانات Meta حسب المستوى الوظيفي.",

      junior: "Junior Facebook Ads Specialist",
      mid: "Mid-Level Facebook Ads Specialist",
      senior: "Senior Facebook Ads Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",
      noDaysMid: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      profileNote:
        "تُدار مصادر التعلم والأدوات والمفاهيم ومؤشرات الأداء والتطبيقات العملية وأمثلة يوم العمل من البيانات الموجودة داخل ملف JavaScript.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    en: {
      library: "Role library",
      close: "Close profile",
      crumb: "Marketing & Growth / Advertising & Performance",
      level: "ROLE PROFILE",

      title: "Facebook Ads Specialist",
      arabicTitle: "Facebook Ads Specialist",

      intro:
        "A comprehensive professional library covering Meta advertising, media buying, campaign strategy, audience targeting, tracking, analytics, optimization, and performance growth.",

      overview: "Overview",
      visual: "Visual sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A day in the role",

      roleSummary: "What does this role do?",

      roleSummaryText:
        "Plans, creates, manages, and optimizes advertising campaigns across Meta platforms, including Facebook and Instagram, to achieve measurable business outcomes such as sales, leads, and brand awareness through data analysis, creative testing, and budget optimization.",

      focus: "Areas of focus",

      focusItems: [
        "Meta advertising campaign setup and management",
        "Audience research and targeting strategies",
        "Budget management and cost optimization",
        "Ad creative and messaging experimentation",
        "Meta Pixel, Conversions API, and event tracking",
        "Performance analysis: CPA, ROAS, CTR, and CPM",
        "Landing page and conversion rate optimization",
        "Scaling successful campaigns while protecting profitability",
        "Performance reporting and business outcome analysis",
      ],

      organize: "A complete professional library",

      organizeText:
        "The library combines official learning resources, technical knowledge, tools, performance tools, urls, practical projects, troubleshooting, daily work examples, and career progression.",

      sourceTitle: "Visual resources & references",
      sourceHelp:
        "Explore platforms, channels, and communities for learning Meta Ads and following digital advertising developments.",

      emptySource: "No sources are listed in this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open source in a new tab",

      dayTitle: "A day in the life of a Facebook Ads Specialist",
      dayIntro:
        "Explore practical examples of Meta advertising responsibilities at different career levels.",

      junior: "Junior Facebook Ads Specialist",
      mid: "Mid-Level Facebook Ads Specialist",
      senior: "Senior Facebook Ads Specialist",

      noDaysJunior: "No examples are listed for this level yet.",
      noDaysMid: "No examples are listed for this level yet.",
      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      profileNote:
        "Learning resources, tools, tools, performance tools, practical exercises, and daily work examples are managed through the data inside this JavaScript file.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Facebook Ads Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-facebook-ads-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Facebook Ads Specialist] Failed to register profile.");

    return;
  }

  console.info("[Facebook Ads Specialist] Profile registered successfully.");
})();
