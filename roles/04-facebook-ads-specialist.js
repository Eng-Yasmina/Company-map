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

    tools: [
      {
        id: "tool-1",
        title: "Meta Ads Manager",
        url: "https://adsmanager.facebook.com/",
        note: "إنشاء وإدارة وتحليل الحملات الإعلانية على منصات Meta.",
      },

      {
        id: "tool-2",
        title: "Meta Business Suite",
        url: "https://business.facebook.com/",
        note: "إدارة الصفحات والرسائل والمحتوى والأصول التجارية.",
      },

      {
        id: "tool-3",
        title: "Meta Events Manager",
        url: "https://www.facebook.com/events_manager2/",
        note: "إدارة Pixel ومصادر البيانات والأحداث.",
      },

      {
        id: "tool-4",
        title: "Meta Ad Library",
        url: "https://www.facebook.com/ads/library/",
        note: "البحث عن إعلانات المنافسين وتحليل محتواهم.",
      },

      {
        id: "tool-5",
        title: "Meta Pixel Helper",
        url: "https://chromewebstore.google.com/detail/meta-pixel-helper/",
        note: "فحص أحداث Meta Pixel من المتصفح.",
      },

      {
        id: "tool-6",
        title: "Google Tag Manager",
        url: "https://tagmanager.google.com/",
        note: "إدارة أكواد التتبع والأحداث.",
      },

      {
        id: "tool-7",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل أداء الموقع والتحويلات.",
      },

      {
        id: "tool-8",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحات تقارير الأداء الإعلاني.",
      },

      {
        id: "tool-9",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "إنشاء التصميمات الإعلانية.",
      },

      {
        id: "tool-10",
        title: "CapCut",
        url: "https://www.capcut.com/",
        note: "تحرير الفيديوهات الإعلانية وReels.",
      },

      {
        id: "tool-11",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "تنظيم البيانات وحساب مؤشرات الأداء.",
      },

      {
        id: "tool-12",
        title: "Microsoft Excel",
        url: "https://www.microsoft.com/microsoft-365/excel",
        note: "تحليل بيانات الحملات وإنشاء التقارير.",
      },

      {
        id: "tool-13",
        title: "Hotjar",
        url: "https://www.hotjar.com/",
        note: "تحليل تجربة المستخدم داخل صفحات الهبوط.",
      },

      {
        id: "tool-14",
        title: "Unbounce",
        url: "https://unbounce.com/",
        note: "إنشاء صفحات الهبوط واختبار التحويلات.",
      },

      {
        id: "tool-15",
        title: "Klaviyo",
        url: "https://www.klaviyo.com/",
        note: "التسويق بالبريد الإلكتروني والرسائل للمتاجر.",
      },

      {
        id: "tool-16",
        title: "HubSpot CRM",
        url: "https://www.hubspot.com/",
        note: "إدارة العملاء المحتملين ومتابعة المبيعات.",
      },

      {
        id: "tool-17",
        title: "Triple Whale",
        url: "https://www.triplewhale.com/",
        note: "تحليل أداء التسويق وإيرادات التجارة الإلكترونية.",
      },

      {
        id: "tool-18",
        title: "Motion",
        url: "https://motionapp.com/",
        note: "تحليل الأداء الإبداعي للإعلانات.",
      },

      {
        id: "tool-19",
        title: "Figma",
        url: "https://www.figma.com/",
        note: "التعاون مع المصممين وتجهيز التصميمات.",
      },

      {
        id: "tool-20",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "تحليل الجمهور وتوليد الأفكار وكتابة الإعلانات والتقارير.",
      },

      {
        id: "tool-21",
        title: "Campaign Structure",
        note: `فهم مستويات الحملة Campaign وAd Set وAd.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-22",
        title: "Campaign Objectives",
        note: `اختيار أهداف Awareness وTraffic وEngagement وLeads وSales وApp Promotion.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-23",
        title: "Audience Research",
        note: `دراسة العملاء المثاليين واحتياجاتهم ومشكلاتهم ودوافع الشراء.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-24",
        title: "Core Audiences",
        note: `تحديد الجمهور باستخدام الموقع والعمر والاهتمامات والخصائص المتاحة.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-25",
        title: "Custom Audiences",
        note: `إنشاء جماهير مخصصة بناءً على مصادر البيانات والتفاعلات.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-26",
        title: "Lookalike Audiences",
        note: `إنشاء جماهير مشابهة لمصادر جمهور موجودة عند توفر الأهلية.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-27",
        title: "Retargeting",
        note: `إعادة استهداف الأشخاص الذين تفاعلوا مع النشاط التجاري.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-28",
        title: "Advantage+",
        note: `فهم حلول Meta المعتمدة على الأتمتة والذكاء الاصطناعي.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-29",
        title: "Ad Placements",
        note: `فهم Facebook Feed وInstagram Feed وStories وReels.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-30",
        title: "Creative Strategy",
        note: `بناء استراتيجية للرسائل والصور والفيديوهات والعروض.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-31",
        title: "Conversion Funnel",
        note: `فهم رحلة العميل من الوعي حتى الشراء والاحتفاظ.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-32",
        title: "Meta Pixel",
        note: `تتبع تفاعلات المستخدم وإرسال أحداث التحويل.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-33",
        title: "Conversions API",
        note: `إرسال أحداث التحويل من الخادم إلى Meta.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-34",
        title: "Event Match Quality",
        note: `فهم جودة مطابقة بيانات الأحداث.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-35",
        title: "A/B Testing",
        note: `اختبار الإعلانات والجماهير والصفحات ومقارنة النتائج.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-36",
        title: "Budget Optimization",
        note: `إدارة الميزانية على مستوى الحملة أو مجموعة الإعلانات.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-37",
        title: "Campaign Scaling",
        note: `توسيع الحملات الناجحة مع مراقبة التكلفة والربحية.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-38",
        title: "Attribution",
        note: `فهم نوافذ الإسناد وطرق احتساب التحويلات.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-39",
        title: "Learning Phase",
        note: `فهم مرحلة التعلم وتأثير التعديلات وحجم البيانات.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-40",
        title: "Ad Auction",
        note: `فهم آلية المزاد والعوامل المؤثرة على عرض الإعلانات.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-41",
        title: "Creative Fatigue",
        note: `التعرف على تراجع استجابة الجمهور نتيجة تكرار الإعلانات.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-42",
        title: "Landing Page Optimization",
        note: `تحسين سرعة الصفحة ووضوح العرض وتجربة المستخدم.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-43",
        title: "Lead Quality",
        note: `تقييم جودة العملاء المحتملين ومدى توافقهم مع المبيعات.
        ده يعتبر concept أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-44",
        title: "CPM",
        note: `Cost Per 1,000 Impressions: تكلفة ألف ظهور.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-45",
        title: "CPC",
        note: `Cost Per Click: متوسط تكلفة النقرة.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-46",
        title: "CTR",
        note: `Click Through Rate: نسبة النقر إلى الظهور.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-47",
        title: "CPA",
        note: `Cost Per Acquisition: تكلفة الحصول على الإجراء المطلوب.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-48",
        title: "CPL",
        note: `Cost Per Lead: تكلفة العميل المحتمل.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-49",
        title: "ROAS",
        note: `Return On Ad Spend: الإيرادات المنسوبة للإعلانات مقارنة بالإنفاق.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-50",
        title: "ROI",
        note: `Return On Investment: العائد على الاستثمار.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-51",
        title: "Frequency",
        note: `متوسط عدد مرات ظهور الإعلان لكل شخص.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-52",
        title: "Reach",
        note: `عدد الأشخاص الذين شاهدوا الإعلان.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-53",
        title: "Impressions",
        note: `إجمالي مرات ظهور الإعلان.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-54",
        title: "CVR",
        note: `Conversion Rate: معدل التحويل.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-55",
        title: "AOV",
        note: `Average Order Value: متوسط قيمة الطلب.
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-56",
        title: "CAC",
        note: `Customer Acquisition Cost: تكلفة اكتساب العميل. 
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-57",
        title: "LTV",
        note: `Lifetime Value: القيمة الإجمالية المتوقعة للعميل. 
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-58",
        title: "MER",
        note: `Marketing Efficiency Ratio: الإيرادات مقارنة بإجمالي الإنفاق التسويقي. 
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-59",
        title: "Hook Rate",
        note: `مؤشر جذب بداية الفيديو للمشاهد. 
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-60",
        title: "Hold Rate",
        note: `مؤشر استمرار المشاهد في مشاهدة الفيديو. 
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-61",
        title: "Cost Per Result",
        note: `متوسط تكلفة النتيجة المحددة للحملة. 
        ده يعتبر metric أساسي في إدارة الحملات الإعلانية على Meta.`,
      },

      {
        id: "tool-62",
        title: "CTR",
        note: `نسبة النقر إلى الظهور.
        (Clicks / Impressions) * 100.
        for example, if your ad received 5 clicks and 100 impressions, your CTR would be (5 / 100) * 100 = 5%.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-63",
        title: "CPM",
        note: `تكلفة ألف ظهور.
        (Ad Spend / Impressions) * 1000.
         for example, if you spent $50 on an ad that received 10,000 impressions, your CPM would be ($50 / 10,000) * 1000 = $5.ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-64",
        title: "CPC",
        note: `متوسط تكلفة النقرة.
        Ad Spend / Clicks.
        for example, if you spent $50 on an ad that received 100 clicks, your CPC would be $50 / 100 = $0.50 per click.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-65",
        title: "CPA",
        note: `تكلفة التحويل.
        Ad Spend / Conversions.
        for example, if you spent $50 on an ad that resulted in 10 conversions, your CPA would be $50 / 10 = $5 per conversion.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-66",
        title: "CPL",
        note: `تكلفة العميل المحتمل.
        Ad Spend / Leads.
        for example, if you spent $50 on an ad that generated 20 leads, your CPL would be $50 / 20 = $2.50 per lead.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-67",
        title: "ROAS",
        note: `العائد على الإنفاق الإعلاني.
        Attributed Revenue / Ad Spend.
        for example, if your ad generated $200 in revenue and you spent $50 on the ad, your ROAS would be $200 / $50 = 4, meaning you earned $4 for every $1 spent.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-68",
        title: "CVR",
        note: `معدل التحويل.
        (Conversions / Visitors) * 100.
        for example, if your website had 1,000 visitors and 50 of them made a purchase, your CVR would be (50 / 1,000) * 100 = 5%.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-69",
        title: "Frequency",
        note: `متوسط التكرار.
        (Impressions / Reach).
        for example, if your ad received 10,000 impressions and reached 5,000 unique users, your frequency would be 10,000 / 5,000 = 2.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-70",
        title: "AOV",
        note: `متوسط قيمة الطلب.
        Total Revenue / Number of Orders.
        for example, if your total revenue is $1,000 and you had 50 orders, your AOV would be $1,000 / 50 = $20.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },

      {
        id: "tool-71",
        title: "CAC",
        note: `تكلفة اكتساب العميل.
        Total Acquisition Costs / New Customers.
        for example, if you spent $500 on customer acquisition and gained 100 new customers, your CAC would be $500 / 100 = $5 per customer.
        ده تعتبر formula أساسية في قياس أداء الإعلانات على Meta.`,
      },
    ],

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

      mid: [
        {
          id: "mid-day-1",
          title: "تحليل الأداء والتحسين",
          url: "https://adsmanager.facebook.com/",
          note: "تحليل النتائج على مستوى الحملات والجماهير والإعلانات.",
        },

        {
          id: "mid-day-2",
          title: "إدارة اختبارات الإعلانات",
          url: "https://www.facebook.com/business/learn",
          note: "اختبار الرسائل والـ Hooks والتصميمات والفيديوهات.",
        },

        {
          id: "mid-day-3",
          title: "إدارة الميزانيات",
          url: "https://adsmanager.facebook.com/",
          note: "توزيع الميزانيات ومراقبة الإنفاق والتكلفة والعائد.",
        },

        {
          id: "mid-day-4",
          title: "تحليل جودة العملاء المحتملين",
          url: "https://www.hubspot.com/",
          note: "مراجعة نتائج العملاء مع فريق المبيعات.",
        },

        {
          id: "mid-day-5",
          title: "مراجعة استراتيجية الاستهداف",
          url: "https://www.facebook.com/business/learn",
          note: "تقييم الجماهير المخصصة وإعادة الاستهداف وحلول Advantage+.",
        },

        {
          id: "mid-day-6",
          title: "تحليل التتبع والتحويلات",
          url: "https://www.facebook.com/events_manager2/",
          note: "مراجعة الأحداث ومصادر البيانات ومشكلات القياس.",
        },

        {
          id: "mid-day-7",
          title: "إعداد تقارير الأداء",
          url: "https://lookerstudio.google.com/",
          note: "تقديم قراءة للنتائج مع توصيات قابلة للتنفيذ.",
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
