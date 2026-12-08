(() => {
  "use strict";

  /* =========================================================
   * 1. Social Media Manager DATA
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
          title: "Meta for Business",
          url: "https://www.youtube.com/@MetaForBusiness",
          note: "مصادر رسمية لتعلم إدارة منصات Meta والإعلانات والتسويق عبر Facebook وInstagram.",
        },
        {
          id: "source-yt-2",
          title: "Social Media Examiner",
          url: "https://www.youtube.com/@SocialMediaExaminer",
          note: "استراتيجيات إدارة السوشيال ميديا والتسويق بالمحتوى وتطوير الحسابات.",
        },
        {
          id: "source-yt-3",
          title: "HubSpot Marketing",
          url: "https://www.youtube.com/@HubSpotMarketing",
          note: "تعلم Social Media Strategy وإدارة المحتوى وبناء العلامات التجارية.",
        },
        {
          id: "source-yt-4",
          title: "Hootsuite",
          url: "https://www.youtube.com/@Hootsuite",
          note: "شروحات إدارة حسابات التواصل الاجتماعي وتحليل الأداء وجدولة المحتوى.",
        },
        {
          id: "source-yt-5",
          title: "Later",
          url: "https://www.youtube.com/@latermedia",
          note: "تعلم Instagram Marketing وContent Planning واستراتيجيات نمو الحسابات.",
        },
        {
          id: "source-yt-6",
          title: "Buffer",
          url: "https://www.youtube.com/@Buffer",
          note: "أفكار عملية لإدارة المنصات وبناء المجتمعات الرقمية وتحسين التفاعل.",
        },
        {
          id: "source-yt-7",
          title: "Neil Patel",
          url: "https://www.youtube.com/@NeilPatel",
          note: "استراتيجيات التسويق الرقمي وتحليل الجمهور وتحسين نتائج الحملات.",
        },
        {
          id: "source-yt-8",
          title: "Think Media",
          url: "https://www.youtube.com/@ThinkMediaTV",
          note: "تعلم صناعة الفيديوهات القصيرة وتطوير محتوى YouTube وSocial Video.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Meta for Business",
          url: "https://www.facebook.com/MetaforBusiness/",
          note: "متابعة أخبار وأدوات التسويق وإدارة الأعمال على منصات Meta.",
        },
        {
          id: "source-fb-2",
          title: "Social Media Examiner",
          url: "https://www.facebook.com/smexaminer/",
          note: "محتوى متخصص في استراتيجيات السوشيال ميديا والتسويق الرقمي.",
        },
        {
          id: "source-fb-3",
          title: "Hootsuite",
          url: "https://www.facebook.com/hootsuite/",
          note: "نصائح وأفكار حول إدارة الحسابات والتفاعل وتحليل الأداء.",
        },
        {
          id: "source-fb-4",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot/",
          note: "محتوى تعليمي حول التسويق وإدارة العلامات التجارية.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Instagram for Business",
          url: "https://www.instagram.com/instagramforbusiness/",
          note: "تحديثات وأفكار رسمية لتطوير الحسابات التجارية واستخدام Instagram في التسويق.",
        },
        {
          id: "source-ig-2",
          title: "Later",
          url: "https://www.instagram.com/latermedia/",
          note: "أفكار Content Creation وInstagram Strategy وتنظيم المحتوى.",
        },
        {
          id: "source-ig-3",
          title: "Social Media Examiner",
          url: "https://www.instagram.com/smexaminer/",
          note: "نصائح واستراتيجيات لإدارة منصات التواصل الاجتماعي.",
        },
        {
          id: "source-ig-4",
          title: "Hootsuite",
          url: "https://www.instagram.com/hootsuite/",
          note: "متابعة اتجاهات السوشيال ميديا وأدوات الإدارة والتسويق.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "TikTok for Business",
          url: "https://www.tiktok.com/@tiktokforbusiness",
          note: "مصادر رسمية لفهم التسويق على TikTok وإدارة الحملات التجارية.",
        },
        {
          id: "source-tt-2",
          title: "TikTok What's Next",
          url: "https://www.tiktok.com/business/en/whats-next",
          note: "تقارير واتجاهات تساعد على فهم سلوك الجمهور وثقافة المنصة.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Social Media Examiner Community",
          url: "https://www.socialmediaexaminer.com/",
          note: "مصادر ومناقشات تعليمية حول إدارة المنصات والتسويق عبر السوشيال ميديا.",
        },
        {
          id: "source-community-2",
          title: "Reddit Social Media",
          url: "https://www.reddit.com/r/socialmedia/",
          note: "مناقشات وتجارب عملية حول إدارة الحسابات والاستراتيجيات والمشكلات اليومية.",
        },
        {
          id: "source-community-3",
          title: "Reddit Marketing",
          url: "https://www.reddit.com/r/marketing/",
          note: "مجتمع لمناقشة استراتيجيات التسويق والحملات وبناء العلامات التجارية.",
        },
        {
          id: "source-community-4",
          title: "Reddit Instagram Marketing",
          url: "https://www.reddit.com/r/InstagramMarketing/",
          note: "تبادل الخبرات حول نمو الحسابات وإدارة المحتوى والتفاعل على Instagram.",
        },
        {
          id: "source-community-5",
          title: "LinkedIn Marketing Community",
          url: "https://www.linkedin.com/",
          note: "متابعة خبراء التسويق ومناقشة استراتيجيات إدارة العلامات التجارية والمنصات.",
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
        title: "Social Media Management Fundamentals",
        url: "https://www.facebook.com/business/learn",
        note: "فهم أساسيات إدارة حسابات العلامات التجارية وتخطيط المحتوى وتحقيق أهداف النشاط التجاري عبر منصات التواصل.",
      },

      {
        id: "knowledge-2",
        title: "Social Media Strategy",
        url: "https://blog.hootsuite.com/how-to-create-a-social-media-marketing-plan/",
        note: "إعداد استراتيجية متكاملة تشمل الأهداف والجمهور والمنصات وأنواع المحتوى ومؤشرات الأداء.",
      },

      {
        id: "knowledge-3",
        title: "Content Strategy",
        url: "https://blog.hubspot.com/marketing/content-marketing-plan",
        note: "تخطيط المحتوى وفق أهداف العلامة التجارية واحتياجات الجمهور ومراحل رحلة العميل.",
      },

      {
        id: "knowledge-4",
        title: "Content Calendar",
        url: "https://buffer.com/resources/social-media-calendar/",
        note: "تنظيم مواعيد النشر وأنواع المحتوى والحملات والمناسبات داخل جدول محتوى شهري.",
      },

      {
        id: "knowledge-5",
        title: "Audience Research",
        url: "https://www.facebook.com/business/insights/tools",
        note: "دراسة الجمهور المستهدف واهتماماته وسلوكه واحتياجاته والمنصات التي يستخدمها.",
      },

      {
        id: "knowledge-6",
        title: "Buyer Persona",
        url: "https://blog.hubspot.com/marketing/buyer-persona-research",
        note: "إنشاء نماذج تمثل العملاء المحتملين لفهم احتياجاتهم وتطوير المحتوى المناسب لهم.",
      },

      {
        id: "knowledge-7",
        title: "Brand Voice & Tone",
        url: "https://www.semrush.com/blog/brand-voice/",
        note: "تحديد شخصية العلامة التجارية وطريقة مخاطبة الجمهور وتوحيد أسلوب التواصل عبر المنصات.",
      },

      {
        id: "knowledge-8",
        title: "Community Management",
        url: "https://blog.hootsuite.com/community-management/",
        note: "إدارة المجتمعات الرقمية والرد على التعليقات والرسائل وبناء علاقات مستمرة مع الجمهور.",
      },

      {
        id: "knowledge-9",
        title: "Social Media Engagement",
        url: "https://blog.hootsuite.com/social-media-engagement/",
        note: "فهم التفاعل مع المحتوى وطرق تحسين التعليقات والمشاركات والحفظ والرسائل.",
      },

      {
        id: "knowledge-10",
        title: "Social Media Algorithms",
        url: "https://transparency.meta.com/features/explaining-ranking/",
        note: "فهم كيفية ترتيب وعرض المحتوى للمستخدمين والعوامل التي تؤثر في أنظمة التوصية والتوزيع.",
      },

      {
        id: "knowledge-11",
        title: "Instagram Marketing",
        url: "https://business.instagram.com/",
        note: "إدارة حسابات Instagram وتطوير Reels وStories وPosts وتحسين الوصول والتفاعل.",
      },

      {
        id: "knowledge-12",
        title: "Facebook Marketing",
        url: "https://www.facebook.com/business/",
        note: "إدارة صفحات Facebook والمحتوى والمجتمعات والتواصل مع الجمهور.",
      },

      {
        id: "knowledge-13",
        title: "TikTok Marketing",
        url: "https://www.tiktok.com/business/",
        note: "فهم طبيعة محتوى TikTok والاتجاهات وصناعة الفيديوهات القصيرة وتطوير حضور العلامات التجارية.",
      },

      {
        id: "knowledge-14",
        title: "LinkedIn Marketing",
        url: "https://business.linkedin.com/marketing-solutions",
        note: "إدارة صفحات الشركات والمحتوى المهني وبناء الوعي بالعلامة التجارية على LinkedIn.",
      },

      {
        id: "knowledge-15",
        title: "YouTube Marketing",
        url: "https://www.youtube.com/creators/",
        note: "تخطيط وإدارة محتوى YouTube وتحسين العناوين والصور المصغرة ووصف الفيديوهات.",
      },

      {
        id: "knowledge-16",
        title: "Social Media Copywriting",
        url: "https://blog.hubspot.com/marketing/copywriting-tips",
        note: "كتابة المنشورات والكابشن والرسائل التسويقية وCall To Action بما يتناسب مع كل منصة.",
      },

      {
        id: "knowledge-17",
        title: "Visual Content Strategy",
        url: "https://www.canva.com/learn/",
        note: "اختيار وتخطيط المحتوى البصري بما يتوافق مع الهوية البصرية وأهداف التواصل.",
      },

      {
        id: "knowledge-18",
        title: "Short-Form Video Content",
        url: "https://www.youtube.com/creators/",
        note: "فهم أساليب صناعة الفيديوهات القصيرة وHooks وStorytelling وطرق جذب الانتباه.",
      },

      {
        id: "knowledge-19",
        title: "Social Media Trends",
        url: "https://www.tiktok.com/business/en/whats-next",
        note: "متابعة الاتجاهات الجديدة وتحليل مدى ملاءمتها للجمهور وطبيعة العلامة التجارية.",
      },

      {
        id: "knowledge-20",
        title: "Hashtag Research",
        url: "https://business.instagram.com/",
        note: "فهم استخدام الهاشتاجات ومدى ارتباطها بالموضوع والجمهور والمحتوى المنشور.",
      },

      {
        id: "knowledge-21",
        title: "Competitor Analysis",
        url: "https://www.facebook.com/ads/library/",
        note: "تحليل محتوى المنافسين وأنواع الحملات والرسائل التسويقية وأسلوب التواصل مع الجمهور.",
      },

      {
        id: "knowledge-22",
        title: "Social Media Analytics",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "فهم بيانات الوصول والتفاعل والمشاهدات ونمو الجمهور وأداء المنشورات.",
      },

      {
        id: "knowledge-23",
        title: "Social Media KPIs",
        url: "https://blog.hootsuite.com/social-media-metrics/",
        note: "تحديد وقياس مؤشرات الأداء مثل Reach وImpressions وEngagement Rate وFollower Growth وCTR.",
      },

      {
        id: "knowledge-24",
        title: "Social Media Reporting",
        url: "https://www.hootsuite.com/resources/social-media-report",
        note: "إعداد تقارير دورية توضح نتائج الحسابات وأداء المحتوى والإنجازات والتوصيات.",
      },

      {
        id: "knowledge-25",
        title: "Organic Social Media Growth",
        url: "https://buffer.com/resources/",
        note: "تطوير الحسابات بشكل عضوي من خلال المحتوى الجيد والتفاعل المستمر وفهم الجمهور.",
      },

      {
        id: "knowledge-26",
        title: "Paid Social Media Fundamentals",
        url: "https://www.facebook.com/business/learn",
        note: "فهم أساسيات الحملات المدفوعة وأهداف الإعلانات والجمهور والميزانيات وقياس النتائج.",
      },

      {
        id: "knowledge-27",
        title: "Influencer Marketing",
        url: "https://www.shopify.com/blog/influencer-marketing",
        note: "اختيار المؤثرين وتقييم مدى ملاءمتهم للعلامة التجارية وإدارة التعاون والحملات.",
      },

      {
        id: "knowledge-28",
        title: "User Generated Content (UGC)",
        url: "https://www.shopify.com/blog/user-generated-content",
        note: "فهم المحتوى الذي ينشئه المستخدمون وكيفية توظيفه في بناء الثقة وتعزيز التفاعل.",
      },

      {
        id: "knowledge-29",
        title: "Social Media Crisis Management",
        url: "https://blog.hootsuite.com/social-media-crisis-management/",
        note: "إدارة الأزمات الرقمية والتعامل مع التعليقات السلبية والشكاوى والمواقف التي تؤثر على سمعة العلامة التجارية.",
      },

      {
        id: "knowledge-30",
        title: "Online Reputation Management",
        url: "https://www.semrush.com/blog/online-reputation-management/",
        note: "متابعة الانطباعات العامة عن العلامة التجارية وإدارة التقييمات والمحادثات الرقمية.",
      },

      {
        id: "knowledge-31",
        title: "Social Listening",
        url: "https://www.brandwatch.com/blog/what-is-social-listening/",
        note: "متابعة المحادثات والإشارات المتعلقة بالعلامة التجارية والمنافسين والقطاع وتحليل مشاعر الجمهور.",
      },

      {
        id: "knowledge-32",
        title: "Social Media Advertising Policies",
        url: "https://transparency.meta.com/policies/ad-standards/",
        note: "فهم السياسات الإعلانية ومعايير المحتوى والقيود التي تنظم الحملات على المنصات.",
      },

      {
        id: "knowledge-33",
        title: "Social Media Content Distribution",
        url: "https://buffer.com/resources/",
        note: "تحديد طرق توزيع المحتوى وإعادة استخدامه بما يناسب طبيعة كل منصة وجمهور.",
      },

      {
        id: "knowledge-34",
        title: "Customer Journey",
        url: "https://blog.hubspot.com/service/customer-journey-map",
        note: "فهم مراحل رحلة العميل وكيفية توظيف المحتوى والتفاعل في كل مرحلة.",
      },

      {
        id: "knowledge-35",
        title: "Social Media for E-commerce",
        url: "https://www.facebook.com/business/industries/retail",
        note: "توظيف منصات التواصل في عرض المنتجات والتفاعل مع العملاء ودعم المبيعات الإلكترونية.",
      },

      {
        id: "knowledge-36",
        title: "Social Media for B2B",
        url: "https://business.linkedin.com/marketing-solutions",
        note: "تطوير استراتيجيات التواصل مع الشركات وصناع القرار والعملاء في الأسواق المهنية.",
      },

      {
        id: "knowledge-37",
        title: "Social Media Marketing in Egypt",
        url: "https://datareportal.com/",
        note: "دراسة استخدام المنصات الرقمية في مصر وسلوك الجمهور المحلي والاختلافات بين الشرائح المستهدفة.",
      },

      {
        id: "knowledge-38",
        title: "Content Repurposing",
        url: "https://buffer.com/resources/repurpose-content/",
        note: "إعادة توظيف المحتوى وتحويل الفكرة الواحدة إلى أشكال متعددة تناسب Instagram وFacebook وTikTok وLinkedIn.",
      },

      {
        id: "knowledge-39",
        title: "Social Media Accessibility",
        url: "https://www.w3.org/WAI/",
        note: "تحسين إمكانية الوصول للمحتوى من خلال النصوص البديلة والترجمة المصاحبة ووضوح التصميم.",
      },

      {
        id: "knowledge-40",
        title: "AI in Social Media Management",
        url: "https://www.hootsuite.com/resources",
        note: "استخدام الذكاء الاصطناعي في تخطيط المحتوى وتحليل البيانات وتوليد الأفكار وتحسين سير العمل مع مراجعة المخرجات.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Meta Business Suite",
        url: "https://business.facebook.com/",
        note: "إدارة صفحات Facebook وحسابات Instagram وجدولة المحتوى ومتابعة الرسائل والتعليقات وInsights.",
      },

      {
        id: "tool-2",
        title: "Meta Ads Manager",
        url: "https://adsmanager.facebook.com/",
        note: "إدارة الحملات الإعلانية المدفوعة على Facebook وInstagram ومتابعة نتائجها.",
      },

      {
        id: "tool-3",
        title: "TikTok Business Center",
        url: "https://business.tiktok.com/",
        note: "إدارة الأصول والحسابات والصلاحيات والأنشطة التسويقية الخاصة بالأعمال على TikTok.",
      },

      {
        id: "tool-4",
        title: "TikTok Creative Center",
        url: "https://ads.tiktok.com/business/creativecenter/",
        note: "اكتشاف الاتجاهات والأغاني والإعلانات والأفكار الإبداعية الرائجة على TikTok.",
      },

      {
        id: "tool-5",
        title: "LinkedIn Page Admin",
        url: "https://www.linkedin.com/",
        note: "إدارة صفحات الشركات ونشر المحتوى ومتابعة التفاعل وأداء المنشورات.",
      },

      {
        id: "tool-6",
        title: "LinkedIn Campaign Manager",
        url: "https://www.linkedin.com/campaignmanager/",
        note: "إدارة الحملات الإعلانية على LinkedIn وتحليل نتائجها.",
      },

      {
        id: "tool-7",
        title: "YouTube Studio",
        url: "https://studio.youtube.com/",
        note: "إدارة قنوات YouTube ونشر الفيديوهات وتحليل المشاهدات والجمهور وأداء المحتوى.",
      },

      {
        id: "tool-8",
        title: "Pinterest Business",
        url: "https://business.pinterest.com/",
        note: "إدارة الحسابات التجارية ونشر المحتوى البصري وتحليل أداء Pins.",
      },

      {
        id: "tool-9",
        title: "Hootsuite",
        url: "https://www.hootsuite.com/",
        note: "إدارة حسابات متعددة وجدولة المنشورات ومتابعة التفاعل وإعداد التقارير.",
      },

      {
        id: "tool-10",
        title: "Buffer",
        url: "https://buffer.com/",
        note: "تخطيط وجدولة المنشورات وإدارة المحتوى عبر منصات التواصل الاجتماعي.",
      },

      {
        id: "tool-11",
        title: "Later",
        url: "https://later.com/",
        note: "تخطيط المحتوى وجدولة المنشورات وإدارة Instagram وTikTok والمنصات الأخرى.",
      },

      {
        id: "tool-12",
        title: "Sprout Social",
        url: "https://sproutsocial.com/",
        note: "إدارة الحسابات والتفاعل مع الجمهور وتحليل الأداء والاستماع الاجتماعي.",
      },

      {
        id: "tool-13",
        title: "Metricool",
        url: "https://metricool.com/",
        note: "جدولة المحتوى وتحليل أداء الحسابات ومتابعة المنافسين وإنشاء التقارير.",
      },

      {
        id: "tool-14",
        title: "SocialPilot",
        url: "https://www.socialpilot.co/",
        note: "إدارة وجدولة المنشورات والتعاون بين أعضاء فريق السوشيال ميديا.",
      },

      {
        id: "tool-15",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "تصميم المنشورات والقصص والعروض التقديمية والمواد البصرية للحملات.",
      },

      {
        id: "tool-16",
        title: "Adobe Photoshop",
        url: "https://www.adobe.com/products/photoshop.html",
        note: "تعديل الصور وإنشاء التصميمات الاحترافية ومحتوى الحملات.",
      },

      {
        id: "tool-17",
        title: "Adobe Illustrator",
        url: "https://www.adobe.com/products/illustrator.html",
        note: "إنشاء الرسومات المتجهة والعناصر البصرية والهوية التصميمية.",
      },

      {
        id: "tool-18",
        title: "Adobe Premiere Pro",
        url: "https://www.adobe.com/products/premiere.html",
        note: "مونتاج الفيديوهات وإنتاج محتوى الفيديو للحملات ومنصات التواصل.",
      },

      {
        id: "tool-19",
        title: "CapCut",
        url: "https://www.capcut.com/",
        note: "تحرير الفيديوهات القصيرة وإضافة النصوص والمؤثرات والترجمات المناسبة لـ Reels وTikTok.",
      },

      {
        id: "tool-20",
        title: "Adobe Express",
        url: "https://www.adobe.com/express/",
        note: "إنشاء تصميمات ومحتوى بصري وفيديوهات قصيرة باستخدام قوالب جاهزة.",
      },

      {
        id: "tool-21",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل الزيارات القادمة من منصات التواصل وقياس سلوك المستخدمين والتحويلات.",
      },

      {
        id: "tool-22",
        title: "Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboards وتقارير مرئية لمتابعة أداء حسابات السوشيال ميديا والحملات.",
      },

      {
        id: "tool-23",
        title: "Google Trends",
        url: "https://trends.google.com/",
        note: "اكتشاف الموضوعات الرائجة ومتابعة الاهتمامات الموسمية والبحثية للجمهور.",
      },

      {
        id: "tool-24",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "إعداد Content Calendars وتتبع المنشورات وتنظيم الحملات وقياس مؤشرات الأداء.",
      },

      {
        id: "tool-25",
        title: "Trello",
        url: "https://trello.com/",
        note: "تنظيم مهام فريق السوشيال ميديا ومتابعة مراحل إعداد المحتوى والموافقات والنشر.",
      },

      {
        id: "tool-26",
        title: "Asana",
        url: "https://asana.com/",
        note: "إدارة المشروعات التسويقية وتوزيع المهام ومتابعة المواعيد النهائية.",
      },

      {
        id: "tool-27",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم استراتيجيات المحتوى وقواعد بيانات الأفكار والتقويمات وإجراءات العمل.",
      },

      {
        id: "tool-28",
        title: "Slack",
        url: "https://slack.com/",
        note: "التواصل بين أعضاء فريق التسويق والتصميم والمحتوى ومتابعة المشروعات.",
      },

      {
        id: "tool-29",
        title: "Brandwatch",
        url: "https://www.brandwatch.com/",
        note: "مراقبة المحادثات الرقمية وتحليل مشاعر الجمهور وقياس حضور العلامة التجارية.",
      },

      {
        id: "tool-30",
        title: "Mention",
        url: "https://mention.com/",
        note: "متابعة الإشارات إلى العلامة التجارية ومراقبة المنافسين والمحادثات عبر الإنترنت.",
      },

      {
        id: "tool-31",
        title: "BuzzSumo",
        url: "https://buzzsumo.com/",
        note: "اكتشاف المحتوى الأكثر انتشارًا وتحليل الموضوعات والمنافسين والمؤثرين.",
      },

      {
        id: "tool-32",
        title: "AnswerThePublic",
        url: "https://answerthepublic.com/",
        note: "اكتشاف أسئلة الجمهور واهتماماته واستخدامها في تطوير أفكار المحتوى.",
      },

      {
        id: "tool-33",
        title: "Bitly",
        url: "https://bitly.com/",
        note: "اختصار الروابط ومتابعة النقرات وتحليل أداء الروابط المنشورة.",
      },

      {
        id: "tool-34",
        title: "Bitwarden",
        url: "https://bitwarden.com/",
        note: "إدارة بيانات الدخول والصلاحيات الخاصة بحسابات العمل بطريقة آمنة.",
      },

      {
        id: "tool-35",
        title: "Google Drive",
        url: "https://drive.google.com/",
        note: "تنظيم ومشاركة ملفات التصميم والفيديوهات والمستندات والتقويمات مع فريق العمل.",
      },

      {
        id: "tool-36",
        title: "Meta Ad Library",
        url: "https://www.facebook.com/ads/library/",
        note: "البحث عن الإعلانات النشطة وتحليل الرسائل والأفكار الإبداعية للمنافسين.",
      },

      {
        id: "tool-37",
        title: "Meta Creator Studio Resources",
        url: "https://www.facebook.com/business/tools",
        note: "الوصول إلى أدوات Meta الخاصة بصناع المحتوى وإدارة الأنشطة التجارية.",
      },

      {
        id: "tool-38",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "المساعدة في توليد أفكار المحتوى وإعداد الخطط وتحليل البيانات وصياغة المسودات التسويقية.",
      },

      {
        id: "tool-39",
        title: "Grammarly",
        url: "https://www.grammarly.com/",
        note: "مراجعة اللغة الإنجليزية وتحسين وضوح النصوص والكابشن والرسائل التسويقية.",
      },

      {
        id: "tool-40",
        title: "Google Alerts",
        url: "https://www.google.com/alerts",
        note: "متابعة الموضوعات والإشارات والأخبار المرتبطة بالعلامة التجارية والمنافسين والقطاع.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Social Media Strategy Development",
        url: "https://www.facebook.com/business/",
        note: "إعداد استراتيجية متكاملة لإدارة السوشيال ميديا لبراند مصري، تشمل تحديد الأهداف والجمهور المستهدف والمنصات المناسبة والرسائل التسويقية ومؤشرات الأداء.",
      },
      {
        id: "practice-2",
        title: "Content Strategy & Planning",
        url: "https://business.instagram.com/",
        note: "إنشاء Content Strategy شهرية تربط بين أهداف البيزنس واحتياجات الجمهور وأنواع المحتوى المختلفة.",
      },
      {
        id: "practice-3",
        title: "Social Media Calendar Management",
        url: "https://www.canva.com/",
        note: "إعداد Content Calendar شهري يتضمن مواعيد النشر والمنصات والأفكار والـ Formats والـ Captions والمسؤوليات.",
      },
      {
        id: "practice-4",
        title: "Brand Positioning on Social Media",
        url: "https://www.brandwatch.com/",
        note: "تحديد مكانة البراند وسط المنافسين وبناء شخصية واضحة للعلامة التجارية ونبرة تواصل موحدة.",
      },
      {
        id: "practice-5",
        title: "Competitor Analysis",
        url: "https://www.facebook.com/ads/library/",
        note: "تحليل المنافسين ومراجعة المحتوى المنشور والحملات الإعلانية وأنواع التفاعل ونقاط القوة والضعف.",
      },
      {
        id: "practice-6",
        title: "Audience Research & Segmentation",
        url: "https://analytics.google.com/",
        note: "تحليل الجمهور وتقسيمه حسب الاهتمامات والسلوك والموقع الجغرافي والاحتياجات الشرائية، مع مراعاة اختلاف الجمهور المصري والخليجي.",
      },
      {
        id: "practice-7",
        title: "Content Pillars Development",
        url: "https://business.instagram.com/",
        note: "تحديد Content Pillars للبراند مثل Educational وPromotional وEntertaining وCommunity Content وتوزيعها داخل خطة المحتوى.",
      },
      {
        id: "practice-8",
        title: "Multi-Platform Management",
        url: "https://business.facebook.com/",
        note: "إدارة وجود البراند على Facebook وInstagram وTikTok وLinkedIn وYouTube مع تكييف المحتوى حسب طبيعة كل منصة.",
      },
      {
        id: "practice-9",
        title: "Social Media Campaign Planning",
        url: "https://ads.tiktok.com/",
        note: "تخطيط حملات تسويقية متكاملة تشمل أهداف الحملة والجمهور والرسائل الإعلانية والميزانية ومؤشرات النجاح.",
      },
      {
        id: "practice-10",
        title: "Influencer Marketing Management",
        url: "https://www.modash.io/",
        note: "اختيار المؤثرين المناسبين للبراند والتفاوض معهم وإدارة التعاون ومتابعة نتائج الحملات.",
      },
      {
        id: "practice-11",
        title: "Community Management Strategy",
        url: "https://www.facebook.com/business/",
        note: "وضع نظام لإدارة التعليقات والرسائل والاستفسارات وبناء علاقات مستمرة مع الجمهور.",
      },
      {
        id: "practice-12",
        title: "Social Media Reporting",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء تقرير شهري يوضح Reach وEngagement وFollowers Growth وClicks وConversions وتحليل النتائج مقارنة بالأهداف.",
      },
      {
        id: "practice-13",
        title: "Paid & Organic Integration",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "دمج المحتوى العضوي مع الحملات المدفوعة لتحقيق أفضل استفادة من المحتوى والميزانية التسويقية.",
      },
      {
        id: "practice-14",
        title: "Social Listening Project",
        url: "https://www.brandwatch.com/",
        note: "متابعة المحادثات المتعلقة بالبراند وتحليل آراء العملاء والاتجاهات والمشكلات المتكررة.",
      },
      {
        id: "practice-15",
        title: "Crisis Communication Management",
        url: "https://sproutsocial.com/",
        note: "إعداد خطة للتعامل مع الأزمات الرقمية والتعليقات السلبية وانتشار الشكاوى، مع تحديد آلية التصعيد والرد.",
      },
      {
        id: "practice-16",
        title: "Social Media Budget Planning",
        url: "https://www.facebook.com/business/",
        note: "توزيع الميزانية بين المنصات والحملات والإنتاج والمؤثرين مع تحديد الأولويات والعائد المتوقع.",
      },
      {
        id: "practice-17",
        title: "Social Media Team Management",
        url: "https://trello.com/",
        note: "إدارة فريق Content Creators وDesigners وCommunity Managers وتوزيع المهام ومتابعة المواعيد وجودة التنفيذ.",
      },
      {
        id: "practice-18",
        title: "Social Media KPI Development",
        url: "https://analytics.google.com/",
        note: "تحديد مؤشرات الأداء المناسبة لكل هدف تسويقي، وربط نتائج المنصات بأهداف البيزنس.",
      },
      {
        id: "practice-19",
        title: "Campaign Performance Optimization",
        url: "https://adsmanager.facebook.com/",
        note: "تحليل أداء الحملات والمحتوى وتحديد نقاط الضعف وفرص التحسين بناءً على البيانات.",
      },
      {
        id: "practice-20",
        title: "Social Media Brand Guidelines",
        url: "https://www.canva.com/",
        note: "إنشاء دليل موحد للهوية البصرية ونبرة التواصل وأسلوب الكتابة وقواعد النشر على جميع المنصات.",
      },
      {
        id: "practice-21",
        title: "Social Media Launch Strategy",
        url: "https://business.instagram.com/",
        note: "إعداد خطة إطلاق حسابات سوشيال ميديا لبراند جديد تشمل مرحلة التعريف وبناء الجمهور وإطلاق المحتوى الأولي.",
      },
      {
        id: "practice-22",
        title: "E-commerce Social Media Strategy",
        url: "https://www.facebook.com/business/ads",
        note: "إعداد استراتيجية سوشيال ميديا لمتجر إلكتروني تشمل عرض المنتجات وبناء الثقة وتحفيز الزيارات والمبيعات.",
      },
      {
        id: "practice-23",
        title: "Social Media Strategy for Real Estate",
        url: "https://business.facebook.com/",
        note: "إعداد استراتيجية تسويق عقاري تشمل المشروعات والوحدات وأنواع العملاء المحتملين ومراحل اتخاذ قرار الشراء.",
      },
      {
        id: "practice-24",
        title: "Social Media Strategy for Healthcare",
        url: "https://business.instagram.com/",
        note: "تطوير استراتيجية محتوى للمؤسسات الطبية توازن بين التوعية وبناء الثقة والتعريف بالخدمات مع مراعاة ضوابط المحتوى الصحي.",
      },
      {
        id: "practice-25",
        title: "Social Media Automation",
        url: "https://zapier.com/",
        note: "تطبيق الأتمتة في جدولة المحتوى وإدارة المهام وإرسال التنبيهات وربط أدوات التسويق.",
      },
      {
        id: "practice-26",
        title: "Social Media Growth Strategy",
        url: "https://www.tiktok.com/business/",
        note: "إعداد خطة نمو للحسابات تعتمد على فهم الجمهور وتحسين المحتوى والتفاعل وتحليل أداء المنصات.",
      },
      {
        id: "practice-27",
        title: "Customer Journey Integration",
        url: "https://analytics.google.com/",
        note: "ربط أنشطة السوشيال ميديا بمراحل رحلة العميل من الوعي بالعلامة التجارية إلى الاهتمام والتفكير والشراء والاحتفاظ بالعميل.",
      },
      {
        id: "practice-28",
        title: "Social Media ROI Analysis",
        url: "https://lookerstudio.google.com/",
        note: "تحليل العائد على الاستثمار من أنشطة السوشيال ميديا ومقارنة النتائج بالتكاليف والأهداف التجارية.",
      },
      {
        id: "practice-29",
        title: "Social Media Strategy Presentation",
        url: "https://www.canva.com/presentations/",
        note: "إعداد عرض تقديمي احترافي لاستراتيجية السوشيال ميديا يتضمن تحليل الوضع الحالي والأهداف والجمهور والمحتوى والميزانية ومؤشرات الأداء.",
      },
      {
        id: "practice-30",
        title: "Complete Social Media Management Portfolio",
        url: "https://www.behance.net/",
        note: "تنفيذ مشروع متكامل لإدارة سوشيال ميديا لبراند حقيقي بإذن مالكه أو مشروع افتراضي، وتوثيق الاستراتيجية وخطة المحتوى والحملات والتقارير والنتائج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Low Engagement Rate",
        url: "https://www.facebook.com/business/",
        note: "تحليل أنواع المحتوى ومواعيد النشر واهتمامات الجمهور وجودة الرسائل، واختبار Formats وأفكار جديدة لتحسين التفاعل.",
      },
      {
        id: "troubleshooting-2",
        title: "Low Organic Reach",
        url: "https://business.instagram.com/",
        note: "مراجعة أداء المحتوى وتوزيع النشر وتفاعل الجمهور ومدى ملاءمة المحتوى لطبيعة المنصة، ومقارنة النتائج بالفترات السابقة.",
      },
      {
        id: "troubleshooting-3",
        title: "Follower Growth Stagnation",
        url: "https://www.tiktok.com/business/",
        note: "تحليل مصادر اكتساب المتابعين وجودة المحتوى وقيمة الحساب للجمهور، ووضع خطة نمو تعتمد على محتوى قابل للاكتشاف والمشاركة.",
      },
      {
        id: "troubleshooting-4",
        title: "High Followers but Low Engagement",
        url: "https://sproutsocial.com/",
        note: "مراجعة مدى تطابق المتابعين مع الجمهور المستهدف وفحص جودة المحتوى والتفاعل الحقيقي ومصادر اكتساب المتابعين.",
      },
      {
        id: "troubleshooting-5",
        title: "Inconsistent Brand Voice",
        url: "https://www.canva.com/",
        note: "مراجعة أسلوب الكتابة والرسائل المستخدمة وتطبيق Brand Voice Guidelines موحدة على جميع المنصات.",
      },
      {
        id: "troubleshooting-6",
        title: "Content Calendar Delays",
        url: "https://trello.com/",
        note: "تحليل أسباب تأخر الإنتاج والمراجعة والموافقات، وإعادة تنظيم المهام وتحديد مسؤوليات ومواعيد واضحة لكل مرحلة.",
      },
      {
        id: "troubleshooting-7",
        title: "Negative Comments and Reviews",
        url: "https://www.facebook.com/business/",
        note: "تصنيف التعليقات السلبية حسب طبيعتها والرد باحترافية ونقل الحالات الحساسة إلى فريق خدمة العملاء أو الإدارة المختصة.",
      },
      {
        id: "troubleshooting-8",
        title: "Social Media Crisis",
        url: "https://sproutsocial.com/",
        note: "تفعيل Crisis Communication Plan والتحقق من المعلومات وتوحيد الرسائل الرسمية وتحديد المسؤول عن الرد والتصعيد.",
      },
      {
        id: "troubleshooting-9",
        title: "Poor Campaign Performance",
        url: "https://adsmanager.facebook.com/",
        note: "مراجعة أهداف الحملة والجمهور والإعلانات والميزانية والـ Creatives وقياس النتائج لتحديد مصدر ضعف الأداء.",
      },
      {
        id: "troubleshooting-10",
        title: "High Cost Per Result",
        url: "https://www.facebook.com/business/ads",
        note: "تحليل تكلفة النتائج ومراجعة استهداف الجمهور وجودة الإعلان وتجربة التحويل وتوزيع الميزانية.",
      },
      {
        id: "troubleshooting-11",
        title: "Low Conversion Rate from Social Media",
        url: "https://analytics.google.com/",
        note: "تحليل رحلة المستخدم من الإعلان أو المنشور إلى صفحة الهبوط والشراء، وفحص تجربة المستخدم والعرض التسويقي.",
      },
      {
        id: "troubleshooting-12",
        title: "Negative Brand Sentiment",
        url: "https://www.brandwatch.com/",
        note: "تحليل أسباب الانطباعات السلبية ومراجعة شكاوى العملاء والمحادثات المتعلقة بالعلامة التجارية ووضع خطة لمعالجة الأسباب.",
      },
      {
        id: "troubleshooting-13",
        title: "Low Video Views",
        url: "https://www.tiktok.com/business/",
        note: "مراجعة بداية الفيديو ومدة المشاهدة والاحتفاظ بالجمهور وجودة الفكرة وطريقة تقديم المحتوى.",
      },
      {
        id: "troubleshooting-14",
        title: "High Video Views but Low Engagement",
        url: "https://business.instagram.com/",
        note: "تحليل مدى توافق الفيديو مع اهتمامات الجمهور وقوة الرسالة ووجود دعوة واضحة للتفاعل.",
      },
      {
        id: "troubleshooting-15",
        title: "Poor Influencer Campaign Results",
        url: "https://www.modash.io/",
        note: "مراجعة اختيار المؤثر وتوافق جمهوره مع البراند ومصداقية التفاعل وجودة المحتوى ووضوح أهداف التعاون.",
      },
      {
        id: "troubleshooting-16",
        title: "Inconsistent Posting Schedule",
        url: "https://buffer.com/",
        note: "مراجعة خطة النشر والموارد المتاحة وجدولة المحتوى مسبقًا وتحديد خطة بديلة للمحتوى الطارئ.",
      },
      {
        id: "troubleshooting-17",
        title: "Content Repetition and Creative Fatigue",
        url: "https://www.canva.com/",
        note: "مراجعة تنوع الأفكار والـ Formats والرسائل التسويقية وتطوير Content Pillars جديدة بناءً على اهتمامات الجمهور.",
      },
      {
        id: "troubleshooting-18",
        title: "Platform Algorithm Changes",
        url: "https://about.instagram.com/blog",
        note: "متابعة تحديثات المنصات وتحليل التغيرات الفعلية في أداء الحساب وتعديل الاستراتيجية دون الاعتماد على افتراضات غير موثقة.",
      },
      {
        id: "troubleshooting-19",
        title: "Account Access Problems",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة صلاحيات المستخدمين وBusiness Portfolio ووسائل تأمين الحساب والتواصل مع دعم المنصة عند الحاجة.",
      },
      {
        id: "troubleshooting-20",
        title: "Ad Account Restrictions",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة إشعارات الحساب والسياسات الإعلانية وأسباب التقييد وتقديم طلب مراجعة رسمي عند وجود خطأ.",
      },
      {
        id: "troubleshooting-21",
        title: "Poor Audience Targeting",
        url: "https://ads.tiktok.com/",
        note: "مراجعة بيانات الجمهور والاهتمامات والموقع الجغرافي والسلوك، وإعادة تقسيم الشرائح وفق أهداف الحملة.",
      },
      {
        id: "troubleshooting-22",
        title: "Weak Content-to-Business Alignment",
        url: "https://analytics.google.com/",
        note: "مراجعة العلاقة بين المحتوى المنشور وأهداف البيزنس والتأكد من أن كل نوع محتوى يخدم هدفًا واضحًا.",
      },
      {
        id: "troubleshooting-23",
        title: "Delayed Customer Responses",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "تحسين نظام إدارة الرسائل وتوزيع مسؤوليات الرد وإعداد الردود السريعة ومتابعة زمن الاستجابة.",
      },
      {
        id: "troubleshooting-24",
        title: "Poor Social Media Reporting",
        url: "https://lookerstudio.google.com/",
        note: "مراجعة مصادر البيانات وتعريفات KPIs وتوحيد فترة القياس وربط المؤشرات بالنتائج التجارية.",
      },
      {
        id: "troubleshooting-25",
        title: "Sudden Drop in Followers",
        url: "https://business.instagram.com/",
        note: "مراجعة تغيرات عدد المتابعين ومصادر الاكتساب والحملات الأخيرة وتحديثات المنصة، وتحديد ما إذا كان الانخفاض مؤقتًا أو مستمرًا.",
      },
      {
        id: "troubleshooting-26",
        title: "Low Website Traffic from Social Media",
        url: "https://analytics.google.com/",
        note: "مراجعة الروابط وCTA وطريقة عرض العروض ومصادر الزيارات باستخدام UTM Tracking وتحليل جودة الزيارات.",
      },
      {
        id: "troubleshooting-27",
        title: "Team Collaboration Problems",
        url: "https://trello.com/",
        note: "تحديد مسؤوليات كل عضو في الفريق وتوحيد آلية تسليم المهام والمراجعة والموافقات.",
      },
      {
        id: "troubleshooting-28",
        title: "Social Media Budget Overspending",
        url: "https://adsmanager.facebook.com/",
        note: "مراجعة توزيع الإنفاق اليومي والشهري ومقارنة التكلفة بالنتائج وإعادة تخصيص الميزانية حسب الأولويات.",
      },
      {
        id: "troubleshooting-29",
        title: "Weak Local Audience Engagement",
        url: "https://business.instagram.com/",
        note: "تطوير محتوى يتناسب مع الثقافة والاهتمامات المحلية والمناسبات الموسمية وطبيعة الجمهور في مصر أو الأسواق الخليجية.",
      },
      {
        id: "troubleshooting-30",
        title: "Social Media ROI Decline",
        url: "https://lookerstudio.google.com/",
        note: "مراجعة تكاليف الإنتاج والإعلانات والمؤثرين ومقارنة النتائج التجارية بالفترات السابقة وتحديد مصادر انخفاض العائد.",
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
          title: "مراجعة أداء حسابات السوشيال ميديا",
          url: "https://business.facebook.com/",
          note: "مراجعة نتائج Facebook وInstagram وTikTok ومتابعة Reach وEngagement وFollowers Growth.",
        },
        {
          id: "junior-day-2",
          title: "متابعة Content Calendar",
          url: "https://trello.com/",
          note: "مراجعة خطة المحتوى اليومية والتأكد من جاهزية التصميمات والـ Captions ومواعيد النشر.",
        },
        {
          id: "junior-day-3",
          title: "مراجعة المحتوى قبل النشر",
          url: "https://www.canva.com/",
          note: "التأكد من جودة التصميمات وصحة المعلومات وتوافق المحتوى مع الهوية البصرية ونبرة البراند.",
        },
        {
          id: "junior-day-4",
          title: "متابعة التعليقات والرسائل",
          url: "https://www.facebook.com/business/tools/meta-business-suite",
          note: "مراجعة تفاعلات الجمهور والرد على الاستفسارات وتحويل الشكاوى والمشكلات إلى الجهات المختصة.",
        },
        {
          id: "junior-day-5",
          title: "تحليل محتوى المنافسين",
          url: "https://www.facebook.com/ads/library/",
          note: "متابعة أنشطة المنافسين وتحليل الأفكار والـ Formats والحملات المنشورة.",
        },
        {
          id: "junior-day-6",
          title: "متابعة النشر والجدولة",
          url: "https://buffer.com/",
          note: "جدولة المنشورات ومراجعة توقيت النشر والتأكد من نشر المحتوى على المنصة الصحيحة.",
        },
        {
          id: "junior-day-7",
          title: "متابعة أداء الحملات الإعلانية",
          url: "https://adsmanager.facebook.com/",
          note: "مراجعة النتائج الأساسية للحملات ومتابعة Reach وClicks وCost per Result وإبلاغ المسؤول عن أي تغير ملحوظ.",
        },
        {
          id: "junior-day-8",
          title: "جمع أفكار المحتوى",
          url: "https://trends.google.com/",
          note: "البحث عن الموضوعات الرائجة والأسئلة المتكررة واهتمامات الجمهور واقتراح أفكار جديدة لفريق المحتوى.",
        },
        {
          id: "junior-day-9",
          title: "إعداد تقارير الأداء",
          url: "https://lookerstudio.google.com/",
          note: "تجميع بيانات المنصات وتسجيل النتائج اليومية والأسبوعية ومقارنتها بالأهداف.",
        },
        {
          id: "junior-day-10",
          title: "متابعة تنفيذ التصميمات",
          url: "https://www.canva.com/",
          note: "التنسيق مع المصممين لمراجعة التصميمات ومتابعة التعديلات والالتزام بمواعيد التسليم.",
        },
        {
          id: "junior-day-11",
          title: "متابعة تفاعل الجمهور",
          url: "https://business.instagram.com/",
          note: "مراقبة أنواع التفاعل والأسئلة المتكررة والموضوعات التي تحظى باهتمام أكبر من الجمهور.",
        },
        {
          id: "junior-day-12",
          title: "اجتماع متابعة مع الفريق",
          url: "https://trello.com/",
          note: "مراجعة المهام المنفذة والمتأخرة ومناقشة خطة المحتوى القادمة مع أعضاء الفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "مراجعة استراتيجية السوشيال ميديا",
          url: "https://www.facebook.com/business/",
          note: "تقييم أداء الاستراتيجية الحالية ومراجعة الأهداف التسويقية وتحديد التعديلات المطلوبة بناءً على النتائج.",
        },
        {
          id: "senior-day-2",
          title: "تحليل مؤشرات الأداء الرئيسية",
          url: "https://lookerstudio.google.com/",
          note: "تحليل KPIs مثل Reach وEngagement Rate وConversions وCustomer Acquisition Cost وROI وربطها بأهداف البيزنس.",
        },
        {
          id: "senior-day-3",
          title: "إدارة Content Strategy",
          url: "https://business.instagram.com/",
          note: "مراجعة Content Pillars والرسائل التسويقية وتوزيع المحتوى على المنصات وتحديد فرص التطوير.",
        },
        {
          id: "senior-day-4",
          title: "إدارة فريق السوشيال ميديا",
          url: "https://trello.com/",
          note: "توزيع المهام على Content Creators وDesigners وCommunity Managers ومتابعة جودة التنفيذ والإنتاجية.",
        },
        {
          id: "senior-day-5",
          title: "اجتماع مع فريق التسويق",
          url: "https://www.atlassian.com/",
          note: "مناقشة أهداف الحملات التسويقية وتنسيق أنشطة السوشيال ميديا مع فرق Performance Marketing وContent وSales.",
        },
        {
          id: "senior-day-6",
          title: "تحليل المنافسين والسوق",
          url: "https://www.brandwatch.com/",
          note: "تحليل أداء المنافسين واتجاهات السوق وسلوك الجمهور واستخراج فرص استراتيجية للعلامة التجارية.",
        },
        {
          id: "senior-day-7",
          title: "إدارة الحملات التسويقية",
          url: "https://adsmanager.facebook.com/",
          note: "مراجعة أهداف الحملات والميزانيات والجمهور والرسائل الإعلانية ومتابعة نتائج الحملات مع فريق الإعلانات.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Influencer Marketing",
          url: "https://www.modash.io/",
          note: "مراجعة قائمة المؤثرين والتفاوض على التعاونات وتحديد متطلبات المحتوى ومتابعة نتائج الشراكات.",
        },
        {
          id: "senior-day-9",
          title: "مراجعة Social Listening",
          url: "https://www.brandwatch.com/",
          note: "متابعة المحادثات المتعلقة بالبراند وتحليل Sentiment ورصد المشكلات والاتجاهات الجديدة.",
        },
        {
          id: "senior-day-10",
          title: "إدارة الأزمات الرقمية",
          url: "https://sproutsocial.com/",
          note: "متابعة المواقف الحساسة وتنسيق الرسائل الرسمية مع الإدارة وخدمة العملاء والعلاقات العامة.",
        },
        {
          id: "senior-day-11",
          title: "تخطيط الميزانية التسويقية",
          url: "https://www.facebook.com/business/",
          note: "توزيع ميزانية السوشيال ميديا بين المنصات والحملات والإنتاج والمؤثرين بناءً على الأولويات والعائد المتوقع.",
        },
        {
          id: "senior-day-12",
          title: "تحسين الأداء التسويقي",
          url: "https://analytics.google.com/",
          note: "تحليل النتائج واكتشاف فرص تحسين المحتوى والحملات وتجربة المستخدم ومعدلات التحويل.",
        },
        {
          id: "senior-day-13",
          title: "إدارة Brand Guidelines",
          url: "https://www.canva.com/",
          note: "مراجعة الالتزام بالهوية البصرية ونبرة التواصل والرسائل التسويقية عبر جميع المنصات.",
        },
        {
          id: "senior-day-14",
          title: "اجتماع مع الإدارة العليا",
          url: "https://lookerstudio.google.com/",
          note: "عرض نتائج السوشيال ميديا والتقدم نحو الأهداف والتحديات والميزانية المطلوبة والتوصيات الاستراتيجية.",
        },
        {
          id: "senior-day-15",
          title: "إدارة Social Media Roadmap",
          url: "https://trello.com/",
          note: "تحديد المشروعات والأولويات والمواعيد والمسؤوليات ومتابعة تنفيذ خطة تطوير الحسابات والمنصات.",
        },
        {
          id: "senior-day-16",
          title: "تطوير استراتيجية النمو",
          url: "https://www.tiktok.com/business/",
          note: "تحديد فرص التوسع على المنصات وتحسين اكتساب الجمهور وتطوير المحتوى وزيادة مساهمة السوشيال ميديا في نمو البيزنس.",
        },
        {
          id: "senior-day-17",
          title: "مراجعة Social Media ROI",
          url: "https://lookerstudio.google.com/",
          note: "تحليل العائد من الحملات والأنشطة العضوية والمؤثرين ومقارنة التكاليف بالنتائج التجارية.",
        },
        {
          id: "senior-day-18",
          title: "تطوير عمليات وأدوات الفريق",
          url: "https://zapier.com/",
          note: "تحسين Workflows وأتمتة المهام المتكررة وتطوير آليات التقارير والموافقات وإدارة المحتوى.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Social Media Manager
     * ----------------------------------------------------- */

    skills: [
      "Social Media Strategy",

      "Social Media Management",

      "Content Strategy",

      "Content Planning",

      "Content Calendar Management",

      "Social Media Campaign Management",

      "Brand Management",

      "Brand Awareness",

      "Community Management",

      "Audience Research",

      "Competitor Analysis",

      "Social Media Analytics",

      "Performance Reporting",

      "KPI Tracking",

      "Engagement Optimization",

      "Organic Social Media Growth",

      "Paid Social Media Advertising",

      "Meta Ads Manager",

      "Facebook Marketing",

      "Instagram Marketing",

      "TikTok Marketing",

      "LinkedIn Marketing",

      "YouTube Marketing",

      "X (Twitter) Marketing",

      "Influencer Marketing",

      "Influencer Relations",

      "Social Listening",

      "Online Reputation Management",

      "Crisis Management",

      "Social Media Trends Analysis",

      "Campaign Optimization",

      "Marketing Budget Management",

      "Marketing Funnel Strategy",

      "Conversion Optimization",

      "Creative Direction",

      "Copywriting",

      "Content Brief Development",

      "Visual Content Planning",

      "Short-Form Video Strategy",

      "Reels & TikTok Strategy",

      "UGC Strategy",

      "Customer Engagement",

      "Customer Journey Understanding",

      "Cross-Platform Content Distribution",

      "Marketing Automation",

      "Social Media Tools Management",

      "Team Leadership",

      "Project Management",

      "Client Communication",

      "Stakeholder Management",

      "Strategic Thinking",

      "Decision Making",

      "Problem Solving",

      "Time Management",

      "Leadership & Team Development",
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

      crumb: "التسويق والنمو / إدارة منصات التواصل الاجتماعي",

      level: "الدور الوظيفي",

      title: "Social Media Manager",

      arabicTitle: "مدير وسائل التواصل الاجتماعي",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء لفهم وإدارة استراتيجية منصات التواصل الاجتماعي وتحقيق أهداف العلامة التجارية والتسويق.",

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
        "يتولى وضع وإدارة استراتيجية منصات التواصل الاجتماعي بما يتوافق مع أهداف الشركة والعلامة التجارية، ويشرف على تخطيط المحتوى وتنفيذه ونشره، وإدارة الحملات الإعلانية والمجتمعات الرقمية، وتحليل الأداء ومؤشرات النجاح، وتحسين معدلات الوصول والتفاعل والتحويلات، بالإضافة إلى قيادة فريق العمل والتنسيق مع أقسام التسويق والتصميم والمحتوى والمبيعات.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "وضع استراتيجية شاملة لمنصات التواصل الاجتماعي",

        "إدارة حسابات العلامة التجارية على مختلف المنصات",

        "تخطيط المحتوى وإدارة Content Calendar",

        "الإشراف على إنتاج المحتوى والتصميم والفيديو",

        "إدارة الحملات الإعلانية وتحسين نتائجها",

        "تحليل الجمهور والمنافسين واتجاهات السوق",

        "إدارة المجتمعات الرقمية والتفاعل مع الجمهور",

        "متابعة مؤشرات الأداء وإعداد التقارير",

        "إدارة Influencer Marketing والتعاونات",

        "إدارة سمعة العلامة التجارية والأزمات الرقمية",

        "تحسين الوصول العضوي ومعدلات التفاعل والتحويل",

        "قيادة فريق السوشيال ميديا وتوزيع المهام",

        "إدارة الميزانيات والموارد التسويقية",

        "تطوير الاستراتيجية بناءً على البيانات والنتائج",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومهارات أساسية، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والخبراء والمجتمعات المتخصصة في Social Media Management واستراتيجيات التسويق الرقمي وإدارة العلامات التجارية والحملات الإعلانية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Social Media Manager",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمدير وسائل التواصل الاجتماعي، بداية من التخطيط الاستراتيجي وإدارة المحتوى والحملات، وصولًا إلى تحليل الأداء وقيادة الفريق واتخاذ القرارات التسويقية.",

      junior: "Junior Social Media Manager",

      senior: "Senior Social Media Manager",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة والاستراتيجيات والأدوات والتطبيقات العملية والمشكلات ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Marketing & Growth / Social Media Management",

      level: "ROLE PROFILE",

      title: "Social Media Manager",

      arabicTitle: "Social Media Management Specialist",

      intro:
        "A professional resource library covering learning materials, industry references, professional tools, practical projects, troubleshooting, and performance metrics for managing social media strategies and achieving business and brand objectives.",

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
        "Develops and manages social media strategies aligned with business objectives and brand positioning. Oversees content planning, production, and publishing, manages advertising campaigns and online communities, analyzes performance metrics, and improves reach, engagement, and conversions while leading the social media team and collaborating with marketing, creative, sales, and content departments.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Social media strategy development",

        "Multi-platform social media account management",

        "Content planning and editorial calendar management",

        "Content production and creative team supervision",

        "Paid social media campaign management and optimization",

        "Audience research and competitor analysis",

        "Community management and audience engagement",

        "Social media analytics and performance reporting",

        "Influencer marketing and brand collaborations",

        "Online reputation and crisis management",

        "Organic reach, engagement, and conversion optimization",

        "Social media team leadership and task delegation",

        "Marketing budget and resource management",

        "Data-driven strategy development and optimization",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, essential skills, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, industry experts, and professional communities covering Social Media Management, digital marketing strategies, brand management, and advertising campaigns.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Social Media Manager",

      dayIntro:
        "Explore the daily responsibilities of a Social Media Manager, from strategic planning and content management to campaign optimization, performance analysis, team leadership, and marketing decision-making.",

      junior: "Junior Social Media Manager",

      senior: "Senior Social Media Manager",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines social media knowledge, strategies, professional tools, practical projects, troubleshooting, performance metrics, and daily work examples in one place.",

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
      "[Social Media Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-social-media-manager",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Social Media Manager] Failed to register profile.");

    return;
  }

  console.info("[Social Media Manager] Profile registered successfully.");
})();
