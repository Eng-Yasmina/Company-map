(() => {
  "use strict";

  /* =========================================================
   * SOL0PRENEUR
   * Independent Business Owner & One-Person Business Operator
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "youtube-1",
          title: "Y Combinator",
          url: "https://www.youtube.com/@ycombinator",
          note: "تعلم تأسيس الشركات من الصفر، اكتشاف المشكلات، التحقق من الأفكار، بناء MVP، Product-Market Fit، وجذب العملاء والاستثمار.",
        },
        {
          id: "youtube-2",
          title: "MicroConf",
          url: "https://www.youtube.com/@MicroConf",
          note: "متخصص في Bootstrapped SaaS وMicro-SaaS، بناء شركة بدون تمويل خارجي، التسعير، اكتساب العملاء، وتحقيق الإيرادات المستدامة.",
        },
        {
          id: "youtube-3",
          title: "Starter Story",
          url: "https://www.youtube.com/@starterstory",
          note: "دراسة قصص مؤسسي المشاريع المستقلة، كيف اكتشفوا أفكارهم، أطلقوا منتجاتهم، حصلوا على أول عملاء، ووصلوا للإيرادات.",
        },
        {
          id: "youtube-4",
          title: "Greg Isenberg",
          url: "https://www.youtube.com/@GregIsenberg",
          note: "اكتشاف فرص الأعمال، تحليل الأسواق والمجتمعات، بناء AI Startups وMicro-SaaS، وتحويل الأفكار إلى منتجات تجارية.",
        },
        {
          id: "youtube-5",
          title: "Noah Kagan",
          url: "https://www.youtube.com/@noahkagan",
          note: "اختبار الأفكار التجارية بسرعة، الحصول على أول عميل، بناء المنتجات، التسويق، والمبيعات دون انتظار منتج مثالي.",
        },
        {
          id: "youtube-6",
          title: "Alex Hormozi",
          url: "https://www.youtube.com/@AlexHormozi",
          note: "بناء العروض التجارية، Value Proposition، التسعير، اكتساب العملاء، تحسين المبيعات، وزيادة قيمة المشروع وإيراداته.",
        },
        {
          id: "youtube-7",
          title: "Dan Koe",
          url: "https://www.youtube.com/@DanKoeTalks",
          note: "بناء مشروع فردي حول الخبرة والمعرفة، Personal Branding، Digital Products، Audience Building، وتحويل المهارات إلى مصادر دخل.",
        },
        {
          id: "youtube-8",
          title: "SaaStr",
          url: "https://www.youtube.com/@SaaStr",
          note: "استراتيجيات SaaS، SaaS Metrics، Customer Acquisition، Recurring Revenue، Churn، Growth، وقرارات إدارة شركات البرمجيات.",
        },
        {
          id: "youtube-9",
          title: "Indie Hackers",
          url: "https://www.youtube.com/@IndieHackers",
          note: "تجارب عملية لمؤسسي المشاريع المستقلة، بناء منتجات صغيرة مربحة، التسويق بدون ميزانيات ضخمة، وتحقيق الاستقلال المالي.",
        },
        {
          id: "youtube-10",
          title: "Lenny's Podcast",
          url: "https://www.youtube.com/@LennysPodcast",
          note: "Product Strategy، Growth، User Research، Product Analytics، وتجارب مؤسسي ومديري المنتجات في بناء شركات ناجحة.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Y Combinator",
          url: "https://www.facebook.com/ycombinator",
          note: "متابعة محتوى ريادة الأعمال، بناء الشركات الناشئة، نصائح المؤسسين، وأحدث المبادرات التعليمية.",
        },
        {
          id: "facebook-2",
          title: "MicroConf",
          url: "https://www.facebook.com/MicroConf",
          note: "محتوى عن Bootstrapping وSaaS Entrepreneurship وبناء مشاريع برمجية مستقلة.",
        },
        {
          id: "facebook-3",
          title: "Indie Hackers",
          url: "https://www.facebook.com/indiehackers",
          note: "متابعة تجارب أصحاب المشاريع الفردية والمنتجات الرقمية والشركات التي تنمو دون تمويل خارجي.",
        },
        {
          id: "facebook-4",
          title: "Startup Grind",
          url: "https://www.facebook.com/StartupGrind",
          note: "التواصل مع مجتمع رواد الأعمال ومتابعة تجارب المؤسسين وفرص التعلم والفعاليات.",
        },
        {
          id: "facebook-5",
          title: "Ultra Business",
          url: "https://www.facebook.com/profile.php?id=61596660797188",
          note: "التواصل مع مجتمع رواد الأعمال ومتابعة تجارب المؤسسين وفرص التعلم والفعاليات.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Greg Isenberg",
          url: "https://www.instagram.com/gregisenberg/",
          note: "أفكار المشاريع، اكتشاف فرص السوق، AI Businesses، وبناء منتجات رقمية قابلة للنمو.",
        },
        {
          id: "instagram-2",
          title: "Alex Hormozi",
          url: "https://www.instagram.com/alexhormozi/",
          note: "المبيعات، العروض التجارية، التسعير، التسويق، وتحسين اقتصاديات المشروع.",
        },
        {
          id: "instagram-3",
          title: "Dan Koe",
          url: "https://www.instagram.com/thedankoe/",
          note: "Personal Branding، بناء الجمهور، المنتجات الرقمية، ونمو المشاريع الفردية.",
        },
        {
          id: "instagram-4",
          title: "Starter Story",
          url: "https://www.instagram.com/starterstory/",
          note: "قصص مشاريع حقيقية، أفكار تجارية، مصادر الإيرادات، وتجارب مؤسسين مستقلين.",
        },
        {
          id: "instagram-5",
          title: "Noah Kagan",
          url: "https://www.instagram.com/noahkagan/",
          note: "اختبار الأفكار، التسويق، الحصول على أول عميل، وبناء المشاريع بأقل موارد ممكنة.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Alex Hormozi",
          url: "https://www.tiktok.com/@alexhormozi",
          note: "مفاهيم مختصرة عن المبيعات، التسعير، العروض، التسويق، ونمو الإيرادات.",
        },
        {
          id: "tiktok-2",
          title: "Y Combinator",
          url: "https://www.tiktok.com/@ycombinator",
          note: "نصائح تأسيس الشركات، Startup Lessons، التحقق من الأفكار، وأخطاء المؤسسين.",
        },
        {
          id: "tiktok-3",
          title: "Starter Story",
          url: "https://www.tiktok.com/@starterstory",
          note: "أفكار المشاريع المستقلة وقصص نجاح المنتجات الرقمية والمشاريع الصغيرة.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "Venture Solopreneur Cheatsheet",
          url: "media/venture-solopreneur",
          note: "مرجع سريع للمراحل والمصطلحات والقرارات الأساسية لبناء وإدارة مشروع مستقل.",
        },
        {
          id: "community-2",
          title: "Business Building SOP",
          url: "https://www.ycombinator.com/library",
          note: "دروس وإرشادات عملية لفهم خطوات تأسيس المشروع والتحقق من الفكرة وبناء المنتج.",
        },
        {
          id: "community-3",
          title: "Realistic Solopreneur Workday",
          url: "https://www.indiehackers.com/",
          note: "فهم طبيعة العمل اليومي للمؤسس الفردي، توزيع الوقت بين المنتج والمبيعات والتسويق والعملاء.",
        },
        {
          id: "community-4",
          title: "Practical Business Exercises",
          url: "https://www.startupschool.org/",
          note: "تطبيق مفاهيم تأسيس الشركات من خلال تمارين عملية حول العملاء والمشكلة والحل والنمو.",
        },
        {
          id: "community-5",
          title: "Startup Case Studies",
          url: "https://www.starterstory.com/",
          note: "تحليل مشاريع حقيقية: الفكرة، السوق، نموذج الإيرادات، استراتيجية التسويق، وتطور المشروع.",
        },
        {
          id: "community-6",
          title: "Decision-Making Playbook",
          url: "https://www.microconf.com/",
          note: "تطوير قرارات المؤسس حول التسعير، اختيار السوق، اكتساب العملاء، التمويل الذاتي، والأولويات.",
        },
        {
          id: "community-7",
          title: "Business Model Blueprint",
          url: "https://www.strategyzer.com/",
          note: "استخدام Business Model Canvas وValue Proposition Canvas لفهم العميل وبناء نموذج عمل قابل للاستمرار.",
        },
        {
          id: "community-8",
          title: "SaaS & AI Business Blueprint",
          url: "https://www.saastr.com/",
          note: "فهم بناء شركات SaaS، نماذج الاشتراك، الإيرادات المتكررة، مؤشرات النمو، واقتصاديات المنتج.",
        },
        {
          id: "community-9",
          title: "Solopreneur Training Resources",
          url: "https://www.indiehackers.com/",
          note: "التعلم من تجارب المؤسسين المستقلين ومناقشاتهم حول بناء المشاريع وإطلاق المنتجات.",
        },
        {
          id: "community-10",
          title: "Startup Simulation",
          url: "https://www.startupschool.org/",
          note: "محاكاة قرارات تأسيس شركة: اختيار المشكلة، مقابلات العملاء، إطلاق MVP، واختبار فرضيات النمو.",
        },
        {
          id: "community-11",
          title: "r/solopreneur",
          url: "https://www.reddit.com/r/solopreneur/",
          note: "مجتمع للمؤسسين الأفراد لمناقشة المشاريع المستقلة، التحديات اليومية، العملاء، والإيرادات.",
        },
        {
          id: "community-12",
          title: "r/Entrepreneur",
          url: "https://www.reddit.com/r/Entrepreneur/",
          note: "مناقشات حول تأسيس الشركات، نماذج الأعمال، المبيعات، التسويق، والإدارة.",
        },
        {
          id: "community-13",
          title: "r/SaaS",
          url: "https://www.reddit.com/r/SaaS/",
          note: "تجارب عملية في بناء منتجات SaaS، التسعير، الاشتراكات، اكتساب العملاء، وتقليل Churn.",
        },
        {
          id: "community-14",
          title: "r/SideProject",
          url: "https://www.reddit.com/r/SideProject/",
          note: "عرض المنتجات والمشاريع التجريبية والحصول على Feedback من مستخدمين ومؤسسين آخرين.",
        },
        {
          id: "community-15",
          title: "Product Hunt",
          url: "https://www.producthunt.com/",
          note: "اكتشاف المنتجات الرقمية وAI Tools، دراسة المنافسين، متابعة إطلاق المنتجات، وفهم طريقة تقديم المنتجات للسوق.",
        },
        {
          id: "community-16",
          title: "Hacker News",
          url: "https://news.ycombinator.com/",
          note: "متابعة نقاشات تقنية وتجارية متقدمة حول الشركات الناشئة والمنتجات والبرمجيات واتجاهات السوق.",
        },
        {
          id: "community-17",
          title: "MicroConf",
          url: "https://microconf.com/",
          note: "مجتمع ومؤتمرات متخصصة في Bootstrapped SaaS وبناء شركات برمجيات مستقلة ومستدامة.",
        },
        {
          id: "community-18",
          title: "Stripe Atlas",
          url: "https://stripe.com/atlas/guides",
          note: "أدلة عملية حول تأسيس الشركات، الجوانب القانونية، المدفوعات، وهيكلة الأعمال التجارية.",
        },
        {
          id: "community-19",
          title: "First Round Review",
          url: "https://review.firstround.com/",
          note: "مقالات متخصصة عن قرارات المؤسسين، إدارة الفرق، Product Strategy، التوظيف، والنمو.",
        },
        {
          id: "community-20",
          title: "Flat6Labs",
          url: "https://flat6labs.com/",
          note: "متابعة برامج ريادة الأعمال والشركات الناشئة وفرص الدعم والتوجيه في منطقة الشرق الأوسط وشمال أفريقيا.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * المعرفة والمفاهيم والاستراتيجيات
     * ----------------------------------------------------- */

    knowledge: [
      /* =====================================================
       * 1. OPPORTUNITY DISCOVERY & PROBLEM VALIDATION
       * اكتشاف الفرص والتحقق من المشكلات
       * =================================================== */

      {
        id: "knowledge-1",
        title: "Startup Idea Discovery",
        url: "https://www.ycombinator.com/library/8g-how-to-get-startup-ideas",
        note: "اكتشاف فرص المشاريع من المشكلات اليومية والاحتياجات غير المخدومة والعمليات غير الفعالة، وتقييم Founder-Market Fit قبل اختيار الفكرة.",
      },
      {
        id: "knowledge-2",
        title: "Problem-Solution Fit",
        url: "https://www.ycombinator.com/library/7x-how-to-get-and-test-ideas",
        note: "فهم المشكلة الحقيقية قبل بناء الحل، وتحديد من يعاني منها ومدى أهميتها والحلول الحالية التي يستخدمها العملاء.",
      },
      {
        id: "knowledge-3",
        title: "Problem Validation",
        url: "https://www.ycombinator.com/library",
        note: "اختبار وجود مشكلة حقيقية لدى شريحة محددة من العملاء باستخدام المقابلات والأدلة السلوكية والطلب الفعلي بدلاً من الاعتماد على الافتراضات.",
      },
      {
        id: "knowledge-4",
        title: "Founder-Market Fit",
        url: "https://www.ycombinator.com/library",
        note: "تقييم مدى توافق خبرة المؤسس ومهاراته وشبكة علاقاته واهتماماته مع السوق والمشكلة التي يريد بناء مشروع لحلها.",
      },
      {
        id: "knowledge-5",
        title: "Opportunity Evaluation",
        url: "https://www.ycombinator.com/library/8g-how-to-get-startup-ideas",
        note: "تقييم الفرص حسب شدة المشكلة وتكرارها وحجم الشريحة المستهدفة والاستعداد للدفع وإمكانية الوصول للعملاء والقدرة على التنفيذ.",
      },

      /* =====================================================
       * 2. MARKET RESEARCH & COMPETITIVE INTELLIGENCE
       * أبحاث السوق وتحليل المنافسين
       * =================================================== */

      {
        id: "knowledge-6",
        title: "Market Research",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "دراسة حجم السوق والطلب والعملاء المحتملين والاتجاهات والعوامل المؤثرة في قرار الشراء قبل الاستثمار في المشروع.",
      },
      {
        id: "knowledge-7",
        title: "Target Market & Market Segmentation",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "تقسيم السوق إلى شرائح حسب الصناعة والموقع وحجم الشركة والاحتياجات والسلوك والقدرة الشرائية واختيار الشريحة الأكثر ملاءمة.",
      },
      {
        id: "knowledge-8",
        title: "TAM, SAM & SOM",
        url: "https://www.ycombinator.com/library",
        note: "حساب Total Addressable Market وServiceable Available Market وServiceable Obtainable Market باستخدام افتراضات واضحة وتقديرات قابلة للدفاع عنها.",
      },
      {
        id: "knowledge-9",
        title: "Competitor Analysis",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "تحليل المنافسين المباشرين وغير المباشرين ومنتجاتهم وأسعارهم وعملائهم وقنواتهم ونقاط قوتهم وضعفهم.",
      },
      {
        id: "knowledge-10",
        title: "Competitive Positioning",
        url: "https://www.strategyzer.com/library",
        note: "تحديد موقع المشروع مقارنة بالبدائل المتاحة وفهم أسباب اختيار العميل للمنتج الجديد بدلاً من المنافسين.",
      },
      {
        id: "knowledge-11",
        title: "Market Trends & Demand Validation",
        url: "https://trends.google.com/trends/",
        note: "تحليل تغير الطلب والاهتمامات والموسمية والاتجاهات الناشئة، واستخدام البيانات كإشارات مساعدة لا كدليل وحيد على وجود سوق مربح.",
      },

      /* =====================================================
       * 3. BUSINESS MODELS & VALUE PROPOSITION
       * نماذج الأعمال والقيمة المقدمة
       * =================================================== */

      {
        id: "knowledge-12",
        title: "Business Model Canvas",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "تصميم نموذج العمل عبر Customer Segments وValue Propositions وChannels وCustomer Relationships وRevenue Streams وKey Resources وActivities وPartners وCost Structure.",
      },
      {
        id: "knowledge-13",
        title: "Value Proposition Design",
        url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
        note: "تحديد Customer Jobs وPains وGains وربطها بالمنتج والخدمات التي تخفف المشكلات وتحقق نتائج مهمة للعميل.",
      },
      {
        id: "knowledge-14",
        title: "Revenue Models",
        url: "https://stripe.com/resources",
        note: "فهم طرق تحقيق الإيرادات مثل Subscription وOne-Time Payment وUsage-Based Pricing وTransaction Fees وLicensing وService Revenue.",
      },
      {
        id: "knowledge-15",
        title: "Business Model Innovation",
        url: "https://www.strategyzer.com/library",
        note: "استكشاف نماذج أعمال جديدة وتعديل طريقة تقديم القيمة وتحصيل الإيرادات وخفض التكاليف لتحقيق ميزة تنافسية.",
      },
      {
        id: "knowledge-16",
        title: "Bootstrapping",
        url: "https://www.microconf.com/",
        note: "بناء مشروع باستخدام الموارد والإيرادات المتاحة بدلاً من الاعتماد على التمويل الخارجي، مع التحكم في المصروفات وإعادة استثمار الأرباح.",
      },
      {
        id: "knowledge-17",
        title: "Business Plan & Strategic Planning",
        url: "https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan",
        note: "إعداد خطة عمل تتضمن المشكلة والحل والسوق ونموذج الإيرادات والتشغيل والتسويق والتوقعات المالية والأهداف.",
      },

      /* =====================================================
       * 4. CUSTOMER RESEARCH & VALIDATION
       * أبحاث العملاء والتحقق من الطلب
       * =================================================== */

      {
        id: "knowledge-18",
        title: "Customer Discovery",
        url: "https://www.ycombinator.com/library",
        note: "التواصل مع العملاء المحتملين لاكتشاف احتياجاتهم ومشكلاتهم وسلوكهم والحلول التي يستخدمونها حالياً.",
      },
      {
        id: "knowledge-19",
        title: "Customer Interviewing",
        url: "https://www.ycombinator.com/library",
        note: "إجراء مقابلات غير موجهة بأسئلة مفتوحة تركز على التجارب السابقة والمشكلات الفعلية بدلاً من سؤال العميل إن كان يحب الفكرة.",
      },
      {
        id: "knowledge-20",
        title: "Jobs To Be Done (JTBD)",
        url: "https://www.christenseninstitute.org/theory/jobs-to-be-done/",
        note: "فهم المهمة أو النتيجة التي يريد العميل تحقيقها، والظروف التي تدفعه للبحث عن حل، والعوامل التي تجعله يغير المنتج الذي يستخدمه.",
      },
      {
        id: "knowledge-21",
        title: "Customer Persona & ICP",
        url: "https://blog.hubspot.com/marketing/buyer-persona-research",
        note: "إنشاء Ideal Customer Profile وBuyer Personas اعتماداً على خصائص العملاء واحتياجاتهم ومشكلاتهم وسلوك الشراء.",
      },
      {
        id: "knowledge-22",
        title: "Customer Journey Mapping",
        url: "https://www.nngroup.com/articles/customer-journey-mapping/",
        note: "رسم مراحل تجربة العميل من اكتشاف المشكلة والبحث عن الحل إلى التقييم والشراء والاستخدام والاحتفاظ.",
      },
      {
        id: "knowledge-23",
        title: "Demand Validation & Willingness to Pay",
        url: "https://www.ycombinator.com/library",
        note: "التحقق من الاستعداد الحقيقي للدفع باستخدام تجارب مثل Pre-orders وPaid Pilots وLetters of Intent والعروض التجريبية.",
      },

      /* =====================================================
       * 5. PRODUCT STRATEGY & MVP DEVELOPMENT
       * استراتيجية المنتج وبناء النسخة الأولية
       * =================================================== */

      {
        id: "knowledge-24",
        title: "Product Discovery",
        url: "https://www.atlassian.com/agile/product-management/discovery",
        note: "اكتشاف احتياجات المستخدمين والفرص والمشكلات وتحديد المنتجات والحلول التي تستحق الاستثمار قبل البدء في التطوير.",
      },
      {
        id: "knowledge-25",
        title: "Minimum Viable Product (MVP)",
        url: "https://www.ycombinator.com/library/7x-how-to-get-and-test-ideas",
        note: "تحديد أصغر نسخة قابلة للاستخدام تساعد على اختبار فرضية تجارية أو حل مشكلة حقيقية وجمع Feedback من العملاء.",
      },
      {
        id: "knowledge-26",
        title: "Product-Market Fit",
        url: "https://www.ycombinator.com/library",
        note: "فهم مدى توافق المنتج مع احتياج سوق محدد من خلال الاستخدام المتكرر والاحتفاظ بالعملاء والطلب والإحالات والاستعداد للدفع.",
      },
      {
        id: "knowledge-27",
        title: "Product Roadmap",
        url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
        note: "تخطيط تطور المنتج وربط الأولويات والميزات بأهداف العمل واحتياجات المستخدمين والموارد المتاحة.",
      },
      {
        id: "knowledge-28",
        title: "Feature Prioritization",
        url: "https://www.atlassian.com/agile/product-management/prioritization",
        note: "تحديد الميزات ذات التأثير الأكبر باستخدام Impact vs Effort وRICE وMoSCoW وغيرها من أساليب ترتيب الأولويات.",
      },
      {
        id: "knowledge-29",
        title: "Product Analytics & User Feedback",
        url: "https://amplitude.com/blog",
        note: "تحليل استخدام المنتج وسلوك المستخدمين ومعدلات إكمال المهام والتسرب لتحديد فرص التحسين واتخاذ قرارات مبنية على البيانات.",
      },

      /* =====================================================
       * 6. SAAS & AI BUSINESS ARCHITECTURE
       * بناء مشاريع SaaS ومنتجات الذكاء الاصطناعي
       * =================================================== */

      {
        id: "knowledge-30",
        title: "SaaS Business Model",
        url: "https://www.saastr.com/",
        note: "فهم Software as a Service ونموذج تقديم البرمجيات عبر الإنترنت والاشتراكات المتكررة وإدارة العملاء والإيرادات.",
      },
      {
        id: "knowledge-31",
        title: "Micro-SaaS",
        url: "https://microconf.com/",
        note: "بناء منتجات SaaS صغيرة تستهدف مشكلة أو قطاعاً محدداً، مع التركيز على بساطة المنتج وانخفاض تكاليف التشغيل وتحقيق إيرادات مستدامة.",
      },
      {
        id: "knowledge-32",
        title: "AI Product Development",
        url: "https://platform.openai.com/docs/guides",
        note: "فهم بناء منتجات تعتمد على نماذج الذكاء الاصطناعي وواجهات APIs وPrompting وStructured Outputs وTool Calling وقياس جودة النتائج.",
      },
      {
        id: "knowledge-33",
        title: "AI Agents & Automation",
        url: "https://platform.openai.com/docs/guides/agents",
        note: "فهم تصميم Agents التي تنفذ مهام متعددة الخطوات باستخدام الأدوات والسياق والتعليمات وآليات التحقق والتحكم.",
      },
      {
        id: "knowledge-34",
        title: "AI Product Evaluation",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "اختبار دقة وموثوقية مخرجات AI باستخدام Evaluation Datasets وTest Cases وScoring قبل إطلاق المنتج وبعد تحديثه.",
      },
      {
        id: "knowledge-35",
        title: "Software Architecture & API Integration",
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side",
        note: "فهم Frontend وBackend وDatabases وAPIs وAuthentication وWebhooks وكيفية اتصال مكونات المنتج ببعضها.",
      },
      {
        id: "knowledge-36",
        title: "No-Code & Low-Code Product Development",
        url: "https://bubble.io/blog/",
        note: "استخدام أدوات No-Code وLow-Code لبناء النماذج الأولية والمنتجات الرقمية واختبار الأفكار بسرعة قبل الاستثمار في تطوير مخصص.",
      },

      /* =====================================================
       * 7. BRANDING & MARKET POSITIONING
       * العلامة التجارية والتموضع
       * =================================================== */

      {
        id: "knowledge-37",
        title: "Brand Strategy",
        url: "https://www.interbrand.com/thinking/",
        note: "تحديد هوية العلامة التجارية وشخصيتها وقيمها ورسالتها وكيفية انعكاس ذلك على تجربة العملاء والتواصل التسويقي.",
      },
      {
        id: "knowledge-38",
        title: "Brand Positioning",
        url: "https://blog.hubspot.com/marketing/brand-positioning-strategy",
        note: "تحديد المكانة التي يريد المشروع امتلاكها في ذهن الجمهور مقارنة بالبدائل، وصياغة رسالة واضحة تشرح سبب اختيار المنتج.",
      },
      {
        id: "knowledge-39",
        title: "Unique Selling Proposition (USP)",
        url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
        note: "تحديد الميزة أو القيمة الفريدة التي تجعل العرض مختلفاً ومهماً للعميل وقابلاً للإثبات.",
      },
      {
        id: "knowledge-40",
        title: "Personal Branding for Founders",
        url: "https://www.linkedin.com/business/marketing/blog",
        note: "بناء حضور مهني للمؤسس يعرض خبرته ورؤيته وتجربته ويزيد الثقة في المشروع ويساعد على الوصول للعملاء والشركاء.",
      },
      {
        id: "knowledge-41",
        title: "Brand Messaging & Storytelling",
        url: "https://www.storybrand.com/",
        note: "صياغة الرسائل التجارية وقصة العلامة التجارية بحيث يفهم العميل المشكلة والحل والقيمة والخطوة التالية بسهولة.",
      },

      /* =====================================================
       * 8. MARKETING & AUDIENCE ACQUISITION
       * التسويق وبناء الجمهور
       * =================================================== */

      {
        id: "knowledge-42",
        title: "Go-To-Market Strategy (GTM)",
        url: "https://www.ycombinator.com/library",
        note: "تحديد السوق الأول المستهدف والعرض وقنوات الوصول والتسعير وخطة الإطلاق وكيفية تحويل المنتج إلى مبيعات فعلية.",
      },
      {
        id: "knowledge-43",
        title: "Growth Marketing",
        url: "https://www.reforge.com/blog",
        note: "استخدام التجارب والبيانات وتحليل مسار العميل لتحسين اكتساب المستخدمين والتفعيل والاحتفاظ والإيرادات.",
      },
      {
        id: "knowledge-44",
        title: "Content Marketing",
        url: "https://contentmarketinginstitute.com/",
        note: "إنشاء وتوزيع محتوى يخدم احتياجات الجمهور ويزيد الوعي والثقة والاهتمام بالمنتج ويدعم تحقيق أهداف العمل.",
      },
      {
        id: "knowledge-45",
        title: "SEO & Organic Acquisition",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
        note: "جذب العملاء عبر البحث العضوي من خلال فهم احتياجات البحث وإنشاء محتوى مفيد وتحسين الموقع وتجربة المستخدم.",
      },
      {
        id: "knowledge-46",
        title: "Social Media & Community Building",
        url: "https://blog.hubspot.com/marketing/social-media-marketing",
        note: "اختيار القنوات المناسبة وبناء مجتمع حول المنتج والتفاعل مع الجمهور وتحويل الثقة والاهتمام إلى فرص تجارية.",
      },
      {
        id: "knowledge-47",
        title: "Growth Loops & Referral Marketing",
        url: "https://www.reforge.com/blog",
        note: "تصميم آليات نمو متكررة تجعل استخدام المنتج أو مشاركة العملاء سبباً في جذب مستخدمين جدد وتقليل الاعتماد على الإعلانات وحدها.",
      },

      /* =====================================================
       * 9. SALES & CUSTOMER ACQUISITION
       * المبيعات واكتساب العملاء
       * =================================================== */

      {
        id: "knowledge-48",
        title: "Sales Fundamentals",
        url: "https://blog.hubspot.com/sales",
        note: "فهم دورة المبيعات من تحديد العملاء المحتملين والتواصل الأولي إلى اكتشاف الاحتياجات وتقديم العرض والتفاوض وإغلاق الصفقة.",
      },
      {
        id: "knowledge-49",
        title: "Lead Generation",
        url: "https://blog.hubspot.com/marketing/lead-generation",
        note: "إنشاء مصادر منتظمة لجذب العملاء المحتملين باستخدام المحتوى والإعلانات والتواصل المباشر والشراكات والنماذج.",
      },
      {
        id: "knowledge-50",
        title: "Sales Funnel & Pipeline",
        url: "https://blog.hubspot.com/sales/sales-pipeline",
        note: "تصميم مراحل انتقال العميل من Lead إلى Qualified Prospect ثم Opportunity وCustomer مع متابعة معدلات التحويل.",
      },
      {
        id: "knowledge-51",
        title: "Customer Relationship Management (CRM)",
        url: "https://www.salesforce.com/resources/articles/what-is-crm/",
        note: "تنظيم بيانات العملاء والتفاعلات والفرص التجارية والمتابعات باستخدام CRM لضمان عدم فقدان فرص البيع.",
      },
      {
        id: "knowledge-52",
        title: "Customer Retention & Customer Success",
        url: "https://www.saastr.com/",
        note: "تحسين تجربة العميل وتحقيق النتائج التي اشترى المنتج من أجلها وتقليل الإلغاء وزيادة التجديد والشراء المتكرر.",
      },

      /* =====================================================
       * 10. MONETIZATION & PRICING
       * تحقيق الإيرادات والتسعير
       * =================================================== */

      {
        id: "knowledge-53",
        title: "Pricing Strategy",
        url: "https://stripe.com/resources",
        note: "تحديد الأسعار بناءً على قيمة المنتج واستعداد العميل للدفع والتكاليف والمنافسة والتموضع التجاري.",
      },
      {
        id: "knowledge-54",
        title: "Value-Based Pricing",
        url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
        note: "تسعير المنتج وفق القيمة والنتائج التي يحققها للعميل بدلاً من الاعتماد على تكلفة الإنتاج وحدها.",
      },
      {
        id: "knowledge-55",
        title: "SaaS Subscription Pricing",
        url: "https://stripe.com/resources/more/saas-pricing-models",
        note: "تصميم خطط الاشتراك الشهرية والسنوية وTiered Pricing وPer-Seat وUsage-Based Pricing واختيار النموذج المناسب.",
      },
      {
        id: "knowledge-56",
        title: "Conversion Rate Optimization (CRO)",
        url: "https://cxl.com/blog/",
        note: "تحليل تجربة الشراء وصفحات الهبوط والعروض ونماذج التسجيل لاكتشاف العوائق ورفع معدل التحويل.",
      },
      {
        id: "knowledge-57",
        title: "Unit Economics",
        url: "https://stripe.com/resources/more/essential-saas-metrics",
        note: "تحليل اقتصاديات العميل الواحد من خلال CAC وLTV وGross Margin وPayback Period لتحديد ما إذا كان النمو مربحاً.",
      },

      /* =====================================================
       * 11. BUSINESS OPERATIONS & AUTOMATION
       * إدارة العمليات والأتمتة
       * =================================================== */

      {
        id: "knowledge-58",
        title: "Business Process Management",
        url: "https://www.atlassian.com/work-management",
        note: "تحديد العمليات المتكررة في المشروع وتوثيق خطواتها والمسؤوليات والمدخلات والمخرجات ومؤشرات الأداء.",
      },
      {
        id: "knowledge-59",
        title: "Standard Operating Procedures (SOPs)",
        url: "https://www.atlassian.com/work-management/knowledge-sharing/documentation",
        note: "كتابة إجراءات تشغيل موحدة توضح طريقة تنفيذ المهام المتكررة ومعايير الجودة والاستثناءات وكيفية التعامل مع المشكلات.",
      },
      {
        id: "knowledge-60",
        title: "Workflow Automation",
        url: "https://docs.n8n.io/",
        note: "تصميم Workflows تربط التطبيقات والخدمات عبر APIs وTriggers وActions وWebhooks لتقليل العمل اليدوي.",
      },
      {
        id: "knowledge-61",
        title: "AI-Powered Business Automation",
        url: "https://platform.openai.com/docs/guides",
        note: "توظيف الذكاء الاصطناعي في البحث والتلخيص وتصنيف البيانات وخدمة العملاء وإنتاج المحتوى وتنفيذ العمليات مع مراجعة النتائج والتحكم في الأخطاء.",
      },
      {
        id: "knowledge-62",
        title: "Project & Time Management",
        url: "https://asana.com/resources",
        note: "تنظيم المشاريع والمهام والمواعيد والأولويات وتحديد ما يجب أن ينفذه المؤسس بنفسه وما يمكن تفويضه أو أتمتته.",
      },
      {
        id: "knowledge-63",
        title: "Lean Operations",
        url: "https://www.lean.org/explore-lean/",
        note: "تقليل الهدر في الوقت والتكاليف والعمليات وتحسين تدفق العمل مع الحفاظ على جودة المنتج وتجربة العميل.",
      },

      /* =====================================================
       * 12. FINANCIAL MANAGEMENT & BUSINESS GROWTH
       * الإدارة المالية ونمو المشروع
       * =================================================== */

      {
        id: "knowledge-64",
        title: "Financial Planning & Budgeting",
        url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs",
        note: "تقدير تكاليف تأسيس وتشغيل المشروع وإعداد الميزانية ومتابعة المصروفات والإيرادات والاحتياجات النقدية.",
      },
      {
        id: "knowledge-65",
        title: "Cash Flow Management",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
        note: "متابعة التدفقات النقدية الداخلة والخارجة ومواعيد التحصيل والسداد وتوقع الاحتياجات المالية لتجنب أزمات السيولة.",
      },
      {
        id: "knowledge-66",
        title: "Revenue Forecasting",
        url: "https://stripe.com/resources/more/saas-revenue-forecasting",
        note: "توقع الإيرادات المستقبلية باستخدام العملاء المتوقعين ومعدلات التحويل والأسعار والتجديد والتوسع والافتراضات المالية.",
      },
      {
        id: "knowledge-67",
        title: "SaaS Business Metrics",
        url: "https://stripe.com/resources/more/essential-saas-metrics",
        note: "فهم MRR وARR وCAC وLTV وChurn Rate وNRR وGross Margin وPayback Period واستخدامها في تقييم صحة المشروع.",
      },
      {
        id: "knowledge-68",
        title: "Break-Even Analysis",
        url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs",
        note: "حساب نقطة التعادل وتحديد عدد المبيعات أو العملاء اللازم لتغطية التكاليف الثابتة والمتغيرة.",
      },
      {
        id: "knowledge-69",
        title: "Business Scaling",
        url: "https://www.saastr.com/",
        note: "تحديد متى وكيف يتوسع المشروع من خلال تحسين العمليات واكتساب العملاء وتطوير المنتج وزيادة الإيرادات دون نمو التكاليف بنفس المعدل.",
      },
      {
        id: "knowledge-70",
        title: "Risk Management & Business Continuity",
        url: "https://www.sba.gov/business-guide/manage-your-business",
        note: "تحديد المخاطر المالية والتشغيلية والتقنية والقانونية ووضع خطط بديلة لحماية المشروع واستمرارية العمل.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات
     * ----------------------------------------------------- */

    tools: {
      /* =====================================================
       * 1. BEFORE SOFTWARE
       * الوسائل التقليدية لإدارة المشروع قبل البرامج
       * =================================================== */

      beforeSoftware: [
        {
          id: "before-1",
          title: "Paper Accounting Ledgers",
          year: 1494,
          url: "https://en.wikipedia.org/wiki/Double-entry_bookkeeping",
          note: "تسجيل الإيرادات والمصروفات والديون والأصول يدويًا في دفاتر المحاسبة، ومتابعة الوضع المالي للمشروع قبل ظهور برامج المحاسبة.",
        },
        {
          id: "before-2",
          title: "Double-Entry Bookkeeping",
          year: 1494,
          url: "https://www.icaew.com/technical/trust-and-ethics/history-of-accounting",
          note: "تسجيل كل معاملة مالية في طرفين مدين ودائن للحفاظ على توازن الحسابات وإمكانية مراجعة العمليات المالية.",
        },
        {
          id: "before-3",
          title: "Typewriter",
          year: 1867,
          url: "https://www.britannica.com/technology/typewriter",
          note: "كتابة العقود والخطابات والمراسلات التجارية والعروض والمستندات الرسمية قبل استخدام برامج معالجة النصوص.",
        },
        {
          id: "before-4",
          title: "Paper Business Plans",
          year: null,
          url: "",
          note: "إعداد خطط العمل على الورق لتوثيق فكرة المشروع والسوق والعملاء ونموذج الإيرادات والتكاليف والأهداف التشغيلية.",
        },
        {
          id: "before-5",
          title: "Face-to-Face Customer Interviews",
          year: null,
          url: "",
          note: "مقابلة العملاء المحتملين مباشرة لفهم مشكلاتهم واحتياجاتهم وسلوك الشراء والتحقق من وجود طلب على المنتج أو الخدمة.",
        },
        {
          id: "before-6",
          title: "Market Surveys & Paper Questionnaires",
          year: null,
          url: "",
          note: "توزيع الاستبيانات الورقية وجمع الإجابات يدويًا لدراسة السوق وقياس تفضيلات العملاء والأسعار والطلب.",
        },
        {
          id: "before-7",
          title: "Competitor Observation & Field Research",
          year: null,
          url: "",
          note: "زيارة المنافسين ومراقبة منتجاتهم وأسعارهم وخدمة العملاء وطريقة البيع، وجمع المعلومات من السوق مباشرة.",
        },
        {
          id: "before-8",
          title: "Business Cards & Physical Networking",
          year: null,
          url: "",
          note: "استخدام بطاقات الأعمال والاجتماعات والفعاليات والمعارض لبناء العلاقات المهنية والعثور على العملاء والشركاء والموردين.",
        },
        {
          id: "before-9",
          title: "Rolodex & Physical Contact Directory",
          year: 1956,
          url: "https://en.wikipedia.org/wiki/Rolodex",
          note: "تنظيم بيانات العملاء والموردين والشركاء في بطاقات ورقية مرتبة أبجديًا، ومتابعة العلاقات التجارية دون CRM.",
        },
        {
          id: "before-10",
          title: "Paper Sales Pipeline",
          year: null,
          url: "",
          note: "متابعة العملاء المحتملين والفرص التجارية في سجلات ورقية، وتحديد حالة كل Lead وموعد التواصل القادم واحتمالية إتمام البيع.",
        },
        {
          id: "before-11",
          title: "Printed Catalogs & Product Brochures",
          year: null,
          url: "",
          note: "عرض المنتجات والخدمات والأسعار والمواصفات من خلال كتالوجات وبروشورات مطبوعة تستخدم في التسويق والبيع المباشر.",
        },
        {
          id: "before-12",
          title: "Physical Advertising & Hand-Drawn Marketing",
          year: null,
          url: "",
          note: "إنتاج الإعلانات والملصقات واللافتات والمواد الترويجية يدويًا أو من خلال الطباعة التقليدية للتعريف بالمشروع وجذب العملاء.",
        },
        {
          id: "before-13",
          title: "Paper Project Planning & Gantt Charts",
          year: 1910,
          url: "https://www.gantt.com/",
          note: "تخطيط المشروعات والمهام والمواعيد والاعتماديات على الورق باستخدام الجداول الزمنية ومخططات Gantt.",
        },
        {
          id: "before-14",
          title: "Physical Inventory Records",
          year: null,
          url: "",
          note: "تسجيل المخزون والمشتريات والمبيعات والكميات المتاحة يدويًا ومطابقة المخزون الفعلي مع السجلات.",
        },
        {
          id: "before-15",
          title: "Physical Filing & Document Archives",
          year: null,
          url: "",
          note: "حفظ العقود والفواتير والإيصالات والمراسلات وبيانات العملاء في ملفات ومجلدات ورقية منظمة للرجوع إليها.",
        },
        {
          id: "before-16",
          title: "In-Person Sales & Negotiation",
          year: null,
          url: "",
          note: "عرض المنتجات والخدمات والتفاوض على الأسعار وإغلاق الصفقات من خلال الاجتماعات والزيارات والمقابلات المباشرة.",
        },
      ],

      /* =====================================================
       * 2. BEFORE AI
       * البرامج والمنصات التقليدية لإدارة المشروع
       * =================================================== */

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/microsoft-365/excel",
          note: "إدارة الميزانيات والتكاليف والإيرادات والتوقعات المالية وUnit Economics، وتحليل المبيعات والعملاء والمخزون باستخدام الجداول والمعادلات وPivot Tables.",
        },
        {
          id: "tool-2",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/microsoft-365/word",
          note: "كتابة Business Plans والعقود والعروض التجارية وSOPs والسياسات والمستندات الرسمية، مع تنسيق الملفات ومراجعتها.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/microsoft-365/powerpoint",
          note: "إعداد Pitch Decks والعروض التقديمية وخطط الأعمال وعروض المنتجات والخدمات والاجتماعات مع العملاء والشركاء.",
        },
        {
          id: "tool-4",
          title: "Adobe Photoshop",
          year: 1990,
          url: "https://www.adobe.com/products/photoshop.html",
          note: "تصميم الهوية البصرية والصور الإعلانية والمواد التسويقية وتعديل صور المنتجات وإنشاء أصول العلامة التجارية.",
        },
        {
          id: "tool-5",
          title: "QuickBooks",
          year: 1992,
          url: "https://quickbooks.intuit.com/",
          note: "إدارة الحسابات والفواتير والمصروفات والإيرادات والتقارير المالية والتدفقات النقدية، مع اختلاف الوظائف والتكاملات حسب الخطة والدولة.",
        },
        {
          id: "tool-6",
          title: "Salesforce CRM",
          year: 1999,
          url: "https://www.salesforce.com/",
          note: "إدارة بيانات العملاء والـ Leads والـ Opportunities ومراحل المبيعات والتفاعلات التجارية ومتابعة أداء فريق البيع.",
        },
        {
          id: "tool-7",
          title: "Mailchimp",
          year: 2001,
          url: "https://mailchimp.com/",
          note: "إدارة قوائم البريد الإلكتروني وإعداد الحملات والنشرات البريدية وتقسيم الجمهور ومتابعة نتائج التسويق عبر البريد.",
        },
        {
          id: "tool-8",
          title: "WordPress",
          year: 2003,
          url: "https://wordpress.org/",
          note: "إنشاء وإدارة مواقع المشروع والمدونات وصفحات الخدمات والمتاجر الإلكترونية، باستخدام القوالب والإضافات وWooCommerce.",
        },
        {
          id: "tool-9",
          title: "Google Analytics",
          year: 2005,
          url: "https://analytics.google.com/",
          note: "تحليل زيارات الموقع وسلوك المستخدمين ومصادر الزيارات والأحداث والتحويلات لفهم أداء المشروع الرقمي.",
        },
        {
          id: "tool-10",
          title: "Google Workspace",
          year: 2006,
          url: "https://workspace.google.com/",
          note: "إدارة البريد الإلكتروني والمستندات والجداول والتخزين السحابي والاجتماعات والتعاون في الأعمال اليومية.",
        },
        {
          id: "tool-11",
          title: "Shopify",
          year: 2006,
          url: "https://www.shopify.com/",
          note: "إنشاء المتاجر الإلكترونية وإدارة المنتجات والطلبات والعملاء والمدفوعات والشحن والمبيعات عبر الإنترنت.",
        },
        {
          id: "tool-12",
          title: "HubSpot CRM",
          year: 2006,
          url: "https://www.hubspot.com/",
          note: "إدارة علاقات العملاء والتسويق والمبيعات وخدمة العملاء، وتنظيم جهات الاتصال والصفقات ومراحل Customer Journey.",
        },
        {
          id: "tool-13",
          title: "Dropbox",
          year: 2007,
          url: "https://www.dropbox.com/",
          note: "تخزين ملفات المشروع ومستنداته وعروضه ونسخه الاحتياطية ومشاركتها ومزامنتها بين الأجهزة.",
        },
        {
          id: "tool-14",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "إدارة المشاريع والمهام والأولويات والمواعيد النهائية وتوزيع المسؤوليات ومتابعة تقدم العمل.",
        },
        {
          id: "tool-15",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "تنظيم عمليات المشروع باستخدام Boards وLists وCards لإدارة الأفكار والمهام وخطط الإطلاق والعملاء والمشروعات.",
        },
        {
          id: "tool-16",
          title: "Stripe",
          year: 2011,
          url: "https://stripe.com/",
          note: "استقبال المدفوعات الإلكترونية وإدارة الاشتراكات والفواتير وعمليات الدفع والتكامل مع المنتجات الرقمية، حسب الدول المدعومة.",
        },
        {
          id: "tool-17",
          title: "Zapier",
          year: 2011,
          url: "https://zapier.com/",
          note: "ربط التطبيقات وإنشاء أتمتة قائمة على Triggers وActions، مثل نقل بيانات العملاء وإرسال الإشعارات وتحديث سجلات المبيعات.",
        },
        {
          id: "tool-18",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "تصميم الهوية البصرية والعروض التقديمية والمواد الإعلانية ومنشورات السوشيال ميديا والمحتوى المرئي دون الحاجة لخبرة تصميم متقدمة.",
        },
        {
          id: "tool-19",
          title: "Webflow",
          year: 2013,
          url: "https://webflow.com/",
          note: "تصميم ونشر مواقع الأعمال وصفحات الهبوط والمواقع التسويقية مع التحكم في التصميم والمحتوى والاستضافة.",
        },
        {
          id: "tool-20",
          title: "Product Hunt",
          year: 2013,
          url: "https://www.producthunt.com/",
          note: "اكتشاف المنتجات الرقمية ودراسة المنافسين ومتابعة إطلاق المنتجات والتعرف على ردود فعل المستخدمين وفرص السوق.",
        },
        {
          id: "tool-21",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "إنشاء Business Wiki وتنظيم المعرفة وخطط العمل والمشروعات وSOPs وقواعد بيانات العملاء والأفكار والمهام في مساحة عمل واحدة.",
        },
        {
          id: "tool-22",
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم واجهات المنتجات الرقمية والـ Wireframes والـ Prototypes وتوثيق تجربة المستخدم قبل تطوير المنتج.",
        },
        {
          id: "tool-23",
          title: "Airtable",
          year: 2012,
          url: "https://www.airtable.com/",
          note: "إنشاء قواعد بيانات مرنة لإدارة المنتجات والعملاء والمبيعات والمحتوى والعمليات، باستخدام Tables وViews وRelations.",
        },
        {
          id: "tool-24",
          title: "Bubble",
          year: 2012,
          url: "https://bubble.io/",
          note: "بناء تطبيقات الويب والمنتجات الرقمية باستخدام No-Code، وتصميم الواجهات وقواعد البيانات والـ Workflows دون كتابة الكود التقليدي.",
        },
        {
          id: "tool-25",
          title: "Google Search Console",
          year: 2015,
          url: "https://search.google.com/search-console/",
          note: "متابعة ظهور موقع المشروع في Google Search وتحليل النقرات والظهور والفهرسة والأداء العضوي واكتشاف مشكلات البحث.",
        },
        {
          id: "tool-26",
          title: "Make",
          year: 2016,
          url: "https://www.make.com/",
          note: "بناء سيناريوهات أتمتة تربط تطبيقات المشروع وقواعد البيانات والخدمات باستخدام Visual Workflows وRouters وFilters.",
        },
        {
          id: "tool-27",
          title: "ClickUp",
          year: 2017,
          url: "https://clickup.com/",
          note: "إدارة المشروعات والمهام والأهداف والمستندات والـ Dashboards ومتابعة عمليات المشروع من منصة واحدة.",
        },
        {
          id: "tool-28",
          title: "Plausible Analytics",
          year: 2019,
          url: "https://plausible.io/",
          note: "تحليل زيارات المواقع ومصادر الحركة والصفحات الأكثر مشاهدة ومؤشرات الأداء من خلال لوحة تحليلات بسيطة.",
        },
        {
          id: "tool-29",
          title: "n8n",
          year: 2019,
          url: "https://n8n.io/",
          note: "إنشاء Workflows متقدمة تربط التطبيقات والـ APIs وقواعد البيانات وWebhooks، مع إمكانية استضافة الأتمتة ذاتيًا وإضافة منطق برمجي.",
        },
        {
          id: "tool-30",
          title: "Linear",
          year: 2019,
          url: "https://linear.app/",
          note: "إدارة تطوير المنتجات والـ Issues والـ Projects والـ Roadmaps ومتابعة المهام التقنية وإصدارات المنتج.",
        },
        {
          id: "tool-31",
          title: "Framer",
          year: 2022,
          url: "https://www.framer.com/",
          note: "تصميم ونشر مواقع احترافية وصفحات هبوط تسويقية بسرعة، مع التحكم في التصميم والمحتوى والتجاوب.",
        },
      ],

      /* =====================================================
       * 3. AI TOOLS
       * أدوات الذكاء الاصطناعي لبناء وإدارة المشروع
       * =================================================== */

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد عام للمؤسس في تحليل الفرص وأبحاث السوق وتطوير Business Models وكتابة الخطط والعروض والتسويق وتحليل البيانات والبرمجة والتخطيط للقرارات. يمكن استخدامه مع الملفات والأدوات والقدرات المتاحة في الخطة.",
        },
        {
          id: "ai-2",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "توليد الصور والمفاهيم البصرية والـ Creative Directions والمواد الإعلانية والنماذج الأولية للهوية البصرية والمنتجات.",
        },
        {
          id: "ai-3",
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي لكتابة الكود وشرحه وإكماله واكتشاف الأخطاء وإنشاء الاختبارات والمساعدة في تطوير وصيانة المنتجات البرمجية.",
        },
        {
          id: "ai-4",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث المدعوم بالذكاء الاصطناعي لدراسة الأسواق والمنافسين والمنتجات والاتجاهات وجمع المعلومات مع روابط المصادر لمراجعتها.",
        },
        {
          id: "ai-5",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات الطويلة وتطوير استراتيجيات الأعمال وكتابة الخطط وتحليل البيانات ومراجعة الكود وبناء الحلول البرمجية.",
        },
        {
          id: "ai-6",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "البحث والتحليل وتوليد الأفكار والمحتوى والمساعدة في البرمجة وتحليل الملفات والاستفادة من تكاملات Google المتاحة.",
        },
        {
          id: "ai-7",
          title: "NotebookLM",
          year: 2023,
          url: "https://notebooklm.google.com/",
          note: "تحليل مصادر المشروع وأبحاث السوق والمستندات والخطط والمراجع، والإجابة اعتمادًا على المصادر التي يرفعها المؤسس.",
        },
        {
          id: "ai-8",
          title: "ElevenLabs",
          year: 2022,
          url: "https://elevenlabs.io/",
          note: "توليد الأصوات والتعليق الصوتي وتحويل النص إلى كلام وإنشاء مواد صوتية للفيديوهات والإعلانات والمنتجات والتجارب الصوتية.",
        },
        {
          id: "ai-9",
          title: "Gamma",
          year: 2022,
          url: "https://gamma.app/",
          note: "إنشاء عروض الأعمال وPitch Decks والعروض التقديمية والمستندات المرئية من خلال تعليمات ونصوص وأفكار.",
        },
        {
          id: "ai-10",
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "بيئة تطوير مدعومة بالذكاء الاصطناعي لفهم Codebase وتطوير الميزات وإصلاح الأخطاء وإنشاء وتعديل الملفات وتنفيذ مهام البرمجة.",
        },
        {
          id: "ai-11",
          title: "v0",
          year: 2023,
          url: "https://v0.app/",
          note: "توليد واجهات ومكونات تطبيقات الويب من الأوصاف النصية، وتطوير نماذج أولية قابلة للتعديل والتطوير باستخدام تقنيات الويب.",
        },
        {
          id: "ai-12",
          title: "Replit Agent",
          year: 2024,
          url: "https://replit.com/",
          note: "بناء تطبيقات الويب والمنتجات الرقمية باستخدام وصف الفكرة باللغة الطبيعية، مع المساعدة في إنشاء الواجهة والـ Backend والاختبار والنشر.",
        },
        {
          id: "ai-13",
          title: "Bolt.new",
          year: 2024,
          url: "https://bolt.new/",
          note: "إنشاء وتطوير تطبيقات الويب من خلال المحادثة، وتجربة الواجهات وربط الخدمات وتطوير النماذج الأولية بسرعة.",
        },
        {
          id: "ai-14",
          title: "Lovable",
          year: 2024,
          url: "https://lovable.dev/",
          note: "بناء تطبيقات ويب كاملة باستخدام وصف المتطلبات، وإنشاء الواجهات وربط قواعد البيانات والخدمات وتطوير MVP بسرعة.",
        },
        {
          id: "ai-15",
          title: "Windsurf",
          year: 2024,
          url: "https://windsurf.com/",
          note: "بيئة تطوير برمجية تعتمد على AI Agents لمساعدة المطور على فهم المشروع وكتابة الكود وتنفيذ التعديلات وإدارة مهام التطوير.",
        },
        {
          id: "ai-16",
          title: "vapi",
          year: 2023,
          url: "https://vapi.ai/",
          note: "بناء تطبيقات ووكلاء صوتيين يتفاعلون مع العملاء عبر المكالمات، مع ربط نماذج اللغة وخدمات الصوت والـ APIs.",
        },
        {
          id: "ai-17",
          title: "n8n AI Workflows",
          year: 2023,
          url: "https://n8n.io/ai/",
          note: "بناء أتمتة ذكية تربط نماذج اللغة والتطبيقات وقواعد البيانات وAPIs، وإنشاء AI Agents تنفذ مهام متكررة داخل عمليات المشروع.",
        },
        {
          id: "ai-18",
          title: "Zapier AI",
          year: 2023,
          url: "https://zapier.com/ai",
          note: "استخدام AI داخل أتمتة الأعمال لربط التطبيقات وتصنيف البيانات ومعالجة الطلبات وتحديث سجلات العملاء وتنفيذ إجراءات تلقائية.",
        },
        {
          id: "ai-19",
          title: "Make AI",
          year: 2023,
          url: "https://www.make.com/en/ai-automation",
          note: "إضافة قدرات الذكاء الاصطناعي إلى Visual Workflows لربط التطبيقات وتحليل البيانات وتوجيه المهام وتنفيذ العمليات متعددة الخطوات.",
        },
        {
          id: "ai-20",
          title: "OpenAI API",
          year: 2023,
          url: "https://platform.openai.com/",
          note: "دمج نماذج الذكاء الاصطناعي داخل منتجات المشروع وتطبيقاته، وبناء ميزات مثل المحادثة وتحليل الملفات وتوليد المحتوى واستخدام الأدوات.",
        },
        {
          id: "ai-21",
          title: "Anthropic API",
          year: 2023,
          url: "https://platform.claude.com/",
          note: "دمج نماذج Claude داخل التطبيقات لبناء مساعدات ذكية وتحليل المستندات واستخدام الأدوات وتنفيذ مهام مرتبطة بالمنتج.",
        },
        {
          id: "ai-22",
          title: "Google AI Studio",
          year: 2023,
          url: "https://aistudio.google.com/",
          note: "تجربة نماذج Gemini واختبار Prompts وبناء نماذج أولية لتطبيقات AI والحصول على API للاستخدام البرمجي.",
        },
        {
          id: "ai-23",
          title: "Midjourney",
          year: 2022,
          url: "https://www.midjourney.com/",
          note: "تطوير المفاهيم البصرية للعلامة التجارية والإعلانات والمنتجات الرقمية وتصميم صور تسويقية أصلية.",
        },
        {
          id: "ai-24",
          title: "Descript",
          year: 2017,
          url: "https://www.descript.com/",
          note: "تحرير الفيديو والصوت باستخدام النص، وإزالة الأجزاء غير المرغوبة وإنشاء محتوى مرئي وتسويقي للمشروع.",
        },
        {
          id: "ai-25",
          title: "HeyGen",
          year: 2020,
          url: "https://www.heygen.com/",
          note: "إنشاء فيديوهات تسويقية وتعليمية باستخدام AI Avatars وتحويل النصوص إلى فيديوهات، مع دعم إنتاج محتوى بلغات متعددة.",
        },
        {
          id: "ai-26",
          title: "Manus",
          year: 2025,
          url: "https://manus.im/",
          note: "استخدام AI Agent لتنفيذ مهام متعددة الخطوات مثل البحث والتحليل وإنشاء المستندات والمخرجات العملية، مع مراجعة النتائج قبل اعتمادها.",
        },
        {
          id: "ai-27",
          title: "Claude Code",
          year: 2025,
          url: "https://code.claude.com/",
          note: "تنفيذ مهام تطوير برمجية من خلال وكيل يعمل على ملفات المشروع والطرفية، ويستطيع تحليل الكود وتعديله وتشغيل الاختبارات وفق الصلاحيات.",
        },
        {
          id: "ai-28",
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "إسناد مهام البرمجة إلى Coding Agents للعمل على المستودعات البرمجية وتطوير الميزات وإصلاح الأخطاء ومراجعة التغييرات.",
        },
        {
          id: "ai-29",
          title: "Perplexity Computer",
          year: 2026,
          url: "https://www.perplexity.ai/",
          note: "استخدام وكيل عمل لتنفيذ مهام بحثية ورقمية متعددة الخطوات وتنسيق العمل بين أدوات مختلفة، بحسب التوافر والخطة.",
        },
        {
          id: "ai-30",
          title: "ChatGPT Agent",
          year: 2025,
          url: "https://chatgpt.com/",
          note: "تنفيذ مهام متعددة الخطوات باستخدام البحث والتعامل مع المواقع والملفات والأدوات المتاحة، مثل جمع المعلومات وتحليلها وإنجاز الأعمال الرقمية.",
        },
      ],
    },

    /* =======================================================
     * PRACTICE
     * التطبيق العملي والمشروعات
     * ======================================================= */

    practice: [
      /* -------------------------------------------------------
       * PROBLEM DISCOVERY & CUSTOMER RESEARCH
       * اكتشاف المشكلات ودراسة العملاء
       * ----------------------------------------------------- */

      {
        id: "practice-1",
        title: "Problem Discovery & Opportunity Mapping",
        url: "https://www.ycombinator.com/library",
        note: "اختيار 3 قطاعات سوقية، ورصد المشكلات المتكررة التي يواجهها العملاء في كل قطاع. إنشاء Opportunity Map يحتوي على المشكلة، العميل المتأثر، معدل تكرارها، أثرها المالي أو التشغيلي، والحلول الحالية. التسليم: Problem Discovery Report يحدد أفضل 5 فرص تستحق البحث.",
      },

      {
        id: "practice-2",
        title: "Customer Interview Research",
        url: "https://www.ycombinator.com/library/6g-how-to-talk-to-users",
        note: "إجراء 15 إلى 20 مقابلة مع عملاء محتملين لفهم تجاربهم الفعلية، وليس سؤالهم إذا كانوا يحبون فكرتك. اسأل عن آخر مرة واجهوا فيها المشكلة، وكيف تعاملوا معها، وما تكلفته عليهم. التسليم: Interview Script + Interview Notes + Evidence Summary.",
      },

      {
        id: "practice-3",
        title: "Jobs-to-be-Done Analysis",
        url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
        note: "اختيار Customer Segment وتحليل Jobs-to-be-Done التي يحاول العميل إنجازها، والـ Pains التي تعوقه، والـ Gains التي يريد تحقيقها. التسليم: JTBD Analysis يوضح الوظائف العملية والعاطفية والاجتماعية وأهم فرص خلق القيمة.",
      },

      {
        id: "practice-4",
        title: "Ideal Customer Profile (ICP) Development",
        url: "https://www.hubspot.com/sales/ideal-customer-profile",
        note: "إنشاء Ideal Customer Profile لمشروع B2B أو Customer Persona لمشروع B2C. حدد الصناعة أو الفئة، حجم العميل، الدور الوظيفي، الميزانية، المشكلة، دوافع الشراء، الاعتراضات، ومكان الوصول إليه. التسليم: ICP Document + Buyer Persona.",
      },

      /* -------------------------------------------------------
       * IDEA VALIDATION & MARKET RESEARCH
       * التحقق من الفكرة ودراسة السوق
       * ----------------------------------------------------- */

      {
        id: "practice-5",
        title: "Business Idea Validation Report",
        url: "https://www.ycombinator.com/library",
        note: "اختيار فكرة مشروع واحدة وتحويلها إلى مجموعة فرضيات قابلة للاختبار: وجود المشكلة، تكرارها، استعداد العميل للدفع، سهولة الوصول إليه، وإمكانية تقديم حل أفضل. اختبر الفرضيات بأدلة من المقابلات والبيانات والسلوك الفعلي. التسليم: Idea Validation Report مع قرار Proceed أو Pivot أو Stop.",
      },

      {
        id: "practice-6",
        title: "Market Research & Competitor Analysis",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "تحليل السوق المستهدف وتحديد 5 إلى 10 منافسين مباشرين وغير مباشرين. قارن المنتجات، العملاء، الأسعار، المميزات، نقاط الضعف، قنوات التسويق، والمراجعات السلبية. التسليم: Market Research Report + Competitor Matrix + Market Opportunity.",
      },

      {
        id: "practice-7",
        title: "TAM, SAM & SOM Market Sizing",
        url: "https://www.strategyzer.com/library",
        note: "حساب Total Addressable Market وServiceable Available Market وServiceable Obtainable Market لمشروع محدد. استخدم Bottom-up Market Sizing اعتماداً على عدد العملاء المحتملين ومتوسط الإيراد المتوقع، ثم قارن النتائج بتقديرات Top-down. التسليم: Market Sizing Spreadsheet مع الافتراضات والمصادر.",
      },

      {
        id: "practice-8",
        title: "Demand Validation & Landing Page Test",
        url: "https://unbounce.com/landing-page-articles/",
        note: "إنشاء Landing Page تعرض المشكلة والحل المقترح والقيمة الأساسية، مع CTA واضح مثل Join Waitlist أو Request a Demo. توجيه زيارات من جمهور مستهدف وقياس Conversion Rate وجودة التسجيلات. التسليم: Landing Page + Experiment Plan + Validation Results.",
      },

      {
        id: "practice-9",
        title: "Pre-Selling & Willingness-to-Pay Experiment",
        url: "https://www.ycombinator.com/library",
        note: "اختبار استعداد العملاء للدفع قبل بناء المنتج بالكامل، باستخدام عرض تجريبي أو Pilot أو Pre-order مناسب لطبيعة المنتج، مع توضيح شروط البيع وعدم تقديم وعود غير قابلة للتنفيذ. التسليم: Offer Document + Sales Conversations + Evidence of Purchase Intent.",
      },

      /* -------------------------------------------------------
       * BUSINESS MODEL & STRATEGY
       * نموذج العمل والاستراتيجية
       * ----------------------------------------------------- */

      {
        id: "practice-10",
        title: "Business Model Canvas",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "تصميم Business Model Canvas لمشروعك باستخدام التسعة عناصر: Customer Segments وValue Propositions وChannels وCustomer Relationships وRevenue Streams وKey Resources وKey Activities وKey Partnerships وCost Structure. التسليم: Business Model Canvas مع توضيح الافتراضات التي لم يتم التحقق منها.",
      },

      {
        id: "practice-11",
        title: "Value Proposition & Positioning Strategy",
        url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
        note: "صياغة Value Proposition واضحة تربط مشكلة العميل بالنتيجة التي يقدمها المنتج. تحليل البدائل المتاحة وتحديد Differentiation وPositioning وReasons to Believe. التسليم: Value Proposition Canvas + Positioning Statement + Messaging Framework.",
      },

      {
        id: "practice-12",
        title: "Business Model Comparison",
        url: "https://www.strategyzer.com/library",
        note: "مقارنة 4 نماذج عمل مناسبة لفكرة المشروع، مثل SaaS Subscription وProductized Services وDigital Products وMarketplace. حلل الإيرادات والتكاليف والهوامش وقابلية التوسع والاعتماد على وقت المؤسس. التسليم: Business Model Comparison Matrix مع اختيار النموذج الأنسب وأسباب الاختيار.",
      },

      {
        id: "practice-13",
        title: "Lean Business Plan",
        url: "https://www.sba.gov/business-guide/plan-your-business/write-your-business-plan",
        note: "كتابة Business Plan عملية تتضمن Executive Summary وProblem وSolution وMarket Analysis وBusiness Model وMarketing Strategy وOperations وFinancial Projections وRisks. التسليم: Lean Business Plan يصلح لاتخاذ القرارات وليس مجرد مستند شكلي.",
      },

      {
        id: "practice-14",
        title: "Go-to-Market Strategy",
        url: "https://www.ycombinator.com/library",
        note: "تصميم Go-to-Market Strategy لإطلاق المشروع: تحديد ICP، الرسالة التسويقية، العرض، قنوات الوصول، طريقة البيع، Customer Journey، ميزانية الإطلاق، وأهداف أول 90 يوماً. التسليم: GTM Strategy + 90-Day Launch Plan.",
      },

      /* -------------------------------------------------------
       * PRODUCT DEVELOPMENT & MVP
       * بناء المنتج والنسخة الأولية
       * ----------------------------------------------------- */

      {
        id: "practice-15",
        title: "MVP Scope & Feature Prioritization",
        url: "https://www.atlassian.com/agile/product-management",
        note: "تحويل المشكلة إلى مجموعة Features، ثم تصنيفها إلى Must-have وShould-have وCould-have وWon't-have. استخدم MoSCoW أو RICE لتحديد الأولويات، مع ربط كل Feature بفرضية أو احتياج عميل. التسليم: MVP Scope Document + Prioritized Backlog.",
      },

      {
        id: "practice-16",
        title: "MVP Prototype & User Testing",
        url: "https://www.figma.com/resource-library/",
        note: "تصميم Prototype يوضح رحلة المستخدم الأساسية، ثم اختباره مع 5 إلى 8 مستخدمين من الشريحة المستهدفة. راقب قدرتهم على إتمام المهام، نقاط الارتباك، والأسئلة المتكررة. التسليم: Interactive Prototype + User Testing Report + Improvement Backlog.",
      },

      {
        id: "practice-17",
        title: "Build a Functional MVP",
        url: "https://supabase.com/docs",
        note: "بناء نسخة أولية قابلة للاستخدام من المنتج، باستخدام Stack مناسب لحجم المشروع. حدد Core User Journey، وأنشئ الوظائف الأساسية فقط، مع Authentication وData Storage عند الحاجة. التسليم: Working MVP + Technical Documentation + Known Limitations.",
      },

      {
        id: "practice-18",
        title: "Product Roadmap & Release Planning",
        url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
        note: "إعداد Product Roadmap لمدة 3 إلى 6 أشهر، مقسمة إلى Now وNext وLater أو مراحل Releases. اربط كل مرحلة بنتيجة تجارية أو مشكلة عميل، وحدد Dependencies ومخاطر التنفيذ ومؤشرات النجاح. التسليم: Product Roadmap + Release Plan.",
      },

      /* -------------------------------------------------------
       * PRICING & FINANCIAL MANAGEMENT
       * التسعير والإدارة المالية
       * ----------------------------------------------------- */

      {
        id: "practice-19",
        title: "Pricing Strategy & Packaging",
        url: "https://stripe.com/resources/more/how-to-price-a-product",
        note: "دراسة أسعار المنافسين وتحديد Value Metric المناسب للمنتج، ثم تصميم 3 Pricing Tiers مثل Basic وPro وBusiness. قارن Value-Based Pricing وCost-Based Pricing وCompetitor-Based Pricing، واختبر حساسية العملاء للسعر. التسليم: Pricing Research + Pricing Table + Pricing Rationale.",
      },

      {
        id: "practice-20",
        title: "Startup Financial Model",
        url: "https://www.sba.gov/business-guide/plan-your-business/fund-your-business",
        note: "إنشاء Financial Model لمدة 12 شهراً يشمل Revenue Forecast وOperating Expenses وMarketing Costs وSoftware Costs وGross Profit وNet Profit وCash Flow. أنشئ Base وOptimistic وPessimistic Scenarios. التسليم: Financial Forecast Spreadsheet + Assumptions Sheet.",
      },

      {
        id: "practice-21",
        title: "SaaS Unit Economics & Metrics",
        url: "https://stripe.com/resources/more/essential-saas-metrics",
        note: "حساب CAC وLTV وLTV:CAC Ratio وMRR وARR وChurn Rate وGross Margin وCAC Payback Period لمشروع SaaS افتراضي أو حقيقي. وضح معادلة كل مؤشر ومصدر بياناته، ثم حلل تأثير تغير السعر أو تكلفة اكتساب العميل أو معدل الاحتفاظ. التسليم: SaaS Metrics Spreadsheet + Performance Interpretation.",
      },

      {
        id: "practice-22",
        title: "Break-Even & Cash Flow Analysis",
        url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs",
        note: "حساب Startup Costs وFixed Costs وVariable Costs وContribution Margin وBreak-Even Point. أنشئ Cash Flow Forecast يوضح متى يحتاج المشروع إلى تمويل إضافي ومتى يستطيع تغطية مصروفاته من الإيرادات. التسليم: Break-Even Analysis + Monthly Cash Flow Sheet.",
      },

      /* -------------------------------------------------------
       * BRANDING, MARKETING & SALES
       * العلامة التجارية والتسويق والمبيعات
       * ----------------------------------------------------- */

      {
        id: "practice-23",
        title: "Founder-Led Branding & Messaging",
        url: "https://www.canva.com/learn/branding/",
        note: "إنشاء Brand Strategy لمشروع جديد تشمل Brand Purpose وAudience وPositioning وPersonality وTone of Voice وCore Messages. صمم Visual Direction مبدئياً يتضمن الألوان والخطوط واستخدام الشعار. التسليم: Brand Strategy Document + Messaging Guide + Mini Brand Kit.",
      },

      {
        id: "practice-24",
        title: "Customer Acquisition Strategy",
        url: "https://www.ycombinator.com/library/SF-how-to-get-your-first-10-customers",
        note: "اختيار 3 قنوات Acquisition مناسبة للعملاء المستهدفين، مثل SEO وContent Marketing وCommunities وCold Outreach وPartnerships أو Paid Ads. صمم تجربة صغيرة لكل قناة وحدد Cost وEffort وExpected Leads وConversion. التسليم: Customer Acquisition Plan + Channel Experiment Tracker.",
      },

      {
        id: "practice-25",
        title: "Sales Funnel & First 10 Customers",
        url: "https://www.hubspot.com/sales/sales-funnel",
        note: "بناء Sales Funnel من Lead Generation إلى Qualification ثم Discovery Call وProposal وClosing وOnboarding. جهز Outreach Messages وDiscovery Questions وSales Proposal وFollow-up Sequence. نفذ حملة للوصول إلى أول 10 عملاء محتملين مؤهلين، وسجل أسباب الفوز والخسارة. التسليم: Sales Pipeline + Sales Scripts + Conversion Report.",
      },

      {
        id: "practice-26",
        title: "Email Marketing & Customer Retention",
        url: "https://mailchimp.com/resources/email-marketing-field-guide/",
        note: "إنشاء Email Workflow يشمل Welcome Sequence وLead Nurturing وProduct Onboarding وCustomer Feedback وRe-engagement. حدد Trigger لكل رسالة، والشريحة المستهدفة، والهدف، والـ CTA، ومؤشرات الأداء. التسليم: Email Marketing Plan + Automation Workflow + Retention Campaign.",
      },

      /* -------------------------------------------------------
       * OPERATIONS, AUTOMATION & LEGAL BASICS
       * التشغيل والأتمتة والأساسيات القانونية
       * ----------------------------------------------------- */

      {
        id: "practice-27",
        title: "Solopreneur Operations & SOP Documentation",
        url: "https://www.notion.com/",
        note: "تصميم نظام تشغيل للمشروع يضم Customer Onboarding وSales Process وService Delivery وCustomer Support وInvoicing وProject Management. وثّق 5 عمليات متكررة في شكل SOPs تحتوي على Trigger وInputs وSteps وTools وExpected Output وQuality Checklist. التسليم: Operations Manual + SOP Library.",
      },

      {
        id: "practice-28",
        title: "AI & No-Code Business Automation",
        url: "https://docs.n8n.io/",
        note: "بناء 3 Workflows تقلل العمل اليدوي، مثل استقبال Lead ثم تسجيله في CRM وإرسال إشعار، أو استقبال طلب عميل ثم إنشاء Task، أو إعداد تقرير أسبوعي من مصادر بيانات متعددة. حدد Trigger وActions وData Flow وError Handling وHuman Approval عند الحاجة. التسليم: Automation Diagrams + Working Workflows + Time-Saved Estimate.",
      },

      {
        id: "practice-29",
        title: "Business Legal & Risk Checklist",
        url: "https://www.sba.gov/business-guide/launch-your-business",
        note: "إعداد Checklist بالمتطلبات القانونية والتشغيلية التي يجب مراجعتها قبل الإطلاق: الشكل القانوني، التسجيل، الضرائب، العقود، الملكية الفكرية، شروط الاستخدام، سياسة الخصوصية، حماية البيانات، والمدفوعات. حدد ما يحتاج إلى محاسب أو محامٍ محلي. التسليم: Legal & Risk Register. يجب مراجعة المتطلبات الفعلية وفق بلد تأسيس المشروع والأسواق التي يخدمها.",
      },

      /* -------------------------------------------------------
       * BUSINESS ANALYTICS & GROWTH
       * تحليل الأداء والنمو
       * ----------------------------------------------------- */

      {
        id: "practice-30",
        title: "Founder KPI Dashboard",
        url: "https://lookerstudio.google.com/",
        note: "إنشاء Dashboard لمتابعة أداء المشروع تشمل Revenue وMRR إن كان SaaS وLeads وConversion Rate وCAC وChurn وCustomer Retention وCash Flow وProduct Usage. اربط كل KPI بهدف أو قرار إداري، وحدد مصدر البيانات ودورية التحديث. التسليم: Founder KPI Dashboard + KPI Dictionary.",
      },

      {
        id: "practice-31",
        title: "Customer Feedback & Product Improvement",
        url: "https://www.intercom.com/blog/customer-feedback/",
        note: "جمع وتحليل Feedback من العملاء، وتصنيف المشكلات إلى Bugs وUsability Issues وFeature Requests وPricing Concerns. اربط الملاحظات بمعدل تكرارها وتأثيرها التجاري، ثم حدد أولويات التحسين. التسليم: Customer Feedback Repository + Product Improvement Backlog.",
      },

      {
        id: "practice-32",
        title: "Growth Experiments & Product-Market Fit Review",
        url: "https://www.ycombinator.com/library",
        note: "تصميم Growth Experiments لاختبار تحسين Acquisition وActivation وRetention وRevenue وReferral. لكل تجربة اكتب Hypothesis وTarget Segment وSuccess Metric وTest Method وResult وDecision. راجع دلائل Product-Market Fit دون الاعتماد على عدد التسجيلات وحده. التسليم: Growth Experiment Log + PMF Assessment.",
      },

      /* -------------------------------------------------------
       * COMPLETE VENTURE PORTFOLIO
       * مشروع تأسيس وتشغيل متكامل
       * ----------------------------------------------------- */

      {
        id: "practice-33",
        title: "Launch a Complete Solopreneur Business",
        url: "https://www.ycombinator.com/library",
        note: "تنفيذ مشروع متكامل من الصفر حتى الإطلاق التجريبي. اختر مشكلة حقيقية وشريحة عملاء محددة، أجرِ Customer Research، تحقق من الطلب، حلل المنافسين، صمم Business Model، حدد Pricing، ابنِ MVP، أنشئ Brand وLanding Page، جهز Sales Funnel، واحصل على أول عملاء تجريبيين. التسليم النهائي: Venture Portfolio يحتوي على Problem Research وValidation Report وBusiness Model Canvas وMarket Analysis وFinancial Model وMVP Demo وGTM Plan وSales Assets وKPI Dashboard و90-Day Roadmap.",
      },

      {
        id: "practice-34",
        title: "90-Day Solopreneur Business Execution",
        url: "https://www.notion.com/",
        note: "إدارة المشروع لمدة 90 يوماً باستخدام Weekly Goals وMilestones وFounder KPIs. قسم التنفيذ إلى Discovery وValidation وBuild وLaunch وImprove. سجل القرارات والتغييرات والتحديات والنتائج الفعلية أسبوعياً. التسليم: 90-Day Execution Tracker + Weekly Founder Reports + Final Business Review.",
      },

      {
        id: "practice-35",
        title: "Venture Strategy & Scaling Decision",
        url: "https://www.ycombinator.com/library",
        note: "تقييم المشروع بعد مرحلة التشغيل الأولى وتحديد مسار النمو: الاستمرار كـ Profitable Solopreneur Business، أو Productized Service، أو SaaS، أو بناء فريق صغير، أو التوسع عبر Partnerships. قارن الخيارات من حيث الإيرادات والهامش والتعقيد والاعتماد على المؤسس والمخاطر. التسليم: Scaling Strategy + 12-Month Strategic Roadmap + Founder Decision Memo.",
      },
    ],

    /* =======================================================
     * TROUBLESHOOTING
     * المشكلات والقرارات العملية
     * ======================================================= */

    troubleshooting: [
      /* -------------------------------------------------------
       * IDEA VALIDATION PROBLEMS
       * مشاكل اكتشاف المشكلات والتحقق من الأفكار
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-1",
        title: "Building a Solution Without a Real Customer Problem",
        url: "https://www.ycombinator.com/library",
        note: "التوقف عن تطوير الحل مؤقتاً والعودة إلى Customer Discovery. إجراء مقابلات مع العملاء لفهم المشكلة التي واجهوها فعلياً، وتكرارها، وتأثيرها، والحلول الحالية. لا تعتبر إعجاب الناس بالفكرة دليلاً على وجود طلب.",
      },

      {
        id: "troubleshooting-2",
        title: "Low Customer Interview Response Rate",
        url: "https://www.ycombinator.com/library/6g-how-to-talk-to-users",
        note: "مراجعة طريقة الوصول إلى العملاء، ومدى ملاءمة ICP، ورسالة التواصل، ووضوح سبب طلب المقابلة. جرّب الوصول عبر Communities وLinkedIn وReferrals، وقلل الأسئلة غير الضرورية.",
      },

      {
        id: "troubleshooting-3",
        title: "Customers Say They Like the Idea but Won't Pay",
        url: "https://www.strategyzer.com/library",
        note: "التمييز بين Positive Feedback وPurchase Intent. اسأل عن الميزانية والحلول التي يدفع العميل مقابلها حالياً، واختبر عرضاً تجارياً حقيقياً أو Pilot مدفوعاً. إذا لم يظهر استعداد للدفع، راجع المشكلة أو الشريحة أو القيمة المقترحة.",
      },

      {
        id: "troubleshooting-4",
        title: "Weak Market Demand",
        url: "https://trends.google.com/trends/",
        note: "التحقق من حجم الشريحة المستهدفة، وتكرار المشكلة، والاتجاهات التاريخية، ووجود بدائل مدفوعة. لا تعتمد على Search Volume وحده؛ اجمع بين المقابلات وبيانات السوق وسلوك الشراء وتجارب الطلب.",
      },

      {
        id: "troubleshooting-5",
        title: "Choosing the Wrong Target Customer",
        url: "https://www.hubspot.com/sales/ideal-customer-profile",
        note: "مراجعة ICP ومقارنة العملاء الذين يظهرون اهتماماً فعلياً بالمنتج مع الشريحة التي استهدفتها في البداية. حلل المشكلة والميزانية وسهولة الوصول ودورة الشراء، ثم ضيق أو غيّر الشريحة المستهدفة.",
      },

      /* -------------------------------------------------------
       * MARKET & COMPETITION PROBLEMS
       * مشاكل السوق والمنافسة
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-6",
        title: "Entering an Overcrowded Market Without Differentiation",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "تحليل المنافسين المباشرين والبدائل غير المباشرة، وتحديد ما الذي يجعل العميل يختارك بدلاً منهم. ابحث عن شريحة غير مخدومة أو مشكلة لا يحلها المنافسون جيداً أو تجربة أفضل أو تخصص أكثر وضوحاً.",
      },

      {
        id: "troubleshooting-7",
        title: "Unclear Value Proposition",
        url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
        note: "مراجعة الرسالة التسويقية وتحديد العميل والمشكلة والنتيجة التي يحصل عليها. استبدل العبارات العامة مثل أفضل وأسهل وأسرع بقيمة محددة قابلة للفهم والإثبات.",
      },

      {
        id: "troubleshooting-8",
        title: "Unrealistic TAM, SAM & SOM Estimates",
        url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
        note: "مراجعة افتراضات حجم السوق وعدم استخدام أرقام السوق العالمي باعتبارها فرصة متاحة للمشروع مباشرة. استخدم Bottom-up Analysis بناءً على عدد العملاء الممكن الوصول إليهم ومتوسط الإيراد المتوقع.",
      },

      {
        id: "troubleshooting-9",
        title: "Competitors Offer Similar Products at Lower Prices",
        url: "https://www.strategyzer.com/library",
        note: "عدم الدخول في حرب أسعار مباشرة قبل فهم أسباب اختلاف الأسعار. قارن القيمة والتكاليف والخدمة والجمهور المستهدف، وحدد إذا كان الحل هو تحسين العرض أو تغيير الشريحة أو تقليل تكلفة تقديم الخدمة.",
      },

      /* -------------------------------------------------------
       * BUSINESS MODEL & STRATEGY PROBLEMS
       * مشاكل نموذج العمل والاستراتيجية
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-10",
        title: "Unprofitable or Unsustainable Business Model",
        url: "https://www.strategyzer.com/library/the-business-model-canvas",
        note: "مراجعة Revenue Streams وCost Structure وCustomer Segments وKey Activities. احسب الإيراد المتوقع لكل عميل مقابل التكلفة الفعلية لخدمته، وحدد إذا كان النموذج يحتاج إلى تغيير أو تبسيط.",
      },

      {
        id: "troubleshooting-11",
        title: "Choosing the Wrong Revenue Model",
        url: "https://stripe.com/resources/more",
        note: "مقارنة Subscription وOne-Time Payment وUsage-Based Pricing وProductized Services وMarketplace Commission. اختر نموذجاً يتناسب مع تكرار القيمة التي يحصل عليها العميل وطريقة استخدامه وقدرته على الدفع.",
      },

      {
        id: "troubleshooting-12",
        title: "Trying to Serve Too Many Customer Segments",
        url: "https://www.ycombinator.com/library",
        note: "تقليل تشتت المنتج والتسويق عن طريق اختيار Beachhead Market واحدة كبداية. حدد الشريحة التي تعاني من المشكلة بصورة أقوى ويمكن الوصول إليها وبيع الحل لها بأقل تعقيد.",
      },

      {
        id: "troubleshooting-13",
        title: "Constantly Changing Business Ideas",
        url: "https://www.ycombinator.com/library",
        note: "إنشاء Decision Log يوضح الفرضيات والبيانات والنتائج التي أدت إلى تغيير الاتجاه. لا تنتقل إلى فكرة جديدة بسبب صعوبة التنفيذ المؤقتة؛ حدد مسبقاً معايير الاستمرار أو Pivot أو Stop.",
      },

      /* -------------------------------------------------------
       * MVP & PRODUCT DEVELOPMENT PROBLEMS
       * مشاكل بناء المنتج وتطويره
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-14",
        title: "Building Too Many Features Before Launch",
        url: "https://www.atlassian.com/agile/product-management",
        note: "مراجعة MVP Scope وحذف الوظائف التي لا تخدم Core User Journey. صنف Features حسب تأثيرها على حل المشكلة، وأطلق أصغر نسخة تسمح باختبار القيمة الأساسية مع مستخدمين حقيقيين.",
      },

      {
        id: "troubleshooting-15",
        title: "MVP Launch Delays",
        url: "https://www.atlassian.com/agile/project-management",
        note: "تحديد أسباب التأخير: Scope Creep أو Dependencies أو تقديرات غير واقعية أو نقص الموارد. تقسيم العمل إلى Tasks صغيرة، وتحديد Release Scope ثابت، وتأجيل التحسينات غير الضرورية.",
      },

      {
        id: "troubleshooting-16",
        title: "Users Sign Up but Don't Activate",
        url: "https://www.intercom.com/blog/product-onboarding/",
        note: "تحليل Activation Funnel وتحديد الخطوة التي يتوقف عندها المستخدم. مراجعة Onboarding وTime to Value ووضوح أول إجراء مطلوب، ثم اختبار تحسينات تقلل الاحتكاك حتى يصل المستخدم إلى القيمة الأساسية.",
      },

      {
        id: "troubleshooting-17",
        title: "Low Product Adoption",
        url: "https://www.intercom.com/blog/",
        note: "تحليل استخدام الوظائف الأساسية ومقارنة ما يتوقعه المستخدم بما يقدمه المنتج فعلياً. استخدم Product Analytics ومقابلات العملاء لاكتشاف الوظائف غير المفهومة أو غير المهمة أو التي يصعب الوصول إليها.",
      },

      {
        id: "troubleshooting-18",
        title: "High Customer Churn",
        url: "https://stripe.com/resources/more/essential-saas-metrics",
        note: "تقسيم Churn حسب Customer Segment وAcquisition Channel ومدة الاشتراك، ثم مراجعة أسباب الإلغاء من خلال مقابلات العملاء وUsage Data. حدد إذا كان السبب ضعف القيمة أو التسعير أو تجربة الاستخدام أو نقص الدعم.",
      },

      /* -------------------------------------------------------
       * PRICING & FINANCIAL PROBLEMS
       * مشاكل التسعير والماليات
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-19",
        title: "Pricing Too Low to Sustain the Business",
        url: "https://stripe.com/resources/more/how-to-price-a-product",
        note: "حساب التكلفة الكاملة لتقديم المنتج أو الخدمة، بما فيها الأدوات والوقت والدعم ورسوم الدفع والتشغيل. قارن السعر بالقيمة المقدمة وهامش الربح، واختبر رفع السعر أو إعادة تصميم الباقات.",
      },

      {
        id: "troubleshooting-20",
        title: "High Customer Acquisition Cost (CAC)",
        url: "https://stripe.com/resources/more/essential-saas-metrics",
        note: "حساب CAC لكل قناة بدلاً من الاعتماد على متوسط عام. راجع تكلفة الإعلانات والعمل والعمولات والتحويل بين مراحل Funnel، ثم أوقف القنوات غير المجدية واختبر تحسين الاستهداف والعرض والـ Conversion.",
      },

      {
        id: "troubleshooting-21",
        title: "Poor LTV:CAC Ratio",
        url: "https://stripe.com/resources/more/essential-saas-metrics",
        note: "تحليل العلاقة بين Lifetime Value وCustomer Acquisition Cost، مع التأكد من استخدام Gross Margin في حساب LTV عند ملاءمة النموذج. اختبر تحسين الاحتفاظ بالعملاء أو تقليل CAC أو زيادة الإيراد لكل عميل.",
      },

      {
        id: "troubleshooting-22",
        title: "Cash Flow Problems Despite Having Sales",
        url: "https://www.sba.gov/business-guide/manage-your-business/manage-your-finances",
        note: "مراجعة توقيت التحصيل والمدفوعات والمصروفات والالتزامات المتكررة. أنشئ Cash Flow Forecast أسبوعياً أو شهرياً، وحدد Cash Runway والالتزامات القادمة، ولا تعتبر الإيرادات المسجلة أموالاً متاحة بالضرورة.",
      },

      {
        id: "troubleshooting-23",
        title: "Business Not Reaching Break-Even",
        url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs",
        note: "إعادة حساب Fixed Costs وVariable Costs وContribution Margin وBreak-Even Point. اختبر سيناريوهات مختلفة للسعر وحجم المبيعات والتكاليف، وحدد التغيير الأكثر تأثيراً على الوصول إلى نقطة التعادل.",
      },

      /* -------------------------------------------------------
       * MARKETING & SALES PROBLEMS
       * مشاكل التسويق والمبيعات
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-24",
        title: "Website Traffic Without Qualified Leads",
        url: "https://analytics.google.com/",
        note: "تحليل مصادر الزيارات ومدى تطابقها مع ICP، ومراجعة الرسالة التسويقية وLanding Page وCTA. افصل بين Traffic وQualified Leads، وحدد القنوات التي تجلب عملاء محتملين مناسبين بالفعل.",
      },

      {
        id: "troubleshooting-25",
        title: "Leads Not Converting Into Paying Customers",
        url: "https://www.hubspot.com/sales/sales-funnel",
        note: "تحليل مراحل Sales Pipeline لمعرفة مكان فقد العملاء. راجع Qualification وDiscovery Calls وProposal وFollow-up والاعتراضات، واختبر تحسين العرض والرسائل وطريقة البيع.",
      },

      {
        id: "troubleshooting-26",
        title: "High Landing Page Traffic but Low Conversion",
        url: "https://unbounce.com/landing-page-articles/",
        note: "مراجعة Message Match بين الإعلان والصفحة، ووضوح Value Proposition وCTA والثقة وسهولة إكمال النموذج. استخدم Analytics وSession Recordings واختبارات A/B عندما يتوفر حجم زيارات كافٍ.",
      },

      {
        id: "troubleshooting-27",
        title: "Overdependence on One Acquisition Channel",
        url: "https://www.ycombinator.com/library",
        note: "تحليل مخاطر الاعتماد على قناة واحدة مثل Paid Ads أو SEO أو منصة اجتماعية. اختبر قنوات بديلة تناسب العميل، وأنشئ توزيعاً تدريجياً لمصادر العملاء مع قياس تكلفة وجودة كل قناة.",
      },

      /* -------------------------------------------------------
       * OPERATIONS & AUTOMATION PROBLEMS
       * مشاكل التشغيل والأتمتة
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-28",
        title: "Founder Overloaded with Repetitive Tasks",
        url: "https://docs.n8n.io/",
        note: "تسجيل المهام المتكررة وتصنيفها حسب التكرار والوقت والأثر. وثّق العملية أولاً في SOP، ثم حدد ما يمكن إلغاؤه أو تفويضه أو أتمتته باستخدام No-Code وAI Workflows، مع إبقاء Human Review للقرارات الحساسة.",
      },

      {
        id: "troubleshooting-29",
        title: "Automation Workflow Failures",
        url: "https://docs.n8n.io/hosting/logging-monitoring/monitoring/",
        note: "فحص Execution Logs وTriggers وCredentials وAPI Limits وData Mapping. أضف Error Handling وRetry Logic وNotifications وDuplicate Prevention، واختبر حالات الفشل قبل الاعتماد على الـ Workflow في تشغيل العمل.",
      },

      {
        id: "troubleshooting-30",
        title: "Poor Time Management & Founder Burnout Risk",
        url: "https://www.notion.com/",
        note: "مراجعة توزيع وقت المؤسس بين Product وSales وMarketing وOperations. حدد أهم 3 أولويات أسبوعية، وأوقف الأنشطة منخفضة التأثير، واستخدم Time Blocking وDelegation وAutomation دون إهمال الراحة والاستدامة.",
      },

      /* -------------------------------------------------------
       * LEGAL, RISK & BUSINESS CONTINUITY
       * المخاطر والاستمرارية
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-31",
        title: "Unclear Contracts, Ownership or Business Responsibilities",
        url: "https://www.sba.gov/business-guide/launch-your-business",
        note: "مراجعة الاتفاقيات مع العملاء والموردين والشركاء، وتحديد نطاق العمل والدفع والملكية الفكرية والسرية والمسؤوليات وآلية إنهاء التعاقد. لا تستخدم نموذج عقد دون تكييفه مع القانون المحلي ومراجعته عند الحاجة.",
      },

      {
        id: "troubleshooting-32",
        title: "Privacy, Data Protection & Security Gaps",
        url: "https://www.ftc.gov/business-guidance/privacy-security",
        note: "حصر البيانات الشخصية التي يجمعها المشروع، وأسباب جمعها، ومكان تخزينها، والأطراف التي تصل إليها. راجع صلاحيات الوصول والنسخ الاحتياطي وسياسة الخصوصية ومدة الاحتفاظ بالبيانات، وحدد الالتزامات القانونية وفق الأسواق المستهدفة.",
      },

      /* -------------------------------------------------------
       * EGYPTIAN MARKET & LOCAL OPERATIONS
       * تحديات السوق المصري
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-33",
        title: "Pricing Does Not Match the Egyptian Market",
        url: "https://www.capmas.gov.eg/",
        note: "مراجعة القدرة الشرائية للشريحة المستهدفة والأسعار المحلية وتكلفة التشغيل وسعر الصرف عند وجود أدوات أو خدمات بالدولار. اختبر باقات وأسعاراً مختلفة مع عملاء حقيقيين، ولا تعتمد على تحويل سعر المنافس الأجنبي إلى الجنيه فقط.",
      },

      {
        id: "troubleshooting-34",
        title: "Payment Collection & Checkout Friction",
        url: "https://stripe.com/payments",
        note: "تحليل طرق الدفع المتاحة فعلياً للشريحة والسوق المستهدف، ومراجعة فشل المعاملات ورسوم الدفع ووضوح خطوات Checkout. اختبر أكثر من وسيلة دفع مناسبة، وتحقق من دعم مزود الخدمة لبلد تأسيس المشروع والعملات المطلوبة قبل الاعتماد عليه.",
      },

      {
        id: "troubleshooting-35",
        title: "Unclear Egyptian Business Registration & Tax Obligations",
        url: "https://www.eta.gov.eg/",
        note: "تحديد الشكل القانوني المناسب وطبيعة النشاط ومتطلبات التسجيل والفواتير والضرائب والتزامات النشاط الإلكتروني. اجمع قائمة بالمتطلبات من الجهات الرسمية واستعن بمحاسب أو مستشار قانوني مصري لتأكيد ما ينطبق على حالتك.",
      },

      /* -------------------------------------------------------
       * COMPLETE BUSINESS DIAGNOSTICS
       * التشخيص الاستراتيجي الشامل
       * ----------------------------------------------------- */

      {
        id: "troubleshooting-36",
        title: "Business Growth Has Stalled",
        url: "https://www.ycombinator.com/library",
        note: "تشخيص النمو عبر Acquisition وActivation وRetention وRevenue وReferral. حدد المرحلة التي تعطل النمو باستخدام بيانات Funnel وCohort Analysis، ثم صمم تجربة واحدة ذات أولوية بدلاً من تغيير كل شيء في وقت واحد.",
      },

      {
        id: "troubleshooting-37",
        title: "No Clear Product-Market Fit Evidence",
        url: "https://review.firstround.com/",
        note: "مراجعة مؤشرات الاستخدام المتكرر والاحتفاظ بالعملاء والاستعداد للدفع والإحالات العضوية. اجمع أدلة نوعية وكمية من العملاء، ولا تعتبر عدد التسجيلات أو ردود الفعل الإيجابية وحدها دليلاً كافياً على Product-Market Fit.",
      },

      {
        id: "troubleshooting-38",
        title: "Scaling Too Early",
        url: "https://www.ycombinator.com/library",
        note: "تقييم ما إذا كانت عملية البيع والتسليم والاحتفاظ قابلة للتكرار قبل زيادة الإنفاق أو التوظيف. راجع Unit Economics وCustomer Retention وOperational Capacity، وحدد الاختناقات التي يجب حلها قبل التوسع.",
      },

      {
        id: "troubleshooting-39",
        title: "Business Performance Data Is Inconsistent",
        url: "https://support.google.com/analytics/",
        note: "مراجعة تعريفات المؤشرات ومصادر البيانات وطرق تسجيل الإيرادات والتحويلات. أنشئ KPI Dictionary موحداً، وحدد Source of Truth لكل مؤشر، وافحص اختلاف التوقيت والعملات والـ Attribution قبل اتخاذ القرارات.",
      },

      {
        id: "troubleshooting-40",
        title: "Deciding Whether to Pivot, Persist or Shut Down",
        url: "https://www.ycombinator.com/library",
        note: "إعداد Decision Memo يوضح الفرضيات الأساسية والنتائج الفعلية والموارد المتبقية وتكلفة الاستمرار والفرص البديلة. حدد معايير واضحة للاستمرار أو Pivot أو إيقاف المشروع، واعتمد على الأدلة والقدرة المالية وليس التعلق بالفكرة.",
      },
    ],

    /* =======================================================
     * DAYS
     * يوم العمل الواقعي
     * ======================================================= */

    days: {
      /* =======================================================
       * JUNIOR FOUNDER / EARLY-STAGE SOL0PRENEUR
       * المهام التأسيسية للمؤسس في بداية المشروع
       * ===================================================== */

      junior: [
        {
          id: "junior-day-1",
          title: "يوم اكتشاف فكرة المشروع والمشكلة",
          url: "https://www.ycombinator.com/library",
          note: "اختيار مجال أو سوق، وتجميع 10 مشكلات حقيقية يواجهها العملاء. تحليل تكرار المشكلة وتأثيرها والحلول الحالية، ثم اختيار 3 مشكلات تستحق البحث. التسليم: Problem Discovery Sheet + Opportunity List.",
        },
        {
          id: "junior-day-2",
          title: "يوم مقابلات العملاء",
          url: "https://www.ycombinator.com/library/6g-how-to-talk-to-users",
          note: "إعداد Interview Script وإجراء مقابلات مع 5 إلى 8 عملاء محتملين. التركيز على تجاربهم السابقة وسلوكهم الحالي والمبالغ التي يدفعونها لحل المشكلة. التسليم: Customer Interview Notes + Insights Report.",
        },
        {
          id: "junior-day-3",
          title: "يوم دراسة السوق والمنافسين",
          url: "https://www.sba.gov/business-guide/plan-your-business/market-research-competitive-analysis",
          note: "تحليل 5 منافسين وبدائلهم، ومقارنة الأسعار والجمهور والقيمة المقدمة والميزات ونقاط الضعف. التسليم: Competitor Analysis Matrix + Market Research Summary.",
        },
        {
          id: "junior-day-4",
          title: "يوم تحديد العميل المثالي",
          url: "https://www.hubspot.com/sales/ideal-customer-profile",
          note: "تحديد ICP أو Buyer Persona، مع توضيح المشكلة والميزانية ودوافع الشراء والاعتراضات وقنوات الوصول. التسليم: ICP Document + Customer Persona.",
        },
        {
          id: "junior-day-5",
          title: "يوم التحقق من الفكرة",
          url: "https://www.strategyzer.com/library",
          note: "تحويل الفكرة إلى Hypotheses واختبار وجود المشكلة واستعداد العملاء للدفع. تصميم تجربة بسيطة مثل Landing Page أو Waitlist أو عرض Pilot. التسليم: Idea Validation Report + Experiment Results.",
        },
        {
          id: "junior-day-6",
          title: "يوم تصميم نموذج العمل",
          url: "https://www.strategyzer.com/library/the-business-model-canvas",
          note: "إنشاء Business Model Canvas وتحديد شرائح العملاء والقيمة والقنوات والعلاقات والإيرادات والموارد والأنشطة والتكاليف والشركاء. التسليم: Business Model Canvas + Assumptions List.",
        },
        {
          id: "junior-day-7",
          title: "يوم بناء العرض والتسعير",
          url: "https://stripe.com/resources/more/how-to-price-a-product",
          note: "صياغة Value Proposition وتصميم عرض تجاري واضح. مقارنة أسعار المنافسين وحساب تكلفة تقديم الحل، ثم اقتراح Pricing Structure مناسب. التسليم: Offer Document + Pricing Sheet.",
        },
        {
          id: "junior-day-8",
          title: "يوم تخطيط وبناء MVP",
          url: "https://www.atlassian.com/agile/product-management",
          note: "تحديد Core Features التي تحل المشكلة الأساسية، واستبعاد الوظائف غير الضرورية. إنشاء Product Backlog وPrototype أو نسخة أولية قابلة للاختبار. التسليم: MVP Scope + Prototype + Initial Roadmap.",
        },
        {
          id: "junior-day-9",
          title: "يوم إطلاق أول حملة لاكتساب العملاء",
          url: "https://www.ycombinator.com/library/SF-how-to-get-your-first-10-customers",
          note: "اختيار قناة واحدة للوصول إلى العملاء، وإعداد Outreach Messages أو Landing Page أو محتوى تعريفي. تنفيذ تجربة للحصول على أول Leads ومتابعة ردود العملاء. التسليم: Customer Acquisition Tracker + Lead List.",
        },
        {
          id: "junior-day-10",
          title: "يوم مراجعة أداء المشروع",
          url: "https://lookerstudio.google.com/",
          note: "مراجعة العملاء المحتملين والمبيعات والتكاليف وملاحظات المستخدمين ومراحل تنفيذ المنتج. تحديد ما تحقق وما تعطل وأهم 3 قرارات للأسبوع التالي. التسليم: Weekly Founder Report + Next Week Priorities.",
        },
      ],

      /* =======================================================
       * SENIOR FOUNDER / STRATEGIC SOL0PRENEUR
       * القرارات الاستراتيجية وإدارة المشروع
       * ===================================================== */

      senior: [
        {
          id: "senior-day-1",
          title: "يوم مراجعة استراتيجية المشروع",
          url: "https://www.strategyzer.com/library",
          note: "مراجعة Vision وBusiness Model وMarket Positioning وأهداف النمو. تقييم مدى توافق المنتج مع احتياجات السوق والموارد المتاحة، وتحديد القرارات الاستراتيجية التي تتطلب تدخلاً من المؤسس. التسليم: Strategic Review + Decision Memo.",
        },
        {
          id: "senior-day-2",
          title: "يوم مراجعة Product-Market Fit",
          url: "https://review.firstround.com/",
          note: "تحليل Retention وUsage وCustomer Feedback وWillingness to Pay وReferral Signals. تحديد مدى وجود طلب متكرر على المنتج، والفجوات التي تمنع الوصول إلى Product-Market Fit. التسليم: PMF Assessment + Product Priorities.",
        },
        {
          id: "senior-day-3",
          title: "يوم تطوير Go-to-Market Strategy",
          url: "https://www.ycombinator.com/library",
          note: "مراجعة ICP وPositioning وPricing وAcquisition Channels وSales Process. تحديد خطة الإطلاق والتوزيع والميزانية وأهداف أول 90 يوماً. التسليم: GTM Strategy + 90-Day Launch Roadmap.",
        },
        {
          id: "senior-day-4",
          title: "يوم مراجعة الإيرادات وUnit Economics",
          url: "https://stripe.com/resources/more/essential-saas-metrics",
          note: "تحليل Revenue وGross Margin وCAC وLTV وChurn وMRR وCash Flow وفق نموذج العمل. تحديد مصادر الخسارة والفرص لتحسين الربحية والاحتفاظ بالعملاء. التسليم: Unit Economics Report + Financial Decisions.",
        },
        {
          id: "senior-day-5",
          title: "يوم إدارة الميزانية والموارد",
          url: "https://www.sba.gov/business-guide/plan-your-business/calculate-your-startup-costs",
          note: "مراجعة المصروفات والاشتراكات والأدوات وتكلفة التشغيل والوقت المتاح. تحديد ما يجب الاستمرار فيه أو إلغاؤه أو تفويضه، وتحديث Cash Flow Forecast. التسليم: Budget Review + Resource Allocation Plan.",
        },
        {
          id: "senior-day-6",
          title: "يوم تطوير المنتج والـ Roadmap",
          url: "https://www.atlassian.com/agile/product-management/product-roadmaps",
          note: "مراجعة Product Backlog وCustomer Feedback وTechnical Debt والفرص التجارية. ترتيب الأولويات حسب الأثر والقيمة والتكلفة والمخاطر، وتحديد Releases القادمة. التسليم: Product Roadmap + Prioritization Decisions.",
        },
        {
          id: "senior-day-7",
          title: "يوم تحسين Acquisition & Sales",
          url: "https://www.hubspot.com/sales/sales-funnel",
          note: "تحليل أداء قنوات اكتساب العملاء ومراحل Sales Funnel ومعدلات التحويل والاعتراضات. تحديد القنوات الأعلى جودة وتحسين الرسائل والعروض والمتابعة. التسليم: Sales Performance Report + Acquisition Experiments.",
        },
        {
          id: "senior-day-8",
          title: "يوم تطوير Operations & SOPs",
          url: "https://www.notion.com/",
          note: "مراجعة العمليات المتكررة في المبيعات والتسليم والدعم والفواتير وإدارة العملاء. تحديد الاختناقات وبناء SOPs قابلة للتكرار، مع اختيار العمليات المناسبة للأتمتة أو التفويض. التسليم: Operations Manual + SOP Improvement Plan.",
        },
        {
          id: "senior-day-9",
          title: "يوم مراجعة المخاطر والامتثال",
          url: "https://www.sba.gov/business-guide/launch-your-business",
          note: "مراجعة المخاطر المالية والتشغيلية والتقنية والقانونية. متابعة العقود والخصوصية والملكية الفكرية والتزامات الضرائب والتسجيل وفق بلد تأسيس المشروع والأسواق المستهدفة. التسليم: Risk Register + Compliance Action Plan.",
        },
        {
          id: "senior-day-10",
          title: "يوم إدارة AI & Automation Strategy",
          url: "https://docs.n8n.io/",
          note: "مراجعة العمليات التي يمكن تحسينها بالـ AI وAutomation، وتقييم التكلفة والموثوقية والمخاطر والوقت الموفر. تحديد Human Approval Points ومراقبة جودة المخرجات. التسليم: AI Automation Roadmap + ROI Assessment.",
        },
        {
          id: "senior-day-11",
          title: "يوم تطوير فرص النمو والشراكات",
          url: "https://www.ycombinator.com/library",
          note: "دراسة Partnerships وDistribution Opportunities وNew Markets وUpselling وCross-selling. تقييم كل فرصة من حيث حجم التأثير والتكلفة والاعتماديات والمخاطر. التسليم: Growth Opportunities Matrix + Partnership Pipeline.",
        },
        {
          id: "senior-day-12",
          title: "يوم التقرير الاستراتيجي للمؤسس",
          url: "https://lookerstudio.google.com/",
          note: "إعداد Executive Review يجمع مؤشرات النمو والإيرادات والتكاليف والمنتج والعملاء والتشغيل. مقارنة النتائج بالأهداف وتحديد القرارات والموارد المطلوبة للمرحلة القادمة. التسليم: Monthly Founder Report + Strategic Action Plan.",
        },
      ],

      /* =======================================================
       * AI-ASSISTED FOUNDER WORK
       * استخدام الذكاء الاصطناعي في مهام المؤسس
       * ===================================================== */

      aiAssisted: {
        research: {
          title: "AI-Assisted Venture Research",
          description:
            "استخدام AI في اكتشاف المشكلات وتحليل العملاء والأسواق والمنافسين والتحقق من فرص المشاريع، مع الرجوع إلى المصادر والبيانات الأصلية قبل اعتماد الاستنتاجات.",
          days: [
            {
              id: "ai-research-1",
              title: "اكتشاف Business Opportunities",
              url: "https://www.perplexity.ai/",
              note: "استخدام AI للبحث عن مشكلات متكررة في قطاعات مختلفة، وجمع الأدلة والمصادر والتقارير التي تساعد في اكتشاف فرص تجارية محتملة.",
            },
            {
              id: "ai-research-2",
              title: "تحليل Customer Interview Insights",
              url: "https://chatgpt.com/",
              note: "إدخال ملاحظات مقابلات العملاء بعد إزالة البيانات الشخصية، وتصنيف الإجابات إلى Problems وPains وCurrent Solutions وBuying Signals وObjections.",
            },
            {
              id: "ai-research-3",
              title: "بناء Ideal Customer Profile",
              url: "https://chatgpt.com/",
              note: "تحليل نتائج المقابلات وبيانات العملاء لإنشاء ICP أولي يتضمن خصائص العميل واحتياجاته وسلوكه الشرائي والميزانية المتوقعة.",
            },
            {
              id: "ai-research-4",
              title: "Competitor & Market Intelligence",
              url: "https://www.perplexity.ai/",
              note: "جمع معلومات عن المنافسين والأسعار والعروض والتموضع التجاري والتغيرات في السوق، مع توثيق المصادر وتاريخ المعلومات.",
            },
            {
              id: "ai-research-5",
              title: "TAM, SAM & SOM Research",
              url: "https://chatgpt.com/",
              note: "استخدام AI لتنظيم بيانات السوق وبناء سيناريوهات Bottom-up Market Sizing، مع توثيق الافتراضات والتحقق من الأرقام من مصادر موثوقة.",
            },
            {
              id: "ai-research-6",
              title: "Business Idea Validation Analysis",
              url: "https://www.strategyzer.com/library",
              note: "مقارنة فرضيات المشروع بالأدلة التي تم جمعها، وتصنيفها إلى Validated وInvalidated وUnverified، واقتراح التجربة التالية.",
            },
          ],
        },

        strategy: {
          title: "AI-Assisted Business Strategy",
          description:
            "استخدام AI لتحويل معلومات السوق والعملاء إلى قرارات وخطط عمل قابلة للمراجعة والتنفيذ.",
          days: [
            {
              id: "ai-strategy-1",
              title: "إنشاء Business Model Canvas",
              url: "https://chatgpt.com/",
              note: "تحويل نتائج البحث إلى مسودة Business Model Canvas تشمل العملاء والقيمة والقنوات والإيرادات والتكاليف والأنشطة والموارد والشركاء.",
            },
            {
              id: "ai-strategy-2",
              title: "تطوير Value Proposition",
              url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
              note: "تحليل Customer Jobs وPains وGains وصياغة Value Proposition تربط المشكلة بالنتيجة المتوقعة والميزة التنافسية.",
            },
            {
              id: "ai-strategy-3",
              title: "إنشاء Go-to-Market Plan",
              url: "https://chatgpt.com/",
              note: "إعداد مسودة GTM تتضمن ICP وPositioning وPricing وChannels وSales Process وLaunch Activities ومؤشرات النجاح.",
            },
            {
              id: "ai-strategy-4",
              title: "تخطيط Product Roadmap",
              url: "https://www.notion.com/",
              note: "تنظيم Feature Requests وCustomer Feedback وBusiness Goals في Roadmap أولية، مع ترتيب الأولويات وفق الأثر والجهد والمخاطر.",
            },
            {
              id: "ai-strategy-5",
              title: "تحليل Business Risks",
              url: "https://chatgpt.com/",
              note: "إنشاء Risk Register أولي يغطي Market وFinancial وProduct وOperational وLegal Risks، وتحديد احتمالية كل خطر وتأثيره وخطة التعامل معه.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Product & Business Production",
          description:
            "استخدام أدوات AI في بناء المنتجات والمواد التجارية والأنظمة التشغيلية التي يحتاجها المشروع.",
          days: [
            {
              id: "ai-production-1",
              title: "إنشاء Landing Page للمشروع",
              url: "https://lovable.dev/",
              note: "إنشاء صفحة تعرض المشكلة والحل والقيمة والباقات وCTA، ثم مراجعة الرسائل وتجربة المستخدم وربط الصفحة بأداة قياس التحويلات.",
            },
            {
              id: "ai-production-2",
              title: "تصميم MVP Prototype",
              url: "https://www.figma.com/",
              note: "استخدام AI للمساعدة في تصميم واجهات أولية وUser Flows، ثم اختبار Prototype مع مستخدمين حقيقيين قبل بناء المنتج.",
            },
            {
              id: "ai-production-3",
              title: "بناء Functional MVP",
              url: "https://replit.com/",
              note: "تطوير نسخة أولية باستخدام AI Coding Assistance، مع مراجعة الكود والأمان والاختبارات وتجربة المستخدم قبل إطلاقها.",
            },
            {
              id: "ai-production-4",
              title: "إنشاء Sales & Marketing Assets",
              url: "https://www.canva.com/",
              note: "إنتاج مسودات العروض التجارية والإعلانات والمواد البصرية والعروض التقديمية، مع مراجعة توافقها مع Brand Identity والرسائل المعتمدة.",
            },
            {
              id: "ai-production-5",
              title: "إنشاء SOP Library",
              url: "https://www.notion.com/",
              note: "تحويل العمليات المتكررة إلى SOPs تحتوي على Purpose وTrigger وInputs وSteps وTools وExpected Output وQuality Checklist.",
            },
            {
              id: "ai-production-6",
              title: "إعداد Founder Financial Model",
              url: "https://chatgpt.com/",
              note: "استخدام AI للمساعدة في تنظيم Revenue Forecast وCost Structure وCash Flow وBreak-Even Scenarios، مع التحقق من المعادلات والافتراضات.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Business Automation",
          description:
            "بناء Workflows تربط أدوات المشروع وتقلل الأعمال المتكررة، مع مراقبة الأخطاء وحماية البيانات والإبقاء على الموافقات البشرية عند الحاجة.",
          days: [
            {
              id: "ai-automation-1",
              title: "أتمتة Lead Capture & CRM",
              url: "https://docs.n8n.io/",
              note: "بناء Workflow يستقبل بيانات العملاء من نموذج الموقع، ويسجلها في CRM، ويصنف مصدر العميل، ويرسل إشعاراً للمؤسس.",
            },
            {
              id: "ai-automation-2",
              title: "أتمتة Customer Onboarding",
              url: "https://zapier.com/",
              note: "ربط تسجيل العميل برسائل الترحيب وإنشاء حسابه أو ملفه ومهام الإعداد، مع التحقق من اكتمال كل خطوة.",
            },
            {
              id: "ai-automation-3",
              title: "أتمتة Invoice & Payment Follow-up",
              url: "https://www.make.com/",
              note: "إنشاء Workflow لمتابعة حالة الفواتير والمدفوعات وإرسال التذكيرات المناسبة وفق قواعد واضحة، دون تنفيذ عمليات مالية حساسة دون موافقة.",
            },
            {
              id: "ai-automation-4",
              title: "أتمتة Customer Support Triage",
              url: "https://docs.n8n.io/",
              note: "تصنيف رسائل العملاء إلى Billing وTechnical Support وSales وGeneral Questions، وتوجيه الحالات الحساسة أو غير الواضحة إلى مراجعة بشرية.",
            },
            {
              id: "ai-automation-5",
              title: "أتمتة Weekly Business Reporting",
              url: "https://lookerstudio.google.com/",
              note: "جمع البيانات المتاحة من مصادر المشروع وإعداد تقرير أسبوعي يوضح الإيرادات والعملاء والمهام والمبيعات ومؤشرات الأداء.",
            },
            {
              id: "ai-automation-6",
              title: "أتمتة Founder Task Management",
              url: "https://n8n.io/",
              note: "تحويل الأحداث والطلبات إلى Tasks، وتحديد الأولوية والمسؤول وتاريخ الاستحقاق، وإرسال التنبيهات عند وجود مهام متأخرة.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Venture Building",
          description:
            "استخدام AI App Builders لبناء أدوات داخلية أو منتجات أولية أو Micro-SaaS، بدءاً من تحديد المتطلبات وحتى اختبار النسخة الأولية.",
          days: [
            {
              id: "ai-app-1",
              title: "بناء Business Idea Validation Tool",
              url: "https://lovable.dev/",
              note: "بناء تطبيق يسجل الأفكار والفرضيات ومقابلات العملاء ونتائج التجارب، ويعرض حالة التحقق من كل فرضية.",
            },
            {
              id: "ai-app-2",
              title: "بناء Market Research Dashboard",
              url: "https://replit.com/",
              note: "إنشاء Dashboard لتنظيم المنافسين والأسعار وشرائح العملاء ومصادر البحث والفرص السوقية، مع تسجيل مصدر كل معلومة.",
            },
            {
              id: "ai-app-3",
              title: "بناء SaaS Pricing Calculator",
              url: "https://bolt.new/",
              note: "إنشاء أداة تحسب الإيرادات المتوقعة والباقات والتكاليف وهوامش الربح وBreak-Even وفق مدخلات المستخدم.",
            },
            {
              id: "ai-app-4",
              title: "بناء Founder KPI Dashboard",
              url: "https://lovable.dev/",
              note: "إنشاء لوحة تعرض MRR وARR وCAC وLTV وChurn وCash Flow وLeads وConversion Rate وفق البيانات المتاحة.",
            },
            {
              id: "ai-app-5",
              title: "بناء Customer Feedback Analyzer",
              url: "https://replit.com/",
              note: "إنشاء أداة تستقبل ملاحظات العملاء وتصنفها إلى Bugs وFeature Requests وComplaints وSuggestions، وتعرض الموضوعات المتكررة.",
            },
            {
              id: "ai-app-6",
              title: "بناء Micro-SaaS MVP",
              url: "https://supabase.com/docs",
              note: "تطوير منتج صغير يعالج مشكلة محددة، باستخدام Frontend وBackend وDatabase وAuthentication عند الحاجة، مع تجهيز اختبارات وإطلاق تجريبي.",
            },
          ],
        },
      },

      /* =======================================================
       * AI AGENT SYSTEMS
       * الوكلاء الأذكياء وإدارة المشروع
       * ===================================================== */

      aiAgent: {
        singleAgent: {
          title: "Venture Solopreneur AI Agent",
          description:
            "وكيل AI يساعد المؤسس في البحث والتخطيط والتحليل ومتابعة العمليات، ويعمل على مهام محددة باستخدام مصادر وأدوات متصلة به، مع اعتماد القرارات التجارية والمالية والقانونية من المؤسس.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "Market Research Agent",
              url: "https://www.perplexity.ai/",
              note: "يجمع معلومات السوق والعملاء والمنافسين والاتجاهات، ويجهز تقريراً يحتوي على الأدلة والمصادر والفرص والأسئلة التي تحتاج إلى تحقق.",
            },
            {
              id: "ai-agent-single-2",
              title: "Customer Research Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحلل مقابلات العملاء والملاحظات ويستخرج المشكلات والاحتياجات والاعتراضات وأنماط الشراء، دون اختلاق معلومات غير موجودة في البيانات.",
            },
            {
              id: "ai-agent-single-3",
              title: "Business Model Agent",
              url: "https://platform.openai.com/docs/",
              note: "يحول نتائج البحث إلى Business Model Canvas ويحدد الافتراضات والمخاطر والفرص التي يجب اختبارها.",
            },
            {
              id: "ai-agent-single-4",
              title: "Product Planning Agent",
              url: "https://www.atlassian.com/agile/product-management",
              note: "ينظم متطلبات المنتج وFeature Requests ويقترح MVP Scope وProduct Backlog وRoadmap أولية.",
            },
            {
              id: "ai-agent-single-5",
              title: "Financial Analysis Agent",
              url: "https://stripe.com/resources/more/essential-saas-metrics",
              note: "يحلل البيانات المالية ويحسب المؤشرات المتاحة مثل MRR وCAC وLTV وGross Margin وCash Flow، ويشير إلى الافتراضات أو البيانات الناقصة.",
            },
            {
              id: "ai-agent-single-6",
              title: "Sales & Lead Management Agent",
              url: "https://www.hubspot.com/",
              note: "يساعد في تنظيم Leads وتصنيفها حسب ICP ومتابعة مراحل Sales Pipeline وتجهيز مسودات رسائل التواصل والمتابعة.",
            },
            {
              id: "ai-agent-single-7",
              title: "Operations Agent",
              url: "https://n8n.io/",
              note: "يتابع المهام والعمليات المتكررة ويحدد الاختناقات ويقترح Automation Opportunities ويجهز تقارير التشغيل.",
            },
            {
              id: "ai-agent-single-8",
              title: "Founder Reporting Agent",
              url: "https://lookerstudio.google.com/",
              note: "يجمع مؤشرات المشروع من المصادر المتصلة ويجهز Founder Report يتضمن النتائج والتغيرات والمخاطر والقرارات التي تحتاج إلى مراجعة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Venture Operating System",
          description:
            "نظام من Agents متخصصة تتعاون في البحث والتحقق والتخطيط وبناء المنتج والتسويق والمبيعات والماليات والتشغيل. كل Agent له مسؤولية ومدخلات ومخرجات واضحة، ويقوم Founder Supervisor بمراجعة النتائج واعتماد القرارات المهمة.",

          agents: {
            researchAgent: {
              title: "Market Research Agent",
              description:
                "مسؤول عن جمع وتحليل معلومات السوق والعملاء والمنافسين والفرص.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "Market Opportunity Research",
                  url: "https://www.perplexity.ai/",
                  note: "يبحث عن مشكلات السوق والاتجاهات والتغيرات التي قد تخلق فرصاً لمشاريع جديدة، مع توثيق المصادر.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "Competitor Intelligence",
                  url: "https://www.semrush.com/",
                  note: "يجمع معلومات المنافسين والمنتجات والأسعار وقنوات التسويق والتموضع التجاري ويجهز Competitor Matrix.",
                },
                {
                  id: "ai-agent-research-3",
                  title: "Market Sizing Research",
                  url: "https://chatgpt.com/",
                  note: "ينظم بيانات السوق ويبني تقديرات TAM وSAM وSOM وفق افتراضات واضحة، ويحدد البيانات التي ما زالت تحتاج إلى تحقق.",
                },
              ],
            },

            customerAgent: {
              title: "Customer Discovery Agent",
              description:
                "مسؤول عن تحليل العملاء وفهم مشكلاتهم واحتياجاتهم وسلوكهم الشرائي.",
              days: [
                {
                  id: "ai-agent-customer-1",
                  title: "Customer Interview Analysis",
                  url: "https://chatgpt.com/",
                  note: "يحلل ملاحظات المقابلات ويستخرج الأنماط والمشكلات والاحتياجات المتكررة.",
                },
                {
                  id: "ai-agent-customer-2",
                  title: "ICP Development",
                  url: "https://chatgpt.com/",
                  note: "ينشئ ICP أولياً من الأدلة المتاحة ويحدد خصائص العملاء الأكثر ملاءمة للمشروع.",
                },
                {
                  id: "ai-agent-customer-3",
                  title: "Customer Feedback Intelligence",
                  url: "https://www.intercom.com/",
                  note: "يجمع الملاحظات ويصنفها حسب المشكلة والتأثير والأولوية، ويحدد أكثر أسباب عدم الرضا تكراراً.",
                },
              ],
            },

            validationAgent: {
              title: "Idea Validation Agent",
              description:
                "مسؤول عن متابعة فرضيات المشروع وتجارب التحقق من الطلب.",
              days: [
                {
                  id: "ai-agent-validation-1",
                  title: "Hypothesis Tracking",
                  url: "https://www.notion.com/",
                  note: "يسجل فرضيات المشكلة والعملاء والقيمة والتسعير وقنوات الوصول، ويصنفها حسب حالة التحقق.",
                },
                {
                  id: "ai-agent-validation-2",
                  title: "Experiment Design",
                  url: "https://chatgpt.com/",
                  note: "يقترح تجارب لاختبار الفرضيات مثل Interviews وLanding Page Tests وPre-sales وPilot Programs.",
                },
                {
                  id: "ai-agent-validation-3",
                  title: "Validation Results Analysis",
                  url: "https://chatgpt.com/",
                  note: "يقارن النتائج بالمعايير المحددة قبل التجربة، ويعرض الأدلة المؤيدة والمعارضة ويقترح الخطوة التالية.",
                },
              ],
            },

            strategyAgent: {
              title: "Business Strategy Agent",
              description:
                "مسؤول عن تحويل نتائج البحث والتحقق إلى نموذج عمل واستراتيجية نمو.",
              days: [
                {
                  id: "ai-agent-strategy-1",
                  title: "Business Model Design",
                  url: "https://www.strategyzer.com/library/the-business-model-canvas",
                  note: "يقترح Business Model Canvas بناءً على المشكلة والعملاء والقيمة والقنوات والإيرادات والتكاليف.",
                },
                {
                  id: "ai-agent-strategy-2",
                  title: "Positioning & Value Proposition",
                  url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
                  note: "يجهز Value Proposition وPositioning Statement ويقارن الرسالة بالبدائل والمنافسين.",
                },
                {
                  id: "ai-agent-strategy-3",
                  title: "Go-to-Market Planning",
                  url: "https://www.ycombinator.com/library",
                  note: "يحول الاستراتيجية إلى خطة إطلاق وقنوات اكتساب ومراحل بيع وأهداف قابلة للقياس.",
                },
              ],
            },

            productAgent: {
              title: "Product Development Agent",
              description:
                "مسؤول عن تحويل احتياجات العملاء إلى متطلبات منتج وخطة تطوير.",
              days: [
                {
                  id: "ai-agent-product-1",
                  title: "Product Requirements Analysis",
                  url: "https://www.atlassian.com/agile/product-management",
                  note: "يحول احتياجات العملاء إلى User Stories وAcceptance Criteria ومتطلبات قابلة للاختبار.",
                },
                {
                  id: "ai-agent-product-2",
                  title: "MVP Scope & Prioritization",
                  url: "https://www.atlassian.com/agile/product-management",
                  note: "يرتب Features حسب القيمة والجهد والمخاطر، ويحدد الوظائف الأساسية للنسخة الأولية.",
                },
                {
                  id: "ai-agent-product-3",
                  title: "Product Feedback & Roadmap",
                  url: "https://www.notion.com/",
                  note: "يجمع Feedback وUsage Insights ويقترح تحسينات على Product Backlog وRoadmap.",
                },
              ],
            },

            marketingAgent: {
              title: "Marketing & Growth Agent",
              description:
                "مسؤول عن تخطيط حملات التسويق وتحليل قنوات اكتساب العملاء والنمو.",
              days: [
                {
                  id: "ai-agent-marketing-1",
                  title: "Marketing Campaign Planning",
                  url: "https://chatgpt.com/",
                  note: "يجهز Campaign Brief يتضمن الهدف والجمهور والعرض والرسالة والقناة والميزانية ومؤشرات الأداء.",
                },
                {
                  id: "ai-agent-marketing-2",
                  title: "Content & Distribution Planning",
                  url: "https://www.notion.com/",
                  note: "يحول استراتيجية التسويق إلى Content Calendar ويحدد موضوعات المحتوى وأشكاله وقنوات توزيعه.",
                },
                {
                  id: "ai-agent-marketing-3",
                  title: "Growth Experiment Analysis",
                  url: "https://analytics.google.com/",
                  note: "يحلل نتائج تجارب النمو ويقارن تكلفة الاكتساب والتحويل وجودة العملاء بين القنوات.",
                },
              ],
            },

            salesAgent: {
              title: "Sales & CRM Agent",
              description:
                "مسؤول عن تنظيم العملاء المحتملين ومتابعة فرص البيع ومراحل التحويل.",
              days: [
                {
                  id: "ai-agent-sales-1",
                  title: "Lead Qualification",
                  url: "https://www.hubspot.com/",
                  note: "يصنف العملاء المحتملين وفق ICP والاحتياج والميزانية والجاهزية للشراء، ويحدد فرص المتابعة.",
                },
                {
                  id: "ai-agent-sales-2",
                  title: "Sales Outreach Preparation",
                  url: "https://chatgpt.com/",
                  note: "يجهز مسودات رسائل التواصل والعروض والمتابعة بناءً على معلومات العميل، مع مراجعتها قبل الإرسال.",
                },
                {
                  id: "ai-agent-sales-3",
                  title: "Sales Pipeline Reporting",
                  url: "https://www.hubspot.com/",
                  note: "يلخص مراحل البيع وقيمة الفرص ومعدلات التحويل والصفقات المتوقفة وأسباب خسارة العملاء.",
                },
              ],
            },

            financeAgent: {
              title: "Finance & Business Analytics Agent",
              description:
                "مسؤول عن تنظيم البيانات المالية وتحليل ربحية المشروع والتدفق النقدي.",
              days: [
                {
                  id: "ai-agent-finance-1",
                  title: "Revenue & Expense Analysis",
                  url: "https://www.microsoft.com/microsoft-365/excel",
                  note: "ينظم الإيرادات والمصروفات ويصنفها ويقارن النتائج الفعلية بالميزانية.",
                },
                {
                  id: "ai-agent-finance-2",
                  title: "Unit Economics Analysis",
                  url: "https://stripe.com/resources/more/essential-saas-metrics",
                  note: "يساعد في حساب CAC وLTV وGross Margin وChurn وPayback Period حسب البيانات المتاحة.",
                },
                {
                  id: "ai-agent-finance-3",
                  title: "Cash Flow Monitoring",
                  url: "https://www.microsoft.com/microsoft-365/excel",
                  note: "يتابع التدفقات النقدية والالتزامات القادمة والـ Cash Runway، ويرسل تنبيهات عند الاقتراب من حدود مالية محددة.",
                },
              ],
            },

            operationsAgent: {
              title: "Business Operations Agent",
              description:
                "مسؤول عن متابعة العمليات اليومية وتحسين الإجراءات والأتمتة.",
              days: [
                {
                  id: "ai-agent-operations-1",
                  title: "SOP Documentation",
                  url: "https://www.notion.com/",
                  note: "يحول خطوات العمل المتكررة إلى SOPs موحدة قابلة للتنفيذ والمراجعة.",
                },
                {
                  id: "ai-agent-operations-2",
                  title: "Workflow Automation",
                  url: "https://n8n.io/",
                  note: "ينفذ Workflows تربط التطبيقات والمهام والبيانات، مع مراقبة الأخطاء وتسجيل نتائج التنفيذ.",
                },
                {
                  id: "ai-agent-operations-3",
                  title: "Operations Performance Review",
                  url: "https://asana.com/",
                  note: "يتابع المهام المتأخرة والاختناقات وتوزيع المسؤوليات، ويجهز تقريراً عن كفاءة التشغيل.",
                },
              ],
            },

            supervisorAgent: {
              title: "Founder Supervisor Agent",
              description:
                "مسؤول عن تنسيق مخرجات الوكلاء المتخصصين وإعداد صورة موحدة عن المشروع. لا يعتمد قرارات مالية أو قانونية أو تعاقدية أو تغييرات استراتيجية بشكل مستقل.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "تنسيق مهام Venture Agents",
                  url: "https://www.langchain.com/",
                  note: "يوزع المهام بين وكلاء البحث والعملاء والتحقق والاستراتيجية والمنتج والتسويق والماليات والتشغيل، ويتابع تسليم المخرجات.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "Cross-Agent Results Review",
                  url: "https://platform.openai.com/docs/",
                  note: "يقارن النتائج ويكتشف التعارضات بين بيانات السوق واحتياجات العملاء ونموذج العمل والمنتج والأرقام المالية.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "Founder Decision Brief",
                  url: "https://chatgpt.com/",
                  note: "يجهز ملخصاً تنفيذياً يحتوي على الوضع الحالي والفرص والمخاطر والخيارات والنتائج المتوقعة، مع فصل الحقائق عن الافتراضات.",
                },
                {
                  id: "ai-agent-supervisor-4",
                  title: "Weekly Business Review",
                  url: "https://lookerstudio.google.com/",
                  note: "يجمع مؤشرات المبيعات والمنتج والماليات والتشغيل في تقرير أسبوعي، ويحدد الانحرافات عن الأهداف والأولويات القادمة.",
                },
                {
                  id: "ai-agent-supervisor-5",
                  title: "Strategic Roadmap Coordination",
                  url: "https://www.notion.com/",
                  note: "يجمع خطط الوكلاء في Roadmap موحدة، ويحدد Dependencies والأولويات والمهام التي تحتاج إلى قرار أو اعتماد من المؤسس.",
                },
              ],
            },
          },
        },
      },
    },

    /* =======================================================
     * SKILLS
     * المهارات المطلوبة
     * ======================================================= */

    skills: [
      /* -------------------------------------------------------
       * VENTURE STRATEGY & OPPORTUNITY DISCOVERY
       * ----------------------------------------------------- */

      "Venture Strategy",
      "Opportunity Identification",
      "Problem Discovery",
      "Market Research",
      "Market Segmentation",
      "Ideal Customer Profile (ICP) Development",
      "Customer Persona Development",
      "Customer Pain Point Analysis",
      "Market Sizing",
      "TAM SAM SOM Analysis",
      "Competitor Analysis",
      "Competitive Positioning",
      "Market Gap Analysis",
      "Value Proposition Design",

      /* -------------------------------------------------------
       * CUSTOMER DISCOVERY & VALIDATION
       * ----------------------------------------------------- */

      "Customer Discovery",
      "Customer Interviewing",
      "Customer Needs Analysis",
      "Jobs To Be Done (JTBD)",
      "Problem-Solution Fit",
      "Idea Validation",
      "Demand Validation",
      "Customer Feedback Analysis",
      "Survey Design",
      "Landing Page Validation",
      "Pre-Sales Strategy",
      "Smoke Testing",
      "Experiment Design",
      "Validation Metrics",

      /* -------------------------------------------------------
       * BUSINESS MODEL & VENTURE DESIGN
       * ----------------------------------------------------- */

      "Business Model Development",
      "Business Model Canvas",
      "Lean Canvas",
      "Revenue Model Design",
      "Business Model Innovation",
      "Value Proposition Canvas",
      "Productized Service Design",
      "Subscription Business Models",
      "SaaS Business Models",
      "Digital Product Business Models",
      "Marketplace Business Models",
      "Pricing Strategy",
      "Revenue Stream Design",
      "Business Model Validation",

      /* -------------------------------------------------------
       * PRODUCT STRATEGY & MVP DEVELOPMENT
       * ----------------------------------------------------- */

      "Product Strategy",
      "Product Discovery",
      "Product Roadmap Planning",
      "MVP Development",
      "MVP Scoping",
      "Feature Prioritization",
      "Product Requirements Definition",
      "Product Requirement Documents (PRD)",
      "User Journey Mapping",
      "User Experience Fundamentals",
      "Prototyping",
      "No-Code Product Development",
      "Low-Code Development",
      "AI-Powered Product Development",
      "Micro-SaaS Development",
      "Product Iteration",
      "Product-Market Fit Analysis",

      /* -------------------------------------------------------
       * GO-TO-MARKET & GROWTH
       * ----------------------------------------------------- */

      "Go-To-Market Strategy",
      "Go-To-Market Planning",
      "Customer Acquisition Strategy",
      "Growth Strategy",
      "Growth Experimentation",
      "Distribution Strategy",
      "Channel Selection",
      "Content Marketing",
      "Personal Branding",
      "Founder-Led Sales",
      "B2B Sales",
      "Lead Generation",
      "Sales Funnel Development",
      "Conversion Rate Optimization",
      "Customer Onboarding",
      "Customer Retention",
      "Churn Reduction",
      "Referral Strategy",
      "Partnership Development",

      /* -------------------------------------------------------
       * FINANCIAL & BUSINESS MANAGEMENT
       * ----------------------------------------------------- */

      "Financial Planning",
      "Startup Budgeting",
      "Cash Flow Management",
      "Revenue Forecasting",
      "Financial Modeling",
      "Unit Economics",
      "Customer Acquisition Cost (CAC)",
      "Customer Lifetime Value (LTV)",
      "Monthly Recurring Revenue (MRR)",
      "Annual Recurring Revenue (ARR)",
      "Gross Margin Analysis",
      "Break-Even Analysis",
      "Runway Calculation",
      "Pricing & Profitability Analysis",
      "Business Performance Analysis",
      "KPI Development",
      "Business Dashboard Development",

      /* -------------------------------------------------------
       * AI, AUTOMATION & DIGITAL OPERATIONS
       * ----------------------------------------------------- */

      "AI-Assisted Business Research",
      "AI-Powered Business Analysis",
      "AI Workflow Design",
      "AI Agent Orchestration",
      "Prompt Engineering",
      "AI Tool Evaluation",
      "Business Process Automation",
      "Workflow Automation",
      "CRM Automation",
      "Lead Management Automation",
      "Customer Support Automation",
      "No-Code Automation",
      "n8n",
      "Make",
      "Zapier",
      "SaaS Tool Integration",
      "API Integration",
      "Internal Tools Development",

      /* -------------------------------------------------------
       * ENTREPRENEURSHIP & OPERATIONS
       * ----------------------------------------------------- */

      "Entrepreneurship",
      "Solopreneurship",
      "Venture Building",
      "Business Development",
      "Strategic Decision Making",
      "Strategic Planning",
      "Business Operations",
      "Operating System Design",
      "Standard Operating Procedures (SOPs)",
      "Project Management",
      "Time & Priority Management",
      "Resource Allocation",
      "Risk Assessment",
      "Business Process Design",
      "Vendor & Partner Management",
      "Stakeholder Communication",
      "Negotiation",
      "Problem Solving",
      "Continuous Improvement",

      /* -------------------------------------------------------
       * TOOLS & PLATFORMS
       * ----------------------------------------------------- */

      "ChatGPT",
      "Claude",
      "Perplexity",
      "Google Trends",
      "Google Sheets",
      "Google Analytics 4",
      "Looker Studio",
      "Notion",
      "Airtable",
      "Figma",
      "Lovable",
      "Replit",
      "Bolt",
      "Supabase",
      "Stripe",
      "HubSpot",
      "n8n",
      "Make",
      "Zapier",

      /* -------------------------------------------------------
       * FOUNDER & VENTURE LEADERSHIP
       * ----------------------------------------------------- */

      "Founder-Led Strategy",
      "Founder-Led Product Development",
      "Founder-Led Marketing",
      "Founder-Led Sales",
      "Independent Business Execution",
      "Strategic Resource Allocation",
      "Decision Making Under Uncertainty",
      "Business Opportunity Evaluation",
      "Long-Term Business Vision",
      "Venture Portfolio Management",
      "Learning Through Experimentation",
      "Founder Communication",
    ],
  };

  /* =========================================================
   * UI
   * واجهة الدور بالعربية والإنجليزية
   * ========================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "ريادة الأعمال / بناء المشاريع / Venture Solopreneur",

      level: "الدور الريادي",

      title: "Venture Solopreneur",

      arabicTitle: "رائد أعمال مستقل وبانٍ للمشروعات",

      intro:
        "ملف متكامل لبناء وإدارة مشروع مستقل من اكتشاف الفرص وفهم احتياجات العملاء إلى اختبار الأفكار وتصميم نموذج العمل وبناء المنتجات والخدمات وإطلاقها وتحقيق الإيرادات وإدارة النمو باستخدام الأدوات الرقمية والذكاء الاصطناعي والأتمتة.",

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
        "يكتشف الفرص التجارية ويحوّل المشكلات الحقيقية إلى مشروعات قابلة للتنفيذ وتحقيق الإيرادات. يتولى دراسة السوق والعملاء والمنافسين، واختبار الأفكار، وتصميم نموذج العمل والتسعير، وتحديد المنتج الأولي (MVP)، ثم إطلاق المشروع وإدارة التسويق والمبيعات والعمليات والشؤون المالية وقياس الأداء. يستفيد من الذكاء الاصطناعي والأتمتة والأدوات الرقمية لإنجاز مهام متعددة بكفاءة دون الحاجة إلى بناء فريق كبير.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "اكتشاف الفرص التجارية وتحديد المشكلات التي تستحق الحل",

        "دراسة السوق وتحليل المنافسين وتحديد العميل المثالي (ICP)",

        "إجراء مقابلات العملاء واختبار الطلب والتحقق من الأفكار",

        "تصميم نموذج العمل وعرض القيمة ومصادر الإيرادات",

        "تطوير استراتيجية التسعير وتحليل ربحية المشروع",

        "تحديد نطاق المنتج الأولي (MVP) وبناء المنتجات والخدمات",

        "تطوير استراتيجية الإطلاق والوصول إلى السوق (Go-To-Market)",

        "إدارة التسويق والمبيعات واكتساب العملاء والاحتفاظ بهم",

        "إدارة التدفقات النقدية والتكاليف ومؤشرات الأداء",

        "بناء أنظمة التشغيل وإجراءات العمل القياسية (SOPs)",

        "استخدام الذكاء الاصطناعي والوكلاء والأتمتة في تشغيل المشروع",

        "اتخاذ القرارات الاستراتيجية وتطوير المشروع بصورة مستمرة",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم الملف إلى أقسام مستقلة تشمل المصادر المرئية والمعرفة والاستراتيجيات والأدوات والتطبيقات العملية والمشكلات والحلول وأمثلة يوم العمل والمهارات. تغطي المكتبة دورة بناء المشروع بالكامل، من اكتشاف الفرصة والتحقق من الطلب إلى إطلاق المنتج وإدارة الإيرادات والعمليات والنمو. كل قسم قابل للتطوير وإضافة مصادر ومراجع جديدة من خلال بيانات JavaScript.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "مصادر تعليمية وقنوات متخصصة ومؤسسون وخبراء في ريادة الأعمال وبناء الشركات الناشئة وتطوير المنتجات والتسويق والمبيعات والذكاء الاصطناعي، لمتابعة التجارب العملية والتعلم من نماذج الأعمال الحقيقية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* Knowledge */

      knowledgeTitle: "المعرفة والمفاهيم والاستراتيجيات",

      knowledgeHelp:
        "المفاهيم الأساسية والمتقدمة التي يحتاج إليها رائد الأعمال المستقل لاكتشاف الفرص وتقييم الأسواق والتحقق من الطلب وتصميم نماذج الأعمال وبناء المنتجات وإدارة المال والنمو واتخاذ القرارات.",

      /* Tools */

      toolsTitle: "الأدوات والمنصات",

      toolsHelp:
        "مجموعة الأدوات المستخدمة في أبحاث السوق وتحليل البيانات وتصميم نماذج الأعمال وبناء المنتجات وإدارة العملاء والتسويق والمبيعات والعمليات المالية والأتمتة وتطوير تطبيقات SaaS المدعومة بالذكاء الاصطناعي.",

      /* Practice */

      practiceTitle: "التطبيق العملي والمشروعات",

      practiceHelp:
        "مشروعات تطبيقية تحاكي دورة حياة المشروع الحقيقي، من اكتشاف مشكلة واختبار فكرة تجارية إلى بناء MVP وإطلاقه واكتساب العملاء وتحقيق أول إيرادات وتحسين الأداء.",

      /* Troubleshooting */

      troubleshootingTitle: "المشكلات والحلول",

      troubleshootingHelp:
        "التحديات التي تواجه رائد الأعمال المستقل أثناء تأسيس المشروع وتشغيله ونموه، مع طرق التشخيص وتحليل الأسباب واتخاذ القرارات والحلول العملية.",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Venture Solopreneur",

      dayIntro:
        "استكشف المهام اليومية والمسؤوليات في مراحل مختلفة من بناء المشروع، بداية من تنفيذ أبحاث السوق واختبار الأفكار إلى اتخاذ قرارات المؤسس وإدارة المنتج والإيرادات والنمو. تشمل الأمثلة العمل الفردي واستخدام الذكاء الاصطناعي والوكلاء والأتمتة لتنفيذ عمليات المشروع.",

      junior: "Early-Stage Solopreneur",

      senior: "Strategic Venture Founder",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تُدار المصادر والمراجع والأدوات والتطبيقات العملية والمشكلات وأمثلة يوم العمل والمهارات من البيانات الثابتة داخل ملف JavaScript.",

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

      crumb: "Entrepreneurship / Venture Building / Solopreneurship",

      level: "VENTURE ROLE",

      title: "Venture Solopreneur",

      arabicTitle: "Independent Entrepreneur & Venture Builder",

      intro:
        "A comprehensive professional library for building and operating an independent venture, from identifying market opportunities and understanding customer problems to validating ideas, designing business models, developing products and services, launching, generating revenue, and managing sustainable growth through digital tools, AI, and automation.",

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
        "Identifies business opportunities and turns real customer problems into viable, revenue-generating ventures. Researches markets, customers, and competitors; validates ideas; designs business models and pricing strategies; defines MVP scope; and launches products or services. Manages marketing, sales, operations, finances, and performance measurement while using AI, automation, and digital tools to operate efficiently without relying on a large team.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Identifying business opportunities and valuable customer problems",

        "Market research, competitor analysis, and Ideal Customer Profile (ICP) development",

        "Customer interviews, demand testing, and idea validation",

        "Business model design, value propositions, and revenue streams",

        "Pricing strategy and business profitability analysis",

        "MVP scoping and product or service development",

        "Go-to-market strategy and launch planning",

        "Marketing, sales, customer acquisition, and retention",

        "Cash flow, cost management, and business performance metrics",

        "Operating systems and Standard Operating Procedures (SOPs)",

        "AI, AI agents, and workflow automation for business operations",

        "Strategic decision-making and continuous venture development",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The profile is organized into independent sections covering visual resources, knowledge, strategies, tools, practical projects, troubleshooting, daily responsibilities, and professional skills. It covers the complete venture-building lifecycle, from opportunity discovery and demand validation to product launch, revenue management, operations, and growth. Each section can be expanded through the static JavaScript role data.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Educational resources, specialist channels, founders, and experts in entrepreneurship, startup building, product development, marketing, sales, and AI, providing practical insights and lessons from real business models.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* Knowledge */

      knowledgeTitle: "Knowledge, concepts & strategies",

      knowledgeHelp:
        "Core and advanced concepts required to identify opportunities, evaluate markets, validate demand, design business models, build products, manage finances, drive growth, and make effective venture decisions.",

      /* Tools */

      toolsTitle: "Tools & platforms",

      toolsHelp:
        "Tools used for market research, data analysis, business modeling, product development, customer management, marketing, sales, financial operations, automation, and building AI-powered SaaS applications.",

      /* Practice */

      practiceTitle: "Practical projects & exercises",

      practiceHelp:
        "Hands-on projects that simulate the complete lifecycle of a real venture, from identifying a problem and validating a business idea to building an MVP, launching it, acquiring customers, generating initial revenue, and improving performance.",

      /* Troubleshooting */

      troubleshootingTitle: "Troubleshooting",

      troubleshootingHelp:
        "Common challenges faced by independent founders while validating, launching, operating, and growing a venture, with diagnostic approaches, root-cause analysis, strategic decisions, and practical solutions.",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Venture Solopreneur",

      dayIntro:
        "Explore daily responsibilities across different stages of venture building, from conducting market research and validating ideas to making founder-level decisions and managing products, revenue, and growth. Examples include independent execution and the use of AI, agents, and automation to operate the business.",

      junior: "Early-Stage Solopreneur",

      senior: "Strategic Venture Founder",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "Learning resources, tools, practical projects, troubleshooting examples, daily responsibilities, and skills are managed through the static data inside this JavaScript file.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * ROLE REGISTRATION
   * ========================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error("[RoleProfiles] Registration engine is not available.");
    return;
  }

  const registered = window.RoleProfiles.register({
    id: "venture-solopreneur",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[RoleProfiles] Solopreneur registration failed.");
    return;
  }

  console.info("[RoleProfiles] Solopreneur registered successfully.");
})();
