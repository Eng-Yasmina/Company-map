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

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Manual Advertising Copywriting",
          year: "قبل انتشار الحوسبة",
          url: "",
          note: "كتابة نصوص الإعلانات والعناوين والشعارات يدويًا، وتجربة صيغ مختلفة للرسالة الإعلانية قبل اعتماد النسخة النهائية.",
        },
        {
          id: "before-2",
          title: "Customer Interviews and Market Research",
          year: "القرن العشرين",
          url: "",
          note: "إجراء مقابلات مع العملاء ومندوبي المبيعات لفهم احتياجات الجمهور واعتراضاته ودوافع الشراء، واستخدام النتائج في صياغة الرسائل الإعلانية.",
        },
        {
          id: "before-3",
          title: "Print Advertising and Direct Mail",
          year: "القرن العشرين",
          url: "",
          note: "كتابة إعلانات الصحف والمجلات والبروشورات والرسائل البريدية المباشرة، مع صياغة Headline وBody Copy وCall to Action يحفز القارئ على الاستجابة.",
        },
        {
          id: "before-4",
          title: "Manual A/B Copy Testing",
          year: "القرن العشرين",
          url: "",
          note: "تجربة أكثر من عنوان أو رسالة إعلانية باستخدام نسخ مختلفة من الإعلانات أو الحملات البريدية، ومقارنة استجابة الجمهور لمعرفة الصياغة الأكثر تأثيرًا.",
        },
        {
          id: "before-5",
          title: "Physical Swipe Files",
          year: "القرن العشرين",
          url: "",
          note: "جمع قصاصات الإعلانات والعناوين والرسائل التسويقية الناجحة في ملفات ورقية مصنفة حسب المجال ونوع الإعلان لاستخدامها كمراجع للإلهام والتحليل.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Google Ads",
          year: 2000,
          url: "https://ads.google.com/",
          note: "إنشاء الإعلانات النصية وإدارة الحملات على محرك البحث، وكتابة Headlines وDescriptions ومتابعة أداء الإعلانات وتحسينها.",
        },
        {
          id: "tool-2",
          title: "Mailchimp",
          year: 2001,
          url: "https://mailchimp.com/",
          note: "إنشاء وإدارة حملات البريد الإلكتروني وكتابة Subject Lines والرسائل التسويقية وتنظيم قوائم المشتركين ومتابعة معدلات الفتح والنقر.",
        },
        {
          id: "tool-3",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/microsoft-365/word",
          note: "كتابة وتنسيق النصوص الإعلانية والـ Sales Letters والمقترحات التسويقية، ومراجعة النسخ المختلفة قبل تسليمها.",
        },
        {
          id: "tool-4",
          title: "LanguageTool",
          year: 2003,
          url: "https://languagetool.org/",
          note: "مراجعة الأخطاء اللغوية والإملائية وعلامات الترقيم وتحسين جودة النصوص بعدة لغات، ومنها العربية والإنجليزية بدرجات دعم مختلفة.",
        },
        {
          id: "tool-5",
          title: "Google Docs",
          year: 2006,
          url: "https://docs.google.com/",
          note: "كتابة النصوص ومشاركتها والتعاون مع فرق التسويق والعملاء وإضافة التعليقات ومراجعة التعديلات على النسخ الإعلانية.",
        },
        {
          id: "tool-6",
          title: "Google Sheets",
          year: 2006,
          url: "https://sheets.google.com/",
          note: "تنظيم مكتبات الإعلانات وContent Calendars ومتابعة نسخ الإعلانات ونتائج اختبارات A/B ومقارنة أداء الرسائل.",
        },
        {
          id: "tool-7",
          title: "HubSpot",
          year: 2006,
          url: "https://www.hubspot.com/",
          note: "إدارة بيانات العملاء المحتملين وحملات التسويق ورسائل البريد الإلكتروني، وربط الرسائل التسويقية بمراحل Customer Journey.",
        },
        {
          id: "tool-8",
          title: "Portent Title Maker",
          year: 2009,
          url: "https://www.portent.com/tools/title-maker",
          note: "توليد أفكار متنوعة للعناوين الإبداعية واستخدامها كنقطة بداية لتطوير Headlines جذابة للمحتوى والحملات.",
        },
        {
          id: "tool-9",
          title: "Grammarly",
          year: 2009,
          url: "https://www.grammarly.com/",
          note: "مراجعة القواعد والإملاء والوضوح والأسلوب في النصوص الإنجليزية، وتحسين صياغة الإعلانات والرسائل التسويقية.",
        },
        {
          id: "tool-10",
          title: "Hemingway Editor",
          year: 2013,
          url: "https://hemingwayapp.com/",
          note: "تحسين وضوح النصوص الإنجليزية وتقليل الجمل المعقدة والكلمات غير الضرورية، خصوصًا في الإعلانات والرسائل القصيرة.",
        },
        {
          id: "tool-11",
          title: "Ubersuggest",
          year: 2013,
          url: "https://neilpatel.com/ubersuggest/",
          note: "البحث عن الكلمات المفتاحية وتحليل المنافسين واكتشاف أفكار المحتوى وعبارات البحث التي يمكن توظيفها في صفحات الهبوط والإعلانات.",
        },
        {
          id: "tool-12",
          title: "Google Trends",
          year: 2006,
          url: "https://trends.google.com/",
          note: "تحليل اهتمامات الجمهور والموضوعات الرائجة ومقارنة اتجاهات البحث حسب المنطقة والفترة الزمنية لاكتشاف زوايا تسويقية مناسبة.",
        },
        {
          id: "tool-13",
          title: "Ahrefs",
          year: 2010,
          url: "https://ahrefs.com/",
          note: "تحليل الكلمات المفتاحية والمنافسين والموضوعات والفرص المتاحة للمحتوى، واكتشاف احتياجات الجمهور من خلال بيانات البحث.",
        },
        {
          id: "tool-14",
          title: "VWO",
          year: 2010,
          url: "https://vwo.com/",
          note: "تنفيذ اختبارات A/B على صفحات الهبوط والعناصر التسويقية، ومقارنة تأثير العناوين والرسائل وأزرار CTA على معدلات التحويل.",
        },
        {
          id: "tool-15",
          title: "Unbounce",
          year: 2009,
          url: "https://unbounce.com/",
          note: "إنشاء صفحات الهبوط واختبار عناصرها ونصوصها وتحسين ترتيب الرسائل والعناوين وأزرار CTA لزيادة معدلات التحويل.",
        },
        {
          id: "tool-16",
          title: "WordCounter",
          year: 2008,
          url: "https://wordcounter.net/",
          note: "حساب عدد الكلمات والحروف ومراجعة طول النصوص التسويقية، والتأكد من الالتزام بقيود الكتابة في الإعلانات والمنشورات.",
        },
        {
          id: "tool-17",
          title: "Trello",
          year: 2011,
          url: "https://trello.com/",
          note: "إدارة مهام الكتابة ومراحل مراجعة المحتوى وتسليم المشروعات، وتنظيم النسخ الإعلانية حسب حالة كل مهمة.",
        },
        {
          id: "tool-18",
          title: "DeepL Translator",
          year: 2017,
          url: "https://www.deepl.com/translator",
          note: "المساعدة في ترجمة النصوص بين اللغات مع مراجعة المعنى والنبرة التسويقية والتأكد من أن الرسالة مناسبة ثقافيًا للجمهور المستهدف.",
        },
        {
          id: "tool-19",
          title: "QuillBot",
          year: 2017,
          url: "https://quillbot.com/",
          note: "إعادة صياغة الجمل وتحسين وضوح النصوص وتطوير بدائل مختلفة للصياغة، مع مراجعة المعنى والحفاظ على الرسالة الإعلانية الأصلية.",
        },
        {
          id: "tool-20",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم الأفكار وخطط المحتوى ومكتبة النصوص الإعلانية والمشروعات، وتوثيق Brand Voice ونسخ الحملات المختلفة.",
        },
        {
          id: "tool-21",
          title: "Semrush",
          year: 2008,
          url: "https://www.semrush.com/",
          note: "البحث عن الكلمات المفتاحية وتحليل المنافسين وتخطيط المحتوى وتحسينه، واكتشاف فرص استخدام عبارات بحث مناسبة في النصوص التسويقية.",
        },
        {
          id: "tool-22",
          title: "AnswerThePublic",
          year: 2014,
          url: "https://answerthepublic.com/",
          note: "اكتشاف الأسئلة والموضوعات التي يبحث عنها الجمهور لبناء أفكار المحتوى وفهم احتياجات العملاء والاعتراضات المحتملة.",
        },
        {
          id: "tool-23",
          title: "AlsoAsked",
          year: 2019,
          url: "https://alsoasked.com/",
          note: "اكتشاف الأسئلة المرتبطة بموضوع معين وفهم احتياجات الباحثين، واستخدامها في تطوير الرسائل التسويقية والإجابة عن اعتراضات العملاء.",
        },
        {
          id: "tool-24",
          title: "CoSchedule Headline Studio",
          year: 2014,
          url: "https://coschedule.com/headline-studio",
          note: "تحليل العناوين وتطويرها لتكون أكثر جذبًا ووضوحًا، ومراجعة عناصر مثل اختيار الكلمات وطول العنوان وملاءمته للجمهور.",
        },
        {
          id: "tool-25",
          title: "Canva",
          year: 2013,
          url: "https://www.canva.com/",
          note: "تصميم المحتوى الإعلاني والمنشورات والعروض التقديمية بالتعاون مع فريق التصميم، وتجهيز نماذج بصرية لتوضيح فكرة الحملة.",
        },
        {
          id: "tool-26",
          title: "Hotjar",
          year: 2014,
          url: "https://www.hotjar.com/",
          note: "فهم سلوك المستخدمين داخل الصفحات من خلال الخرائط الحرارية وتسجيلات الجلسات، واكتشاف المواضع التي لا ينتبه إليها الزوار أو يتوقفون عندها.",
        },
        {
          id: "tool-27",
          title: "Meta Ads Manager",
          year: 2012,
          url: "https://adsmanager.facebook.com/",
          note: "إعداد وإدارة الحملات الإعلانية على Facebook وInstagram ومقارنة أداء النصوص والعناوين والـ Creative Variations.",
        },
        {
          id: "tool-28",
          title: "Microsoft Clarity",
          year: 2020,
          url: "https://clarity.microsoft.com/",
          note: "تحليل تفاعل المستخدمين مع صفحات الموقع باستخدام Heatmaps وSession Recordings، واكتشاف المشكلات التي تؤثر على فهم الرسالة التسويقية والتحويل.",
        },
        {
          id: "tool-29",
          title: "Foreplay",
          year: 2021,
          url: "https://www.foreplay.co/",
          note: "جمع وتنظيم وتحليل الإعلانات الإبداعية من مكتبات الإعلانات وبناء Swipe File رقمي للرجوع إلى أمثلة الحملات والـ Hooks والـ Offers.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Anyword",
          year: 2013,
          url: "https://www.anyword.com/",
          note: "تطوير النصوص الإعلانية باستخدام التحليلات التنبؤية للأداء، ومقارنة بدائل العناوين والرسائل التسويقية واختيار الصيغ المرشحة لتحقيق نتائج أفضل.",
        },
        {
          id: "ai-2",
          title: "Copy.ai",
          year: 2020,
          url: "https://www.copy.ai/",
          note: "توليد أفكار ومسودات للنصوص التسويقية والإعلانات ورسائل البريد الإلكتروني، وتطوير Variations متعددة للـ Headlines والـ CTAs.",
        },
        {
          id: "ai-3",
          title: "Jasper AI",
          year: 2021,
          url: "https://www.jasper.ai/",
          note: "إنشاء محتوى تسويقي متوافق مع أسلوب العلامة التجارية وحملاتها، وتطوير إعلانات ورسائل وصفحات تسويقية مع الحفاظ على Brand Voice.",
        },
        {
          id: "ai-4",
          title: "Writesonic",
          year: 2021,
          url: "https://writesonic.com/",
          note: "المساعدة في كتابة الإعلانات والمقالات وصفحات الهبوط والمحتوى التسويقي، وتطوير مسودات يمكن تعديلها لتناسب العرض والجمهور.",
        },
        {
          id: "ai-5",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "البحث عن الأفكار وتحليل الجمهور وتطوير زوايا الكتابة وإنشاء المسودات وتحسين النصوص التسويقية، وتجربة عدة Hooks وHeadlines وCTAs.",
        },
        {
          id: "ai-6",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث وجمع المعلومات والمصادر الأولية لدعم كتابة النصوص التسويقية، والتحقق من ادعاءات المنتج والسوق قبل استخدامها في الإعلان.",
        },
        {
          id: "ai-7",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل Briefs والمستندات الطويلة وتطوير زوايا الرسائل الإعلانية وكتابة نسخ متعددة مع الحفاظ على سياق العلامة التجارية ونبرة التواصل.",
        },
        {
          id: "ai-8",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "البحث وتطوير الأفكار وتحليل المعلومات وتوليد مسودات للنصوص التسويقية، والمساعدة في فهم الجمهور ومقارنة الرسائل والبدائل الإعلانية.",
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
      /* =====================================================
       * AI-ASSISTED COPYWRITING
       * =================================================== */

      aiAssisted: {
        research: {
          title: "AI-Assisted Copywriting Research",
          description:
            "استخدام AI لفهم دوافع الشراء واعتراضات العملاء وتحليل رسائل المنافسين واكتشاف الزوايا التسويقية قبل كتابة الـ Copy.",
          days: [
            {
              id: "ai-research-1",
              title: "يوم تحليل Customer Pain Points",
              url: "https://chatgpt.com/",
              note: "تحليل مقابلات العملاء والتقييمات والتعليقات ورسائل خدمة العملاء باستخدام AI لاستخراج المشكلات والاحتياجات التي يمكن أن تعالجها الرسائل التسويقية.",
            },
            {
              id: "ai-research-2",
              title: "يوم اكتشاف Buying Motivations",
              url: "https://www.perplexity.ai/",
              note: "البحث عن دوافع الشراء والنتائج التي يبحث عنها العملاء في المنتج أو الخدمة، وتصنيفها إلى دوافع وظيفية وعاطفية وعملية بناءً على بيانات ومصادر متاحة.",
            },
            {
              id: "ai-research-3",
              title: "يوم تحليل Customer Objections",
              url: "https://chatgpt.com/",
              note: "تحليل اعتراضات العملاء مثل السعر والثقة والجودة وصعوبة الاستخدام، وتجهيز قائمة بالأسئلة والمخاوف التي يجب أن يجيب عنها الـ Copy.",
            },
            {
              id: "ai-research-4",
              title: "يوم تحليل Competitor Messaging",
              url: "https://www.semrush.com/",
              note: "مراجعة إعلانات وصفحات المنافسين وتحليل الـ Headlines والـ Value Propositions والعروض والـ CTAs، واكتشاف فرص التميز في الرسائل.",
            },
            {
              id: "ai-research-5",
              title: "يوم تحليل Voice of Customer",
              url: "https://www.chatgpt.com/",
              note: "تجميع العبارات الفعلية التي يستخدمها العملاء في Reviews وSurveys والتعليقات، واستخراج الكلمات والتعبيرات التي تعكس احتياجاتهم لاستخدامها في صياغة الرسائل التسويقية.",
            },
            {
              id: "ai-research-6",
              title: "يوم اكتشاف Unique Selling Proposition",
              url: "https://chatgpt.com/",
              note: "تحليل مواصفات المنتج ومميزاته ومقارنته بالبدائل المتاحة لاستخراج نقاط التميز الحقيقية التي يمكن تحويلها إلى Value Proposition واضحة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Copy Analysis",
          description:
            "استخدام AI لتحليل قوة الرسائل التسويقية ووضوح العرض ومدى ملاءمة النص للجمهور وقياس نتائج الـ Copy باستخدام البيانات الفعلية.",
          days: [
            {
              id: "ai-analysis-1",
              title: "يوم تقييم قوة الـ Headlines",
              url: "https://chatgpt.com/",
              note: "تحليل العناوين من حيث وضوح الرسالة وقوة الفائدة والارتباط بالجمهور والتميّز، وإعداد بدائل مختلفة لاختبارها.",
            },
            {
              id: "ai-analysis-2",
              title: "يوم تحليل Landing Page Copy",
              url: "https://unbounce.com/",
              note: "مراجعة محتوى صفحة الهبوط وتحليل وضوح الـ Value Proposition وترتيب الفوائد والاعتراضات والـ CTA، وتحديد الأجزاء التي قد تسبب ترددًا لدى العميل.",
            },
            {
              id: "ai-analysis-3",
              title: "يوم تحليل Ad Copy Performance",
              url: "https://www.facebook.com/business/tools/ads-manager",
              note: "تحليل بيانات الإعلانات مثل CTR وCPC وConversion Rate ومقارنة أداء الرسائل والزوايا المختلفة، واستخدام AI لاستخراج الأنماط من النتائج.",
            },
            {
              id: "ai-analysis-4",
              title: "يوم تحليل Conversion Barriers",
              url: "https://chatgpt.com/",
              note: "تحليل رحلة العميل والـ Landing Page والـ Checkout Reviews لاكتشاف الأسئلة والمخاوف ونقاط الاحتكاك التي قد تمنع إتمام عملية الشراء.",
            },
            {
              id: "ai-analysis-5",
              title: "يوم تحليل Email Copy",
              url: "https://mailchimp.com/",
              note: "تحليل أداء Subject Lines وOpen Rate وClick Rate وConversions حسب البيانات المتاحة، وتحديد الرسائل التي تحتاج إلى تحسين.",
            },
            {
              id: "ai-analysis-6",
              title: "يوم تحليل Brand Persuasion",
              url: "https://chatgpt.com/",
              note: "مراجعة الرسائل التسويقية للتأكد من اتساقها مع شخصية العلامة التجارية، وتقييم التوازن بين الإقناع والوضوح والمصداقية وتجنب الوعود المبالغ فيها.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Copywriting Production",
          description:
            "استخدام أدوات AI لإنتاج وتطوير نسخ إعلانية وتسويقية متعددة، مع التحكم في الرسالة والإقناع والـ Brand Voice.",
          days: [
            {
              id: "ai-production-1",
              title: "يوم إنتاج Ad Copy Variations",
              url: "https://chatgpt.com/",
              note: "إنشاء نسخ إعلانية متعددة لنفس المنتج باستخدام زوايا تسويقية مختلفة مثل Pain Point وBenefits وSocial Proof وProblem-Solution، ثم تجهيزها للاختبار.",
            },
            {
              id: "ai-production-2",
              title: "يوم كتابة High-Converting Headlines",
              url: "https://www.copy.ai/",
              note: "استخدام Copy.ai لتوليد اقتراحات Headlines وHooks وSubheadlines وفق الجمهور والعرض والهدف الإعلاني، ثم تحريرها واختيار الأنسب.",
            },
            {
              id: "ai-production-3",
              title: "يوم كتابة Landing Page Copy",
              url: "https://chatgpt.com/",
              note: "إنتاج مسودات Hero Section وValue Proposition وBenefits وTestimonials وFAQs وCTAs لصفحات الهبوط، مع ترتيب الرسائل وفق رحلة اتخاذ القرار.",
            },
            {
              id: "ai-production-4",
              title: "يوم كتابة Product Sales Copy",
              url: "https://www.copy.ai/",
              note: "تحويل مواصفات المنتج إلى رسائل بيعية تركز على النتائج والفوائد والاستخدامات والاعتراضات، مع الالتزام بالمعلومات المؤكدة عن المنتج.",
            },
            {
              id: "ai-production-5",
              title: "يوم كتابة Email Sales Sequences",
              url: "https://chatgpt.com/",
              note: "إنشاء سلسلة رسائل بريد إلكتروني تشمل Welcome وNurture وAbandoned Cart وPromotional Emails، مع تحديد هدف كل رسالة والـ CTA المناسب.",
            },
            {
              id: "ai-production-6",
              title: "يوم كتابة Direct Response Copy",
              url: "https://www.copy.ai/",
              note: "إنتاج نسخ إعلانية مباشرة تعتمد على عرض واضح ومشكلة محددة وفائدة قابلة للفهم ودعوة لاتخاذ إجراء، مع تجنب الادعاءات غير المثبتة.",
            },
            {
              id: "ai-production-7",
              title: "يوم تطوير Brand Voice Copy",
              url: "https://chatgpt.com/",
              note: "استخدام أمثلة الكتابة المعتمدة ودليل العلامة التجارية لإنتاج نسخ تحافظ على أسلوب التواصل والمصطلحات والشخصية عبر القنوات المختلفة.",
            },
            {
              id: "ai-production-8",
              title: "يوم إنتاج Video Ad Scripts",
              url: "https://www.jasper.ai/",
              note: "تجهيز Scripts للإعلانات المرئية تتضمن Hook والمشكلة والحل وإثبات القيمة والعرض والـ CTA، مع اقتراح أكثر من زاوية للفيديو.",
            },
          ],
        },

        automation: {
          title: "AI Copywriting Workflow Automation",
          description:
            "أتمتة عمليات البحث وتجهيز الـ Copy Variations والمراجعة وتنظيم الاختبارات والتقارير باستخدام AI وربط أدوات التسويق.",
          days: [
            {
              id: "ai-automation-1",
              title: "يوم أتمتة استقبال Copywriting Briefs",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يستقبل طلبات كتابة الإعلانات وصفحات الهبوط من Forms، ويستخرج المنتج والجمهور والعرض والهدف والمنصة والموعد النهائي.",
            },
            {
              id: "ai-automation-2",
              title: "يوم أتمتة تحليل Customer Reviews",
              url: "https://n8n.io/",
              note: "جمع Reviews من المصادر المصرح بها وإرسالها إلى AI لتصنيفها حسب المميزات والاعتراضات والشكاوى ودوافع الشراء، ثم حفظ النتائج في قاعدة بيانات أو جدول.",
            },
            {
              id: "ai-automation-3",
              title: "يوم أتمتة إنتاج Ad Variations",
              url: "https://www.make.com/",
              note: "ربط الـ Creative Brief بنموذج AI لتوليد عدة نسخ إعلانية وفق زوايا محددة، ثم تنظيمها في Google Sheets أو نظام إدارة المهام لمراجعتها.",
            },
            {
              id: "ai-automation-4",
              title: "يوم أتمتة Copy Quality Review",
              url: "https://n8n.io/",
              note: "إنشاء Workflow يراجع النصوص تلقائيًا وفق معايير مثل وضوح العرض ووجود CTA والالتزام بالـ Brand Voice واكتشاف الادعاءات التي تحتاج إلى إثبات.",
            },
            {
              id: "ai-automation-5",
              title: "يوم أتمتة A/B Testing Reports",
              url: "https://www.make.com/",
              note: "جمع نتائج اختبارات الإعلانات والصفحات من المصادر المتاحة ومقارنتها، ثم استخدام AI لإعداد ملخص يوضح أداء كل نسخة والنتائج التي تدعمها البيانات.",
            },
            {
              id: "ai-automation-6",
              title: "يوم أتمتة Email Personalization",
              url: "https://n8n.io/",
              note: "ربط بيانات تقسيم العملاء بنظام البريد الإلكتروني لتجهيز مسودات رسائل مختلفة حسب شريحة العميل ومرحلة الشراء، مع مراجعة الرسائل قبل تفعيل الحملات.",
            },
          ],
        },

        appBuilder: {
          title: "AI Copywriting Apps & Tools Building",
          description:
            "بناء تطبيقات متخصصة تساعد Copywriters في تحليل العملاء وإنتاج النسخ الإعلانية وإدارة الاختبارات وتحسين الرسائل التسويقية.",
          days: [
            {
              id: "ai-app-1",
              title: "يوم بناء AI Ad Copy Generator",
              url: "https://lovable.dev/",
              note: "إنشاء تطبيق يستقبل معلومات المنتج والجمهور والعرض والمنصة، ثم يولد نسخًا إعلانية متعددة وفق Marketing Angles مختلفة.",
            },
            {
              id: "ai-app-2",
              title: "يوم بناء Customer Voice Analyzer",
              url: "https://bolt.new/",
              note: "بناء تطبيق يستقبل Customer Reviews والتعليقات ويصنفها إلى Pain Points وBuying Motivations وObjections وBenefits لاستخدامها في تطوير الرسائل التسويقية.",
            },
            {
              id: "ai-app-3",
              title: "يوم بناء Landing Page Copy Assistant",
              url: "https://replit.com/",
              note: "تطوير أداة تساعد في كتابة مكونات صفحات الهبوط من Hero Headline إلى Benefits وFAQs وCTA، وفق نوع المنتج والجمهور والـ Value Proposition.",
            },
            {
              id: "ai-app-4",
              title: "يوم بناء Brand Voice Checker",
              url: "https://lovable.dev/",
              note: "إنشاء تطبيق يقارن النسخ الإعلانية مع Brand Guidelines وعينات الكتابة المعتمدة ويعرض الملاحظات المتعلقة بالنبرة والمصطلحات والأسلوب.",
            },
            {
              id: "ai-app-5",
              title: "يوم بناء Copy Testing Dashboard",
              url: "https://www.streamlit.io/",
              note: "إنشاء Dashboard لمقارنة نتائج نسخ الإعلانات والصفحات وعرض CTR وConversion Rate وCPA وغيرها من المؤشرات حسب البيانات المتاحة.",
            },
          ],
        },
      },

      /* =====================================================
       * AI AGENT COPYWRITING
       * =================================================== */

      aiAgent: {
        singleAgent: {
          title: "AI Copywriting Agent",
          description:
            "وكيل ذكاء اصطناعي متخصص في تنفيذ مهام Copywriting متعددة الخطوات، من تحليل المنتج والجمهور إلى كتابة النسخ الإعلانية ومراجعتها وتجهيزها للاختبار.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "يوم تشغيل Customer Research Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "يستقبل بيانات العملاء والمراجعات والتعليقات ويحللها لاستخراج دوافع الشراء والاعتراضات والمشكلات والعبارات الفعلية التي يستخدمها الجمهور.",
            },
            {
              id: "ai-agent-single-2",
              title: "يوم تشغيل Marketing Angle Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "يحلل المنتج والجمهور والمنافسين ويقترح Marketing Angles مختلفة، مثل Problem-Solution وBenefits وSocial Proof وComparison، مع توضيح منطق كل زاوية.",
            },
            {
              id: "ai-agent-single-3",
              title: "يوم تشغيل Ad Copy Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "ينتج نسخًا إعلانية متعددة وفق المنصة والهدف والجمهور والـ Creative Brief، ويجهز Headlines وPrimary Text وDescriptions وCTAs.",
            },
            {
              id: "ai-agent-single-4",
              title: "يوم تشغيل Landing Page Copy Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "ينفذ بناء المسودة النصية لصفحة الهبوط بدايةً من Hero Section وحتى FAQs والـ CTA، مع مراعاة تسلسل الرسائل واعتراضات العميل.",
            },
            {
              id: "ai-agent-single-5",
              title: "يوم تشغيل Email Copy Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "ينشئ رسائل البريد وسلاسل المتابعة حسب شريحة الجمهور ومرحلة رحلة العميل والهدف من الحملة، ويجهز نسخًا بديلة للعناوين والـ CTAs.",
            },
            {
              id: "ai-agent-single-6",
              title: "يوم تشغيل Conversion Copy Review Agent",
              url: "https://developers.openai.com/learn/agents",
              note: "يراجع النسخ التسويقية بحثًا عن غموض العرض وضعف الفائدة وعدم وضوح الـ CTA والاعتراضات التي لم تتم الإجابة عنها، ثم يقدم توصيات قابلة للمراجعة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Copywriting System",
          description:
            "منظومة من وكلاء متخصصين تتعاون في إعداد الرسائل التسويقية؛ تبدأ بتحليل العميل والمنتج والمنافسين، ثم تطوير الزوايا والنسخ ومراجعتها وتحليل نتائجها، بينما يشرف Copywriter أو Creative Lead على القرارات النهائية.",
          agents: {
            researchAgent: {
              title: "Customer Research Agent",
              description:
                "مسؤول عن جمع وتحليل بيانات العملاء ومشكلاتهم ودوافع الشراء والاعتراضات.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "يوم تحليل Voice of Customer",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يجمع Agent آراء العملاء ومراجعاتهم والأسئلة المتكررة ويستخرج منها العبارات والمشكلات والدوافع التي يمكن استخدامها في الرسائل التسويقية.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "يوم بناء Customer Objections Library",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يصنف Agent اعتراضات العملاء حسب السعر والثقة والجودة والاستخدام والمقارنة بالمنافسين، ويجهز مكتبة اعتراضات يمكن الرجوع إليها عند كتابة الـ Copy.",
                },
              ],
            },

            competitorAgent: {
              title: "Competitor Messaging Agent",
              description:
                "مسؤول عن تحليل الرسائل التسويقية والـ Positioning والعروض التي يستخدمها المنافسون.",
              days: [
                {
                  id: "ai-agent-competitor-1",
                  title: "يوم تحليل Competitor Copy",
                  url: "https://www.semrush.com/",
                  note: "يجمع Agent أمثلة من صفحات المنافسين وإعلاناتهم المتاحة ويحلل الـ Headlines والـ Benefits والعروض والـ CTAs.",
                },
                {
                  id: "ai-agent-competitor-2",
                  title: "يوم اكتشاف Messaging Gaps",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يقارن Agent الرسائل بين المنافسين ويحدد المميزات والاعتراضات التي لا يتم توضيحها بشكل كافٍ، ويقترح فرصًا لصياغة رسالة أكثر تميزًا.",
                },
              ],
            },

            productAgent: {
              title: "Product Value Proposition Agent",
              description:
                "مسؤول عن تحليل المنتج وتحويل مميزاته الحقيقية إلى Value Propositions واضحة.",
              days: [
                {
                  id: "ai-agent-product-1",
                  title: "يوم تحليل Product Benefits",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يحلل Agent مواصفات المنتج واستخداماته ومميزاته ويحولها إلى فوائد مرتبطة باحتياجات العملاء، مع الفصل بين المعلومات المؤكدة والادعاءات التي تحتاج إلى إثبات.",
                },
                {
                  id: "ai-agent-product-2",
                  title: "يوم تطوير Unique Selling Proposition",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يقترح Agent صيغًا مختلفة للـ USP بناءً على نقاط التميز الفعلية والبدائل المتاحة واحتياجات الجمهور.",
                },
              ],
            },

            strategyAgent: {
              title: "Copywriting Strategy Agent",
              description:
                "مسؤول عن تحديد الرسالة التسويقية الأساسية والزوايا المناسبة لكل جمهور وقناة.",
              days: [
                {
                  id: "ai-agent-strategy-1",
                  title: "يوم تطوير Messaging Strategy",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يجمع Agent نتائج أبحاث العملاء والمنتج والمنافسين ويقترح Key Messages وMarketing Angles وأولويات التواصل لكل شريحة.",
                },
                {
                  id: "ai-agent-strategy-2",
                  title: "يوم تخطيط Customer Journey Messaging",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يرتب Agent الرسائل حسب مراحل الوعي والاهتمام والمقارنة والشراء والاحتفاظ بالعميل، ويحدد الهدف من كل رسالة والقناة المناسبة.",
                },
              ],
            },

            adCopyAgent: {
              title: "Advertising Copy Agent",
              description:
                "مسؤول عن إنتاج النسخ الإعلانية للمنصات والحملات المختلفة.",
              days: [
                {
                  id: "ai-agent-ad-1",
                  title: "يوم إنتاج Paid Ad Variations",
                  url: "https://developers.openai.com/learn/agents",
                  note: "ينتج Agent نسخًا متعددة للإعلانات تتضمن Hooks وPrimary Text وHeadlines وCTAs وفق الجمهور والهدف والـ Marketing Angle.",
                },
                {
                  id: "ai-agent-ad-2",
                  title: "يوم إعداد Creative Copy Packages",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يجهز Agent حزمة نصوص لكل Creative تشمل الفكرة والـ Hook والرسالة الأساسية والنص الظاهر على التصميم والـ CTA لتسليمها لفريق التصميم والإنتاج.",
                },
              ],
            },

            landingPageAgent: {
              title: "Landing Page Copy Agent",
              description:
                "مسؤول عن إعداد النصوص البيعية لصفحات الهبوط وصفحات المنتجات والخدمات.",
              days: [
                {
                  id: "ai-agent-landing-1",
                  title: "يوم بناء Landing Page Messaging",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يرتب Agent مكونات صفحة الهبوط بدايةً من Headline وValue Proposition إلى Benefits وSocial Proof وFAQs والـ CTA.",
                },
                {
                  id: "ai-agent-landing-2",
                  title: "يوم معالجة Conversion Objections",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يراجع Agent اعتراضات العملاء والأسئلة المتكررة ويقترح مواضع مناسبة للإجابة عنها داخل الصفحة لتقليل الغموض والتردد.",
                },
              ],
            },

            emailAgent: {
              title: "Email Copy Agent",
              description:
                "مسؤول عن كتابة رسائل البريد الإلكتروني التسويقية وسلاسل التواصل مع العملاء.",
              days: [
                {
                  id: "ai-agent-email-1",
                  title: "يوم إعداد Email Campaign Copy",
                  url: "https://mailchimp.com/",
                  note: "ينشئ Agent Subject Lines وEmail Body وCTAs حسب هدف الحملة وشريحة الجمهور، ويجهز أكثر من صيغة للمراجعة.",
                },
                {
                  id: "ai-agent-email-2",
                  title: "يوم بناء Email Nurture Sequence",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يرتب Agent سلسلة رسائل متتابعة حسب مرحلة العميل، بحيث تقدم كل رسالة قيمة أو معلومة أو عرضًا مناسبًا للمرحلة التالية.",
                },
              ],
            },

            brandVoiceAgent: {
              title: "Brand Voice Agent",
              description:
                "مسؤول عن مراجعة اتساق النسخ مع هوية العلامة التجارية ونبرة التواصل المعتمدة.",
              days: [
                {
                  id: "ai-agent-brand-1",
                  title: "يوم مراجعة Brand Voice Compliance",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يقارن Agent النصوص مع Brand Guidelines وعينات الكتابة المعتمدة ويحدد الاختلافات في النبرة والمصطلحات ومستوى الرسمية.",
                },
                {
                  id: "ai-agent-brand-2",
                  title: "يوم توحيد Messaging Across Channels",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يراجع Agent الرسائل المستخدمة في الإعلانات والموقع والبريد ووسائل التواصل للتأكد من اتساق الوعد الأساسي مع تكييف الصياغة حسب كل قناة.",
                },
              ],
            },

            testingAgent: {
              title: "Copy Testing Agent",
              description:
                "مسؤول عن تنظيم اختبارات النسخ وتحليل النتائج الفعلية لاكتشاف الرسائل الأفضل أداءً.",
              days: [
                {
                  id: "ai-agent-testing-1",
                  title: "يوم تجهيز A/B Copy Experiments",
                  url: "https://vwo.com/ab-testing/",
                  note: "يقترح Agent فرضيات للاختبار ويجهز نسخًا مختلفة للـ Headlines أو CTAs أو Value Propositions، مع تحديد المتغير الذي سيتم اختباره ومؤشر النجاح.",
                },
                {
                  id: "ai-agent-testing-2",
                  title: "يوم تحليل Copy Test Results",
                  url: "https://developers.openai.com/learn/agents",
                  note: "يحلل Agent نتائج الاختبارات بعد جمع بيانات كافية، ويقارن المؤشرات ويعرض الفروق والقيود، دون إعلان فائز اعتمادًا على بيانات غير كافية.",
                },
              ],
            },

            supervisorAgent: {
              title: "Copywriting Workflow Supervisor Agent",
              description:
                "مسؤول عن تنسيق الوكلاء ومتابعة مراحل إعداد الـ Copy وتجميع النتائج للمراجعة والاعتماد.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "يوم تنسيق Copywriting Workflow",
                  url: "https://developers.openai.com/api/docs/guides/agents/orchestration",
                  note: "يستقبل الـ Brief ويوزعه على Research وCompetitor وProduct وStrategy Agents، ثم يرسل النتائج إلى وكلاء إنتاج النسخ المناسبة.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "يوم مراجعة مخرجات الوكلاء",
                  url: "https://developers.openai.com/api/docs/guides/agents/orchestration",
                  note: "يجمع نسخ الإعلانات والصفحات والبريد ويقارنها بالـ Brief والـ Brand Guidelines، ويكشف التعارضات والادعاءات غير المدعومة قبل تسليمها للمراجع البشري.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "يوم إدارة الموافقات والاختبارات",
                  url: "https://n8n.io/",
                  note: "يتابع حالة كل نسخة من Draft إلى Review وApproved وTesting، ويرسل طلبات الموافقة وينظم نتائج الاختبارات دون نشر أو تغيير الحملات إلا بالصلاحيات المعتمدة.",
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
