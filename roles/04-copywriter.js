(() => {
  "use strict";

  /* =========================================================
   * CopyWriter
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
          title: "Copy That!",
          url: "https://www.youtube.com/@CopyThat",
          note: "تعلم أساسيات Copywriting وكتابة الإعلانات وتحسين الرسائل التسويقية.",
        },
        {
          id: "source-yt-2",
          title: "Alex Cattoni",
          url: "https://www.youtube.com/@AlexCattoni",
          note: "شروحات متخصصة في Copywriting وSales Copy وكتابة صفحات الهبوط.",
        },
        {
          id: "source-yt-3",
          title: "HubSpot Marketing",
          url: "https://www.youtube.com/@HubSpotMarketing",
          note: "تعلم كتابة المحتوى التسويقي والإعلانات ورسائل البريد الإلكتروني.",
        },
        {
          id: "source-yt-4",
          title: "Neil Patel",
          url: "https://www.youtube.com/@neilpatel",
          note: "استراتيجيات المحتوى والتسويق الرقمي وكتابة النصوص التي تحقق نتائج.",
        },
        {
          id: "source-yt-5",
          title: "Marketing Examples",
          url: "https://www.youtube.com/@MarketingExamples",
          note: "تحليل أمثلة حقيقية للإعلانات والرسائل التسويقية وصفحات البيع.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Copyblogger",
          url: "https://www.facebook.com/copyblogger/",
          note: "محتوى تعليمي حول Copywriting وContent Marketing.",
        },
        {
          id: "source-fb-2",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot/",
          note: "نصائح التسويق وصناعة المحتوى والتواصل مع الجمهور.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Alex Cattoni",
          url: "https://www.instagram.com/alexcattoni/",
          note: "نصائح وأمثلة عملية في كتابة الإعلانات والرسائل البيعية.",
        },
        {
          id: "source-ig-2",
          title: "Marketing Examples",
          url: "https://www.instagram.com/marketingexamples/",
          note: "أمثلة ملهمة للإعلانات وصفحات الهبوط واستراتيجيات التسويق.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Reddit Copywriting",
          url: "https://www.reddit.com/r/copywriting/",
          note: "مجتمع لمناقشة كتابة الإعلانات ومراجعة النصوص وتبادل الخبرات.",
        },
        {
          id: "source-community-2",
          title: "Reddit Content Marketing",
          url: "https://www.reddit.com/r/content_marketing/",
          note: "مناقشات حول استراتيجيات المحتوى والتسويق بالمحتوى.",
        },
        {
          id: "source-community-3",
          title: "Copyhackers",
          url: "https://copyhackers.com/",
          note: "مصادر متخصصة في Conversion Copywriting وكتابة النصوص التي تحقق تحويلات.",
        },
        {
          id: "source-community-4",
          title: "American Writers & Artists Institute",
          url: "https://www.awai.com/",
          note: "مصادر وتدريبات متخصصة في Copywriting والكتابة التسويقية الاحترافية.",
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
        title: "Copywriting Fundamentals",
        url: "https://copyblogger.com/",
        note: "أساسيات كتابة النصوص التسويقية وفهم كيفية التأثير في قرارات الجمهور.",
      },
      {
        id: "knowledge-2",
        title: "AIDA Framework",
        url: "https://www.investopedia.com/terms/a/aida.asp",
        note: "نموذج Attention وInterest وDesire وAction لبناء رسائل تسويقية تجذب الانتباه وتحفز اتخاذ القرار.",
      },
      {
        id: "knowledge-3",
        title: "PAS Framework",
        url: "https://copyhackers.com/",
        note: "استخدام Problem وAgitate وSolution لعرض مشكلة الجمهور وتوضيح تأثيرها وتقديم الحل.",
      },
      {
        id: "knowledge-4",
        title: "FAB Framework",
        url: "https://blog.hubspot.com/sales/features-advantages-benefits",
        note: "تحويل Features إلى Advantages ثم Benefits لتوضيح القيمة الحقيقية للمنتج.",
      },
      {
        id: "knowledge-5",
        title: "Customer Psychology",
        url: "https://www.behavioraleconomics.com/",
        note: "فهم السلوك الشرائي والدوافع النفسية والعوامل المؤثرة في اتخاذ القرار.",
      },
      {
        id: "knowledge-6",
        title: "Consumer Behavior",
        url: "https://www.ama.org/",
        note: "دراسة سلوك المستهلك واحتياجاته وتفضيلاته والعوامل المؤثرة في قرارات الشراء.",
      },
      {
        id: "knowledge-7",
        title: "Buyer Persona",
        url: "https://blog.hubspot.com/marketing/buyer-persona-research",
        note: "إنشاء شخصية العميل المثالي بناءً على البيانات والاحتياجات والتحديات والسلوك الشرائي.",
      },
      {
        id: "knowledge-8",
        title: "Customer Journey",
        url: "https://www.salesforce.com/resources/articles/customer-journey/",
        note: "فهم مراحل رحلة العميل من الوعي بالمنتج إلى التفكير والمقارنة ثم الشراء والاحتفاظ.",
      },
      {
        id: "knowledge-9",
        title: "Brand Voice & Tone",
        url: "https://www.nngroup.com/articles/brand-voice-tone/",
        note: "تحديد شخصية العلامة التجارية ونبرة التواصل المناسبة للجمهور والمنصة.",
      },
      {
        id: "knowledge-10",
        title: "Value Proposition",
        url: "https://www.strategyzer.com/library/the-value-proposition-canvas",
        note: "صياغة القيمة التي يقدمها المنتج وتوضيح سبب اختيار العميل له بدلًا من البدائل.",
      },
      {
        id: "knowledge-11",
        title: "Unique Selling Proposition (USP)",
        url: "https://www.ama.org/",
        note: "تحديد الميزة التنافسية الأساسية التي تميز المنتج أو الخدمة عن المنافسين.",
      },
      {
        id: "knowledge-12",
        title: "Headline Writing",
        url: "https://copyblogger.com/headlines/",
        note: "كتابة عناوين جذابة وواضحة تثير اهتمام الجمهور وتدفعه إلى قراءة المحتوى.",
      },
      {
        id: "knowledge-13",
        title: "Call To Action (CTA)",
        url: "https://unbounce.com/landing-page/call-to-action-examples/",
        note: "كتابة دعوات واضحة لاتخاذ إجراء مثل الشراء أو التسجيل أو التواصل أو تحميل ملف.",
      },
      {
        id: "knowledge-14",
        title: "Landing Page Copywriting",
        url: "https://unbounce.com/landing-page-articles/",
        note: "كتابة صفحات هبوط تركز على عرض القيمة وإزالة الاعتراضات وتحقيق التحويلات.",
      },
      {
        id: "knowledge-15",
        title: "Sales Page Copywriting",
        url: "https://copyhackers.com/",
        note: "بناء صفحات بيع متكاملة تعرض المشكلة والحل والمميزات والفوائد والإثباتات والعرض.",
      },
      {
        id: "knowledge-16",
        title: "Email Copywriting",
        url: "https://www.mailchimp.com/resources/",
        note: "كتابة رسائل بريد إلكتروني تسويقية وبيعية ورسائل المتابعة وبناء العلاقات مع العملاء.",
      },
      {
        id: "knowledge-17",
        title: "Social Media Copywriting",
        url: "https://blog.hubspot.com/marketing/social-media-copywriting",
        note: "كتابة محتوى مناسب لمنصات Facebook وInstagram وLinkedIn وTikTok.",
      },
      {
        id: "knowledge-18",
        title: "Ad Copywriting",
        url: "https://www.wordstream.com/blog/ws/google-adwords-ad-copy",
        note: "كتابة نصوص إعلانية جذابة تتناسب مع الجمهور والمنتج والهدف الإعلاني.",
      },
      {
        id: "knowledge-19",
        title: "Google Ads Copywriting",
        url: "https://support.google.com/google-ads/",
        note: "كتابة العناوين والأوصاف الإعلانية المتوافقة مع متطلبات Google Ads ونية البحث.",
      },
      {
        id: "knowledge-20",
        title: "Meta Ads Copywriting",
        url: "https://www.facebook.com/business/learn",
        note: "كتابة نصوص إعلانية لحملات Facebook وInstagram وفق أهداف الحملات والجمهور.",
      },
      {
        id: "knowledge-21",
        title: "Storytelling in Marketing",
        url: "https://www.storybrand.com/",
        note: "استخدام القصص في بناء ارتباط عاطفي بين العلامة التجارية والجمهور.",
      },
      {
        id: "knowledge-22",
        title: "SEO Copywriting",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "كتابة محتوى يجمع بين تلبية احتياجات المستخدم وتحسين قابلية اكتشاف المحتوى في محركات البحث.",
      },
      {
        id: "knowledge-23",
        title: "Content Strategy",
        url: "https://contentmarketinginstitute.com/",
        note: "تخطيط المحتوى وتحديد أهدافه والجمهور المستهدف والقنوات والموضوعات المناسبة.",
      },
      {
        id: "knowledge-24",
        title: "Persuasive Writing",
        url: "https://www.copyblogger.com/",
        note: "استخدام أساليب الإقناع والأدلة والفوائد لمعالجة تردد العميل وتحفيز اتخاذ القرار.",
      },
      {
        id: "knowledge-25",
        title: "Conversion Rate Optimization (CRO)",
        url: "https://cxl.com/",
        note: "تحسين النصوص والعناصر التسويقية لزيادة نسبة الزوار الذين ينفذون الإجراء المطلوب.",
      },
      {
        id: "knowledge-26",
        title: "A/B Testing for Copy",
        url: "https://vwo.com/ab-testing/",
        note: "اختبار نسخ مختلفة من العناوين والإعلانات والـ CTA لمعرفة أيها يحقق أداءً أفضل.",
      },
      {
        id: "knowledge-27",
        title: "Objection Handling",
        url: "https://www.salesforce.com/resources/articles/sales-objections/",
        note: "تحديد اعتراضات العملاء المتعلقة بالسعر والثقة والجودة والوقت وتقديم إجابات مقنعة.",
      },
      {
        id: "knowledge-28",
        title: "E-commerce Copywriting",
        url: "https://www.shopify.com/blog/product-descriptions",
        note: "كتابة أوصاف المنتجات والعناوين والمميزات والنصوص التي تساعد على اتخاذ قرار الشراء.",
      },
      {
        id: "knowledge-29",
        title: "B2B Copywriting",
        url: "https://www.copyhackers.com/",
        note: "كتابة رسائل تسويقية موجهة للشركات وصناع القرار مع التركيز على القيمة والعائد من الاستثمار.",
      },
      {
        id: "knowledge-30",
        title: "AI-Assisted Copywriting",
        url: "https://openai.com/chatgpt/",
        note: "استخدام أدوات الذكاء الاصطناعي في البحث وتوليد الأفكار وصياغة المسودات وتحسين النصوص مع المراجعة البشرية.",
      },
      {
        id: "knowledge-31",
        title: "Arabic Copywriting",
        url: "https://www.arabicacademy.gov.eg/",
        note: "إتقان الكتابة التسويقية باللغة العربية ومراعاة سلامة اللغة واختيار المفردات المناسبة للجمهور.",
      },
      {
        id: "knowledge-32",
        title: "Egyptian Dialect Copywriting",
        url: "https://www.facebook.com/business/learn",
        note: "استخدام اللهجة المصرية بصورة طبيعية في الإعلانات والمحتوى مع مراعاة طبيعة الجمهور والعلامة التجارية.",
      },
      {
        id: "knowledge-33",
        title: "English Copywriting",
        url: "https://www.grammarly.com/",
        note: "تحسين الكتابة باللغة الإنجليزية من حيث الوضوح والقواعد والأسلوب والإقناع.",
      },
      {
        id: "knowledge-34",
        title: "Copy Editing & Proofreading",
        url: "https://www.grammarly.com/",
        note: "مراجعة النصوص لغويًا وتحريريًا وتحسين وضوح الرسالة واتساقها وخلوها من الأخطاء.",
      },
    ],
    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "ChatGPT",
        url: "https://chatgpt.com/",
        note: "البحث عن الأفكار وتحليل الجمهور وتطوير زوايا الكتابة وإنشاء المسودات وتحسين النصوص التسويقية.",
      },
      {
        id: "tool-2",
        title: "Grammarly",
        url: "https://www.grammarly.com/",
        note: "مراجعة القواعد والإملاء والوضوح والأسلوب في النصوص الإنجليزية.",
      },
      {
        id: "tool-3",
        title: "Hemingway Editor",
        url: "https://hemingwayapp.com/",
        note: "تحسين وضوح النصوص الإنجليزية وتقليل الجمل المعقدة والكلمات غير الضرورية.",
      },
      {
        id: "tool-4",
        title: "Copy.ai",
        url: "https://www.copy.ai/",
        note: "توليد أفكار ومسودات للنصوص التسويقية والإعلانات ورسائل البريد الإلكتروني.",
      },
      {
        id: "tool-5",
        title: "Jasper AI",
        url: "https://www.jasper.ai/",
        note: "إنشاء محتوى تسويقي متوافق مع أسلوب العلامة التجارية وحملاتها.",
      },
      {
        id: "tool-6",
        title: "Writesonic",
        url: "https://writesonic.com/",
        note: "المساعدة في كتابة الإعلانات والمقالات وصفحات الهبوط والمحتوى التسويقي.",
      },
      {
        id: "tool-7",
        title: "Google Trends",
        url: "https://trends.google.com/",
        note: "تحليل اهتمامات الجمهور والموضوعات الرائجة ومقارنة اتجاهات البحث.",
      },
      {
        id: "tool-8",
        title: "AnswerThePublic",
        url: "https://answerthepublic.com/",
        note: "اكتشاف الأسئلة والموضوعات التي يبحث عنها الجمهور لبناء أفكار المحتوى.",
      },
      {
        id: "tool-9",
        title: "AlsoAsked",
        url: "https://alsoasked.com/",
        note: "اكتشاف الأسئلة المرتبطة بموضوع معين وفهم احتياجات الباحثين.",
      },
      {
        id: "tool-10",
        title: "Ubersuggest",
        url: "https://neilpatel.com/ubersuggest/",
        note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وأفكار المحتوى.",
      },
      {
        id: "tool-11",
        title: "Ahrefs",
        url: "https://ahrefs.com/",
        note: "تحليل الكلمات المفتاحية والمنافسين والموضوعات والفرص المتاحة للمحتوى.",
      },
      {
        id: "tool-12",
        title: "Semrush",
        url: "https://www.semrush.com/",
        note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وتخطيط المحتوى وتحسينه.",
      },
      {
        id: "tool-13",
        title: "Google Keyword Planner",
        url: "https://ads.google.com/home/tools/keyword-planner/",
        note: "اكتشاف الكلمات المفتاحية وتقدير حجم البحث وتخطيط الحملات الإعلانية.",
      },
      {
        id: "tool-14",
        title: "CoSchedule Headline Studio",
        url: "https://coschedule.com/headline-studio",
        note: "تحليل العناوين وتطويرها لتكون أكثر جذبًا ووضوحًا.",
      },
      {
        id: "tool-15",
        title: "Portent Title Maker",
        url: "https://www.portent.com/tools/title-maker",
        note: "توليد أفكار متنوعة للعناوين الإبداعية.",
      },
      {
        id: "tool-16",
        title: "Canva",
        url: "https://www.canva.com/",
        note: "تصميم المحتوى الإعلاني والمنشورات والعروض التقديمية بالتعاون مع فريق التصميم.",
      },
      {
        id: "tool-17",
        title: "Notion",
        url: "https://www.notion.com/",
        note: "تنظيم الأفكار وخطط المحتوى ومكتبة النصوص والمشروعات.",
      },
      {
        id: "tool-18",
        title: "Trello",
        url: "https://trello.com/",
        note: "إدارة مهام الكتابة ومراحل مراجعة المحتوى وتسليم المشروعات.",
      },
      {
        id: "tool-19",
        title: "Google Docs",
        url: "https://docs.google.com/",
        note: "كتابة النصوص ومشاركتها والتعاون مع فرق التسويق والعملاء.",
      },
      {
        id: "tool-20",
        title: "Google Sheets",
        url: "https://sheets.google.com/",
        note: "تنظيم Content Calendars ومكتبات الإعلانات وتحليل نتائج اختبارات النصوص.",
      },
      {
        id: "tool-21",
        title: "Mailchimp",
        url: "https://mailchimp.com/",
        note: "إنشاء وإدارة حملات البريد الإلكتروني وكتابة الرسائل التسويقية.",
      },
      {
        id: "tool-22",
        title: "HubSpot",
        url: "https://www.hubspot.com/",
        note: "إدارة المحتوى ورسائل البريد الإلكتروني والعملاء المحتملين والعمليات التسويقية.",
      },
      {
        id: "tool-23",
        title: "Meta Ads Manager",
        url: "https://adsmanager.facebook.com/",
        note: "إعداد وإدارة الحملات الإعلانية على Facebook وInstagram وتحليل نتائج النصوص الإعلانية.",
      },
      {
        id: "tool-24",
        title: "Google Ads",
        url: "https://ads.google.com/",
        note: "إنشاء الإعلانات النصية وإدارة الحملات وتحليل أداء العناوين والأوصاف.",
      },
      {
        id: "tool-25",
        title: "Unbounce",
        url: "https://unbounce.com/",
        note: "إنشاء صفحات الهبوط واختبار عناصرها ونصوصها لتحسين معدلات التحويل.",
      },
      {
        id: "tool-26",
        title: "VWO",
        url: "https://vwo.com/",
        note: "تنفيذ اختبارات A/B وتحليل تأثير التغييرات في العناوين والرسائل التسويقية.",
      },
      {
        id: "tool-27",
        title: "Hotjar",
        url: "https://www.hotjar.com/",
        note: "فهم سلوك المستخدمين داخل الصفحات من خلال الخرائط الحرارية وتسجيلات الجلسات.",
      },
      {
        id: "tool-28",
        title: "Microsoft Clarity",
        url: "https://clarity.microsoft.com/",
        note: "تحليل تفاعل المستخدمين مع صفحات الموقع واكتشاف نقاط الضعف في تجربة المستخدم.",
      },
      {
        id: "tool-29",
        title: "WordCounter",
        url: "https://wordcounter.net/",
        note: "حساب عدد الكلمات والحروف ومراجعة طول النصوص التسويقية.",
      },
      {
        id: "tool-30",
        title: "DeepL Translator",
        url: "https://www.deepl.com/translator",
        note: "المساعدة في ترجمة النصوص بين اللغات مع ضرورة مراجعة المعنى والنبرة التسويقية.",
      },
      {
        id: "tool-31",
        title: "LanguageTool",
        url: "https://languagetool.org/",
        note: "مراجعة الأخطاء اللغوية والإملائية وتحسين جودة النصوص.",
      },
      {
        id: "tool-32",
        title: "QuillBot",
        url: "https://quillbot.com/",
        note: "إعادة صياغة الجمل وتحسين وضوح النصوص وتطوير بدائل مختلفة للصياغة.",
      },
      {
        id: "tool-33",
        title: "Perplexity",
        url: "https://www.perplexity.ai/",
        note: "البحث وجمع المعلومات والمصادر الأولية لدعم عملية كتابة المحتوى.",
      },
      {
        id: "tool-34",
        title: "Foreplay",
        url: "https://www.foreplay.co/",
        note: "جمع وتنظيم وتحليل الإعلانات الإبداعية وبناء مكتبة للإلهام الإعلاني.",
      },
    ],
    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Copywriting Fundamentals",
        url: "https://copyblogger.com/",
        note: "تعلم أساسيات كتابة المحتوى التسويقي وصياغة الرسائل الإعلانية بطريقة واضحة وجذابة.",
      },
      {
        id: "practice-2",
        title: "Website Copywriting",
        url: "https://www.nngroup.com/articles/writing-for-the-web/",
        note: "كتابة محتوى صفحات المواقع الرئيسية وصفحات الخدمات والمنتجات مع التركيز على تجربة المستخدم.",
      },
      {
        id: "practice-3",
        title: "Landing Page Copywriting",
        url: "https://unbounce.com/landing-page-articles/",
        note: "إنشاء Landing Pages تركز على تحويل الزوار إلى عملاء باستخدام Headlines وBenefits وCTAs.",
      },
      {
        id: "practice-4",
        title: "Sales Copywriting",
        url: "https://www.copyhackers.com/",
        note: "كتابة نصوص بيعية تعتمد على فهم احتياجات الجمهور وإبراز قيمة المنتج ومعالجة اعتراضات العملاء.",
      },
      {
        id: "practice-5",
        title: "Social Media Copywriting",
        url: "https://buffer.com/resources/",
        note: "كتابة منشورات للسوشيال ميديا تناسب طبيعة كل منصة وتحقق التفاعل المطلوب.",
      },
      {
        id: "practice-6",
        title: "Facebook & Instagram Ads Copy",
        url: "https://www.facebook.com/business/learn",
        note: "كتابة إعلانات قصيرة وجذابة تتضمن Hook واضحًا ورسالة تسويقية وCall To Action.",
      },
      {
        id: "practice-7",
        title: "Google Ads Copywriting",
        url: "https://support.google.com/google-ads/",
        note: "كتابة العناوين والأوصاف الإعلانية المتوافقة مع متطلبات Google Ads ونية البحث.",
      },
      {
        id: "practice-8",
        title: "Email Marketing Copywriting",
        url: "https://www.mailchimp.com/resources/",
        note: "كتابة Subject Lines ورسائل بريد إلكتروني تسويقية وحملات ترحيب ومتابعة العملاء.",
      },
      {
        id: "practice-9",
        title: "SEO Copywriting",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "كتابة محتوى متوافق مع SEO يلبي احتياجات المستخدم ويستهدف الكلمات المفتاحية بشكل طبيعي.",
      },
      {
        id: "practice-10",
        title: "Product Description Writing",
        url: "https://www.shopify.com/blog/product-descriptions",
        note: "كتابة وصف احترافي للمنتجات يوضح المميزات والفوائد ويشجع على اتخاذ قرار الشراء.",
      },
      {
        id: "practice-11",
        title: "Brand Voice Development",
        url: "https://www.nngroup.com/articles/tone-of-voice/",
        note: "تحديد شخصية العلامة التجارية ونبرة التواصل وإنشاء دليل Tone of Voice.",
      },
      {
        id: "practice-12",
        title: "Storytelling Copywriting",
        url: "https://storybrand.com/",
        note: "تطبيق تقنيات Storytelling في كتابة المحتوى التسويقي وربط المنتج بمشكلات الجمهور واحتياجاته.",
      },
      {
        id: "practice-13",
        title: "Headline Writing",
        url: "https://www.copyblogger.com/",
        note: "التدرب على كتابة Headlines قوية وجذابة لمقالات المواقع والإعلانات وصفحات الهبوط.",
      },
      {
        id: "practice-14",
        title: "A/B Testing for Copy",
        url: "https://vwo.com/ab-testing/",
        note: "اختبار أكثر من نسخة للنصوص والعناوين والـ CTAs وتحليل تأثيرها على معدلات التحويل.",
      },
      {
        id: "practice-15",
        title: "Real Estate Copywriting",
        url: "https://www.hubspot.com/marketing",
        note: "كتابة محتوى تسويقي للعقارات والمشروعات السكنية يشمل وصف الوحدات والمميزات والمواقع وأنظمة السداد.",
      },
      {
        id: "practice-16",
        title: "Medical Copywriting",
        url: "https://www.nngroup.com/",
        note: "كتابة محتوى طبي مبسط ودقيق مع مراعاة صحة المعلومات وتجنب الوعود الطبية المضللة.",
      },
      {
        id: "practice-17",
        title: "E-commerce Copywriting",
        url: "https://www.shopify.com/blog",
        note: "كتابة محتوى المتاجر الإلكترونية وصفحات التصنيفات والمنتجات والعروض الترويجية.",
      },
      {
        id: "practice-18",
        title: "B2B Copywriting",
        url: "https://www.copyhackers.com/",
        note: "كتابة محتوى للشركات يستهدف صناع القرار ويركز على القيمة التجارية والحلول والنتائج.",
      },
      {
        id: "practice-19",
        title: "Content Repurposing",
        url: "https://buffer.com/resources/",
        note: "تحويل المقالات الطويلة إلى منشورات قصيرة وإيميلات ونصوص فيديو ومحتوى متعدد المنصات.",
      },
      {
        id: "practice-20",
        title: "Copywriting Portfolio Project",
        url: "https://www.behance.net/",
        note: "إنشاء Portfolio احترافي يتضمن نماذج إعلانات وصفحات هبوط وإيميلات ومحتوى مواقع لقطاعات مختلفة.",
      },
    ],
    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Low Engagement on Social Media Posts",
        url: "https://buffer.com/resources/",
        note: "مراجعة قوة الـ Hook وملاءمة المحتوى للجمهور وطريقة العرض ووضوح الرسالة التسويقية.",
      },
      {
        id: "troubleshooting-2",
        title: "Low Conversion Rate on Landing Pages",
        url: "https://unbounce.com/landing-page-articles/",
        note: "مراجعة العنوان الرئيسي والعرض التسويقي والـ CTA ومدى توافق الرسالة مع توقعات الزائر.",
      },
      {
        id: "troubleshooting-3",
        title: "Weak Headlines",
        url: "https://copyblogger.com/",
        note: "إعادة صياغة العناوين لتكون أكثر وضوحًا وجاذبية وارتباطًا باحتياجات الجمهور.",
      },
      {
        id: "troubleshooting-4",
        title: "High Email Unsubscribe Rate",
        url: "https://mailchimp.com/resources/",
        note: "مراجعة تكرار الرسائل وجودة المحتوى ومدى توافق الإيميلات مع اهتمامات المشتركين.",
      },
      {
        id: "troubleshooting-5",
        title: "Low Email Open Rate",
        url: "https://mailchimp.com/resources/",
        note: "تحسين Subject Lines وPreheader ومراجعة توقيت الإرسال وجودة قائمة المشتركين.",
      },
      {
        id: "troubleshooting-6",
        title: "Weak Call To Action",
        url: "https://unbounce.com/landing-page-articles/",
        note: "إعادة كتابة CTA ليكون واضحًا ومحددًا ويشرح الخطوة التالية التي يجب على المستخدم اتخاذها.",
      },
      {
        id: "troubleshooting-7",
        title: "Generic Marketing Messages",
        url: "https://www.copyhackers.com/",
        note: "استبدال العبارات العامة برسائل محددة توضح الفوائد الحقيقية للمنتج أو الخدمة.",
      },
      {
        id: "troubleshooting-8",
        title: "Inconsistent Brand Voice",
        url: "https://www.nngroup.com/articles/tone-of-voice/",
        note: "مراجعة Tone of Voice وتوحيد أسلوب الكتابة والمصطلحات وطريقة مخاطبة الجمهور.",
      },
      {
        id: "troubleshooting-9",
        title: "Poor SEO Content Performance",
        url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
        note: "مراجعة Search Intent وجودة المحتوى وشموليته ومدى تقديمه قيمة حقيقية للقارئ.",
      },
      {
        id: "troubleshooting-10",
        title: "High Bounce Rate on Website Pages",
        url: "https://www.nngroup.com/articles/writing-for-the-web/",
        note: "تحسين وضوح المحتوى والعناوين وتسلسل المعلومات ومدى توافق الصفحة مع توقعات الزائر.",
      },
      {
        id: "troubleshooting-11",
        title: "Product Descriptions Not Converting",
        url: "https://www.shopify.com/blog/product-descriptions",
        note: "إعادة كتابة وصف المنتجات للتركيز على فوائد المنتج واستخداماته ومميزاته والإجابة عن أسئلة العملاء.",
      },
      {
        id: "troubleshooting-12",
        title: "Ad Copy Fatigue",
        url: "https://www.facebook.com/business/learn",
        note: "تطوير زوايا تسويقية جديدة وتغيير Hooks والرسائل الإعلانية مع اختبار نسخ متعددة.",
      },
      {
        id: "troubleshooting-13",
        title: "Unclear Value Proposition",
        url: "https://www.copyhackers.com/",
        note: "توضيح القيمة الأساسية للمنتج أو الخدمة وسبب اختيار العميل لها بدلًا من البدائل المنافسة.",
      },
      {
        id: "troubleshooting-14",
        title: "Content Sounds Too Salesy",
        url: "https://www.nngroup.com/articles/tone-of-voice/",
        note: "تقليل المبالغة والعبارات البيعية المباشرة واستخدام أسلوب أكثر طبيعية يركز على احتياجات العميل.",
      },
      {
        id: "troubleshooting-15",
        title: "Weak Storytelling",
        url: "https://storybrand.com/",
        note: "إعادة بناء القصة حول مشكلة الجمهور والحل الذي يقدمه المنتج والنتيجة المتوقعة.",
      },
      {
        id: "troubleshooting-16",
        title: "Writing for the Wrong Audience",
        url: "https://blog.hubspot.com/marketing/buyer-persona-research",
        note: "مراجعة Buyer Persona واحتياجات الجمهور ومستوى معرفته وطريقة اتخاذه للقرار.",
      },
      {
        id: "troubleshooting-17",
        title: "Low Google Ads CTR",
        url: "https://support.google.com/google-ads/",
        note: "تحسين ارتباط العناوين بنية البحث والكلمات المستهدفة والعرض والرسالة الإعلانية.",
      },
      {
        id: "troubleshooting-18",
        title: "Content Repetition",
        url: "https://copyblogger.com/",
        note: "إزالة التكرار وإعادة تنظيم الأفكار وإضافة معلومات وأمثلة وزوايا جديدة.",
      },
      {
        id: "troubleshooting-19",
        title: "Weak Content Structure",
        url: "https://www.nngroup.com/articles/how-users-read-on-the-web/",
        note: "تقسيم المحتوى إلى عناوين فرعية وفقرات قصيرة وقوائم منظمة لتحسين سهولة القراءة.",
      },
      {
        id: "troubleshooting-20",
        title: "Copywriting Portfolio Gaps",
        url: "https://www.behance.net/",
        note: "تطوير نماذج أعمال متنوعة وإضافة Case Studies توضح الهدف من كل مشروع والقرارات الكتابية والنتائج عند توافرها.",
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
          title: "Research & Audience Understanding",
          url: "https://blog.hubspot.com/marketing/buyer-persona-research",
          note: "البحث عن الجمهور المستهدف وفهم احتياجاته ومشكلاته واهتماماته وتجميع المعلومات اللازمة قبل الكتابة.",
        },
        {
          id: "junior-day-2",
          title: "Competitor Content Research",
          url: "https://www.semrush.com/",
          note: "تحليل محتوى المنافسين والإعلانات والرسائل التسويقية لاكتشاف الفرص والزوايا المختلفة.",
        },
        {
          id: "junior-day-3",
          title: "Writing Social Media Captions",
          url: "https://buffer.com/resources/",
          note: "كتابة Captions لمنشورات Facebook وInstagram مع مراعاة طبيعة كل منصة والجمهور المستهدف.",
        },
        {
          id: "junior-day-4",
          title: "Writing Headlines & Hooks",
          url: "https://copyblogger.com/",
          note: "إنشاء عناوين افتتاحية وHooks جذابة لاستخدامها في الإعلانات والمنشورات والمقالات.",
        },
        {
          id: "junior-day-5",
          title: "Product Description Writing",
          url: "https://www.shopify.com/blog/product-descriptions",
          note: "كتابة أوصاف المنتجات مع توضيح المميزات والفوائد والاستخدامات بطريقة تسويقية.",
        },
        {
          id: "junior-day-6",
          title: "Website Content Writing",
          url: "https://www.nngroup.com/articles/writing-for-the-web/",
          note: "كتابة محتوى صفحات المواقع والخدمات والتعريف بالشركات بطريقة واضحة ومنظمة.",
        },
        {
          id: "junior-day-7",
          title: "SEO Content Writing",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "كتابة محتوى مقالات وصفحات متوافق مع Search Intent وإرشادات المحتوى المفيد.",
        },
        {
          id: "junior-day-8",
          title: "Editing & Proofreading",
          url: "https://www.grammarly.com/",
          note: "مراجعة النصوص وتصحيح الأخطاء اللغوية والإملائية وتحسين وضوح الجمل وسلاسة القراءة.",
        },
        {
          id: "junior-day-9",
          title: "Writing Marketing Emails",
          url: "https://mailchimp.com/resources/",
          note: "كتابة رسائل بريد إلكتروني تسويقية وعناوين جذابة ومحتوى واضح يتضمن CTA مناسبًا.",
        },
        {
          id: "junior-day-10",
          title: "Creating Ad Copy Variations",
          url: "https://www.facebook.com/business/learn",
          note: "إنشاء عدة نسخ إعلانية بزوايا مختلفة لاختبار الرسائل والـ Hooks والـ CTAs.",
        },
        {
          id: "junior-day-11",
          title: "Following Brand Guidelines",
          url: "https://www.nngroup.com/articles/tone-of-voice/",
          note: "مراجعة دليل العلامة التجارية والالتزام بنبرة الصوت والمصطلحات والأسلوب المعتمد.",
        },
        {
          id: "junior-day-12",
          title: "Building a Copywriting Portfolio",
          url: "https://www.behance.net/",
          note: "تجميع نماذج الكتابة وتنظيمها داخل Portfolio يعرض تنوع المهارات والقطاعات.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Developing Copywriting Strategy",
          url: "https://blog.hubspot.com/marketing/content-marketing-strategy",
          note: "وضع استراتيجية الكتابة التسويقية بناءً على أهداف البيزنس والجمهور والمنتج ومراحل رحلة العميل.",
        },
        {
          id: "senior-day-2",
          title: "Brand Voice Strategy",
          url: "https://www.nngroup.com/articles/tone-of-voice/",
          note: "تطوير وإدارة Tone of Voice وتحديد أسلوب التواصل الموحد عبر جميع القنوات التسويقية.",
        },
        {
          id: "senior-day-3",
          title: "Landing Page Copy Optimization",
          url: "https://unbounce.com/landing-page-articles/",
          note: "مراجعة وتحسين محتوى صفحات الهبوط لزيادة وضوح العرض وتحسين معدلات التحويل.",
        },
        {
          id: "senior-day-4",
          title: "Campaign Messaging Development",
          url: "https://www.copyhackers.com/",
          note: "تطوير الرسائل الرئيسية للحملات الإعلانية وتحديد الزوايا التسويقية والـ Key Messages.",
        },
        {
          id: "senior-day-5",
          title: "Working with Marketing Teams",
          url: "https://www.atlassian.com/agile/project-management",
          note: "التنسيق مع فرق التسويق والتصميم والإعلانات والمبيعات لضمان اتساق الرسائل وتحقيق أهداف الحملات.",
        },
        {
          id: "senior-day-6",
          title: "Conversion Copywriting Analysis",
          url: "https://www.copyhackers.com/",
          note: "تحليل رحلة العميل والاعتراضات ونقاط التردد وإعادة صياغة المحتوى لتحسين فرص التحويل.",
        },
        {
          id: "senior-day-7",
          title: "A/B Testing & Copy Experiments",
          url: "https://vwo.com/ab-testing/",
          note: "إدارة اختبارات نسخ العناوين والإعلانات والصفحات وتحليل النتائج لاتخاذ قرارات مبنية على البيانات.",
        },
        {
          id: "senior-day-8",
          title: "SEO Content Strategy",
          url: "https://developers.google.com/search/docs/fundamentals/creating-helpful-content",
          note: "التنسيق مع فريق SEO لتطوير استراتيجية المحتوى وتحسين الصفحات بما يتوافق مع نية البحث واحتياجات الجمهور.",
        },
        {
          id: "senior-day-9",
          title: "Managing Email Campaign Copy",
          url: "https://mailchimp.com/resources/",
          note: "الإشراف على محتوى حملات البريد الإلكتروني وتقسيم الجمهور وتطوير الرسائل حسب مراحل رحلة العميل.",
        },
        {
          id: "senior-day-10",
          title: "Reviewing & Editing Copy",
          url: "https://www.grammarly.com/",
          note: "مراجعة النصوص التي يكتبها الفريق وتحسين جودتها وضمان التزامها بالاستراتيجية والـ Brand Voice.",
        },
        {
          id: "senior-day-11",
          title: "Creative Brief Development",
          url: "https://www.adobe.com/creativecloud/business/teams.html",
          note: "إعداد Creative Briefs واضحة للمصممين وفرق الإنتاج تتضمن الهدف والجمهور والرسالة الأساسية والمخرجات المطلوبة.",
        },
        {
          id: "senior-day-12",
          title: "Competitor Messaging Analysis",
          url: "https://www.semrush.com/",
          note: "تحليل رسائل المنافسين والـ Positioning والعروض التسويقية لتحديد فرص التميز.",
        },
        {
          id: "senior-day-13",
          title: "Managing Copywriting Projects",
          url: "https://www.atlassian.com/agile/project-management",
          note: "توزيع مهام الكتابة ومراجعة المواعيد النهائية ومتابعة جودة التسليمات وإدارة أولويات الفريق.",
        },
        {
          id: "senior-day-14",
          title: "Performance Reporting",
          url: "https://analytics.google.com/",
          note: "تحليل أداء المحتوى والحملات باستخدام مؤشرات مثل CTR وConversion Rate وEngagement ومعدلات التفاعل.",
        },
        {
          id: "senior-day-15",
          title: "Building Copywriting Guidelines",
          url: "https://www.nngroup.com/articles/tone-of-voice/",
          note: "إنشاء وتحديث دليل الكتابة الخاص بالعلامة التجارية لتوحيد أسلوب المحتوى وضمان جودة المخرجات.",
        },
        {
          id: "senior-day-16",
          title: "Copywriting Team Development",
          url: "https://www.copyblogger.com/",
          note: "تدريب أعضاء فريق الكتابة وتقديم Feedback عملي وتطوير مهارات البحث والإقناع والتحرير.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات التي تظهر في بطاقة النظرة العامة
     * ----------------------------------------------------- */

    skills: [
      "Copywriting",

      "Content Writing",

      "Marketing Copywriting",

      "SEO Copywriting",

      "Creative Writing",

      "Persuasive Writing",

      "Storytelling",

      "Brand Voice Development",

      "Brand Messaging",

      "Audience Research",

      "Customer Psychology",

      "Buyer Persona Research",

      "Market Research",

      "Competitor Analysis",

      "Headline Writing",

      "Hook Writing",

      "CTA Writing",

      "Landing Page Copywriting",

      "Website Copywriting",

      "Product Description Writing",

      "E-commerce Copywriting",

      "Email Copywriting",

      "Email Marketing",

      "Social Media Copywriting",

      "Facebook Ads Copywriting",

      "Google Ads Copywriting",

      "Video Script Writing",

      "Ad Script Writing",

      "Sales Page Copywriting",

      "Long-form Copywriting",

      "Short-form Copywriting",

      "AIDA Framework",

      "PAS Framework",

      "BAB Framework",

      "Content Strategy",

      "Content Planning",

      "Keyword Research",

      "Search Intent Analysis",

      "On-page SEO",

      "Content Optimization",

      "AI-assisted Writing",

      "ChatGPT",

      "Editing & Proofreading",

      "Grammar & Language Skills",

      "Persuasion Techniques",

      "Conversion Rate Optimization",

      "A/B Testing",

      "Performance Analysis",

      "Research Skills",

      "Communication Skills",

      "Creative Thinking",

      "Time Management",
    ],
  };
  /* =========================================================
   * ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Copywriter
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التسويق والنمو / كتابة المحتوى الإعلاني",

      level: "الدور الوظيفي",

      title: "Copywriter",

      arabicTitle: "كاتب محتوى إعلاني",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء لتطوير مهارات كتابة المحتوى الإعلاني والتسويقي وتحويل الأفكار إلى رسائل مؤثرة تحقق أهداف العلامات التجارية.",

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
        "يتولى كتابة وتطوير النصوص التسويقية والإعلانية التي تهدف إلى جذب انتباه الجمهور وإقناعه باتخاذ إجراء معين، مثل شراء منتج أو الاشتراك في خدمة أو التسجيل في موقع. يعمل على فهم الجمهور المستهدف وتحليل احتياجاته وتطوير الرسائل التسويقية وصوت العلامة التجارية وكتابة الإعلانات وصفحات الهبوط ورسائل البريد الإلكتروني ومحتوى السوشيال ميديا بالتعاون مع فرق التسويق والتصميم.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "كتابة الإعلانات التسويقية والإبداعية",

        "تطوير Brand Voice وBrand Messaging",

        "دراسة الجمهور المستهدف وتحليل سلوك العملاء",

        "كتابة Headlines وHooks جذابة",

        "كتابة Landing Pages وصفحات المبيعات",

        "كتابة إعلانات Facebook وGoogle",

        "كتابة محتوى السوشيال ميديا",

        "كتابة رسائل Email Marketing",

        "كتابة وصف المنتجات والخدمات",

        "تطبيق نماذج الإقناع مثل AIDA وPAS وBAB",

        "كتابة Scripts للفيديوهات والإعلانات",

        "تحسين المحتوى لمحركات البحث SEO Copywriting",

        "تحليل أداء الإعلانات ومعدلات التحويل",

        "تنفيذ A/B Testing لتحسين النصوص",

        "التعاون مع فرق التصميم والتسويق والمبيعات",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على أفضل المصادر التعليمية وقنوات الخبراء والمجتمعات المتخصصة في Copywriting وAdvertising وContent Marketing وعلم نفس المستهلك.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Copywriter",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لكاتب المحتوى الإعلاني حسب مستوى الخبرة، بداية من البحث وكتابة النصوص وحتى تطوير الاستراتيجيات الإبداعية وتحسين معدلات التحويل.",

      junior: "Junior Copywriter",

      senior: "Senior Copywriter",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة والأدوات والتطبيقات والمشكلات ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد لتطوير مهارات Copywriting.",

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

      crumb: "Marketing & Growth / Copywriting",

      level: "ROLE PROFILE",

      title: "Copywriter",

      arabicTitle: "Advertising & Marketing Copywriter",

      intro:
        "A professional resource library covering learning materials, knowledge references, professional tools, practical projects, troubleshooting, and performance metrics for developing persuasive marketing and advertising copy that drives audience engagement and conversions.",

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
        "Creates persuasive marketing and advertising content designed to attract audience attention, communicate brand value, and encourage specific actions such as purchasing products, subscribing to services, or signing up. Researches target audiences, understands customer psychology, develops brand messaging, and writes advertisements, landing pages, email campaigns, product descriptions, and social media content in collaboration with marketing, design, and sales teams.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Advertising and creative copywriting",

        "Brand voice and brand messaging development",

        "Target audience research and customer behavior analysis",

        "Writing compelling headlines and hooks",

        "Landing page and sales page copywriting",

        "Facebook Ads and Google Ads copywriting",

        "Social media copywriting",

        "Email marketing copywriting",

        "Product and service description writing",

        "Persuasion frameworks: AIDA, PAS, and BAB",

        "Video and advertising scriptwriting",

        "SEO copywriting and content optimization",

        "Advertising performance and conversion analysis",

        "A/B testing and copy optimization",

        "Collaboration with marketing, design, and sales teams",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, knowledge references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational resources, expert channels, and professional communities covering Copywriting, Advertising, Content Marketing, and Consumer Psychology.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Copywriter",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from audience research and writing persuasive copy to developing creative strategies and improving conversion rates.",

      junior: "Junior Copywriter",

      senior: "Senior Copywriter",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines copywriting knowledge, professional tools, practical projects, troubleshooting, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };
  /* =========================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Copywriter] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "04-copywriter",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Copywriter] Failed to register profile.");

    return;
  }

  console.info("[Copywriter] Profile registered successfully.");
})();
