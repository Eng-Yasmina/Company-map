(() => {
  "use strict";

  /* =========================================================
   * 1. Social Media Specialist DATA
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
          note: "مصادر رسمية لتعلم التسويق عبر Facebook وInstagram وإدارة الحملات الإعلانية.",
        },
        {
          id: "source-yt-2",
          title: "Social Media Examiner",
          url: "https://www.youtube.com/@SocialMediaExaminer",
          note: "شروحات واستراتيجيات عملية لإدارة منصات التواصل الاجتماعي وتطوير الأداء.",
        },
        {
          id: "source-yt-3",
          title: "Hootsuite",
          url: "https://www.youtube.com/@Hootsuite",
          note: "تعلم إدارة حسابات السوشيال ميديا وتحليل الأداء وجدولة المحتوى.",
        },
        {
          id: "source-yt-4",
          title: "Later",
          url: "https://www.youtube.com/@LaterMedia",
          note: "محتوى متخصص في Instagram وTikTok والتسويق بالمحتوى والتخطيط البصري.",
        },
        {
          id: "source-yt-5",
          title: "HubSpot Marketing",
          url: "https://www.youtube.com/@HubSpotMarketing",
          note: "تعلم استراتيجيات التسويق الرقمي وإدارة المحتوى وبناء الجمهور.",
        },
        {
          id: "source-yt-6",
          title: "Buffer",
          url: "https://www.youtube.com/@buffer",
          note: "نصائح حول صناعة المحتوى وإدارة منصات التواصل وتحسين التفاعل.",
        },
        {
          id: "source-yt-7",
          title: "TikTok for Business",
          url: "https://www.youtube.com/@TikTokForBusiness",
          note: "مصادر رسمية حول التسويق على TikTok وإنشاء المحتوى الإعلاني.",
        },
        {
          id: "source-yt-8",
          title: "Canva",
          url: "https://www.youtube.com/@canva",
          note: "تعلم تصميم المنشورات والفيديوهات والمحتوى البصري للسوشيال ميديا.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Meta for Business",
          url: "https://www.facebook.com/MetaforBusiness/",
          note: "متابعة أخبار وأدوات Meta الإعلانية والتسويقية.",
        },
        {
          id: "source-fb-2",
          title: "Social Media Examiner",
          url: "https://www.facebook.com/smexaminer/",
          note: "محتوى تعليمي حول استراتيجيات إدارة منصات التواصل الاجتماعي.",
        },
        {
          id: "source-fb-3",
          title: "Hootsuite",
          url: "https://www.facebook.com/hootsuite/",
          note: "نصائح وأخبار حول إدارة الحسابات وتحليل أداء المحتوى.",
        },
        {
          id: "source-fb-4",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot/",
          note: "محتوى عن التسويق الرقمي وإدارة العلامات التجارية.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Instagram for Business",
          url: "https://www.instagram.com/instagramforbusiness/",
          note: "مصادر وأفكار رسمية لتطوير حسابات Instagram للأعمال.",
        },
        {
          id: "source-ig-2",
          title: "Later",
          url: "https://www.instagram.com/latermedia/",
          note: "أفكار واستراتيجيات المحتوى والتسويق عبر Instagram.",
        },
        {
          id: "source-ig-3",
          title: "Hootsuite",
          url: "https://www.instagram.com/hootsuite/",
          note: "نصائح لإدارة حسابات السوشيال ميديا وتحسين التفاعل.",
        },
        {
          id: "source-ig-4",
          title: "Canva",
          url: "https://www.instagram.com/canva/",
          note: "أفكار تصميم وإبداع للمحتوى البصري.",
        },
        {
          id: "source-ig-5",
          title: "Social Media Examiner",
          url: "https://www.instagram.com/smexaminer/",
          note: "محتوى تعليمي حول أحدث اتجاهات التسويق الاجتماعي.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "TikTok for Business",
          url: "https://www.tiktok.com/@tiktokforbusiness",
          note: "مصادر حول التسويق والإعلانات واستراتيجيات المحتوى على TikTok.",
        },
        {
          id: "source-tt-2",
          title: "Later",
          url: "https://www.tiktok.com/@latermedia",
          note: "أفكار لصناعة المحتوى وتطوير الحسابات وتحسين التفاعل.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Social Media Examiner Community",
          url: "https://www.socialmediaexaminer.com/",
          note: "مصادر ومناقشات متخصصة في التسويق وإدارة منصات التواصل الاجتماعي.",
        },
        {
          id: "source-community-2",
          title: "Reddit Social Media Marketing",
          url: "https://www.reddit.com/r/socialmedia/",
          note: "مناقشات وتجارب عملية حول إدارة الحسابات والاستراتيجيات والتحديات.",
        },
        {
          id: "source-community-3",
          title: "Reddit Marketing",
          url: "https://www.reddit.com/r/marketing/",
          note: "مجتمع لمناقشة استراتيجيات التسويق والحملات وبناء العلامات التجارية.",
        },
        {
          id: "source-community-4",
          title: "Meta Business Help Center",
          url: "https://www.facebook.com/business/help",
          note: "مركز المساعدة الرسمي لحل مشكلات حسابات الأعمال والإعلانات وأدوات Meta.",
        },
        {
          id: "source-community-5",
          title: "LinkedIn Marketing Community",
          url: "https://www.linkedin.com/",
          note: "متابعة خبراء التسويق الاجتماعي ومناقشة التجارب المهنية وأفضل الممارسات.",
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
        title: "Social Media Marketing Fundamentals",
        url: "https://www.facebook.com/business/learn",
        note: "فهم أساسيات التسويق عبر منصات التواصل الاجتماعي وأهدافه ودوره في نمو الأنشطة التجارية.",
      },
      {
        id: "knowledge-2",
        title: "Social Media Strategy",
        url: "https://blog.hootsuite.com/how-to-create-a-social-media-marketing-plan/",
        note: "إعداد استراتيجية سوشيال ميديا تشمل الأهداف والجمهور والمنصات وأنواع المحتوى ومؤشرات الأداء.",
      },
      {
        id: "knowledge-3",
        title: "Audience Research",
        url: "https://www.facebook.com/business/insights/tools/audience-insights",
        note: "تحليل الجمهور المستهدف وفهم اهتماماته وسلوكياته واحتياجاته وتفضيلاته.",
      },
      {
        id: "knowledge-4",
        title: "Buyer Personas",
        url: "https://blog.hubspot.com/marketing/buyer-persona-research",
        note: "إنشاء شخصيات افتراضية للعملاء تساعد على توجيه المحتوى والحملات التسويقية.",
      },
      {
        id: "knowledge-5",
        title: "Content Strategy",
        url: "https://blog.hootsuite.com/social-media-content-strategy/",
        note: "تحديد أنواع المحتوى والرسائل التسويقية وطريقة توزيعها بما يتوافق مع أهداف النشاط التجاري.",
      },
      {
        id: "knowledge-6",
        title: "Content Pillars",
        url: "https://buffer.com/resources/content-pillars/",
        note: "تقسيم المحتوى إلى محاور رئيسية ثابتة تساعد على تنظيم النشر وتحقيق التوازن بين أنواع المحتوى.",
      },
      {
        id: "knowledge-7",
        title: "Content Calendar",
        url: "https://blog.hootsuite.com/social-media-content-calendar/",
        note: "تنظيم مواعيد النشر والمنصات والموضوعات والمسؤوليات من خلال جدول محتوى.",
      },
      {
        id: "knowledge-8",
        title: "Facebook Marketing",
        url: "https://www.facebook.com/business/",
        note: "فهم إدارة صفحات Facebook وأنواع المنشورات وأدوات الأعمال والتفاعل مع الجمهور.",
      },
      {
        id: "knowledge-9",
        title: "Instagram Marketing",
        url: "https://business.instagram.com/",
        note: "فهم التسويق عبر Instagram واستخدام Posts وStories وReels وميزات الحسابات الاحترافية.",
      },
      {
        id: "knowledge-10",
        title: "TikTok Marketing",
        url: "https://www.tiktok.com/business/",
        note: "فهم طبيعة محتوى TikTok واتجاهاته وآليات اكتشاف الفيديوهات وبناء الجمهور.",
      },
      {
        id: "knowledge-11",
        title: "LinkedIn Marketing",
        url: "https://business.linkedin.com/marketing-solutions",
        note: "التسويق عبر LinkedIn وبناء العلامة التجارية المهنية والوصول إلى الجمهور والشركات.",
      },
      {
        id: "knowledge-12",
        title: "YouTube Marketing",
        url: "https://www.youtube.com/creators/",
        note: "فهم إدارة قنوات YouTube وتحسين المحتوى المرئي والعناوين والصور المصغرة.",
      },
      {
        id: "knowledge-13",
        title: "Social Media Copywriting",
        url: "https://blog.hubspot.com/marketing/copywriting",
        note: "كتابة نصوص تسويقية جذابة للمنشورات والإعلانات والفيديوهات مع استخدام Call To Action مناسب.",
      },
      {
        id: "knowledge-14",
        title: "Visual Content Marketing",
        url: "https://www.canva.com/learn/",
        note: "فهم دور الصور والتصميمات والإنفوجرافيك والفيديوهات في جذب الانتباه وتوصيل الرسائل.",
      },
      {
        id: "knowledge-15",
        title: "Short-Form Video Strategy",
        url: "https://www.tiktok.com/business/",
        note: "تخطيط وإنتاج الفيديوهات القصيرة المناسبة لمنصات Reels وTikTok وYouTube Shorts.",
      },
      {
        id: "knowledge-16",
        title: "Social Media Engagement",
        url: "https://blog.hootsuite.com/social-media-engagement/",
        note: "تحسين التفاعل مع الجمهور من خلال التعليقات والمشاركات والرسائل والمحتوى التفاعلي.",
      },
      {
        id: "knowledge-17",
        title: "Community Management",
        url: "https://blog.hootsuite.com/community-management/",
        note: "إدارة المجتمعات الرقمية والرد على استفسارات العملاء وبناء علاقات طويلة الأمد مع الجمهور.",
      },
      {
        id: "knowledge-18",
        title: "Social Media Analytics",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "تحليل أداء الحسابات والمحتوى باستخدام مؤشرات الوصول والتفاعل والمشاهدات والنقرات.",
      },
      {
        id: "knowledge-19",
        title: "Social Media KPIs",
        url: "https://blog.hootsuite.com/social-media-metrics/",
        note: "فهم مؤشرات الأداء مثل Reach وImpressions وEngagement Rate وCTR وFollower Growth.",
      },
      {
        id: "knowledge-20",
        title: "Social Media Algorithms",
        url: "https://transparency.meta.com/features/explaining-ranking/",
        note: "فهم المبادئ العامة لترتيب وتوصية المحتوى على منصات التواصل الاجتماعي.",
      },
      {
        id: "knowledge-21",
        title: "Hashtag Strategy",
        url: "https://business.instagram.com/",
        note: "استخدام الوسوم ذات الصلة بالمحتوى والجمهور دون الاعتماد على الحشو أو الوسوم غير المرتبطة.",
      },
      {
        id: "knowledge-22",
        title: "Influencer Marketing",
        url: "https://www.facebook.com/business/marketing/influencer-marketing",
        note: "التخطيط للتعاون مع صناع المحتوى والمؤثرين واختيار الشركاء المناسبين للعلامة التجارية.",
      },
      {
        id: "knowledge-23",
        title: "Social Media Advertising",
        url: "https://www.facebook.com/business/ads",
        note: "فهم أساسيات الإعلانات المدفوعة وأهداف الحملات والجمهور والاستهداف والميزانيات.",
      },
      {
        id: "knowledge-24",
        title: "Campaign Planning",
        url: "https://blog.hubspot.com/marketing/marketing-campaigns",
        note: "تخطيط الحملات التسويقية وتحديد أهدافها ورسائلها والجمهور والقنوات والجدول الزمني.",
      },
      {
        id: "knowledge-25",
        title: "Social Media Trends",
        url: "https://www.socialmediaexaminer.com/",
        note: "متابعة الاتجاهات الحديثة وتغيرات المنصات وسلوك المستخدمين وتطور أشكال المحتوى.",
      },
      {
        id: "knowledge-26",
        title: "Brand Voice & Tone",
        url: "https://blog.hubspot.com/marketing/brand-voice",
        note: "تحديد شخصية العلامة التجارية ونبرة التواصل والحفاظ على اتساق الرسائل عبر المنصات.",
      },
      {
        id: "knowledge-27",
        title: "Social Media Crisis Management",
        url: "https://blog.hootsuite.com/social-media-crisis-management/",
        note: "التعامل مع الأزمات الرقمية والتعليقات السلبية والشكاوى والمواقف التي قد تؤثر على سمعة العلامة التجارية.",
      },
      {
        id: "knowledge-28",
        title: "Social Media Customer Service",
        url: "https://www.facebook.com/business/",
        note: "استخدام منصات التواصل في خدمة العملاء والرد على الاستفسارات وتحسين تجربة المستخدم.",
      },
      {
        id: "knowledge-29",
        title: "Social Media Competitor Analysis",
        url: "https://www.socialinsider.io/",
        note: "تحليل حسابات المنافسين ومعدلات التفاعل وأنواع المحتوى واستراتيجيات النشر.",
      },
      {
        id: "knowledge-30",
        title: "Social Media Marketing in Egypt",
        url: "https://datareportal.com/",
        note: "فهم سلوك الجمهور المصري على المنصات الاجتماعية والاختلافات في الاهتمامات والمحتوى والتوقيتات.",
      },
      {
        id: "knowledge-31",
        title: "Social Media Marketing Funnel",
        url: "https://blog.hubspot.com/marketing/marketing-funnel",
        note: "فهم مراحل رحلة العميل من الوعي بالعلامة التجارية إلى الاهتمام والتفكير والتحويل والاحتفاظ.",
      },
      {
        id: "knowledge-32",
        title: "UGC Marketing",
        url: "https://www.tiktok.com/business/",
        note: "فهم المحتوى الذي ينشئه المستخدمون وكيفية توظيفه في بناء الثقة وزيادة التفاعل.",
      },
      {
        id: "knowledge-33",
        title: "Social Listening",
        url: "https://www.brandwatch.com/",
        note: "متابعة المحادثات والآراء والموضوعات المتعلقة بالعلامة التجارية والسوق والمنافسين.",
      },
      {
        id: "knowledge-34",
        title: "Social Media Reporting",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "إعداد تقارير دورية توضح أداء الحسابات والحملات والمحتوى ومقارنة النتائج بالأهداف.",
      },
      {
        id: "knowledge-35",
        title: "AI in Social Media Marketing",
        url: "https://blog.hootsuite.com/ai-social-media/",
        note: "استخدام الذكاء الاصطناعي في البحث عن الأفكار وتخطيط المحتوى وتحليل البيانات مع مراجعة المخرجات بشريًا.",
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
        note: "إدارة صفحات Facebook وحسابات Instagram وجدولة المنشورات ومتابعة الرسائل وتحليل الأداء.",
      },
      {
        id: "tool-2",
        title: "Meta Ads Manager",
        url: "https://www.facebook.com/adsmanager/",
        note: "إنشاء وإدارة الحملات الإعلانية على Facebook وInstagram ومتابعة النتائج والميزانيات.",
      },
      {
        id: "tool-3",
        title: "Instagram Professional Dashboard",
        url: "https://www.instagram.com/",
        note: "متابعة Insights وتحليل أداء الحساب والمحتوى والجمهور.",
      },
      {
        id: "tool-4",
        title: "TikTok Business Center",
        url: "https://business.tiktok.com/",
        note: "إدارة الأصول والحسابات الإعلانية والموارد التسويقية الخاصة بـ TikTok.",
      },
      {
        id: "tool-5",
        title: "TikTok Ads Manager",
        url: "https://ads.tiktok.com/",
        note: "إنشاء الحملات الإعلانية وإدارة الجمهور والميزانيات وقياس النتائج على TikTok.",
      },
      {
        id: "tool-6",
        title: "LinkedIn Campaign Manager",
        url: "https://www.linkedin.com/campaignmanager/",
        note: "إدارة الحملات الإعلانية واستهداف الجمهور المهني والشركات على LinkedIn.",
      },
      {
        id: "tool-7",
        title: "YouTube Studio",
        url: "https://studio.youtube.com/",
        note: "إدارة قنوات YouTube ومتابعة المشاهدات والتفاعل وأداء الفيديوهات.",
      },
      {
        id: "tool-8",
        title: "Hootsuite",
        url: "https://www.hootsuite.com/",
        note: "إدارة حسابات التواصل الاجتماعي وجدولة المحتوى ومتابعة المحادثات والتقارير.",
      },
      {
        id: "tool-9",
        title: "Buffer",
        url: "https://buffer.com/",
        note: "جدولة المنشورات وإدارة المحتوى وتحليل أداء الحسابات الاجتماعية.",
      },
      {
        id: "tool-10",
        title: "Later",
        url: "https://later.com/",
        note: "تخطيط وجدولة المحتوى البصري وإدارة حملات Instagram وTikTok.",
      },
      {
        id: "tool-11",
        title: "Sprout Social",
        url: "https://sproutsocial.com/",
        note: "إدارة الحسابات والمحادثات وتحليل الأداء والاستماع الاجتماعي.",
      },
      {
        id: "tool-12",
        title: "SocialPilot",
        url: "https://www.socialpilot.co/",
        note: "جدولة المحتوى وإدارة حسابات متعددة وإعداد تقارير الأداء.",
      },
      {
        id: "tool-13",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "تصميم المنشورات والقصص والعروض التقديمية والفيديوهات والمواد البصرية.",
      },
      {
        id: "tool-14",
        title: "Adobe Express",
        url: "https://www.adobe.com/express/",
        note: "إنشاء تصميمات وفيديوهات ومحتوى بصري سريع لمنصات التواصل.",
      },
      {
        id: "tool-15",
        title: "CapCut",
        url: "https://www.capcut.com/",
        note: "مونتاج الفيديوهات القصيرة وإضافة النصوص والمؤثرات والترجمات.",
      },
      {
        id: "tool-16",
        title: "Adobe Premiere Pro",
        url: "https://www.adobe.com/products/premiere.html",
        note: "تحرير الفيديوهات التسويقية وإنتاج محتوى احترافي للمنصات الاجتماعية.",
      },
      {
        id: "tool-17",
        title: "Adobe Photoshop",
        url: "https://www.adobe.com/products/photoshop.html",
        note: "تحرير الصور وتصميم المواد البصرية والإعلانات الرقمية.",
      },
      {
        id: "tool-18",
        title: "Google Analytics 4",
        url: "https://analytics.google.com/",
        note: "تحليل الزيارات القادمة من منصات التواصل وقياس التحويلات وسلوك المستخدمين.",
      },
      {
        id: "tool-19",
        title: "Google Looker Studio",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء لوحات تقارير لمتابعة أداء الحسابات والحملات ومؤشرات التسويق.",
      },
      {
        id: "tool-20",
        title: "Google Trends",
        url: "https://trends.google.com/",
        note: "اكتشاف الموضوعات الرائجة ومتابعة الاهتمام بالموضوعات والكلمات في الأسواق المختلفة.",
      },
      {
        id: "tool-21",
        title: "AnswerThePublic",
        url: "https://answerthepublic.com/",
        note: "اكتشاف الأسئلة والموضوعات التي يبحث عنها الجمهور وتحويلها إلى أفكار محتوى.",
      },
      {
        id: "tool-22",
        title: "BuzzSumo",
        url: "https://buzzsumo.com/",
        note: "اكتشاف المحتوى الرائج وتحليل الموضوعات والمنافسين والمؤثرين.",
      },
      {
        id: "tool-23",
        title: "Socialinsider",
        url: "https://www.socialinsider.io/",
        note: "تحليل أداء الحسابات ومقارنة المنافسين وقياس معدلات التفاعل.",
      },
      {
        id: "tool-24",
        title: "Brandwatch",
        url: "https://www.brandwatch.com/",
        note: "تحليل المحادثات الرقمية ومراقبة سمعة العلامة التجارية واتجاهات الجمهور.",
      },
      {
        id: "tool-25",
        title: "Mention",
        url: "https://mention.com/",
        note: "متابعة الإشارات إلى العلامة التجارية ومراقبة المحادثات عبر الإنترنت.",
      },
      {
        id: "tool-26",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم خطط المحتوى وتقويم النشر وإدارة المهام والتعاون بين أعضاء الفريق.",
      },
      {
        id: "tool-27",
        title: "Trello",
        url: "https://trello.com/",
        note: "إدارة مهام السوشيال ميديا وتنظيم مراحل إنتاج المحتوى والمراجعة والنشر.",
      },
      {
        id: "tool-28",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "إنشاء Content Calendars وتتبع المنشورات وتحليل البيانات وإعداد التقارير.",
      },
      {
        id: "tool-29",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "المساعدة في توليد أفكار المحتوى وصياغة المنشورات وتطوير خطط النشر وتحليل البيانات.",
      },
      {
        id: "tool-30",
        title: "Grammarly",
        url: "https://www.grammarly.com/",
        note: "مراجعة النصوص الإنجليزية وتحسين القواعد والوضوح والنبرة.",
      },
      {
        id: "tool-31",
        title: "Bitly",
        url: "https://bitly.com/",
        note: "اختصار الروابط وتتبع النقرات وقياس أداء الروابط التسويقية.",
      },
      {
        id: "tool-32",
        title: "Linktree",
        url: "https://linktr.ee/",
        note: "إنشاء صفحة تجمع روابط الموقع والمتجر وقنوات التواصل والخدمات.",
      },
      {
        id: "tool-33",
        title: "Meta Ad Library",
        url: "https://www.facebook.com/ads/library/",
        note: "البحث عن الإعلانات النشطة ومراجعة الإبداع الإعلاني ورسائل المنافسين.",
      },
      {
        id: "tool-34",
        title: "TikTok Creative Center",
        url: "https://ads.tiktok.com/business/creativecenter/",
        note: "اكتشاف اتجاهات المحتوى والإعلانات والأصوات والمواد الإبداعية على TikTok.",
      },
      {
        id: "tool-35",
        title: "Google Drive",
        url: "https://drive.google.com/",
        note: "تخزين وتنظيم ملفات المحتوى والتصميمات والفيديوهات والتقارير ومشاركتها مع الفريق.",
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
        note: "إعداد استراتيجية سوشيال ميديا لبراند مصري تشمل الأهداف والجمهور المستهدف والمنصات المناسبة ونبرة التواصل ومؤشرات الأداء.",
      },
      {
        id: "practice-2",
        title: "Content Calendar Creation",
        url: "https://www.canva.com/",
        note: "إنشاء Content Calendar شهري يتضمن أفكار المحتوى والمواعيد والمنصات وأنواع المنشورات والأهداف.",
      },
      {
        id: "practice-3",
        title: "Content Creation",
        url: "https://www.canva.com/",
        note: "إنشاء محتوى متنوع يشمل الصور والتصميمات والفيديوهات القصيرة والمنشورات التفاعلية بما يتناسب مع هوية البراند.",
      },
      {
        id: "practice-4",
        title: "Instagram Account Management",
        url: "https://business.instagram.com/",
        note: "إدارة حساب Instagram وتحسين Bio وتنظيم Highlights ونشر المحتوى ومتابعة التفاعل.",
      },
      {
        id: "practice-5",
        title: "Facebook Page Management",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "إدارة صفحات Facebook وجدولة المنشورات ومتابعة الرسائل والتعليقات وتحليل الأداء.",
      },
      {
        id: "practice-6",
        title: "TikTok Content Strategy",
        url: "https://www.tiktok.com/business/",
        note: "إعداد استراتيجية فيديوهات قصيرة تعتمد على Trends وHooks وStorytelling وتناسب الجمهور المستهدف.",
      },
      {
        id: "practice-7",
        title: "Social Media Copywriting",
        url: "https://www.copyblogger.com/",
        note: "كتابة Captions وHooks وCTAs تناسب طبيعة كل منصة وتدفع الجمهور للتفاعل واتخاذ الإجراء المطلوب.",
      },
      {
        id: "practice-8",
        title: "Community Management",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "إدارة التعليقات والرسائل والاستفسارات وبناء علاقة إيجابية مع الجمهور.",
      },
      {
        id: "practice-9",
        title: "Social Media Analytics",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "تحليل Reach وImpressions وEngagement وFollower Growth وتحديد أنواع المحتوى الأكثر نجاحًا.",
      },
      {
        id: "practice-10",
        title: "Competitor Analysis",
        url: "https://www.socialinsider.io/",
        note: "تحليل حسابات المنافسين ومقارنة المحتوى ومعدلات التفاعل وأسلوب التواصل والفرص المتاحة.",
      },
      {
        id: "practice-11",
        title: "Influencer Marketing Campaign",
        url: "https://www.modash.io/",
        note: "إعداد حملة تعاون مع Influencers تشمل اختيار المؤثرين وتحديد الأهداف ومتابعة النتائج.",
      },
      {
        id: "practice-12",
        title: "Paid Social Media Campaign",
        url: "https://www.facebook.com/business/ads",
        note: "إعداد حملة إعلانية تجريبية تشمل الجمهور والميزانية والـ Creatives وأهداف الحملة ومؤشرات القياس.",
      },
      {
        id: "practice-13",
        title: "Social Media Brand Identity",
        url: "https://www.canva.com/brand/",
        note: "إنشاء Visual Identity للسوشيال ميديا تشمل الألوان والخطوط والقوالب وأسلوب التصميم.",
      },
      {
        id: "practice-14",
        title: "UGC Content Strategy",
        url: "https://www.tiktok.com/business/",
        note: "تطوير استراتيجية User Generated Content لتشجيع العملاء على مشاركة تجاربهم مع البراند.",
      },
      {
        id: "practice-15",
        title: "Social Media Campaign Planning",
        url: "https://business.instagram.com/",
        note: "تخطيط حملة متكاملة لمناسبة أو إطلاق منتج تشمل الأفكار والمحتوى والتصميمات والجدول الزمني.",
      },
      {
        id: "practice-16",
        title: "Crisis Management",
        url: "https://www.facebook.com/business/",
        note: "إعداد خطة للتعامل مع التعليقات السلبية والأزمات الرقمية والشكاوى العامة مع الحفاظ على سمعة البراند.",
      },
      {
        id: "practice-17",
        title: "Social Media Reporting",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء تقرير شهري يوضح أداء الحسابات ونمو الجمهور والتفاعل وأفضل المنشورات والتوصيات.",
      },
      {
        id: "practice-18",
        title: "Social Media Automation",
        url: "https://buffer.com/",
        note: "تطبيق أدوات الجدولة والأتمتة لتنظيم النشر وتقليل المهام اليدوية.",
      },
      {
        id: "practice-19",
        title: "Multi-Platform Content Distribution",
        url: "https://buffer.com/",
        note: "إعادة توظيف المحتوى وتكييفه لكل منصة بدلًا من نشر نفس المحتوى دون مراعاة اختلاف الجمهور.",
      },
      {
        id: "practice-20",
        title: "Social Media Portfolio Project",
        url: "https://www.canva.com/",
        note: "تنفيذ مشروع متكامل لبراند حقيقي أو افتراضي يشمل الاستراتيجية والتقويم والمحتوى والتصميمات وتحليل النتائج.",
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
        note: "تحليل جودة المحتوى وتوقيت النشر ومدى ملاءمة الأفكار للجمهور واختبار أشكال مختلفة من المحتوى.",
      },
      {
        id: "troubleshooting-2",
        title: "Low Organic Reach",
        url: "https://www.facebook.com/business/",
        note: "مراجعة أداء المنشورات وتفاعل الجمهور وجودة المحتوى وتطوير استراتيجية النشر والتوزيع.",
      },
      {
        id: "troubleshooting-3",
        title: "Follower Growth Stagnation",
        url: "https://business.instagram.com/",
        note: "مراجعة استراتيجية جذب الجمهور وتحسين المحتوى التعريفي واستخدام Collaborations والمحتوى القابل للمشاركة.",
      },
      {
        id: "troubleshooting-4",
        title: "Content Performance Drop",
        url: "https://www.socialinsider.io/",
        note: "مقارنة أداء المحتوى الحالي بالفترات السابقة وتحليل الموضوعات والتصميمات وأوقات النشر.",
      },
      {
        id: "troubleshooting-5",
        title: "Low Video Views",
        url: "https://www.tiktok.com/business/",
        note: "مراجعة قوة الـ Hook في بداية الفيديو وجودة التنفيذ وسرعة الإيقاع وملاءمة الفكرة للجمهور.",
      },
      {
        id: "troubleshooting-6",
        title: "Low Story Views",
        url: "https://business.instagram.com/",
        note: "تحسين تنوع Stories واستخدام Polls وQuestions وInteractive Stickers وتجنب التكرار.",
      },
      {
        id: "troubleshooting-7",
        title: "Negative Comments",
        url: "https://www.facebook.com/business/",
        note: "التعامل باحترافية مع التعليقات السلبية وفهم أسباب الشكوى والرد وفق سياسة التواصل الخاصة بالبراند.",
      },
      {
        id: "troubleshooting-8",
        title: "Delayed Customer Responses",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "تنظيم Inbox وتحديد مسؤوليات الرد واستخدام الردود المحفوظة وتحسين سرعة الاستجابة.",
      },
      {
        id: "troubleshooting-9",
        title: "Social Media Account Restrictions",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة Account Status وسياسات المنصة وتحديد سبب التقييد واتباع إجراءات الاعتراض الرسمية.",
      },
      {
        id: "troubleshooting-10",
        title: "Instagram Content Not Reaching Audience",
        url: "https://help.instagram.com/",
        note: "مراجعة حالة الحساب وأهلية التوصية وجودة المحتوى ومدى توافقه مع إرشادات Instagram.",
      },
      {
        id: "troubleshooting-11",
        title: "Inconsistent Posting Schedule",
        url: "https://buffer.com/",
        note: "إنشاء Content Calendar واضح واستخدام أدوات الجدولة وتحديد مواعيد إنتاج ومراجعة المحتوى.",
      },
      {
        id: "troubleshooting-12",
        title: "Low Click-Through Rate",
        url: "https://www.facebook.com/business/ads",
        note: "تحسين الرسالة الإعلانية والـ Creative والـ CTA ومدى توافق العرض مع الجمهور المستهدف.",
      },
      {
        id: "troubleshooting-13",
        title: "High Ad Costs",
        url: "https://www.facebook.com/business/ads",
        note: "تحليل تكلفة النتائج والجمهور والإعلانات ومراجعة جودة الـ Creatives واختبار بدائل مختلفة.",
      },
      {
        id: "troubleshooting-14",
        title: "Poor Campaign Conversion",
        url: "https://www.facebook.com/business/ads",
        note: "مراجعة رحلة المستخدم والـ Landing Page والعرض الإعلاني والـ Tracking ومدى تطابق الإعلان مع صفحة الوصول.",
      },
      {
        id: "troubleshooting-15",
        title: "Brand Voice Inconsistency",
        url: "https://www.canva.com/brand/",
        note: "تحديد Brand Voice Guidelines موحدة ومراجعة المحتوى قبل النشر لضمان اتساق أسلوب التواصل.",
      },
      {
        id: "troubleshooting-16",
        title: "Content Ideas Exhaustion",
        url: "https://trends.google.com/",
        note: "البحث عن اهتمامات الجمهور والأسئلة المتكررة والترندات ومراجعة محتوى المنافسين لتوليد أفكار جديدة.",
      },
      {
        id: "troubleshooting-17",
        title: "Negative Campaign Feedback",
        url: "https://www.facebook.com/business/",
        note: "تحليل أسباب ردود الفعل السلبية ومراجعة الرسالة الإعلانية والاستهداف وطريقة تقديم المنتج.",
      },
      {
        id: "troubleshooting-18",
        title: "Influencer Campaign Underperformance",
        url: "https://www.modash.io/",
        note: "مراجعة توافق المؤثر مع الجمهور المستهدف وجودة المحتوى ومصداقية التفاعل ونتائج الحملة.",
      },
      {
        id: "troubleshooting-19",
        title: "Social Media Crisis",
        url: "https://www.facebook.com/business/",
        note: "تفعيل خطة إدارة الأزمة والتحقق من المعلومات وتوحيد الردود والتنسيق مع الإدارة وفريق خدمة العملاء.",
      },
      {
        id: "troubleshooting-20",
        title: "Fake Followers and Suspicious Engagement",
        url: "https://www.socialinsider.io/",
        note: "تحليل أنماط نمو المتابعين والتفاعل غير الطبيعي ومراجعة جودة الجمهور ومصادر الزيادات المفاجئة.",
      },
      {
        id: "troubleshooting-21",
        title: "Low Content Saves and Shares",
        url: "https://business.instagram.com/",
        note: "تطوير محتوى يقدم قيمة عملية مثل الأدلة والنصائح والقوائم والمعلومات التي يرغب الجمهور في الرجوع إليها.",
      },
      {
        id: "troubleshooting-22",
        title: "Wrong Audience Targeting",
        url: "https://www.facebook.com/business/ads",
        note: "مراجعة خصائص الجمهور واهتماماته وموقعه الجغرافي وتحليل النتائج للتأكد من الوصول إلى العملاء المناسبين.",
      },
      {
        id: "troubleshooting-23",
        title: "Social Media Analytics Discrepancy",
        url: "https://lookerstudio.google.com/",
        note: "مراجعة مصادر البيانات والفترات الزمنية وتعريفات المقاييس وطريقة احتساب النتائج بين المنصات.",
      },
      {
        id: "troubleshooting-24",
        title: "Content Copyright Issues",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة حقوق استخدام الصور والفيديوهات والموسيقى والحصول على التراخيص اللازمة قبل النشر.",
      },
      {
        id: "troubleshooting-25",
        title: "Low Brand Awareness",
        url: "https://business.instagram.com/",
        note: "زيادة تنوع المحتوى وتحسين قابلية المشاركة والتعاون مع صناع المحتوى وتطوير حملات الوعي بالعلامة التجارية.",
      },
      {
        id: "troubleshooting-26",
        title: "Poor Community Interaction",
        url: "https://www.facebook.com/business/tools/meta-business-suite",
        note: "زيادة المحتوى التفاعلي وطرح الأسئلة والرد على الجمهور وتشجيع المناقشات الإيجابية.",
      },
      {
        id: "troubleshooting-27",
        title: "Missed Posting Deadlines",
        url: "https://trello.com/",
        note: "تنظيم مهام فريق المحتوى باستخدام Workflow واضح وتحديد المسؤوليات ومواعيد التسليم والمراجعة.",
      },
      {
        id: "troubleshooting-28",
        title: "Social Media Account Security Issues",
        url: "https://www.facebook.com/business/help",
        note: "مراجعة صلاحيات الوصول وتفعيل المصادقة الثنائية وتأمين الحسابات وإدارة أدوار أعضاء الفريق.",
      },
      {
        id: "troubleshooting-29",
        title: "Trend Content Not Performing",
        url: "https://trends.google.com/",
        note: "التأكد من ملاءمة الترند لهوية البراند والجمهور وعدم استخدام ترند لمجرد انتشاره دون هدف واضح.",
      },
      {
        id: "troubleshooting-30",
        title: "Social Media ROI Is Unclear",
        url: "https://lookerstudio.google.com/",
        note: "ربط أهداف المحتوى والحملات بمؤشرات قابلة للقياس مثل Leads وConversions وRevenue وتكلفة اكتساب العميل.",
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
          title: "مراجعة أداء الحسابات",
          url: "https://www.facebook.com/business/tools/meta-business-suite",
          note: "مراجعة Reach وEngagement وImpressions ونمو المتابعين ومتابعة أداء المنشورات الأخيرة.",
        },
        {
          id: "junior-day-2",
          title: "إعداد Content Calendar",
          url: "https://www.canva.com/",
          note: "تجهيز جدول المحتوى اليومي والأسبوعي وتحديد الأفكار والمنصات ومواعيد النشر.",
        },
        {
          id: "junior-day-3",
          title: "كتابة Social Media Captions",
          url: "https://www.copyblogger.com/",
          note: "كتابة Captions وHooks وCTAs بما يتناسب مع طبيعة البراند والمنصة والجمهور.",
        },
        {
          id: "junior-day-4",
          title: "تجهيز التصميمات والمنشورات",
          url: "https://www.canva.com/",
          note: "إنشاء التصميمات والمنشورات باستخدام قوالب البراند ومراجعة الهوية البصرية.",
        },
        {
          id: "junior-day-5",
          title: "جدولة المحتوى",
          url: "https://buffer.com/",
          note: "جدولة المنشورات ومراجعة النصوص والتصميمات والتأكد من صحة مواعيد النشر.",
        },
        {
          id: "junior-day-6",
          title: "متابعة التعليقات والرسائل",
          url: "https://www.facebook.com/business/tools/meta-business-suite",
          note: "الرد على استفسارات الجمهور وتحويل الشكاوى والمشكلات إلى القسم المختص.",
        },
        {
          id: "junior-day-7",
          title: "متابعة الترندات",
          url: "https://trends.google.com/",
          note: "البحث عن الموضوعات الرائجة والأفكار المناسبة لتطبيقها بما يتوافق مع هوية البراند.",
        },
        {
          id: "junior-day-8",
          title: "تحليل حسابات المنافسين",
          url: "https://www.socialinsider.io/",
          note: "مراجعة محتوى المنافسين وأنواع المنشورات ومعدلات التفاعل والأفكار المستخدمة.",
        },
        {
          id: "junior-day-9",
          title: "متابعة Instagram Stories",
          url: "https://business.instagram.com/",
          note: "نشر Stories تفاعلية باستخدام Polls وQuestions وStickers ومتابعة ردود الجمهور.",
        },
        {
          id: "junior-day-10",
          title: "مراجعة جودة المحتوى",
          url: "https://www.canva.com/",
          note: "التأكد من خلو المنشورات من الأخطاء اللغوية والتصميمية ومطابقتها لهوية البراند.",
        },
        {
          id: "junior-day-11",
          title: "تجهيز تقرير أسبوعي",
          url: "https://lookerstudio.google.com/",
          note: "تجميع بيانات الأداء وتحديد أفضل المنشورات والمحتوى الذي يحتاج إلى تحسين.",
        },
        {
          id: "junior-day-12",
          title: "التنسيق مع فريق المحتوى والتصميم",
          url: "https://trello.com/",
          note: "متابعة مهام الإنتاج والتصميم والمراجعة والتأكد من تسليم المحتوى في مواعيده.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "إدارة Social Media Strategy",
          url: "https://www.facebook.com/business/",
          note: "مراجعة الاستراتيجية العامة وتحديد الأهداف والجمهور والمنصات الرئيسية وأولويات العمل.",
        },
        {
          id: "senior-day-2",
          title: "تحليل Performance Metrics",
          url: "https://lookerstudio.google.com/",
          note: "تحليل مؤشرات الأداء ومقارنة النتائج بالأهداف وتحديد أسباب النمو أو التراجع.",
        },
        {
          id: "senior-day-3",
          title: "إدارة Content Strategy",
          url: "https://buffer.com/",
          note: "توجيه استراتيجية المحتوى وتحديد Content Pillars والرسائل الأساسية وأنواع المحتوى لكل منصة.",
        },
        {
          id: "senior-day-4",
          title: "قيادة فريق السوشيال ميديا",
          url: "https://trello.com/",
          note: "توزيع المهام على فريق المحتوى والتصميم والمونتاج ومتابعة جودة التنفيذ ومواعيد التسليم.",
        },
        {
          id: "senior-day-5",
          title: "إدارة Paid Social Campaigns",
          url: "https://www.facebook.com/business/ads",
          note: "مراجعة الحملات الإعلانية وتحليل النتائج وتقييم الميزانيات والـ Creatives وأهداف التحويل.",
        },
        {
          id: "senior-day-6",
          title: "Competitor & Market Analysis",
          url: "https://www.socialinsider.io/",
          note: "تحليل المنافسين واتجاهات السوق وتحديد الفرص الجديدة لتحسين الحضور الرقمي.",
        },
        {
          id: "senior-day-7",
          title: "إدارة Influencer Marketing",
          url: "https://www.modash.io/",
          note: "اختيار المؤثرين والتفاوض على التعاون ومراجعة المحتوى وقياس نتائج الحملات.",
        },
        {
          id: "senior-day-8",
          title: "مراجعة Brand Voice & Identity",
          url: "https://www.canva.com/brand/",
          note: "ضمان اتساق أسلوب التواصل والهوية البصرية عبر جميع المنصات والحملات.",
        },
        {
          id: "senior-day-9",
          title: "إدارة Community & Crisis",
          url: "https://www.facebook.com/business/",
          note: "متابعة سمعة البراند وإدارة المواقف الحساسة والشكاوى والتنسيق مع الإدارة عند حدوث أزمة.",
        },
        {
          id: "senior-day-10",
          title: "تطوير Social Media Campaigns",
          url: "https://business.instagram.com/",
          note: "قيادة تخطيط الحملات الإبداعية من مرحلة الفكرة وحتى التنفيذ والنشر وقياس النتائج.",
        },
        {
          id: "senior-day-11",
          title: "Cross-Platform Performance Review",
          url: "https://lookerstudio.google.com/",
          note: "مقارنة أداء Facebook وInstagram وTikTok وLinkedIn وتحديد دور كل منصة في تحقيق أهداف البراند.",
        },
        {
          id: "senior-day-12",
          title: "Social Media Reporting",
          url: "https://lookerstudio.google.com/",
          note: "إعداد تقارير دورية للإدارة تتضمن النتائج والتحديات والتوصيات وخطة التحسين.",
        },
        {
          id: "senior-day-13",
          title: "Social Media Budget Planning",
          url: "https://www.facebook.com/business/ads",
          note: "توزيع الميزانيات بين المنصات والحملات ومراجعة كفاءة الإنفاق والعائد المتوقع.",
        },
        {
          id: "senior-day-14",
          title: "Marketing & Sales Coordination",
          url: "https://www.hubspot.com/",
          note: "التنسيق مع فرق التسويق والمبيعات وخدمة العملاء لضمان تكامل الرسائل وتحسين جودة Leads.",
        },
        {
          id: "senior-day-15",
          title: "Social Media Growth Planning",
          url: "https://business.instagram.com/",
          note: "تحديد فرص النمو وتطوير تجارب جديدة في المحتوى والتفاعل والتوزيع للوصول إلى الجمهور المستهدف.",
        },
        {
          id: "senior-day-16",
          title: "Social Media Roadmap",
          url: "https://trello.com/",
          note: "وضع خطة تطوير شهرية وربع سنوية تشمل الحملات والأهداف والمشروعات ومؤشرات الأداء والمسؤوليات.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات التي تظهر في بطاقة النظرة العامة
     * ----------------------------------------------------- */

    skills: [
      "Social Media Strategy",

      "Social Media Management",

      "Content Planning",

      "Content Calendar Management",

      "Content Creation",

      "Copywriting",

      "Caption Writing",

      "Social Media Storytelling",

      "Community Management",

      "Audience Engagement",

      "Social Listening",

      "Brand Voice & Tone",

      "Brand Awareness",

      "Facebook Marketing",

      "Instagram Marketing",

      "TikTok Marketing",

      "LinkedIn Marketing",

      "YouTube Marketing",

      "X (Twitter) Marketing",

      "Pinterest Marketing",

      "Social Media Trends Analysis",

      "Hashtag Research",

      "Competitor Analysis",

      "Social Media Analytics",

      "Performance Reporting",

      "Engagement Rate Optimization",

      "Reach & Impressions Analysis",

      "Organic Social Growth",

      "Paid Social Media Fundamentals",

      "Meta Business Suite",

      "Meta Ads Manager",

      "TikTok Business Center",

      "LinkedIn Campaign Manager",

      "Social Media Scheduling Tools",

      "Canva",

      "Adobe Photoshop",

      "Adobe Premiere Pro",

      "CapCut",

      "Short-Form Video Content",

      "Reels & TikTok Content",

      "Influencer Collaboration",

      "User-Generated Content (UGC)",

      "Social Media Campaign Management",

      "Crisis & Reputation Management",

      "Customer Communication",

      "Trend Monitoring",

      "Content Performance Optimization",

      "Creative Thinking",

      "Communication Skills",

      "Time Management",

      "Problem Solving",

      "Social Media Reporting",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Social Media Specialist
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

      title: "Social Media Specialist",

      arabicTitle: "أخصائي وسائل التواصل الاجتماعي",

      intro:
        "ملف متخصص يجمع مصادر التعلم والأدوات والمشاريع العملية والمشكلات والحلول ومؤشرات الأداء لفهم وإدارة وتطوير حسابات العلامات التجارية على منصات التواصل الاجتماعي.",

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
        "يتولى إدارة وتطوير حسابات العلامات التجارية على منصات التواصل الاجتماعي من خلال إعداد الاستراتيجيات وخطط المحتوى والتقويمات التحريرية، وكتابة المنشورات والإشراف على نشرها، والتفاعل مع الجمهور وإدارة المجتمعات الرقمية، وتحليل الأداء ومتابعة الاتجاهات والمنافسين بهدف زيادة الوعي بالعلامة التجارية وتحقيق أهداف التسويق.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "إعداد استراتيجية التسويق عبر منصات التواصل الاجتماعي",

        "إدارة حسابات العلامات التجارية والمنصات المختلفة",

        "إعداد Content Calendar وخطط النشر",

        "إنشاء المحتوى وكتابة المنشورات والكابشن",

        "إدارة المجتمعات الرقمية والتفاعل مع الجمهور",

        "متابعة Trends وHashtags وتحليل المنافسين",

        "إدارة الحملات والمبادرات التسويقية",

        "تحليل Reach وImpressions وEngagement",

        "إعداد تقارير الأداء وتطوير المحتوى",

        "إدارة هوية العلامة التجارية ونبرة التواصل",

        "التعاون مع المصممين وصناع المحتوى والمؤثرين",

        "إدارة الأزمات والتعليقات السلبية والسمعة الرقمية",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Social Media Marketing وإدارة المنصات وصناعة المحتوى والتسويق الرقمي.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Social Media Specialist",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لأخصائي وسائل التواصل الاجتماعي حسب مستوى الخبرة، من تنفيذ خطة المحتوى وإدارة الحسابات إلى قيادة الاستراتيجية وتحليل الأداء.",

      junior: "Junior Social Media Specialist",

      senior: "Senior Social Media Specialist",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التسويقية والأدوات والتطبيقات والمشكلات ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      title: "Social Media Specialist",

      arabicTitle: "Social Media Marketing Specialist",

      intro:
        "A professional resource library covering learning materials, social media tools, practical projects, troubleshooting, and performance metrics for managing and growing brand presence across social media platforms.",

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
        "Manages and develops brand presence across social media platforms by creating strategies, content plans, and editorial calendars. Responsible for content creation, copywriting, publishing, community management, audience engagement, trend monitoring, competitor analysis, and performance reporting to increase brand awareness and achieve marketing objectives.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Social media marketing strategy development",

        "Brand account and platform management",

        "Content calendar and publishing planning",

        "Content creation and social media copywriting",

        "Community management and audience engagement",

        "Social media trends, hashtags, and competitor analysis",

        "Campaign planning and execution",

        "Reach, impressions, and engagement analysis",

        "Performance reporting and content optimization",

        "Brand voice, tone, and identity management",

        "Collaboration with designers, creators, and influencers",

        "Social media crisis and online reputation management",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering social media marketing, platform management, content creation, and digital marketing.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Social Media Specialist",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from content planning and account management to strategy development and performance analysis.",

      junior: "Junior Social Media Specialist",

      senior: "Senior Social Media Specialist",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines marketing knowledge, professional tools, practical projects, troubleshooting, performance metrics, and daily work examples in one place.",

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
      "[Social Media Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-social-media-specialist",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Social Media Specialist] Failed to register profile.");

    return;
  }

  console.info("[Social Media Specialist] Profile registered successfully.");
})();
