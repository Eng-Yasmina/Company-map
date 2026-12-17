(() => {
  "use strict";

  /* =========================================================
   * 1. Enterprise Risk Manager DATA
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
          title: "The Institute of Risk Management (IRM)",
          url: "https://www.youtube.com/@TheInstituteofRiskManagement",
          note: "ندوات ومناقشات متخصصة في Enterprise Risk Management، والحوكمة، وشهية المخاطر، وثقافة المخاطر، ودور الإدارة التنفيذية ومجلس الإدارة.",
        },
        {
          id: "youtube-2",
          title: "COSO",
          url: "https://www.youtube.com/@COSO",
          note: "محتوى عن ERM Framework، والرقابة الداخلية، وربط المخاطر بالاستراتيجية والأداء المؤسسي.",
        },
        {
          id: "youtube-3",
          title: "Deloitte",
          url: "https://www.youtube.com/@Deloitte",
          note: "مناقشات عن إدارة المخاطر المؤسسية، والتحول المؤسسي، والحوكمة، ومخاطر الأعمال والتكنولوجيا.",
        },
        {
          id: "youtube-4",
          title: "PwC",
          url: "https://www.youtube.com/@PwC",
          note: "شرح اتجاهات المخاطر والحوكمة والامتثال، ومخاطر المؤسسات وسلاسل الإمداد والتحولات الاقتصادية.",
        },
        {
          id: "youtube-5",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "فهم المخاطر التقنية والسيبرانية والبيانات والذكاء الاصطناعي، وكيفية ربطها بإطار المخاطر المؤسسية.",
        },
        {
          id: "youtube-6",
          title: "World Economic Forum",
          url: "https://www.youtube.com/@WorldEconomicForum",
          note: "تحليل المخاطر العالمية والاقتصادية والجيوسياسية والمناخية والتكنولوجية وتأثيرها على المؤسسات.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "The Institute of Risk Management",
          url: "https://www.facebook.com/InstituteofRiskManagement/",
          note: "متابعة أخبار وفعاليات ومناقشات مجتمع إدارة المخاطر المهنية.",
        },
      ],
      instagram: [],
      tiktok: [],
      communities: [
        {
          id: "community-1",
          title: "Institute of Risk Management (IRM)",
          url: "https://www.theirm.org/",
          note: "مجتمع مهني وشهادات وفعاليات وموارد متخصصة في إدارة المخاطر المؤسسية والاستراتيجية والتشغيلية.",
        },
        {
          id: "community-2",
          title: "COSO",
          url: "https://www.coso.org/",
          note: "مرجع أساسي لأطر Enterprise Risk Management والرقابة الداخلية والحوكمة المؤسسية.",
        },
        {
          id: "community-3",
          title: "Risk Management Society (RIMS)",
          url: "https://www.rims.org/",
          note: "شبكة مهنية تضم متخصصي المخاطر وتوفر أبحاثًا ومؤتمرات وأدوات لتطوير برامج ERM.",
        },
        {
          id: "community-4",
          title: "Federation of European Risk Management Associations (FERMA)",
          url: "https://www.ferma.eu/",
          note: "مجتمع متخصص في إدارة المخاطر المؤسسية والتأمين والمرونة التنظيمية وممارسات CRO.",
        },
        {
          id: "community-5",
          title: "Global Association of Risk Professionals (GARP)",
          url: "https://www.garp.org/",
          note: "موارد مهنية لفهم المخاطر المالية والمناخية والمخاطر الناشئة وربطها بالمخاطر المؤسسية.",
        },
        {
          id: "community-6",
          title: "World Economic Forum",
          url: "https://www.weforum.org/",
          note: "مصدر لمتابعة المخاطر العالمية والاتجاهات طويلة الأجل التي قد تؤثر على استراتيجية المؤسسة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمراجع المعرفية
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Enterprise Risk Management Fundamentals",
        url: "https://www.theirm.org/",
        note: "فهم ERM كنظام مؤسسي متكامل لتحديد المخاطر وتقييمها والاستجابة لها ومراقبتها وربطها بتحقيق أهداف المؤسسة.",
      },
      {
        id: "knowledge-2",
        title: "COSO Enterprise Risk Management Framework",
        url: "https://www.coso.org/",
        note: "إتقان إطار COSO ERM وربط الحوكمة والثقافة والاستراتيجية وتحديد الأهداف والأداء والمراجعة والمعلومات بإدارة المخاطر.",
      },
      {
        id: "knowledge-3",
        title: "ISO 31000 Risk Management",
        url: "https://www.iso.org/iso-31000-risk-management.html",
        note: "فهم مبادئ وإطار وعملية إدارة المخاطر، وتطبيقها على مستويات المؤسسة المختلفة.",
      },
      {
        id: "knowledge-4",
        title: "Risk Governance",
        url: "https://www.theirm.org/",
        note: "تحديد مسؤوليات مجلس الإدارة ولجنة المخاطر والإدارة التنفيذية ومديري المخاطر ووحدات الأعمال، وبناء خطوط واضحة للمساءلة.",
      },
      {
        id: "knowledge-5",
        title: "Risk Appetite and Tolerance",
        url: "https://www.coso.org/",
        note: "تحديد مقدار المخاطر التي تقبل المؤسسة تحملها لتحقيق أهدافها، وتحويل Risk Appetite إلى حدود ومؤشرات قابلة للقياس والتصعيد.",
      },
      {
        id: "knowledge-6",
        title: "Enterprise Risk Identification",
        url: "https://www.theirm.org/",
        note: "تحديد المخاطر الاستراتيجية والتشغيلية والمالية والتقنية والقانونية والتنظيمية والسمعة والمخاطر الخارجية.",
      },
      {
        id: "knowledge-7",
        title: "Risk Assessment and Evaluation",
        url: "https://www.iso.org/iso-31000-risk-management.html",
        note: "تقييم احتمالية المخاطر وتأثيرها، وتحليل المخاطر المتأصلة والمتبقية، وترتيب الأولويات باستخدام معايير تقييم موحدة.",
      },
      {
        id: "knowledge-8",
        title: "Enterprise Risk Register",
        url: "https://www.theirm.org/",
        note: "تصميم سجل مخاطر مؤسسي يضم وصف الخطر وأسبابه وآثاره ومالكه والضوابط الحالية ومستوى الخطر وخطة المعالجة.",
      },
      {
        id: "knowledge-9",
        title: "Key Risk Indicators (KRIs)",
        url: "https://www.rims.org/",
        note: "تصميم مؤشرات إنذار مبكر وربطها بحدود التنبيه والتصعيد، ومراقبة التغير في مستوى التعرض للمخاطر.",
      },
      {
        id: "knowledge-10",
        title: "Risk Response and Treatment",
        url: "https://www.iso.org/iso-31000-risk-management.html",
        note: "اختيار استجابات المخاطر: التجنب، والتقليل، والمشاركة أو النقل، والقبول، مع تقييم التكلفة والفاعلية والمسؤوليات.",
      },
      {
        id: "knowledge-11",
        title: "Strategic Risk Management",
        url: "https://www.coso.org/",
        note: "تحليل المخاطر التي تهدد استراتيجية المؤسسة ونموذج أعمالها وميزتها التنافسية واستدامة إيراداتها.",
      },
      {
        id: "knowledge-12",
        title: "Emerging Risks and Scenario Analysis",
        url: "https://www.weforum.org/",
        note: "رصد المخاطر الناشئة وتحليل السيناريوهات المستقبلية والاتجاهات الاقتصادية والجيوسياسية والتكنولوجية.",
      },
      {
        id: "knowledge-13",
        title: "Risk Interdependencies and Aggregation",
        url: "https://www.theirm.org/",
        note: "تحليل الترابط بين المخاطر، وكيف يمكن لحدث واحد أن يسبب سلسلة من الآثار عبر الإدارات والعمليات والأسواق.",
      },
      {
        id: "knowledge-14",
        title: "Three Lines Model",
        url: "https://www.theiia.org/en/content/standards/what-are-the-three-lines/",
        note: "فهم توزيع الأدوار بين الإدارة التشغيلية المالكة للمخاطر، ووظائف المخاطر والامتثال، والتدقيق الداخلي المستقل.",
      },
      {
        id: "knowledge-15",
        title: "Internal Controls and Control Effectiveness",
        url: "https://www.coso.org/",
        note: "تقييم تصميم الضوابط وفاعليتها، والتمييز بين وجود الضابط ونجاحه الفعلي في منع المخاطر أو اكتشافها.",
      },
      {
        id: "knowledge-16",
        title: "Operational Risk Management",
        url: "https://www.theirm.org/",
        note: "فهم مخاطر فشل العمليات والأفراد والأنظمة والأحداث الخارجية، وربطها بمخاطر المؤسسة الكلية.",
      },
      {
        id: "knowledge-17",
        title: "Financial and Market Risk",
        url: "https://www.garp.org/",
        note: "فهم مخاطر السيولة والائتمان والعملات وأسعار الفائدة والأسواق والتمويل، وكيف تؤثر على المركز المالي للمؤسسة.",
      },
      {
        id: "knowledge-18",
        title: "Cyber and Technology Risk",
        url: "https://www.nist.gov/cyberframework",
        note: "تقييم مخاطر الأمن السيبراني والتكنولوجيا والبيانات والأنظمة والاعتماد على الخدمات الرقمية ومقدمي الخدمات.",
      },
      {
        id: "knowledge-19",
        title: "Third-Party and Supply Chain Risk",
        url: "https://www.rims.org/",
        note: "تقييم مخاطر الموردين والشركاء ومقدمي الخدمات، والاعتماد الخارجي وتركيز الموردين واستمرارية التوريد.",
      },
      {
        id: "knowledge-20",
        title: "Legal, Regulatory and Compliance Risk",
        url: "https://www.theirm.org/",
        note: "تحديد مخاطر عدم الالتزام بالتشريعات واللوائح والتراخيص والالتزامات التعاقدية، بالتنسيق مع الإدارات القانونية والامتثال.",
      },
      {
        id: "knowledge-21",
        title: "Business Continuity Management",
        url: "https://www.iso.org/standard/75106.html",
        note: "فهم ISO 22301 وتحليل أثر توقف الأعمال BIA وتحديد العمليات الحرجة وأهداف الاستعادة وخطط استمرارية الأعمال.",
      },
      {
        id: "knowledge-22",
        title: "Crisis Management and Enterprise Resilience",
        url: "https://www.weforum.org/",
        note: "إعداد المؤسسة للاستجابة للأزمات والتعافي منها، وتحديد آليات القيادة والتواصل واتخاذ القرار أثناء الاضطرابات.",
      },
      {
        id: "knowledge-23",
        title: "Risk Culture and Awareness",
        url: "https://www.theirm.org/",
        note: "تطوير ثقافة تشجع الإبلاغ المبكر عن المخاطر، وتوضيح المسؤوليات، ودمج التفكير بالمخاطر في القرارات اليومية.",
      },
      {
        id: "knowledge-24",
        title: "Risk Reporting and Board Communication",
        url: "https://www.rims.org/",
        note: "إعداد تقارير تنفيذية ومصفوفات مخاطر وخرائط حرارية وملخصات موجهة لمجلس الإدارة ولجنة المخاطر والإدارة العليا.",
      },
      {
        id: "knowledge-25",
        title: "Risk Monitoring and Continuous Improvement",
        url: "https://www.iso.org/iso-31000-risk-management.html",
        note: "مراجعة التعرض للمخاطر وفاعلية الضوابط وخطط المعالجة بصورة مستمرة، وتحديث التقييم عند تغير بيئة الأعمال.",
      },
      {
        id: "knowledge-26",
        title: "Environmental, Social and Governance (ESG) Risks",
        url: "https://www.ifrs.org/issued-standards/ifrs-sustainability-standards-navigator/",
        note: "تحليل المخاطر البيئية والاجتماعية والحوكمة ومخاطر المناخ والاستدامة، وربطها بالتأثير المالي والاستراتيجي للمؤسسة.",
      },
      {
        id: "knowledge-27",
        title: "Model Risk and Data Governance",
        url: "https://www.nist.gov/",
        note: "فهم مخاطر جودة البيانات والنماذج والافتراضات والتحليلات، وكيفية التحقق من موثوقية المعلومات المستخدمة في قرارات المخاطر.",
      },
      {
        id: "knowledge-28",
        title: "Risk-Based Decision Making",
        url: "https://www.coso.org/",
        note: "دمج تحليل المخاطر في قرارات الاستثمار والتوسع والتسعير وإطلاق المنتجات وتخصيص الموارد واختيار الشركاء.",
      },
      {
        id: "knowledge-29",
        title: "Risk Management Maturity Assessment",
        url: "https://www.theirm.org/",
        note: "تقييم نضج منظومة إدارة المخاطر من حيث الحوكمة والمنهجيات والبيانات والتقارير والثقافة وفاعلية التطبيق.",
      },
      {
        id: "knowledge-30",
        title: "Enterprise Risk Management in Egypt",
        url: "https://www.fra.gov.eg/",
        note: "فهم البيئة الرقابية والتنظيمية المصرية ذات الصلة بالمؤسسات والأنشطة المالية، مع الرجوع إلى التشريعات والقرارات السارية حسب القطاع.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمواقع المستخدمة في التخصص
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Enterprise Risk Management (ERM)",
          year: null,
          url: "",
          note: "بناء إطار شامل لإدارة المخاطر على مستوى المؤسسة، وربط المخاطر بالأهداف الاستراتيجية والتشغيلية والمالية والتنظيمية.",
        },
        {
          id: "before-2",
          title: "Risk Identification",
          year: null,
          url: "",
          note: "تحديد المخاطر المحتملة من خلال ورش العمل والمقابلات وتحليل العمليات والبيانات والحوادث السابقة، مع تصنيف المخاطر حسب طبيعتها ومصدرها.",
        },
        {
          id: "before-3",
          title: "Risk Assessment",
          year: null,
          url: "",
          note: "تقييم احتمالية حدوث كل خطر وحجم تأثيره، مع دراسة الأثر المالي والتشغيلي والقانوني والسمعة والقدرة على تحقيق الأهداف.",
        },
        {
          id: "before-4",
          title: "Risk Matrix",
          year: null,
          url: "",
          note: "تصنيف المخاطر باستخدام مصفوفة الاحتمالية والتأثير، وتحديد مستويات Low وMedium وHigh وCritical وفق منهجية المؤسسة.",
        },
        {
          id: "before-5",
          title: "Inherent & Residual Risk Assessment",
          year: null,
          url: "",
          note: "تقييم مستوى الخطر قبل تطبيق الضوابط (Inherent Risk)، ثم قياس الخطر المتبقي بعد احتساب فاعلية الضوابط (Residual Risk).",
        },
        {
          id: "before-6",
          title: "Risk Appetite & Tolerance",
          year: null,
          url: "",
          note: "تحديد مستوى المخاطر الذي تقبل المؤسسة تحمله لتحقيق أهدافها، ووضع حدود التحمل ومؤشرات التصعيد عند تجاوزها.",
        },
        {
          id: "before-7",
          title: "Risk Response & Treatment",
          year: null,
          url: "",
          note: "اختيار الاستجابة المناسبة لكل خطر: تجنبه أو تقليله أو نقله أو قبوله، مع تحديد المسؤول وخطة المعالجة والموعد المستهدف.",
        },
        {
          id: "before-8",
          title: "Key Risk Indicators (KRIs)",
          year: null,
          url: "",
          note: "تحديد مؤشرات إنذار مبكر تساعد في اكتشاف ارتفاع التعرض للمخاطر، وربط كل مؤشر بحدود تنبيه وتصعيد ومسؤول متابعة.",
        },
        {
          id: "before-9",
          title: "Risk Control Self-Assessment (RCSA)",
          year: null,
          url: "",
          note: "تنفيذ تقييم ذاتي للمخاطر والضوابط مع الإدارات المختلفة، والتحقق من تصميم الضوابط وفاعليتها وتوثيق نقاط الضعف.",
        },
        {
          id: "before-10",
          title: "COSO Enterprise Risk Management Framework",
          year: 2004,
          url: "https://www.coso.org/",
          note: "إطار لإدارة المخاطر المؤسسية وربطها بالاستراتيجية والأداء والحوكمة، ويُستخدم لتقييم كيفية دمج المخاطر في قرارات المؤسسة.",
        },
        {
          id: "before-11",
          title: "Business Impact Analysis (BIA)",
          year: null,
          url: "",
          note: "تحليل تأثير توقف العمليات والخدمات، وتحديد الأنشطة الحرجة والموارد المطلوبة وأقصى مدة توقف مقبولة وأهداف استعادة التشغيل.",
        },
        {
          id: "before-12",
          title: "Business Continuity Planning (BCP)",
          year: null,
          url: "",
          note: "إعداد خطط استمرار الأعمال أثناء الأزمات والانقطاعات، وتحديد فرق الاستجابة والبدائل التشغيلية ووسائل التواصل والتعافي.",
        },
        {
          id: "before-13",
          title: "Scenario Analysis & Stress Testing",
          year: null,
          url: "",
          note: "اختبار قدرة المؤسسة على تحمل سيناريوهات سلبية مثل تعطل الموردين أو الأزمات الاقتصادية أو الهجمات السيبرانية أو انخفاض الإيرادات.",
        },
        {
          id: "before-14",
          title: "Operational Risk Management",
          year: null,
          url: "",
          note: "تقييم المخاطر الناتجة عن العمليات الداخلية والأفراد والأنظمة والأحداث الخارجية، وتحليل الخسائر والحوادث وأسباب تكرارها.",
        },
        {
          id: "before-15",
          title: "Third-Party & Vendor Risk Management",
          year: null,
          url: "",
          note: "تقييم مخاطر الموردين والشركاء ومقدمي الخدمات، بما يشمل الاستقرار المالي والأمن السيبراني والامتثال والاعتماد على الأطراف الخارجية.",
        },
        {
          id: "before-16",
          title: "Emerging & Strategic Risk Assessment",
          year: null,
          url: "",
          note: "رصد المخاطر الناشئة والاستراتيجية المرتبطة بالتكنولوجيا والأسواق والتغيرات التنظيمية والجيوسياسية والمنافسة، وتقييم أثرها طويل الأجل.",
        },
        {
          id: "before-17",
          title: "ISO 31000 Risk Management",
          year: 2009,
          url: "https://www.iso.org/iso-31000-risk-management.html",
          note: "معيار إرشادي دولي لتصميم وتطبيق وتحسين إدارة المخاطر، ويغطي المبادئ والإطار والعملية المستخدمة في تحديد المخاطر وتحليلها ومعالجتها.",
        },
        {
          id: "before-18",
          title: "Risk Governance & Reporting",
          year: null,
          url: "",
          note: "تحديد مسؤوليات مجلس الإدارة ولجنة المخاطر والإدارة التنفيذية وRisk Owners، وإعداد تقارير دورية توضح التعرض للمخاطر والتغيرات والتوصيات.",
        },
        {
          id: "before-19",
          title: "Three Lines Model",
          year: 2020,
          url: "https://www.theiia.org/",
          note: "تحديد الأدوار بين الإدارات المالكة للمخاطر والوظائف الرقابية وإدارة التدقيق الداخلي، بما يوضح المسؤوليات والاستقلالية والرقابة.",
        },
        {
          id: "before-20",
          title: "Enterprise Risk Management KPIs",
          year: null,
          url: "",
          note: "قياس أداء إدارة المخاطر من خلال نسبة المخاطر التي تمت مراجعتها، ونسبة خطط المعالجة المتأخرة، وعدد تجاوزات Risk Appetite، وفاعلية الضوابط، وزمن إغلاق الملاحظات.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Minitab",
          year: 1972,
          url: "https://www.minitab.com/",
          note: "تحليل تباين العمليات والاعتمادية والاتجاهات واستخدام الأساليب الإحصائية في تقييم المخاطر التشغيلية.",
        },
        {
          id: "tool-2",
          title: "Microsoft Project",
          year: 1984,
          url: "https://www.microsoft.com/en-us/microsoft-365/project/project-management-software",
          note: "متابعة خطط معالجة المخاطر والمبادرات المؤسسية والاعتماديات والمسؤوليات والمواعيد النهائية.",
        },
        {
          id: "tool-3",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en/en/microsoft-365/excel",
          note: "بناء Enterprise Risk Register وRisk Matrix وحساب درجات المخاطر وتحليل KRIs ومتابعة خطط المعالجة وإعداد تقارير المخاطر.",
        },
        {
          id: "tool-4",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد عروض لجنة المخاطر ومجلس الإدارة وملخصات المخاطر الاستراتيجية والسيناريوهات والتوصيات التنفيذية.",
        },
        {
          id: "tool-5",
          title: "R",
          year: 1993,
          url: "https://www.r-project.org/",
          note: "التحليل الإحصائي وبناء النماذج الكمية وتحليل التوزيعات والارتباطات والسيناريوهات.",
        },
        {
          id: "tool-6",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "رسم خرائط العمليات وتدفقات العمل والاعتماديات وتحديد نقاط الفشل والضوابط ومسارات التصعيد.",
        },
        {
          id: "tool-7",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "تحليل بيانات المخاطر وأتمتة التقييمات وبناء نماذج السيناريوهات وتحليل الاتجاهات والاعتماديات.",
        },
        {
          id: "tool-8",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "تخزين وتحليل بيانات المخاطر والحوادث والضوابط والمؤشرات التاريخية، واستخراج البيانات باستخدام SQL.",
        },
        {
          id: "tool-9",
          title: "IBM OpenPages",
          year: 1996,
          url: "https://www.ibm.com/products/openpages",
          note: "منصة GRC لإدارة المخاطر المؤسسية والامتثال والضوابط والسياسات والحوادث والتقييمات والتقارير.",
        },
        {
          id: "tool-10",
          title: "Archer",
          year: 2000,
          url: "https://www.archerirm.com/",
          note: "إدارة المخاطر المؤسسية والعمليات والضوابط والمخاطر التشغيلية ومخاطر الأطراف الخارجية من خلال منصة موحدة.",
        },
        {
          id: "tool-11",
          title: "Microsoft SharePoint",
          year: 2001,
          url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
          note: "تنظيم سياسات المخاطر وسجلاتها وأدلة الضوابط ومحاضر اللجان والوثائق والإصدارات المعتمدة.",
        },
        {
          id: "tool-12",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "تسجيل ومتابعة إجراءات معالجة المخاطر والملاحظات والمشكلات والمهام بين فرق المؤسسة.",
        },
        {
          id: "tool-13",
          title: "FRED Economic Data",
          year: 1991,
          url: "https://fred.stlouisfed.org/",
          note: "الوصول إلى مؤشرات اقتصادية ومالية تاريخية تساعد في تحليل المخاطر الاقتصادية والسيناريوهات الكلية.",
        },
        {
          id: "tool-14",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تصميم لوحات تحليلية لعرض مؤشرات المخاطر ومستويات التعرض والاتجاهات ومقارنة الإدارات والقطاعات.",
        },
        {
          id: "tool-15",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق إطار إدارة المخاطر والسياسات والمنهجيات ومحاضر الاجتماعات وقرارات اللجان والدروس المستفادة.",
        },
        {
          id: "tool-16",
          title: "World Economic Forum – Global Risks",
          year: 2006,
          url: "https://www.weforum.org/publications/global-risks-report-2025/",
          note: "متابعة تقارير المخاطر العالمية طويلة الأجل والناشئة والاستفادة منها في تحديث سجل المخاطر الاستراتيجية والسيناريوهات.",
        },
        {
          id: "tool-17",
          title: "MetricStream",
          year: 1999,
          url: "https://www.metricstream.com/",
          note: "إدارة برامج GRC والمخاطر المؤسسية والامتثال والتدقيق والضوابط ومتابعة المعالجات.",
        },
        {
          id: "tool-18",
          title: "Riskonnect",
          year: 2007,
          url: "https://riskonnect.com/",
          note: "إدارة المخاطر المؤسسية والحوادث والمطالبات والامتثال والمرونة التشغيلية ومخاطر الموردين.",
        },
        {
          id: "tool-19",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "إجراء تحليلات قابلة للتوثيق على بيانات المخاطر وبناء تجارب إحصائية وسيناريوهات كمية.",
        },
        {
          id: "tool-20",
          title: "AuditBoard",
          year: 2014,
          url: "https://www.auditboard.com/",
          note: "تنسيق أعمال المخاطر والضوابط والتدقيق والامتثال، ومتابعة الملاحظات وخطط الإجراءات التصحيحية.",
        },
        {
          id: "tool-21",
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "مرجع لتقييم مخاطر الأمن السيبراني وربطها بالحوكمة والتحديد والحماية والكشف والاستجابة والتعافي.",
        },
        {
          id: "tool-22",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء لوحات تنفيذية تعرض مستويات المخاطر والاتجاهات والحدود المتجاوزة وحالة الضوابط وخطط المعالجة.",
        },
        {
          id: "tool-23",
          title: "LogicGate Risk Cloud",
          year: 2015,
          url: "https://www.logicgate.com/",
          note: "تصميم وإدارة عمليات تقييم المخاطر والحوكمة والامتثال وأتمتة إجراءات المتابعة والتصعيد.",
        },
        {
          id: "tool-24",
          title: "Microsoft Power Automate",
          year: 2016,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
          note: "أتمتة طلبات تقييم المخاطر والموافقات والتنبيهات ومتابعة مواعيد المعالجة والتصعيد عند تجاوز الحدود.",
        },
        {
          id: "tool-25",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "التنسيق مع الإدارات وRisk Owners واللجان، ومتابعة الاجتماعات والتوصيات والقرارات وخطط المعالجة.",
        },
        {
          id: "tool-26",
          title: "ServiceNow Integrated Risk Management",
          year: 2018,
          url: "https://www.servicenow.com/products/integrated-risk-management.html",
          note: "ربط المخاطر والضوابط والامتثال والمهام التشغيلية وسير الموافقات ضمن بيئة العمل المؤسسية.",
        },
        {
          id: "tool-27",
          title: "Diligent",
          year: 2018,
          url: "https://www.diligent.com/",
          note: "دعم الحوكمة ومجالس الإدارة واللجان ومتابعة المخاطر والتقارير والقرارات المؤسسية.",
        },
        {
          id: "tool-28",
          title: "Ready.gov Business",
          year: 2003,
          url: "https://www.ready.gov/business",
          note: "موارد لتطوير خطط استمرارية الأعمال والاستعداد للطوارئ وإدارة الأزمات والتعافي.",
        },
        {
          id: "tool-29",
          title: "World Bank Data",
          year: 2010,
          url: "https://data.worldbank.org/",
          note: "استخدام مؤشرات الدول والاقتصاد والتنمية لتحليل المخاطر الجغرافية والاقتصادية ومخاطر الأسواق.",
        },
        {
          id: "tool-30",
          title: "IMF Data",
          year: 2010,
          url: "https://www.imf.org/en/Data",
          note: "تحليل بيانات الاقتصاد الكلي والاستقرار المالي والديون والتضخم وأسعار الصرف لدعم تقييم المخاطر المؤسسية.",
        },
        {
          id: "tool-31",
          title: "ISO Standards",
          year: null,
          url: "https://www.iso.org/standards.html",
          note: "الرجوع إلى معايير إدارة المخاطر واستمرارية الأعمال والجودة وأمن المعلومات، ومنها ISO 31000 وISO 22301، لدعم بناء إطار متكامل للمخاطر.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل تقارير المخاطر، وتلخيص السياسات، وإعداد مسودات Risk Assessment وRisk Scenarios، وتنظيم نتائج ورش العمل. يجب التحقق من المخرجات وعدم إدخال بيانات المؤسسة السرية دون تصريح.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تحليل مستندات المخاطر وإعداد ملخصات وتقارير وعروض تنفيذية من خلال تطبيقات Microsoft 365، وفق صلاحيات الوصول وسياسات حماية بيانات المؤسسة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات والسياسات الطويلة وتلخيص تقارير المخاطر ومقارنة السيناريوهات واستخراج الالتزامات ونقاط الضعف، مع مراجعة النتائج مقابل المصادر والبيانات الأصلية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات وإعداد ملخصات وتقارير المخاطر والبحث الأولي في العوامل الاقتصادية والتشغيلية، مع التحقق من البيانات والمصادر قبل استخدامها في القرارات.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * المشروعات والتطبيقات العملية
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Build an Enterprise Risk Register",
        note: "أنشئ سجل مخاطر موحدًا لمؤسسة تعمل في قطاعات متعددة. اجمع المخاطر من الإدارات، وحدد وصف كل خطر وأسبابه وآثاره واحتمالية حدوثه ودرجة تأثيره ومالك الخطر والضوابط الحالية وخطة المعالجة. صنّف المخاطر إلى Strategic وFinancial وOperational وCompliance وTechnology وReputational.",
      },
      {
        id: "practice-2",
        title: "Develop an Enterprise Risk Appetite Statement",
        note: "اكتب بيان شهية المخاطر لمؤسسة تخطط للتوسع في سوق جديد. حدد أنواع المخاطر التي تقبل المؤسسة تحملها، والأنواع التي لا تقبلها، ومستويات التعرض المقبولة، والحدود التي تتطلب موافقة الإدارة التنفيذية أو مجلس الإدارة. اربط كل حد بمؤشر قابل للقياس.",
      },
      {
        id: "practice-3",
        title: "Conduct an Enterprise Risk Assessment",
        note: "نفّذ تقييمًا شاملًا للمخاطر على مستوى المؤسسة. اعقد جلسات مع الإدارات، واجمع بيانات الحوادث والخسائر والشكاوى والتغيرات التنظيمية، ثم قيّم الاحتمالية والتأثير والسرعة والقدرة على الاكتشاف. أخرج خريطة مخاطر توضح الأولويات المؤسسية.",
      },
      {
        id: "practice-4",
        title: "Create an Enterprise Risk Heat Map",
        note: "استخدم بيانات تقييم المخاطر لإنشاء مصفوفة احتمالية وتأثير. اعرض المخاطر الحرجة والعالية والمتوسطة والمنخفضة، وقارن بين Inherent Risk وResidual Risk. وضّح أن لون الخطر وحده لا يكفي لاتخاذ القرار، بل يجب عرض أسبابه والضوابط ودرجة الثقة في التقييم.",
      },
      {
        id: "practice-5",
        title: "Identify Strategic Risks",
        note: "حلّل شركة تخطط لإطلاق منتج جديد في سوق تنافسي. حدد مخاطر فشل نموذج الأعمال وضعف الطلب ودخول منافس جديد وتغير الأسعار والاعتماد على شريك استراتيجي. اربط كل خطر بهدف استراتيجي محدد، وقدّم توصيات للإدارة قبل اعتماد الاستثمار.",
      },
      {
        id: "practice-6",
        title: "Map Cross-Functional Risk Interdependencies",
        note: "ادرس سيناريو تعطل نظام تخطيط الموارد ERP. تتبع كيف يمكن أن يؤثر التعطل على المشتريات والمخزون والإنتاج والمبيعات والفواتير والتدفقات النقدية وخدمة العملاء. أنشئ خريطة توضح انتقال أثر الخطر بين الإدارات بدل تقييم كل إدارة بصورة منفصلة.",
      },
      {
        id: "practice-7",
        title: "Design Enterprise Key Risk Indicators",
        note: "صمم مجموعة KRIs لمؤسسة كبيرة. اختر مؤشرات مثل تركّز الموردين، وتأخر التسليم، ونسبة العمليات اليدوية، ومعدل شكاوى العملاء، والتجاوزات التنظيمية، وتوقف الأنظمة. حدد لكل مؤشر طريقة الحساب ومصدر البيانات والمالك والحدود الخضراء والصفراء والحمراء وإجراء التصعيد.",
      },
      {
        id: "practice-8",
        title: "Evaluate Risk Treatment Plans",
        note: "راجع خطط معالجة عشرة مخاطر عالية. تحقق من وجود إجراء واضح ومالك وميزانية وموعد نهائي ومقياس نجاح. قارن بين تكلفة المعالجة والخسارة المحتملة، وحدد المخاطر التي تحتاج إلى تجنب أو تقليل أو نقل أو قبول بموافقة صاحب الصلاحية.",
      },
      {
        id: "practice-9",
        title: "Conduct an Enterprise Scenario Analysis",
        note: "ابنِ ثلاثة سيناريوهات لمؤسسة تواجه اضطرابات اقتصادية: سيناريو أساسي، وسيناريو سلبي، وسيناريو شديد. حلل تأثير كل سيناريو على الإيرادات والتكاليف والسيولة وسلاسل الإمداد والعمليات والالتزامات. قدم خيارات استجابة مختلفة لكل سيناريو.",
      },
      {
        id: "practice-10",
        title: "Perform Enterprise Stress Testing",
        note: "اختبر قدرة المؤسسة على تحمل صدمات متزامنة، مثل انخفاض الإيرادات وارتفاع تكلفة التمويل وتعطل مورد رئيسي وزيادة تكاليف التشغيل. حدد الافتراضات، وقِس التأثير على الأهداف المالية والتشغيلية، واكشف نقاط الضعف التي لا تظهر في السيناريوهات العادية.",
      },
      {
        id: "practice-11",
        title: "Assess Third-Party Concentration Risk",
        note: "حلل اعتماد المؤسسة على الموردين ومقدمي الخدمات. حدد الموردين الحرجين، ودرجة التركّز، وبدائل التوريد، ومخاطر الاعتماد على مزود سحابي واحد أو شريك تقني واحد. اقترح حدودًا للتركيز وخططًا بديلة لاستمرارية الخدمات.",
      },
      {
        id: "practice-12",
        title: "Evaluate Enterprise Cyber Risk Exposure",
        note: "اعمل مع فريق الأمن السيبراني لتقييم المخاطر التقنية ذات التأثير المؤسسي. اربط مخاطر اختراق البيانات وتعطل الأنظمة وبرمجيات الفدية وضعف صلاحيات الوصول بأهداف المؤسسة والتزاماتها القانونية وتأثيرها المالي والسمعي. لا تتولى تنفيذ الاختبارات التقنية بدل الفريق المختص.",
      },
      {
        id: "practice-13",
        title: "Review Business Continuity Readiness",
        note: "راجع خطط استمرارية الأعمال للعمليات الحرجة. تحقق من وجود Business Impact Analysis وRecovery Time Objective وRecovery Point Objective وخطط بديلة ومسؤوليات واضحة واختبارات دورية. حدد الفجوات التي قد تمنع المؤسسة من استعادة عملياتها ضمن الأهداف المعتمدة.",
      },
      {
        id: "practice-14",
        title: "Assess Regulatory and Compliance Exposure",
        note: "أنشئ خريطة تربط الالتزامات القانونية والتنظيمية بالعمليات والإدارات المسؤولة والضوابط والأدلة المطلوبة. قيّم احتمالية عدم الالتزام وأثره المالي والتشغيلي والقانوني والسمعي، ونسّق مع الإدارة القانونية والامتثال للتحقق من المتطلبات السارية.",
      },
      {
        id: "practice-15",
        title: "Challenge Business Unit Risk Assessments",
        note: "استلم تقييم مخاطر من إدارة المشتريات، واكتشف أن الإدارة صنفت مخاطر تأخر الموردين بأنها منخفضة رغم وجود حوادث متكررة. راجع الأدلة والافتراضات والضوابط، وناقش مالك الخطر، ثم وثّق أسباب الاختلاف والتقييم النهائي المتفق عليه أو المصعّد.",
      },
      {
        id: "practice-16",
        title: "Evaluate Risk Control Effectiveness",
        note: "اختر مخاطر عالية وراجع الضوابط المرتبطة بها. افحص تصميم كل Control ومدى تطبيقه ووجود دليل على تشغيله. ميّز بين ضابط مكتوب على الورق وضابط يعمل فعليًا، وأعد تقييم Residual Risk بناءً على الأدلة وليس على تصريحات الإدارة فقط.",
      },
      {
        id: "practice-17",
        title: "Prepare an Executive Risk Dashboard",
        note: "أنشئ لوحة تنفيذية تعرض أهم المخاطر المؤسسية واتجاهاتها ومستويات التعرض ومؤشرات الإنذار المبكر وحالة خطط المعالجة والتجاوزات. اجعل اللوحة تساعد الإدارة على اتخاذ قرار، ولا تحولها إلى قائمة طويلة من الأرقام دون تفسير.",
      },
      {
        id: "practice-18",
        title: "Prepare a Board Risk Committee Report",
        note: "أعد تقريرًا للجنة المخاطر يتضمن أهم التغيرات في ملف المخاطر، والمخاطر التي تجاوزت شهية المخاطر، والسيناريوهات المحتملة، ونقاط الضعف، والقرارات المطلوبة. افصل بين الحقائق والافتراضات والتوصيات، وحدد القرارات التي تحتاج إلى موافقة اللجنة.",
      },
      {
        id: "practice-19",
        title: "Lead an Enterprise Risk Workshop",
        note: "خطط لورشة تجمع ممثلين من المالية والعمليات والتكنولوجيا والقانونية والموارد البشرية والمبيعات. استخدم أسئلة منظمة لاكتشاف المخاطر، وتحدَّ الافتراضات المتفائلة، وسجّل الاختلافات، واتفق على ملاك المخاطر والإجراءات ومواعيد المتابعة.",
      },
      {
        id: "practice-20",
        title: "Conduct an Enterprise Risk Maturity Assessment",
        note: "قيّم نضج إدارة المخاطر في المؤسسة من حيث الحوكمة والسياسات والمنهجيات والبيانات والتقارير وثقافة المخاطر والربط بالاستراتيجية. حدد الفجوات بين الوضع الحالي والمستهدف، ثم أنشئ خارطة طريق لتحسين المنظومة على مراحل.",
      },
      {
        id: "practice-21",
        title: "Assess a Major Acquisition Risk",
        note: "حلل المخاطر المؤسسية الناتجة عن الاستحواذ على شركة أخرى. راجع المخاطر المالية والقانونية والتشغيلية والتقنية والموارد البشرية والسمعة والاعتماد على العملاء والموردين. نسّق مع فرق Due Diligence المتخصصة، وأنشئ سجل مخاطر للتكامل بعد الاستحواذ.",
      },
      {
        id: "practice-22",
        title: "Build an Emerging Risk Radar",
        note: "أنشئ آلية لرصد المخاطر الناشئة مثل الذكاء الاصطناعي والتغيرات الجيوسياسية والمناخية والتشريعات الجديدة والتغيرات الديموغرافية. قيّم سرعة ظهور الخطر ومدى عدم اليقين وتأثيره المحتمل، وحدد متى ينتقل من إشارة مبكرة إلى خطر مؤسسي يحتاج إلى استجابة.",
      },
      {
        id: "practice-23",
        title: "Review Enterprise Risk Ownership",
        note: "راجع توزيع ملكية المخاطر بين الإدارات. تأكد أن مدير العملية هو مالك الخطر المرتبط بنشاطه، وأن فريق ERM يضع المنهجية ويتحدى التقييم ويراقب التعرض، وأن التدقيق الداخلي يحتفظ باستقلاله ولا يصبح مسؤولًا عن إدارة المخاطر التي يراجعها.",
      },
      {
        id: "practice-24",
        title: "Evaluate Risk Transfer and Insurance",
        note: "راجع المخاطر التي يمكن نقل جزء من آثارها من خلال التأمين أو العقود أو ترتيبات تعاقدية أخرى. قارن حدود التغطية والاستثناءات والتحمل والتكلفة بالخسارة المحتملة، ولا تعتبر نقل الخطر إعفاءً للمؤسسة من مسؤولية إدارة التعرض المتبقي.",
      },
      {
        id: "practice-25",
        title: "Conduct a Risk-Based Investment Review",
        note: "قيّم مشروعًا استثماريًا كبيرًا قبل اعتماده. حلل مخاطر السوق والتنفيذ والتمويل والتكنولوجيا والتشريعات والموارد والموردين، واختبر الافتراضات المالية والتشغيلية. قدم توصية توضح المخاطر المقبولة وشروط الموافقة والضوابط المطلوبة.",
      },
      {
        id: "practice-26",
        title: "Investigate an Enterprise-Wide Incident",
        note: "تعامل مع حادث تسبب في توقف خدمة رئيسية وشكاوى عملاء وخسائر مالية. اجمع الوقائع من الإدارات المعنية، وحدد السبب الجذري والعوامل المساهمة والضوابط التي لم تعمل، وقيّم الآثار المتسلسلة، وتابع تنفيذ الإجراءات التصحيحية.",
      },
      {
        id: "practice-27",
        title: "Integrate Risk into Strategic Planning",
        note: "شارك في مراجعة الخطة الاستراتيجية السنوية. اربط كل هدف استراتيجي بالمخاطر والافتراضات والاعتماديات والحدود المقبولة، وحدد المؤشرات التي قد تكشف مبكرًا عن انحراف الخطة، وقدّم سيناريوهات بديلة لصناع القرار.",
      },
      {
        id: "practice-28",
        title: "Review Risk Data Quality and Consistency",
        note: "قارن سجلات المخاطر بين الإدارات واكتشف اختلاف تعريفات المخاطر ومقاييس التقييم وتكرار السجلات ونقص بيانات المالك والضوابط. ضع قواعد موحدة للبيانات والتحقق والمراجعة، وحدد مصدرًا معتمدًا لكل مؤشر.",
      },
      {
        id: "practice-29",
        title: "Manage an Enterprise Risk Escalation",
        note: "تعامل مع خطر تجاوز الحد المعتمد لشهية المخاطر. تحقق من صحة البيانات، وأبلغ مالك الخطر والإدارة المختصة، وحدد مستوى التصعيد وفق السياسة، وقدّم خيارات للمعالجة والقبول الاستثنائي مع توثيق الموافقات والمدة والشروط.",
      },
      {
        id: "practice-30",
        title: "Develop an Annual Enterprise Risk Management Plan",
        note: "صمم خطة سنوية لوظيفة ERM تشمل دورات التقييم ومراجعة سجل المخاطر وورش الإدارات ومؤشرات الإنذار والتقارير والاختبارات ومراجعة السياسات والتوعية. حدد الموارد والمسؤوليات والمخرجات ومؤشرات قياس فاعلية وظيفة المخاطر.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Business Units Consistently Underestimate Risks",
        note: "المشكلة: الإدارات تصنف مخاطرها بأنها منخفضة لتجنب التصعيد أو لأنها تركز على الضوابط الموجودة دون اختبار فاعليتها. التشخيص: قارن التقييمات بالحوادث والخسائر والشكاوى والتجاوزات الفعلية، وراجع افتراضات الاحتمالية والتأثير. الحل: ضع معايير موحدة، واطلب أدلة، ونفّذ تحديًا مستقلًا للتقييم، وصعّد الاختلافات الجوهرية دون انتزاع ملكية الخطر من الإدارة.",
      },
      {
        id: "troubleshooting-2",
        title: "Enterprise Risk Register Is Inconsistent",
        note: "المشكلة: كل إدارة تستخدم تعريفات ومقاييس مختلفة، وتوجد مخاطر مكررة أو أوصاف غامضة. التشخيص: افحص التصنيفات ومقاييس التقييم وحقول السجل ومصادر البيانات. الحل: اعتمد Taxonomy موحدًا وقاموسًا للمخاطر ومعايير تقييم موحدة، وحدد قواعد دمج السجلات مع الحفاظ على اختلاف أسباب التعرض ومالكيه عند الحاجة.",
      },
      {
        id: "troubleshooting-3",
        title: "Too Many Risks Are Marked as Critical",
        note: "المشكلة: خريطة المخاطر مليئة باللون الأحمر ولا تساعد الإدارة على ترتيب الأولويات. التشخيص: راجع معايرة درجات الاحتمالية والتأثير وحدود التصنيف وتكرار المخاطر المترابطة. الحل: أعد معايرة المقياس باستخدام أمثلة واقعية، وافصل بين الخطر المتأصل والمتبقي، واعرض سرعة التأثير وقوة الأدلة والاعتماديات بجانب الدرجة.",
      },
      {
        id: "troubleshooting-4",
        title: "Risk Appetite Is Not Reflected in Business Decisions",
        note: "المشكلة: المؤسسة لديها Risk Appetite Statement معتمد، لكن الإدارات لا تستخدمه عند اتخاذ القرارات. التشخيص: افحص ارتباط الحدود بالموازنات والمشروعات والموافقات ومؤشرات الأداء. الحل: حوّل الشهية إلى حدود تشغيلية ومؤشرات وتصعيدات واضحة، وأدرجها في إجراءات اعتماد الاستثمارات والتوسع والتعاقدات.",
      },
      {
        id: "troubleshooting-5",
        title: "Key Risk Indicators Trigger Too Many False Alerts",
        note: "المشكلة: مؤشرات KRIs تصدر إنذارات متكررة دون وجود تدهور حقيقي في التعرض. التشخيص: افحص جودة البيانات وطريقة الحساب وتواتر القياس وحدود التنبيه والتغيرات الموسمية. الحل: أعد معايرة الحدود، واختبر المؤشرات تاريخيًا، وافصل بين الإنذار المبكر والتنبيه الناتج عن تجاوز فعلي، وحدد الإجراء المطلوب لكل مستوى.",
      },
      {
        id: "troubleshooting-6",
        title: "Critical Risks Have No Clear Owner",
        note: "المشكلة: المخاطر المشتركة بين الإدارات لا تجد جهة تتحمل مسؤولية إدارتها. التشخيص: راجع مصدر الخطر والعملية المتأثرة وصلاحيات الإدارات. الحل: حدد مالكًا تنفيذيًا مسؤولًا عن الخطر، ووزع إجراءات المعالجة على الإدارات المساهمة، ووثق آلية التنسيق والتصعيد.",
      },
      {
        id: "troubleshooting-7",
        title: "Risk Treatment Plans Keep Missing Deadlines",
        note: "المشكلة: خطط معالجة المخاطر تتأخر باستمرار دون تحسن في مستوى التعرض. التشخيص: افحص وضوح المسؤوليات والميزانية والاعتماديات وأسباب التأخير. الحل: أعد تحديد الأولويات والموارد والمواعيد، واربط التأخير بمسار تصعيد رسمي، واطلب قبولًا موثقًا للخطر المتبقي إذا تعذر تنفيذ المعالجة في موعدها.",
      },
      {
        id: "troubleshooting-8",
        title: "Residual Risk Remains High After Controls",
        note: "المشكلة: الإدارة تعتبر الخطر منخفضًا بمجرد وجود سياسة أو إجراء مكتوب. التشخيص: اختبر تصميم الضوابط وتشغيلها والأدلة والاستثناءات ومعدلات الفشل. الحل: أعد تقييم فاعلية الضوابط، وميّز بين Control Design وOperating Effectiveness، ولا تخفض Residual Risk دون أدلة كافية.",
      },
      {
        id: "troubleshooting-9",
        title: "Risk Reports Conflict Across Departments",
        note: "المشكلة: تقرير المالية يعرض مستوى تعرض مختلفًا عن تقرير العمليات أو التكنولوجيا. التشخيص: قارن تاريخ البيانات وتعريفات المؤشرات ونطاق التغطية ومصادر الحساب. الحل: أنشئ Data Dictionary ومصدرًا معتمدًا لكل مؤشر، وحدد مسؤولية التحديث والمراجعة، وسجل أي اختلاف غير قابل للتسوية مع تفسيره.",
      },
      {
        id: "troubleshooting-10",
        title: "Senior Management Treats ERM as a Compliance Exercise",
        note: "المشكلة: الإدارة تنظر إلى إدارة المخاطر باعتبارها تعبئة نماذج استعدادًا للتدقيق فقط. التشخيص: راجع توقيت مشاركة ERM في القرارات الاستراتيجية ومحتوى التقارير ومدى ارتباطها بالأداء. الحل: اعرض أمثلة تبين كيف غيّر تحليل المخاطر قرارًا أو كشف فرصة أو منع خسارة، واربط تقارير المخاطر بالأهداف والنتائج المؤسسية.",
      },
      {
        id: "troubleshooting-11",
        title: "Risk Interdependencies Are Being Missed",
        note: "المشكلة: كل إدارة تقيم مخاطرها منفصلة، بينما يتسبب حدث واحد في أضرار متتابعة. التشخيص: ارسم الاعتماديات بين الأنظمة والموردين والعمليات والعملاء والتدفقات المالية. الحل: نفّذ تحليلًا للسيناريوهات المشتركة، وحدد نقاط الفشل المركزية، واختبر الآثار المتسلسلة وخيارات الحد منها.",
      },
      {
        id: "troubleshooting-12",
        title: "A Major Supplier Failure Threatens Operations",
        note: "المشكلة: مورد حرج يواجه أزمة مالية أو تشغيلية ولا توجد بدائل جاهزة. التشخيص: راجع تركّز الموردين والالتزامات التعاقدية والمخزون الاحتياطي والبدائل ومدة التحول. الحل: فعّل خطة الطوارئ بالتنسيق مع المشتريات والعمليات والقانونية، وقيّم البدائل، وحدّث Third-Party Risk Register.",
      },
      {
        id: "troubleshooting-13",
        title: "Cyber Risk Is Reported Only in Technical Language",
        note: "المشكلة: تقارير الأمن السيبراني مليئة بالمصطلحات التقنية ولا توضح أثر المخاطر على الأعمال. التشخيص: افحص مدى ربط الثغرات والحوادث بالأصول والعمليات الحرجة والبيانات والالتزامات. الحل: نسّق مع CISO لتحويل النتائج إلى أثر مالي وتشغيلي وقانوني وسمعي، مع الحفاظ على دقة التقييم الفني.",
      },
      {
        id: "troubleshooting-14",
        title: "Business Continuity Plans Are Outdated",
        note: "المشكلة: خطط الاستمرارية لا تعكس الأنظمة والموردين والعمليات الحالية. التشخيص: قارن الخطط بالهيكل التنظيمي والتغييرات التقنية ونتائج اختبارات التعافي. الحل: حدّث BIA والعمليات الحرجة وRTO وRPO ومسؤوليات الاستجابة، ثم اختبر الخطط وسجل أوجه القصور والإجراءات التصحيحية.",
      },
      {
        id: "troubleshooting-15",
        title: "Stress Testing Produces Unrealistic Results",
        note: "المشكلة: نتائج اختبار الضغط تبدو مطمئنة رغم وجود نقاط ضعف واضحة. التشخيص: راجع الافتراضات والبيانات والارتباطات والآثار غير المباشرة وسيناريوهات التوقف. الحل: استخدم سيناريوهات متعددة، واختبر الصدمات المشتركة والعكسية Reverse Stress Testing، ووثق حدود النموذج وعدم اليقين.",
      },
      {
        id: "troubleshooting-16",
        title: "New Risks Are Identified Too Late",
        note: "المشكلة: المؤسسة لا تكتشف المخاطر الناشئة إلا بعد أن تتحول إلى أزمة. التشخيص: راجع مصادر الرصد ومواعيد تحديث التقييمات وآلية استقبال الإشارات من الإدارات. الحل: أنشئ Emerging Risk Radar، وحدد مصادر الرصد والمسؤولين ومعايير التصعيد، وناقش الاتجاهات الناشئة في اجتماعات المخاطر الدورية.",
      },
      {
        id: "troubleshooting-17",
        title: "Enterprise Risk Dashboard Is Overloaded",
        note: "المشكلة: لوحة المخاطر تعرض عشرات المؤشرات والتفاصيل دون توجيه الانتباه إلى القرارات المطلوبة. التشخيص: افحص الجمهور المستهدف والغرض من كل مؤشر وتكرار البيانات. الحل: أنشئ طبقات عرض مختلفة: مجلس الإدارة، الإدارة التنفيذية، وفرق المخاطر؛ وركز على التعرضات الجوهرية والاتجاهات والتجاوزات والإجراءات المطلوبة.",
      },
      {
        id: "troubleshooting-18",
        title: "Risk Escalations Are Delayed",
        note: "المشكلة: بعض المخاطر تتجاوز الحدود المعتمدة دون إخطار أصحاب الصلاحية في الوقت المناسب. التشخيص: راجع مسارات الإبلاغ والحدود الزمنية ومسؤوليات الإشعار وسجلات الموافقات. الحل: ضع Escalation Matrix واضحة، وحدد مسؤوليات الإبلاغ والتصعيد، واستخدم تنبيهات موثقة مع متابعة إغلاق الحالة.",
      },
      {
        id: "troubleshooting-19",
        title: "Management Rejects a High-Risk Assessment",
        note: "المشكلة: مسؤول تنفيذي يرفض تقييمًا مرتفعًا لأنه قد يؤخر مشروعًا مهمًا. التشخيص: افصل الخلاف حول الوقائع عن الخلاف حول شهية المخاطر أو الافتراضات. الحل: اعرض الأدلة والسيناريوهات والتأثيرات والضوابط، وناقش خيارات المعالجة، ووثق قرار القبول أو التصعيد وفق صلاحيات الحوكمة.",
      },
      {
        id: "troubleshooting-20",
        title: "Acquisition Risks Are Discovered After Closing",
        note: "المشكلة: تظهر التزامات أو مخاطر تقنية وتشغيلية بعد إتمام الاستحواذ. التشخيص: قارن نتائج Due Diligence بالوضع الفعلي، وافحص فجوات البيانات والتكامل والالتزامات غير المكتشفة. الحل: أنشئ Post-Acquisition Risk Register، وحدد ملاك المعالجة وخطة التكامل، وصعّد الآثار التي تتجاوز صلاحيات فريق المشروع.",
      },
      {
        id: "troubleshooting-21",
        title: "Regulatory Changes Are Not Reflected in Risk Assessments",
        note: "المشكلة: تتغير متطلبات تنظيمية دون تحديث سجل المخاطر والسياسات والإجراءات. التشخيص: راجع آلية رصد التشريعات وتحديد الجهات المتأثرة ومسؤوليات التحديث. الحل: أنشئ Regulatory Change Process بالتنسيق مع Legal وCompliance، وحدد أثر التغيير والمهلة والضوابط والأدلة المطلوبة.",
      },
      {
        id: "troubleshooting-22",
        title: "Risk Culture Is Weak Across the Organization",
        note: "المشكلة: الموظفون لا يبلغون عن الحوادث أو المخاطر الوشيكة خوفًا من اللوم أو لأنهم لا يعرفون آلية الإبلاغ. التشخيص: راجع بيانات الحوادث والشكاوى ومقابلات الموظفين وسلوك الإدارة. الحل: أنشئ قنوات إبلاغ واضحة، ودرّب الفرق، وشجع الإبلاغ المبكر، وراقب جودة الإبلاغ وسرعة التعامل معه.",
      },
      {
        id: "troubleshooting-23",
        title: "Enterprise Risk Maturity Is Not Improving",
        note: "المشكلة: المؤسسة تعقد ورشًا وتصدر تقارير كثيرة دون تحسن ملموس في جودة إدارة المخاطر. التشخيص: قارن نضج الحوكمة والمنهجيات والبيانات والضوابط والثقافة بالنتائج الفعلية. الحل: حدد فجوات ذات أولوية، وضع خارطة طريق بمسؤوليات ومواعيد ومقاييس نجاح، وراجع التقدم دوريًا.",
      },
      {
        id: "troubleshooting-24",
        title: "The Board Receives Risk Information Too Late",
        note: "المشكلة: لجنة المخاطر تعرف عن تهديد جوهري بعد أن يتفاقم أو بعد اتخاذ القرار. التشخيص: افحص دورية التقارير وحدود التصعيد وآلية الإبلاغ عن الأحداث الاستثنائية. الحل: أنشئ مسارًا للتصعيد الفوري للمخاطر الجوهرية، مع تقارير دورية مختصرة ومعلومات كافية لاتخاذ القرار.",
      },
      {
        id: "troubleshooting-25",
        title: "Risk Ownership Is Confused with Internal Audit",
        note: "المشكلة: الإدارات تتوقع من التدقيق الداخلي إدارة المخاطر أو تصميم الضوابط نيابة عنها. التشخيص: راجع توزيع الأدوار ومصفوفة المسؤوليات ونموذج الخطوط الثلاثة. الحل: وضح أن الإدارة التشغيلية تملك مخاطرها، وERM يضع الإطار ويتحدى ويراقب، والتدقيق الداخلي يقدم تأكيدًا مستقلًا دون تحمل مسؤولية الإدارة.",
      },
      {
        id: "troubleshooting-26",
        title: "Enterprise Risk Data Is Incomplete or Unreliable",
        note: "المشكلة: تقارير المخاطر تعتمد على ملفات متفرقة وبيانات ناقصة أو قديمة. التشخيص: افحص مصادر البيانات والتحديثات والتعاريف والتكرار وصلاحيات التعديل. الحل: حدد Data Owners ومصادرًا معتمدة وقواعد تحقق ومواعيد تحديث، واحتفظ بسجل للتغييرات ودرجة الثقة في البيانات.",
      },
      {
        id: "troubleshooting-27",
        title: "Risk Transfer Creates a False Sense of Security",
        note: "المشكلة: الإدارة تعتبر أن التأمين أو العقد نقل الخطر بالكامل. التشخيص: راجع الاستثناءات وحدود التغطية وشروط المطالبة والاعتماد على الطرف الآخر والمخاطر المتبقية. الحل: وثّق Residual Exposure، واختبر قدرة الطرف المقابل، وتأكد من استمرار الضوابط الداخلية وخطط الاستجابة.",
      },
      {
        id: "troubleshooting-28",
        title: "Climate and ESG Risks Are Treated as Separate Reporting",
        note: "المشكلة: مخاطر المناخ والاستدامة تظهر في تقارير منفصلة ولا تدخل في قرارات المؤسسة. التشخيص: راجع ارتباطها بالأصول وسلاسل الإمداد والتكاليف والتشريعات والتمويل والسمعة. الحل: أدمج المخاطر الجوهرية في إطار ERM وسجل المخاطر والسيناريوهات والتخطيط الاستراتيجي، مع مراعاة معايير الإفصاح المطبقة على المؤسسة.",
      },
      {
        id: "troubleshooting-29",
        title: "Risk Model Gives Misleading Priorities",
        note: "المشكلة: نموذج التقييم يعطي درجات مرتفعة لمخاطر محدودة ويقلل من مخاطر أخرى جوهرية. التشخيص: افحص طريقة احتساب الدرجات والأوزان والافتراضات والبيانات والتحيزات. الحل: اختبر النموذج على حالات تاريخية، واستعن بالمتخصصين الكميين عند الحاجة، ووثق القيود ولا تجعل الدرجة الرقمية بديلًا عن الحكم المهني.",
      },
      {
        id: "troubleshooting-30",
        title: "Risk Committee Meetings Produce No Decisions",
        note: "المشكلة: الاجتماعات تنتهي بعرض المخاطر دون قرارات أو مسؤوليات واضحة. التشخيص: افحص جدول الأعمال وجودة الأوراق والمعلومات المطلوبة من اللجنة. الحل: قدم لكل خطر قرارًا مطلوبًا وخيارات وتبعات ومالكًا وموعدًا، وسجل القرارات والتكليفات وتابع تنفيذها في الاجتماع التالي.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Enterprise Risk Manager
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review the Enterprise Risk Register",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يبدأ اليوم بمراجعة سجل المخاطر المؤسسي، ويتأكد من اكتمال بيانات المخاطر والمالكين والدرجات والضوابط وخطط المعالجة. يحدد السجلات التي لم تُحدّث في موعدها ويرسل طلبات التحديث إلى الإدارات المسؤولة.",
        },
        {
          id: "junior-day-2",
          title: "Collect Risk Information from Business Units",
          url: "https://www.iso.org/standard/31000",
          note: "يتواصل مع المالية والعمليات والتكنولوجيا والمشتريات والموارد البشرية لجمع بيانات المخاطر والحوادث والتغيرات التشغيلية. يتحقق من أن المعلومات مرتبطة بعملية أو هدف واضح، ولا يكتفي بتجميع أوصاف عامة.",
        },
        {
          id: "junior-day-3",
          title: "Validate Risk Assessment Data",
          url: "https://www.iso.org/standard/31000",
          note: "يراجع درجات الاحتمالية والتأثير ومبرراتها، ويتأكد من استخدام مقياس التقييم المعتمد. يقارن التقييمات بالأحداث الفعلية ومؤشرات الأداء، ويرفع الحالات التي تحتاج إلى مراجعة من مسؤول المخاطر الأقدم.",
        },
        {
          id: "junior-day-4",
          title: "Update Key Risk Indicators",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يجمع قراءات KRIs من مصادرها المعتمدة، ويتحقق من صحة الحسابات وتاريخ التحديث والحدود المقررة. يحدد المؤشرات التي اقتربت من حدود التنبيه أو تجاوزتها ويجهز قائمة بالحالات المطلوب مراجعتها.",
        },
        {
          id: "junior-day-5",
          title: "Track Risk Treatment Actions",
          url: "https://www.iso.org/standard/31000",
          note: "يتابع الإجراءات التصحيحية والوقائية المفتوحة، ويتواصل مع ملاك الإجراءات لمعرفة نسب الإنجاز والأدلة. يحدّث الحالة الفعلية، ويكشف التأخير والاعتماديات التي قد تمنع إغلاق المخاطر في موعدها.",
        },
        {
          id: "junior-day-6",
          title: "Prepare Risk Heat Maps",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يحدّث خريطة المخاطر باستخدام نتائج التقييم المعتمدة، ويميز بين Inherent Risk وResidual Risk. يراجع سلامة التصنيفات والألوان والدرجات قبل إرسالها إلى مدير ERM للمراجعة.",
        },
        {
          id: "junior-day-7",
          title: "Document Risk Workshops",
          url: "https://www.iso.org/standard/31000",
          note: "يحضر ورش تقييم المخاطر مع الإدارات، ويسجل المخاطر التي تمت مناقشتها وأسبابها وآثارها والضوابط وملاكها. يميز بين الملاحظات المؤكدة والافتراضات والنقاط التي تحتاج إلى معلومات إضافية.",
        },
        {
          id: "junior-day-8",
          title: "Monitor Risk Incidents",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يراجع تقارير الحوادث والخسائر والشكاوى والتوقفات التشغيلية. يربط الأحداث بالمخاطر المسجلة، ويتحقق من وجود تقييم أولي للأثر، ويصعّد الحوادث الجوهرية وفق إجراءات المؤسسة.",
        },
        {
          id: "junior-day-9",
          title: "Review Risk Control Evidence",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يجمع أدلة تشغيل الضوابط من الإدارات، مثل سجلات المراجعة والموافقات وتقارير الاختبارات. يتأكد من أن الدليل حديث ومرتبط بالضابط الصحيح، ولا يعلن فاعلية الضابط اعتمادًا على وجود مستند مكتوب فقط.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Risk Committee Data",
          url: "https://www.oecd.org/en/publications/g20-oecd-principles-of-corporate-governance-2023_ed750b30-en.html",
          note: "يجمع بيانات المخاطر الجوهرية والتجاوزات ومؤشرات الإنذار وحالة خطط المعالجة. يجهز الجداول والرسوم والملخصات التي سيستخدمها مدير ERM في إعداد تقرير لجنة المخاطر.",
        },
        {
          id: "junior-day-11",
          title: "Review Emerging Risk Signals",
          url: "https://www.iso.org/standard/31000",
          note: "يرصد التغيرات في السوق والتكنولوجيا والتشريعات وسلاسل الإمداد، ويجمع إشارات أولية قد تتحول إلى مخاطر مؤسسية. يوثق المصدر والتاريخ والقطاع المتأثر ويعرض الإشارات المهمة على الفريق.",
        },
        {
          id: "junior-day-12",
          title: "Maintain Risk Documentation",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "ينظم السياسات والمنهجيات وسجلات المخاطر ومحاضر الاجتماعات ونتائج التقييمات. يتأكد من حفظ النسخ المعتمدة وتاريخ التعديل وصلاحيات الوصول، حتى يمكن الرجوع إلى الأدلة عند المراجعة.",
        },
        {
          id: "junior-day-13",
          title: "Support Business Continuity Reviews",
          url: "https://www.iso.org/standard/75106.html",
          note: "يساعد في جمع معلومات العمليات الحرجة وخطط الاستمرارية ونتائج اختبارات التعافي. يتابع اكتمال بيانات BIA وRTO وRPO بالتنسيق مع أصحاب العمليات وفرق استمرارية الأعمال.",
        },
        {
          id: "junior-day-14",
          title: "Prepare the Daily Risk Update",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "ينهي اليوم بتحديث مدير ERM بأهم التغيرات في التعرض للمخاطر والمؤشرات المتجاوزة والإجراءات المتأخرة والحوادث الجديدة. يوضح ما تم التحقق منه وما لا يزال يحتاج إلى تأكيد، ويحدد المهام التالية.",
        },
      ],
      senior: [
        {
          id: "senior-day-1",
          title: "Set Enterprise Risk Priorities",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يبدأ اليوم بمراجعة أهم المخاطر التي قد تؤثر على أهداف المؤسسة، ويحدد ما يستحق تدخلًا فوريًا وما يمكن متابعته ضمن الدورية العادية. يربط الأولويات بالاستراتيجية وشهية المخاطر والتغيرات في بيئة الأعمال.",
        },
        {
          id: "senior-day-2",
          title: "Challenge Executive Risk Assessments",
          url: "https://www.iso.org/standard/31000",
          note: "يجتمع مع مديري الإدارات لمراجعة تقييماتهم، ويختبر الافتراضات والأدلة والضوابط والآثار المحتملة. إذا وجد تقييمًا متفائلًا أو غير مدعوم، يطلب إعادة التقييم أو يوثق اختلاف الرأي ويصعّده وفق الحوكمة.",
        },
        {
          id: "senior-day-3",
          title: "Review Risk Appetite Breaches",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يراجع حالات تجاوز حدود شهية المخاطر، ويتأكد من صحة المؤشرات ودرجة التعرض وأثر التجاوز. يناقش مع الإدارة المالكة خيارات خفض التعرض، ويحدد ما إذا كانت الحالة تتطلب تصعيدًا للجنة المخاطر أو موافقة استثنائية.",
        },
        {
          id: "senior-day-4",
          title: "Lead Enterprise Risk Committee Preparation",
          url: "https://www.oecd.org/en/publications/g20-oecd-principles-of-corporate-governance-2023_ed750b30-en.html",
          note: "يقود إعداد أوراق لجنة المخاطر، ويحدد الرسائل التي تحتاج إلى قرار من اللجنة. يتأكد من عرض المخاطر الجوهرية والاتجاهات والسيناريوهات والضوابط غير الفعالة والتوصيات، بدل تحويل الاجتماع إلى استعراض لسجل المخاطر.",
        },
        {
          id: "senior-day-5",
          title: "Integrate ERM with Strategic Planning",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يشارك في مراجعة الأهداف والمبادرات الاستراتيجية مع الإدارة التنفيذية. يختبر الافتراضات المتعلقة بالنمو والأسواق والاستثمارات والقدرات التشغيلية، ويحدد المخاطر التي قد تمنع تنفيذ الخطة أو تغير جدواها.",
        },
        {
          id: "senior-day-6",
          title: "Evaluate Enterprise-Wide Risk Interdependencies",
          url: "https://www.iso.org/standard/31000",
          note: "يقود تحليل المخاطر التي تتقاطع بين الإدارات، مثل الاعتماد على منصة تقنية واحدة أو مورد استراتيجي أو سوق محدد. يدرس كيف يمكن لحدث واحد أن يسبب آثارًا مالية وتشغيلية وقانونية متزامنة.",
        },
        {
          id: "senior-day-7",
          title: "Lead Scenario Analysis and Stress Testing",
          url: "https://www.iso.org/standard/31000",
          note: "يحدد مع الخبراء سيناريوهات الضغط التي تتناسب مع نموذج أعمال المؤسسة، ويراجع الافتراضات والآثار المباشرة وغير المباشرة. يختبر قدرة المؤسسة على الاستمرار ويعرض الخيارات التي تقلل الخسائر أو تحافظ على العمليات الحرجة.",
        },
        {
          id: "senior-day-8",
          title: "Oversee Third-Party Risk Exposure",
          url: "https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final",
          note: "يراجع مخاطر الموردين والشركاء ومقدمي الخدمات الحرجة، ويركز على الاعتماد والتركيز والقدرة المالية والتشغيلية وخطط البدائل. ينسق مع المشتريات والقانونية والتكنولوجيا لتحديد المخاطر التي تحتاج إلى تدخل إداري.",
        },
        {
          id: "senior-day-9",
          title: "Review Enterprise Control Effectiveness",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يناقش مع ملاك العمليات نتائج تقييم الضوابط والملاحظات المتكررة، ويختبر ما إذا كانت الضوابط تقلل التعرض بالفعل. يحدد الحالات التي تتطلب إعادة تصميم الضابط أو إضافة ضوابط تعويضية، مع احترام استقلال التدقيق الداخلي.",
        },
        {
          id: "senior-day-10",
          title: "Coordinate Major Incident Risk Response",
          url: "https://www.iso.org/standard/75106.html",
          note: "عند وقوع حادث جوهري، ينسق مع فرق الأزمة والعمليات والتكنولوجيا والقانونية والاتصال المؤسسي لفهم التعرض الكلي. يتابع تطور الأثر والقرارات والتصعيد، دون أن يحل محل قائد الاستجابة التشغيلية أو الفني.",
        },
        {
          id: "senior-day-11",
          title: "Advise on Major Business Decisions",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يراجع قرار توسع أو استحواذ أو إطلاق منتج أو تعاقد استراتيجي. يعرض المخاطر والافتراضات والسيناريوهات والضوابط والحدود المقبولة، ويقدم بدائل عملية لصانع القرار بدل الاكتفاء بعبارة قبول أو رفض.",
        },
        {
          id: "senior-day-12",
          title: "Review Emerging and External Risks",
          url: "https://www.iso.org/standard/31000",
          note: "يراقب المخاطر الجيوسياسية والاقتصادية والمناخية والتكنولوجية والتنظيمية، ويحدد ما قد يغير افتراضات المؤسسة أو نموذج أعمالها. يقرر بالتنسيق مع الفريق متى يجب إدخال الخطر في السجل ومتى يحتاج إلى تحليل سيناريو مستقل.",
        },
        {
          id: "senior-day-13",
          title: "Resolve Enterprise Risk Ownership Conflicts",
          url: "https://www.oecd.org/en/publications/g20-oecd-principles-of-corporate-governance-2023_ed750b30-en.html",
          note: "يتدخل عندما تتنازع الإدارات على ملكية خطر مشترك أو تحاول نقل المسؤولية إلى وظيفة المخاطر. يحدد مالك الخطر بناءً على العملية والقرار والصلاحية، ويوزع مسؤوليات المعالجة ويضمن وضوح مسار التصعيد.",
        },
        {
          id: "senior-day-14",
          title: "Evaluate Enterprise Risk Management Maturity",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يراجع مدى تطور منظومة ERM من حيث الحوكمة والبيانات والمنهجيات وثقافة المخاطر وفاعلية التقارير. يحدد الفجوات التي تؤثر على جودة القرارات ويقود وضع خارطة طريق قابلة للقياس.",
        },
        {
          id: "senior-day-15",
          title: "Present Enterprise Risk Insights to the Board",
          url: "https://www.oecd.org/en/publications/g20-oecd-principles-of-corporate-governance-2023_ed750b30-en.html",
          note: "يعرض على مجلس الإدارة أو لجنة المخاطر أهم التعرضات والتغيرات والسيناريوهات والقرارات المطلوبة. يوضح حدود التحليل ومواطن عدم اليقين، ويشرح ما الذي يجب على المجلس مراقبته أو اعتماده.",
        },
        {
          id: "senior-day-16",
          title: "Oversee Risk Governance and Policy Updates",
          url: "https://www.iso.org/standard/31000",
          note: "يراجع إطار ERM وسياسات المخاطر ومصفوفة الصلاحيات ودورية التقييم والتصعيد. يتأكد من توافقها مع استراتيجية المؤسسة واللوائح ذات الصلة، ويقود تحديثها عند حدوث تغير جوهري في الأعمال أو البيئة التنظيمية.",
        },
        {
          id: "senior-day-17",
          title: "Develop Risk Leadership Across Business Units",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يدرب مديري الإدارات وRisk Champions على اكتشاف المخاطر وتقييمها ومتابعتها. يوضح أن إدارة المخاطر مسؤولية أصحاب العمليات، ويعمل على جعل التفكير بالمخاطر جزءًا من القرارات اليومية وليس نشاطًا منفصلًا.",
        },
        {
          id: "senior-day-18",
          title: "Review Enterprise Risk Function Performance",
          url: "https://www.coso.org/enterprise-risk-management",
          note: "يقيم أداء وظيفة ERM نفسها من حيث جودة التقييمات وسرعة التصعيد ودقة البيانات ونسبة الإجراءات المتأخرة ومدى تأثير التقارير على القرارات. يحدد أولويات تحسين الفريق والأنظمة والموارد للفترة التالية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Risk Research",
          description:
            "استخدام AI للبحث في أطر إدارة المخاطر والمعايير والتغيرات الخارجية، وتحويل المعلومات إلى Risk Intelligence مرتبطة بأهداف المؤسسة.",
          days: [
            {
              id: "enterprise-risk-manager-research-erm-frameworks",
              title: "Enterprise Risk Framework Research",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "استخدم AI لمقارنة COSO ERM وISO 31000، واستخراج الاختلافات في الحوكمة وتحديد المخاطر والتقييم والمعالجة والمتابعة. المطلوب Framework Comparison Matrix توضح ما الذي تحتاج المؤسسة إلى تطبيقه، وليس مجرد ملخص للمعايير.",
            },
            {
              id: "enterprise-risk-manager-research-regulatory",
              title: "Regulatory and Compliance Risk Research",
              url: "https://www.iso.org/standard/65694.html",
              note: "اجمع التغيرات التشريعية والتنظيمية المؤثرة على المؤسسة، واستخدم AI لتصنيفها حسب القطاع والإدارة والالتزام المتأثر. سلّم Regulatory Change Log يتضمن المصدر وتاريخ النشر وتاريخ السريان والجهة المسؤولة، مع مراجعة النصوص الأصلية.",
            },
            {
              id: "enterprise-risk-manager-research-emerging-risks",
              title: "Emerging Risk Intelligence",
              url: "https://www.weforum.org/publications/global-risks-report-2026/",
              note: "استخدم AI في رصد المخاطر الجيوسياسية والاقتصادية والمناخية والتكنولوجية وسلاسل الإمداد. اربط كل إشارة خارجية بنموذج أعمال المؤسسة، وحدد مدى احتمالية تأثيرها وأفقها الزمني، ثم أعد Emerging Risk Watchlist.",
            },
            {
              id: "enterprise-risk-manager-research-industry-benchmarks",
              title: "Industry Risk Benchmarking",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "اجمع أمثلة للمخاطر الجوهرية في المؤسسات المشابهة، واستخدم AI لتنظيمها حسب القطاع ونموذج الأعمال وحجم المؤسسة. قارنها بسجل مخاطر الشركة لاكتشاف Blind Spots، مع عدم اعتبار مخاطر الشركات الأخرى دليلًا على وجود نفس الخطر داخليًا.",
            },
            {
              id: "enterprise-risk-manager-research-third-party",
              title: "Third-Party Risk Intelligence",
              url: "https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final",
              note: "استخدم AI لتلخيص متطلبات تقييم الموردين ومقدمي الخدمات، وتصنيف المخاطر المالية والتشغيلية والتكنولوجية والأمنية ومخاطر التركّز. الناتج Third-Party Risk Assessment Criteria يمكن استخدامه في تقييم الموردين.",
            },
            {
              id: "enterprise-risk-manager-research-cyber",
              title: "Cyber and Technology Risk Research",
              url: "https://www.nist.gov/cyberframework",
              note: "ابحث عن المخاطر المتعلقة بالأمن السيبراني والأنظمة والبيانات والاعتماد على الخدمات السحابية. اربط نتائج البحث بأصول المؤسسة وعملياتها الحرجة، وسلّم Technology Risk Brief بالتنسيق مع فريق الأمن السيبراني.",
            },
            {
              id: "enterprise-risk-manager-research-business-continuity",
              title: "Business Continuity and Resilience Research",
              url: "https://www.iso.org/standard/75106.html",
              note: "استخدم AI لفهم متطلبات Business Continuity وOperational Resilience، ومراجعة سيناريوهات التعطل وخطط الاستجابة والتعافي. أعد Gap Analysis يوضح العمليات الحرجة والاعتماديات وفجوات الاستمرارية.",
            },
            {
              id: "enterprise-risk-manager-research-risk-appetite",
              title: "Risk Appetite and Tolerance Research",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "استخدم AI لمراجعة طرق تحديد Risk Appetite وRisk Tolerance وربطها بالأهداف والمؤشرات والحدود التشغيلية. الناتج Risk Appetite Framework Draft يحدد أنواع الحدود ومقاييسها وآليات التصعيد، ويُعرض على الإدارة للموافقة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Enterprise Risk Analysis",
          description:
            "استخدام AI لتحليل بيانات المخاطر واكتشاف الأنماط والاعتماديات والتغيرات في التعرض للمخاطر، مع بقاء التقييم النهائي ومسؤولية القرار لدى المختصين.",
          days: [
            {
              id: "enterprise-risk-manager-analysis-risk-register",
              title: "Enterprise Risk Register Analysis",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حلل سجل المخاطر باستخدام AI لاكتشاف السجلات المكررة والمخاطر غير المملوكة والتقييمات القديمة والضوابط غير المرتبطة بمخاطر واضحة. سلّم Risk Register Quality Report يتضمن الأخطاء والفجوات المقترحة للمراجعة.",
            },
            {
              id: "enterprise-risk-manager-analysis-risk-scoring",
              title: "Risk Scoring and Assessment Review",
              url: "https://www.iso.org/standard/31000",
              note: "استخدم AI لمراجعة منطق درجات Likelihood وImpact ومبرراتها، واكتشاف التقييمات غير المتسقة بين الإدارات. قارن النتائج بمصفوفة التقييم المعتمدة والأحداث الفعلية، ولا تسمح للنموذج بتغيير درجات المخاطر تلقائيًا.",
            },
            {
              id: "enterprise-risk-manager-analysis-inherent-residual",
              title: "Inherent and Residual Risk Analysis",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حلل الفرق بين Inherent Risk وResidual Risk، واختبر ما إذا كانت درجة الخطر المتبقية مدعومة بأدلة على فعالية الضوابط. الناتج Residual Risk Review يوضح المخاطر التي تحتاج إلى إعادة تقييم.",
            },
            {
              id: "enterprise-risk-manager-analysis-kri",
              title: "Key Risk Indicator Analysis",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "اربط قراءات KRIs بالحدود المعتمدة والاتجاهات التاريخية ومؤشرات الأداء. استخدم AI لاكتشاف تجاوزات الحدود والارتفاع التدريجي والارتباط بين المؤشرات، وسلّم KRI Exception Report.",
            },
            {
              id: "enterprise-risk-manager-analysis-correlations",
              title: "Cross-Functional Risk Correlation",
              url: "https://www.iso.org/standard/31000",
              note: "حلل المخاطر المشتركة بين الإدارات، مثل اعتماد المبيعات على مورد واحد أو اعتماد العمليات على منصة تقنية مركزية. استخدم AI لتكوين Dependency Map يوضح العلاقات والآثار المتسلسلة، ثم تحقق من العلاقات مع أصحاب العمليات.",
            },
            {
              id: "enterprise-risk-manager-analysis-risk-concentration",
              title: "Risk Concentration Analysis",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حلل تركز المخاطر في مورد أو سوق أو منطقة جغرافية أو نظام أو عميل رئيسي. الناتج Risk Concentration Report يوضح نقاط الاعتماد الحرجة والبدائل المتاحة والآثار المحتملة عند تعطل نقطة مركزية.",
            },
            {
              id: "enterprise-risk-manager-analysis-scenarios",
              title: "Scenario Analysis and Stress Testing",
              url: "https://www.iso.org/standard/31000",
              note: "استخدم AI لبناء سيناريوهات ضغط مرتبطة بنموذج أعمال المؤسسة، مثل تعطل مورد استراتيجي أو انخفاض الطلب أو توقف نظام رئيسي. حلل الأثر المالي والتشغيلي والتسلسلي لكل سيناريو، وسلّم Scenario Analysis Workbook بالافتراضات والنتائج.",
            },
            {
              id: "enterprise-risk-manager-analysis-controls",
              title: "Risk Control Effectiveness Analysis",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حلل نتائج اختبارات الضوابط وملاحظات التدقيق والحوادث المتكررة. استخدم AI لاكتشاف الضوابط التي تبدو موجودة على الورق لكنها لا تمنع الخطر أو لا تعمل بانتظام. سلّم Control Effectiveness Findings للمراجعة.",
            },
            {
              id: "enterprise-risk-manager-analysis-third-party",
              title: "Third-Party Risk Exposure Analysis",
              url: "https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final",
              note: "اجمع بيانات الموردين والعقود والحوادث والاعتماد التشغيلي، واستخدم AI لتصنيف الموردين حسب Criticality وRisk Exposure. أعد Third-Party Risk Heat Map مع تحديد الموردين الذين يحتاجون إلى تقييم أعمق.",
            },
            {
              id: "enterprise-risk-manager-analysis-incidents",
              title: "Incident and Loss Event Analysis",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حلل بيانات الحوادث والخسائر والشكاوى والتوقفات التشغيلية لاكتشاف الأنماط والأسباب المتكررة. اربط كل حدث بالخطر والضابط والإدارة المالكة، وسلّم Incident Trend and Root Cause Report.",
            },
            {
              id: "enterprise-risk-manager-analysis-risk-velocity",
              title: "Risk Velocity and Impact Analysis",
              url: "https://www.iso.org/standard/31000",
              note: "حلل سرعة تطور الخطر والوقت المتاح للاستجابة وحجم التأثير المتوقع. استخدم AI لتحديد المخاطر التي قد تتفاقم قبل دورة التقرير الدورية، وأنشئ Risk Velocity Matrix لتحديد أولويات الإنذار.",
            },
            {
              id: "enterprise-risk-manager-analysis-maturity",
              title: "ERM Maturity Gap Analysis",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حلل الحوكمة والمنهجيات والبيانات وثقافة المخاطر والتقارير وفاعلية المتابعة. استخدم AI لتنظيم نتائج التقييم في Maturity Assessment، ثم حدد فجوات التحسين وأولوياتها ومؤشرات قياس التقدم.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Risk Deliverables",
          description:
            "تحويل التحليل إلى مخرجات إدارية ومؤسسية قابلة للمراجعة والاستخدام في اتخاذ القرار.",
          days: [
            {
              id: "enterprise-risk-manager-production-risk-register",
              title: "Enterprise Risk Register Preparation",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "استخدم AI لتنظيم بيانات المخاطر في سجل موحد يحتوي على Risk ID وDescription وCategory وOwner وInherent Risk وControls وResidual Risk وTreatment Plan وDue Date. راجع كل سجل مع مالك الخطر قبل اعتماده.",
            },
            {
              id: "enterprise-risk-manager-production-risk-appetite",
              title: "Risk Appetite Statement",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "استخدم AI لصياغة مسودة Risk Appetite Statement تربط مستوى المخاطر المقبول بالأهداف الاستراتيجية والحدود القابلة للقياس. سلّم وثيقة تتضمن Appetite Statements وTolerance Limits وEscalation Triggers لاعتماد الإدارة ومجلس الإدارة حسب الصلاحيات.",
            },
            {
              id: "enterprise-risk-manager-production-kri-dashboard",
              title: "Key Risk Indicator Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئ لوحة KRIs تعرض القيمة الحالية والاتجاه والحدود وحالة التنبيه والمالك وتاريخ آخر تحديث. استخدم AI للمساعدة في كتابة التعليقات التفسيرية، مع ربط الأرقام بمصدر البيانات الفعلي.",
            },
            {
              id: "enterprise-risk-manager-production-heatmap",
              title: "Enterprise Risk Heat Map",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "جهز خريطة مخاطر تعرض Inherent وResidual Risk بصورة منفصلة، مع توضيح المخاطر المتجاوزة لشهية المخاطر. تأكد من أن الألوان والدرجات تعكس منهجية المؤسسة المعتمدة.",
            },
            {
              id: "enterprise-risk-manager-production-committee-pack",
              title: "Risk Committee Reporting Pack",
              url: "https://www.oecd.org/en/publications/g20-oecd-principles-of-corporate-governance-2023_ed750b30-en.html",
              note: "استخدم AI لإعداد مسودة أوراق لجنة المخاطر، تشمل Top Risks وRisk Appetite Breaches وKRI Exceptions وIncident Trends وTreatment Actions وDecisions Required. اجعل كل صفحة تدعم قرارًا أو سؤالًا إداريًا محددًا.",
            },
            {
              id: "enterprise-risk-manager-production-board-report",
              title: "Board-Level Risk Report",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حوّل التفاصيل التشغيلية إلى تقرير تنفيذي يشرح تغير التعرض للمخاطر وتأثيره على الاستراتيجية والمرونة والنتائج المالية. الناتج Board Risk Report يركز على المخاطر الجوهرية والقرارات المطلوبة وحدود عدم اليقين.",
            },
            {
              id: "enterprise-risk-manager-production-scenario",
              title: "Scenario and Stress Testing Report",
              url: "https://www.iso.org/standard/31000",
              note: "استخدم AI لتنظيم السيناريوهات والافتراضات والنتائج والتأثيرات المباشرة وغير المباشرة وخيارات الاستجابة. سلّم Scenario Analysis Report مع Sensitivity Tables وتوضيح حدود النموذج.",
            },
            {
              id: "enterprise-risk-manager-production-treatment",
              title: "Risk Treatment and Action Plan",
              url: "https://www.iso.org/standard/31000",
              note: "حوّل نتائج التقييم إلى خطط معالجة تتضمن الإجراء والمالك والموعد والموارد والاعتماديات والنتيجة المستهدفة. استخدم AI لصياغة Action Plan Tracker، مع التأكد أن كل إجراء يعالج سببًا أو تعرضًا محددًا.",
            },
            {
              id: "enterprise-risk-manager-production-third-party",
              title: "Third-Party Risk Assessment Report",
              url: "https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final",
              note: "أعد تقريرًا للموردين الحرجين يشمل Criticality وDue Diligence Findings وConcentration Risk وContractual Controls وContingency Plans. وضح المخاطر المتبقية والقرارات التي تحتاج إلى موافقة الإدارة.",
            },
            {
              id: "enterprise-risk-manager-production-continuity",
              title: "Business Continuity Risk Report",
              url: "https://www.iso.org/standard/75106.html",
              note: "استخدم AI لتنظيم نتائج BIA وRTO وRPO واختبارات التعافي والعمليات الحرجة. سلّم تقريرًا يوضح فجوات الاستمرارية والاعتماديات وخطط التحسين بالتنسيق مع مالكي العمليات.",
            },
            {
              id: "enterprise-risk-manager-production-risk-policy",
              title: "ERM Policy and Methodology Documentation",
              url: "https://www.iso.org/standard/31000",
              note: "استخدم AI لإعداد مسودات سياسات ERM ومنهجية التقييم ومصفوفة الصلاحيات وإجراءات التصعيد. راجع الاتساق مع الحوكمة والسياسات الحالية، ووثق رقم الإصدار والمالك وتاريخ الاعتماد.",
            },
            {
              id: "enterprise-risk-manager-production-maturity-roadmap",
              title: "ERM Improvement Roadmap",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "حوّل فجوات نضج ERM إلى خارطة طريق بمبادرات وأولويات ومسؤوليات ومواعيد ومؤشرات نجاح. سلّم ERM Transformation Roadmap تربط كل مبادرة بتحسين قابل للقياس.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Risk Automation",
          description:
            "أتمتة جمع البيانات والمتابعة والتنبيهات والتقارير لتقليل العمل اليدوي وتسريع اكتشاف التغيرات في المخاطر.",
          days: [
            {
              id: "enterprise-risk-manager-automation-data-collection",
              title: "Automated Risk Data Collection",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "أنشئ Workflow لجمع تحديثات المخاطر من الإدارات عبر نماذج موحدة، وربط كل تحديث بالخطر ومالكه وتاريخ الإرسال. أضف Validation Rules لاكتشاف البيانات الناقصة قبل دخولها سجل المخاطر.",
            },
            {
              id: "enterprise-risk-manager-automation-kri-alerts",
              title: "KRI Threshold Alert Automation",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "اربط مصادر KRIs بحدود الإنذار المعتمدة، وأنشئ تنبيهات عند الاقتراب من الحد أو تجاوزه. يجب أن يحتوي التنبيه على اسم المؤشر والقيمة والحد والمالك والإجراء المطلوب، مع سجل واضح للتصعيد.",
            },
            {
              id: "enterprise-risk-manager-automation-treatment",
              title: "Risk Treatment Follow-Up Automation",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "أنشئ تذكيرات دورية لملاك إجراءات المعالجة قبل موعد الاستحقاق وبعد التأخير. اجمع تحديثات الإنجاز والأدلة، ووجّه الحالات المتأخرة إلى مستوى التصعيد المحدد في سياسة المؤسسة.",
            },
            {
              id: "enterprise-risk-manager-automation-risk-incidents",
              title: "Risk Incident Intake Workflow",
              url: "https://n8n.io/",
              note: "أنشئ مسارًا لاستقبال بلاغات الحوادث من الإدارات، وتصنيفها مبدئيًا وربطها بالمخاطر المسجلة. استخدم AI لاستخراج ملخص أولي واقتراح التصنيف، لكن اترك تحديد مستوى الخطورة والتصعيد لموظف مخول.",
            },
            {
              id: "enterprise-risk-manager-automation-risk-register",
              title: "Risk Register Update Workflow",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "أتمت طلب تحديث سجل المخاطر وفق دورة المراجعة، مع تسجيل من عدّل البيانات وما الذي تغيّر ومتى. احتفظ بالنسخ السابقة وسجل التغييرات حتى لا تضيع المبررات أو تاريخ التقييم.",
            },
            {
              id: "enterprise-risk-manager-automation-third-party",
              title: "Third-Party Risk Monitoring",
              url: "https://n8n.io/",
              note: "أنشئ Workflow لمتابعة تواريخ مراجعة الموردين والشهادات والتقييمات والعقود والحوادث. أرسل تنبيهات عند انتهاء مستند أو تغير حالة مورد حرج، ولا تعتمد على بيانات خارجية دون التحقق من مصدرها.",
            },
            {
              id: "enterprise-risk-manager-automation-committee",
              title: "Risk Committee Pack Refresh",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اربط بيانات سجل المخاطر وKRIs وخطط المعالجة والحوادث بلوحة تقارير تتحدث تلقائيًا. أنشئ نسخة مراجعة قبل اجتماع اللجنة، مع توضيح تاريخ آخر تحديث ومصادر البيانات والحالات غير المكتملة.",
            },
            {
              id: "enterprise-risk-manager-automation-emerging",
              title: "Emerging Risk Monitoring Workflow",
              url: "https://n8n.io/",
              note: "أنشئ مسارًا يجمع الإشارات من مصادر بحثية وتنظيمية معتمدة، ويستخدم AI لتلخيصها وتصنيفها حسب نوع الخطر والقطاع والأفق الزمني. أرسل الإشارات المهمة إلى فريق ERM للتحقق قبل إضافتها إلى سجل المخاطر.",
            },
            {
              id: "enterprise-risk-manager-automation-document",
              title: "Risk Evidence and Document Management",
              url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
              note: "أتمت تصنيف مستندات المخاطر وأدلة الضوابط ومحاضر الورش حسب Risk ID وControl ID والإدارة والإصدار. اضبط الصلاحيات والاحتفاظ بالمستندات، حتى يمكن استرجاع الأدلة وقت المراجعة.",
            },
            {
              id: "enterprise-risk-manager-automation-bia",
              title: "Business Continuity Review Reminders",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
              note: "أنشئ تذكيرات لتحديث BIA وخطط الاستمرارية ومواعيد اختبارات التعافي. تابع العمليات التي لم تُختبر أو لم يتم تحديث RTO وRPO الخاصة بها، وصعّد التأخير للمالك المسؤول.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Assisted Risk Application Building",
          description:
            "استخدام أدوات AI لبناء تطبيقات داخلية تساعد المؤسسة على إدارة المخاطر والحوكمة والمتابعة، بدل الاعتماد الكامل على ملفات Excel المتفرقة.",
          days: [
            {
              id: "enterprise-risk-manager-app-risk-command-center",
              title: "Enterprise Risk Command Center",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابنِ تطبيقًا مركزيًا يعرض Top Risks وRisk Owners وResidual Scores وKRI Breaches وTreatment Status. أضف صلاحيات حسب الإدارة ودورة اعتماد للتعديلات، واجعل كل رقم قابلًا للرجوع إلى مصدره.",
            },
            {
              id: "enterprise-risk-manager-app-risk-register",
              title: "Dynamic Enterprise Risk Register",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "أنشئ تطبيقًا لإضافة المخاطر وتعديلها وتقييمها وربطها بالضوابط والإجراءات والملاك. أضف Version History وAudit Trail وMandatory Fields حتى لا تتحول قاعدة المخاطر إلى أوصاف غير قابلة للقياس.",
            },
            {
              id: "enterprise-risk-manager-app-kri",
              title: "KRI Monitoring and Alert Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "ابنِ Dashboard يعرض مؤشرات المخاطر وقيمها وحدودها واتجاهاتها وتاريخ التحديث. أضف Drill-Down حسب الإدارة ونوع الخطر، مع تنبيهات للحدود المتجاوزة.",
            },
            {
              id: "enterprise-risk-manager-app-heatmap",
              title: "Risk Heat Map Application",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "أنشئ تطبيقًا يعرض توزيع المخاطر حسب Likelihood وImpact، ويفصل بين Inherent وResidual Risk. اربط كل نقطة في الخريطة بصفحة التفاصيل والضوابط وخطة المعالجة.",
            },
            {
              id: "enterprise-risk-manager-app-treatment",
              title: "Risk Treatment Tracker",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ابنِ تطبيقًا لمتابعة الإجراءات التصحيحية والوقائية والمالكين والمواعيد والاعتماديات والأدلة. أضف Escalation Workflow للإجراءات المتأخرة أو التي لم تحقق خفض التعرض المستهدف.",
            },
            {
              id: "enterprise-risk-manager-app-third-party",
              title: "Third-Party Risk Management Portal",
              url: "https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final",
              note: "أنشئ بوابة لتقييم الموردين حسب Criticality وDue Diligence وCyber Risk وFinancial Risk وConcentration Risk. اجعل الوصول إلى بيانات الموردين الحساسة مقيدًا حسب الصلاحيات.",
            },
            {
              id: "enterprise-risk-manager-app-incident",
              title: "Risk Incident Management Portal",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ابنِ بوابة لاستقبال الحوادث وتوثيق وقتها وأثرها وأسبابها والعمليات المتأثرة والاستجابة المتخذة. اربط الحادث بالمخاطر والضوابط، وأنشئ سجلًا للتصعيد والإغلاق.",
            },
            {
              id: "enterprise-risk-manager-app-scenario",
              title: "Scenario Analysis Simulator",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ابنِ أداة تسمح بتغيير افتراضات السيناريو ومشاهدة أثرها على الخسائر والتشغيل والتعافي. اعرض الافتراضات ومصدر كل قيمة، وميّز بين النتائج المحسوبة والتقديرات التي أدخلها المستخدم.",
            },
            {
              id: "enterprise-risk-manager-app-continuity",
              title: "Business Continuity Readiness Tracker",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "أنشئ تطبيقًا لتتبع العمليات الحرجة وBIA وRTO وRPO وخطط التعافي والاختبارات ونتائجها. أظهر العمليات التي لديها فجوات في الجاهزية أو خطط غير مختبرة.",
            },
            {
              id: "enterprise-risk-manager-app-maturity",
              title: "ERM Maturity Assessment App",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ابنِ أداة لتقييم نضج إدارة المخاطر عبر الحوكمة والبيانات والثقافة والمنهجيات والتقارير. اعرض نتائج التقييم والفجوات وخارطة الطريق ومؤشرات التقدم عبر الفترات.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Enterprise Risk Manager AI Copilot",
          description:
            "مساعد ذكي يعمل مع مدير المخاطر عبر قراءة البيانات المصرح بها وتحليلها وإعداد المخرجات وتنسيق المتابعة، مع إبقاء القرارات الجوهرية لدى المسؤول البشري.",
          days: [
            {
              id: "enterprise-risk-manager-agent-risk-copilot",
              title: "Enterprise Risk Intelligence Copilot",
              url: "https://www.microsoft.com/en-us/microsoft-copilot",
              note: "يقرأ سجل المخاطر والسياسات والتقارير المصرح بها، ويجيب عن أسئلة مثل: ما أهم المخاطر التي تغيرت هذا الشهر؟ وما الإدارات التي لديها إجراءات متأخرة؟ يقدم إجابة مرتبطة بمصادرها وتاريخ البيانات، ولا يخترع درجات أو استنتاجات عند نقص المعلومات.",
            },
            {
              id: "enterprise-risk-manager-agent-risk-assessment",
              title: "Risk Assessment Assistant",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "يساعد في تجهيز ورشة تقييم المخاطر، ويقترح أسئلة عن الأسباب والآثار والضوابط والاعتماديات. يجهز مسودة تقييم ومبرراتها، ويترك اعتماد الدرجات لمالك الخطر ومدير ERM.",
            },
            {
              id: "enterprise-risk-manager-agent-kri-monitor",
              title: "KRI Monitoring Assistant",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يراقب مؤشرات المخاطر المصرح بها، ويلخص التغيرات والتجاوزات والاتجاهات غير المعتادة. يجهز Exception Brief يوضح المؤشر والقيمة والحد والمالك والإجراء المقترح.",
            },
            {
              id: "enterprise-risk-manager-agent-treatment",
              title: "Risk Treatment Follow-Up Assistant",
              url: "https://n8n.io/",
              note: "يتابع مواعيد خطط المعالجة ويراجع تحديثات الملاك والأدلة، ويحدد الإجراءات المتأخرة أو التي لا يظهر منها خفض فعلي للتعرض. يقترح رسائل المتابعة والتصعيد دون إرسالها أو إغلاق الإجراء دون موافقة.",
            },
            {
              id: "enterprise-risk-manager-agent-incident",
              title: "Incident Analysis Assistant",
              url: "https://www.coso.org/enterprise-risk-management",
              note: "يحلل بلاغات الحوادث ويستخرج الوقائع والتواريخ والعمليات المتأثرة والخسائر المحتملة. يربطها بالمخاطر والضوابط الموجودة ويجهز أسئلة Root Cause Analysis للمراجعة البشرية.",
            },
            {
              id: "enterprise-risk-manager-agent-board",
              title: "Executive Risk Reporting Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يحول بيانات المخاطر إلى ملخص تنفيذي يوضح التغيرات الجوهرية والمخاطر المتجاوزة للشهية والقرارات المطلوبة. يميز بين الوقائع المؤكدة والتقديرات والافتراضات، ويرفق مصدر كل رقم.",
            },
            {
              id: "enterprise-risk-manager-agent-scenario",
              title: "Scenario Analysis Assistant",
              url: "https://www.iso.org/standard/31000",
              note: "يساعد في تصميم سيناريوهات الضغط وتحديد الافتراضات والأسئلة والآثار التي يجب قياسها. يقارن النتائج بين السيناريوهات ويشرح حدود التحليل بدل تقديم التوقعات على أنها حقائق.",
            },
            {
              id: "enterprise-risk-manager-agent-policy",
              title: "ERM Policy Knowledge Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
              note: "يبحث داخل سياسات المخاطر والمنهجيات المعتمدة وإجراءات التصعيد، ويجيب مع إحالة إلى الوثيقة والإصدار والفقرة ذات الصلة. إذا لم يجد نصًا معتمدًا يوضح ذلك بدل اختراع سياسة.",
            },
          ],
        },

        multiAgent: {
          title: "Enterprise Risk Management Multi-Agent System",
          description:
            "منظومة Agents متخصصة تتعاون في دورة ERM من جمع الإشارات وتقييم المخاطر إلى المتابعة والتقارير، ويقوم Orchestrator بتنسيق النتائج وإرسال الحالات المهمة للمراجعة البشرية.",
          agents: {
            riskIntelligenceAgent: {
              title: "Risk Intelligence Agent",
              description:
                "يجمع الإشارات الخارجية من المصادر المعتمدة ويصنف المخاطر الناشئة حسب القطاع والأفق الزمني والأثر المحتمل.",
            },
            riskRegisterAgent: {
              title: "Risk Register Management Agent",
              description:
                "يراجع اكتمال سجل المخاطر ويكتشف السجلات المكررة والقديمة والمالكين والحقول الناقصة، ويقترح التحديثات.",
            },
            riskAssessmentAgent: {
              title: "Risk Assessment Agent",
              description:
                "يساعد في تحليل الأسباب والآثار والاحتمالية والتأثير والضوابط، ويكشف التقييمات غير المتسقة.",
            },
            riskAppetiteAgent: {
              title: "Risk Appetite Monitoring Agent",
              description:
                "يراقب حدود الشهية والتحمل ويحدد حالات التجاوز ويجهز ملخصات التصعيد.",
            },
            kriMonitoringAgent: {
              title: "KRI Monitoring Agent",
              description:
                "يتابع مؤشرات المخاطر واتجاهاتها وحدودها ويكتشف القيم الشاذة والتغيرات المتكررة.",
            },
            controlEffectivenessAgent: {
              title: "Control Effectiveness Agent",
              description:
                "يراجع أدلة الضوابط ونتائج الاختبارات والملاحظات المتكررة، ويحدد الحالات التي تحتاج إلى اختبار أو تحقق إضافي.",
            },
            incidentAnalysisAgent: {
              title: "Incident and Loss Analysis Agent",
              description:
                "يحلل الحوادث والخسائر والشكاوى والتوقفات، ويربطها بالمخاطر والضوابط والأسباب الجذرية المحتملة.",
            },
            thirdPartyRiskAgent: {
              title: "Third-Party Risk Agent",
              description:
                "يحلل مخاطر الموردين والشركاء ومقدمي الخدمات من حيث الأهمية والاعتماد والتركيز والأمن والقدرة التشغيلية.",
            },
            scenarioAnalysisAgent: {
              title: "Scenario and Stress Testing Agent",
              description:
                "يجهز سيناريوهات الضغط والافتراضات ويقارن الآثار المالية والتشغيلية وخيارات الاستجابة.",
            },
            businessContinuityAgent: {
              title: "Business Continuity Agent",
              description:
                "يتابع العمليات الحرجة وBIA وRTO وRPO وخطط التعافي ونتائج اختبارات الاستمرارية.",
            },
            treatmentTrackingAgent: {
              title: "Risk Treatment Tracking Agent",
              description:
                "يتابع إجراءات المعالجة والمالكين والمواعيد والأدلة والتأخيرات والاعتماديات.",
            },
            complianceRiskAgent: {
              title: "Compliance Risk Agent",
              description:
                "يربط التغيرات التنظيمية بالالتزامات والعمليات والإدارات المتأثرة، ويجهز قائمة بالتحديثات التي تتطلب مراجعة.",
            },
            strategicRiskAgent: {
              title: "Strategic Risk Agent",
              description:
                "يربط المخاطر بالأهداف والمبادرات الاستراتيجية والاستثمارات وقرارات التوسع، ويختبر الافتراضات الأساسية.",
            },
            riskReportingAgent: {
              title: "Risk Reporting Agent",
              description:
                "يجمع نتائج الوكلاء في تقارير الإدارة ولجنة المخاطر ومجلس الإدارة، مع توثيق المصادر والقرارات المطلوبة.",
            },
            dataQualityAgent: {
              title: "Risk Data Quality Agent",
              description:
                "يتحقق من اكتمال البيانات واتساقها وتواريخها ومصادرها وصلاحية المقارنات قبل استخدامها في التحليل.",
            },
            ermOrchestratorAgent: {
              title: "ERM Orchestrator Agent",
              description:
                "ينسق المهام بين الوكلاء، ويجمع النتائج المتعارضة، ويحدد ما يحتاج إلى مراجعة بشرية، ويتأكد من عدم إصدار تقرير نهائي ببيانات ناقصة أو غير موثقة.",
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Enterprise Risk Manager
     * ----------------------------------------------------- */

    skills: [
      "Enterprise Risk Management (ERM)",
      "COSO ERM Framework",
      "ISO 31000 Risk Management",
      "Enterprise Risk Governance",
      "Risk Appetite and Tolerance Framework",
      "Enterprise Risk Identification and Assessment",
      "Strategic Risk Management",
      "Financial Risk Awareness",
      "Operational Risk Management",
      "Technology and Cyber Risk Management",
      "Legal and Regulatory Risk Assessment",
      "Third-Party and Supply Chain Risk Management",
      "Environmental, Social and Governance (ESG) Risk",
      "Emerging Risk Identification",
      "Enterprise Risk Register Development",
      "Risk Taxonomy and Classification",
      "Inherent and Residual Risk Assessment",
      "Risk Scoring and Prioritization",
      "Enterprise Risk Heat Maps",
      "Key Risk Indicators (KRIs)",
      "Risk Limits and Escalation Frameworks",
      "Risk Treatment and Mitigation Planning",
      "Risk Ownership and Accountability",
      "Risk and Control Self-Assessment (RCSA)",
      "Internal Control Effectiveness Assessment",
      "Risk Interdependency and Aggregation Analysis",
      "Scenario Analysis and Stress Testing",
      "Business Impact Analysis (BIA)",
      "Business Continuity and Enterprise Resilience",
      "Crisis Management and Incident Coordination",
      "Risk-Based Strategic Planning",
      "Risk-Based Decision Making",
      "Enterprise Risk Reporting",
      "Board and Risk Committee Reporting",
      "Risk Governance and Policy Development",
      "Risk Culture and Awareness Programs",
      "Enterprise Risk Maturity Assessment",
      "Risk Data Quality and Governance",
      "Risk Dashboard Development",
      "Microsoft Excel and Advanced Reporting",
      "Microsoft Power BI",
      "GRC Platforms (IBM OpenPages, Archer, MetricStream)",
      "Data Analysis and Interpretation",
      "SQL and Python for Risk Analytics",
      "Business Process and Dependency Mapping",
      "Executive Communication and Presentation",
      "Cross-Functional Stakeholder Management",
      "Facilitation and Risk Workshop Leadership",
      "Critical Thinking and Professional Judgment",
      "Negotiation and Conflict Resolution",
      "Leadership and Team Development",
      "Decision-Making Under Uncertainty",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Enterprise Risk Manager باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "إدارة المخاطر",
      level: "إدارة وقيادة استراتيجية",
      title: "Enterprise Risk Manager",
      arabicTitle: "مدير المخاطر المؤسسية",
      intro:
        "يقود مدير المخاطر المؤسسية منظومة إدارة المخاطر على مستوى المؤسسة بالكامل، ويربط المخاطر بالاستراتيجية والأهداف والقرارات التنفيذية. يعمل مع الإدارات المختلفة لتحديد المخاطر وتقييمها ومراقبتها، وتطوير شهية المخاطر والحوكمة والضوابط وخطط المعالجة، ويقدم رؤية متكاملة للإدارة العليا ومجلس الإدارة تساعدهما على اتخاذ قرارات واعية وتحقيق أهداف المؤسسة مع التحكم في التعرض للمخاطر.",
      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "ملخص الدور",
      roleSummaryText:
        "مسؤول عن تصميم وتطوير ومتابعة إطار إدارة المخاطر المؤسسية، وتوحيد منهجيات تقييم المخاطر، والإشراف على سجل المخاطر وKRIs وشهية المخاطر وخطط المعالجة، وربط المخاطر بالاستراتيجية والحوكمة والأداء المؤسسي. يعمل كحلقة وصل بين الإدارات التشغيلية والإدارة التنفيذية ولجنة المخاطر، مع الحفاظ على مسؤولية الإدارات عن المخاطر التي تنشأ من أنشطتها واستقلالية التدقيق الداخلي.",
      focus: "محاور التركيز الرئيسية",
      focusItems: [
        "بناء إطار متكامل لإدارة المخاطر المؤسسية وفق COSO ERM وISO 31000.",
        "تحديد شهية المخاطر وحدود التحمل وربطها بالقرارات والأهداف الاستراتيجية.",
        "تحديد وتقييم المخاطر الاستراتيجية والمالية والتشغيلية والتقنية والقانونية ومخاطر السمعة.",
        "تطوير سجل المخاطر المؤسسي ومؤشرات الإنذار المبكر KRIs وخريطة المخاطر.",
        "تقييم فاعلية الضوابط ومتابعة خطط المعالجة والتصعيد.",
        "تحليل السيناريوهات والاختبارات الضاغطة والاعتماديات بين المخاطر.",
        "إدارة مخاطر الأطراف الخارجية وسلاسل الإمداد واستمرارية الأعمال.",
        "إعداد تقارير تنفيذية ومعلومات تدعم قرارات الإدارة العليا ومجلس الإدارة.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "مدير المخاطر المؤسسية لا يتولى إدارة كل خطر بدلًا من الإدارات المعنية؛ فمالك العملية مسؤول عن مخاطر نشاطه، ووظيفة ERM تضع الإطار والمنهجية وتقدم التحدي المهني وتراقب التعرض والتصعيد. كما أن التدقيق الداخلي يحتفظ باستقلاليته ويقدم تأكيدًا مستقلًا على فاعلية الحوكمة وإدارة المخاطر والضوابط.",
      sourceTitle: "مصادر التعلم والتطوير",
      sourceHelp:
        "قنوات ومجتمعات مهنية ومراجع تساعدك على فهم إدارة المخاطر المؤسسية وتطبيقها داخل المؤسسات.",
      emptySource: "لا توجد مصادر متاحة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة مدير المخاطر المؤسسية",
      dayIntro:
        "تعرّف على طبيعة العمل اليومي، من تحديث سجل المخاطر ومراجعة المؤشرات إلى قيادة التقييمات ومناقشة المخاطر الجوهرية مع الإدارة العليا.",
      junior: "المستوى المبتدئ",
      senior: "المستوى المتقدم",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "هذا التخصص يجمع بين التفكير الاستراتيجي والتحليل والحوكمة والتواصل التنفيذي، ويختلف نطاقه حسب حجم المؤسسة والقطاع والهيكل التنظيمي.",
      tabList: "قائمة الأقسام",
      savingNote:
        "تُستخدم هذه المواد للتعلم والتدريب وفهم طبيعة الدور، ولا تغني عن السياسات والإجراءات والمعايير واللوائح المعتمدة داخل المؤسسة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Risk Management",
      level: "Strategic Management & Leadership",
      title: "Enterprise Risk Manager",
      arabicTitle: "Enterprise Risk Manager",
      intro:
        "The Enterprise Risk Manager leads the organization's enterprise-wide risk management framework and connects risk exposure to strategy, objectives, and executive decisions. The role works across business functions to identify, assess, monitor, and respond to risks while developing risk appetite, governance, controls, and mitigation plans. It provides senior management and the board with an integrated view of uncertainty and exposure to support informed decisions and organizational resilience.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Summary",
      roleSummaryText:
        "Responsible for designing, developing, and monitoring the enterprise risk management framework, standardizing risk assessment methodologies, and overseeing the enterprise risk register, KRIs, risk appetite, and treatment plans. The role integrates risk management with strategy, governance, and organizational performance, acting as a key link between business units, executive management, and the risk committee while preserving business ownership of operational risks and internal audit independence.",
      focus: "Core Areas of Focus",
      focusItems: [
        "Build an integrated Enterprise Risk Management framework aligned with COSO ERM and ISO 31000.",
        "Define risk appetite and tolerance limits and connect them to strategic objectives and business decisions.",
        "Identify and assess strategic, financial, operational, technology, legal, and reputational risks.",
        "Develop the enterprise risk register, Key Risk Indicators (KRIs), and enterprise risk heat maps.",
        "Evaluate control effectiveness and monitor risk treatment plans and escalation.",
        "Lead scenario analysis, stress testing, and risk interdependency assessments.",
        "Oversee third-party, supply chain, business continuity, and resilience risks.",
        "Prepare executive and board-level risk reports to support informed decisions.",
      ],
      organize: "Nature of Responsibility",
      organizeText:
        "The Enterprise Risk Manager does not own every risk on behalf of the business. Business and process owners remain accountable for risks arising from their activities, while the ERM function establishes the framework and methodology, provides independent challenge, and monitors exposure and escalation. Internal audit retains its independence and provides independent assurance over governance, risk management, and controls.",
      sourceTitle: "Learning and Development Sources",
      sourceHelp:
        "Professional channels, communities, and references for understanding and applying enterprise risk management.",
      emptySource: "No sources are currently available.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of an Enterprise Risk Manager",
      dayIntro:
        "Explore the daily responsibilities, from updating enterprise risk registers and reviewing indicators to leading assessments and discussing material risks with senior management.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Day",
      profileNote:
        "This role combines strategic thinking, analytical skills, governance, and executive communication. Its scope varies by organization size, industry, and organizational structure.",
      tabList: "Section List",
      savingNote:
        "These materials support learning, practice, and role understanding. They do not replace an organization's approved policies, procedures, standards, or applicable regulations.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص مدير المخاطر المؤسسية داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Enterprise Risk Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "09-enterprise-risk-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Enterprise Risk Manager] Failed to register profile.");
    return;
  }

  console.info("[Enterprise Risk Manager] Profile registered successfully.");
})();
