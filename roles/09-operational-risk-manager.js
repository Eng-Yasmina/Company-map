(() => {
  "use strict";

  /* =========================================================
   * 1. Operational Risk Manager DATA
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
          url: "https://www.youtube.com/@IRMofficial",
          note: "محتوى متخصص في Operational Risk Management، Enterprise Risk، Risk Governance، Business Resilience، وRisk Culture.",
        },
        {
          id: "youtube-2",
          title: "GARP – Global Association of Risk Professionals",
          url: "https://www.youtube.com/@GARP",
          note: "شرح مخاطر التشغيل في المؤسسات المالية، Basel Framework، Operational Resilience، Scenario Analysis، وقياس الخسائر التشغيلية.",
        },
        {
          id: "youtube-3",
          title: "The Institute of Internal Auditors",
          url: "https://www.youtube.com/@TheInstituteofInternalAuditors",
          note: "محتوى عن الرقابة الداخلية، تقييم الضوابط، التدقيق المبني على المخاطر، واكتشاف أوجه القصور في العمليات.",
        },
        {
          id: "youtube-4",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "موضوعات مرتبطة بمخاطر الأنظمة والتكنولوجيا، الأمن السيبراني، استمرارية الأعمال، وحوكمة البيانات.",
        },
        {
          id: "youtube-5",
          title: "Microsoft Power BI",
          url: "https://www.youtube.com/@MicrosoftPowerBI",
          note: "تطبيقات عملية لبناء لوحات متابعة الحوادث التشغيلية، KRIs، مؤشرات الأداء، وحالة خطط المعالجة.",
        },
        {
          id: "youtube-6",
          title: "ISACA",
          url: "https://www.youtube.com/@ISACAHQ",
          note: "محتوى حول IT Risk، IT Governance، COBIT، الأمن السيبراني، والرقابة على العمليات التقنية.",
        },
      ],
      facebook: [],
      instagram: [],
      tiktok: [],
      communities: [
        {
          id: "community-1",
          title: "Institute of Operational Risk (IOR)",
          url: "https://www.ior-institute.org/",
          note: "مرجع مهني متخصص في Operational Risk، وممارسات تحديد المخاطر وتقييمها ومراقبتها وإدارة الحوادث والخسائر.",
        },
        {
          id: "community-2",
          title: "The Institute of Risk Management",
          url: "https://www.theirm.org/",
          note: "شبكة مهنية ومصادر متخصصة في إدارة المخاطر المؤسسية والتشغيلية والمرونة وإدارة الأزمات.",
        },
        {
          id: "community-3",
          title: "GARP",
          url: "https://www.garp.org/",
          note: "مجتمع مهني للتعلم والتواصل في المخاطر المالية والمصرفية والتشغيلية وإدارة المخاطر.",
        },
        {
          id: "community-4",
          title: "ISACA",
          url: "https://www.isaca.org/",
          note: "مجتمع متخصص في IT Governance وIT Risk وCybersecurity والرقابة على الأنظمة والعمليات التقنية.",
        },
        {
          id: "community-5",
          title: "The Institute of Internal Auditors",
          url: "https://www.theiia.org/",
          note: "مصادر مهنية حول الرقابة الداخلية والتدقيق الداخلي وتقييم المخاطر والحوكمة.",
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
        title: "Basel Framework – Operational Risk",
        url: "https://www.bis.org/basel_framework/",
        note: "فهم الإطار الرقابي للمخاطر التشغيلية في البنوك، ومتطلبات رأس المال، والحوكمة، وإدارة المخاطر والضوابط.",
      },
      {
        id: "knowledge-2",
        title:
          "Basel Committee – Principles for the Sound Management of Operational Risk",
        url: "https://www.bis.org/publ/bcbs195.htm",
        note: "مرجع أساسي لفهم دور مجلس الإدارة والإدارة التنفيذية، وثقافة المخاطر، وإدارة العمليات والحوادث والرقابة.",
      },
      {
        id: "knowledge-3",
        title: "ISO 31000 – Risk Management",
        url: "https://www.iso.org/iso-31000-risk-management.html",
        note: "منهجية تحديد المخاطر وتحليلها وتقييمها ومعالجتها ومراقبتها، ودمج إدارة المخاطر في القرارات والعمليات.",
      },
      {
        id: "knowledge-4",
        title: "COSO Enterprise Risk Management",
        url: "https://www.coso.org/guidance-erm",
        note: "ربط المخاطر التشغيلية بالاستراتيجية والأهداف والأداء والحوكمة، وتطوير إطار متكامل لإدارة المخاطر.",
      },
      {
        id: "knowledge-5",
        title: "Institute of Operational Risk (IOR)",
        url: "https://www.ior-institute.org/",
        note: "مراجع متخصصة في إدارة المخاطر التشغيلية، بما يشمل Operational Risk Framework وRisk Assessment وControl Management.",
      },
      {
        id: "knowledge-6",
        title: "Operational Risk Management Framework",
        url: "https://www.garp.org/",
        note: "فهم مكونات إطار إدارة المخاطر التشغيلية، وتحديد الأدوار والمسؤوليات وحدود المخاطر وآليات التصعيد والرقابة.",
      },
      {
        id: "knowledge-7",
        title: "Risk and Control Self-Assessment (RCSA)",
        url: "https://www.ior-institute.org/",
        note: "كيفية تنفيذ تقييم ذاتي للمخاطر والضوابط مع الإدارات، وتحديد المخاطر المتأصلة والضوابط والخطر المتبقي.",
      },
      {
        id: "knowledge-8",
        title: "Key Risk Indicators (KRIs)",
        url: "https://www.theirm.org/",
        note: "تصميم مؤشرات إنذار مبكر مثل معدلات الأخطاء والتأخير والشكاوى وفشل المعاملات وتجاوز حدود المخاطر.",
      },
      {
        id: "knowledge-9",
        title: "Operational Risk Event and Loss Data",
        url: "https://www.bis.org/",
        note: "تصنيف الحوادث التشغيلية وتوثيق الخسائر المباشرة وغير المباشرة وتحليل أسبابها وتحديد اتجاهاتها.",
      },
      {
        id: "knowledge-10",
        title: "Root Cause Analysis",
        url: "https://asq.org/quality-resources/root-cause-analysis",
        note: "استخدام 5 Whys وFishbone Diagram وتحليل الأسباب الجذرية لمنع تكرار الحوادث بدل الاكتفاء بمعالجة أعراضها.",
      },
      {
        id: "knowledge-11",
        title: "Business Continuity Management – ISO 22301",
        url: "https://www.iso.org/standard/75106.html",
        note: "إعداد نظام استمرارية الأعمال وتحديد الأنشطة الحرجة وأهداف التعافي واختبار خطط استعادة العمليات.",
      },
      {
        id: "knowledge-12",
        title: "Business Impact Analysis (BIA)",
        url: "https://www.ready.gov/business-impact-analysis",
        note: "تحليل أثر توقف العمليات على الإيرادات والعملاء والالتزامات والسمعة، وتحديد أولويات استعادة الأعمال.",
      },
      {
        id: "knowledge-13",
        title: "Operational Resilience",
        url: "https://www.bis.org/bcbs/publ/d516.htm",
        note: "فهم المرونة التشغيلية وتحديد العمليات الحرجة والاعتماديات الداخلية والخارجية واختبار قدرة المؤسسة على الاستمرار أثناء الاضطرابات.",
      },
      {
        id: "knowledge-14",
        title: "Third-Party Risk Management",
        url: "https://www.occ.treas.gov/topics/supervision-and-examination/bank-management/third-party-relationships/index-third-party-relationships.html",
        note: "تقييم مخاطر الموردين ومقدمي الخدمات والتعهيد، بدءًا من الاختيار والفحص وحتى المراقبة وإنهاء العلاقة.",
      },
      {
        id: "knowledge-15",
        title: "Internal Control – COSO Framework",
        url: "https://www.coso.org/",
        note: "فهم بيئة الرقابة وتقييم المخاطر والأنشطة الرقابية والمعلومات والاتصال والمتابعة.",
      },
      {
        id: "knowledge-16",
        title: "Three Lines Model",
        url: "https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense/",
        note: "توضيح مسؤوليات الإدارة التشغيلية ووظائف المخاطر والامتثال والتدقيق الداخلي، وتجنب تضارب الأدوار.",
      },
      {
        id: "knowledge-17",
        title: "Fraud Risk Management",
        url: "https://www.acfe.com/",
        note: "تحديد مخاطر الاحتيال الداخلي والخارجي، ومؤشرات الاشتباه، والضوابط الوقائية والكاشفة، وإجراءات الإبلاغ والتحقيق.",
      },
      {
        id: "knowledge-18",
        title: "IT Risk Management – COBIT",
        url: "https://www.isaca.org/resources/cobit",
        note: "تقييم المخاطر الناتجة عن الأنظمة التقنية وتغيير الأنظمة والصلاحيات وفشل التطبيقات والاعتماد على البنية الرقمية.",
      },
      {
        id: "knowledge-19",
        title: "NIST Cybersecurity Framework",
        url: "https://www.nist.gov/cyberframework",
        note: "ربط مخاطر الأمن السيبراني بالمخاطر التشغيلية، وفهم الحوكمة والحماية والكشف والاستجابة والتعافي.",
      },
      {
        id: "knowledge-20",
        title: "Incident Management",
        url: "https://www.iso.org/",
        note: "إنشاء دورة واضحة للإبلاغ عن الحوادث وتسجيلها وتصنيفها والتحقيق فيها وتصعيدها ومتابعة إجراءات الإغلاق.",
      },
      {
        id: "knowledge-21",
        title: "Change Management Risk",
        url: "https://www.axelos.com/",
        note: "تقييم مخاطر تغييرات العمليات والأنظمة والسياسات، ومراجعة الموافقات والاختبارات وخطط الرجوع للخلف.",
      },
      {
        id: "knowledge-22",
        title: "Process Mapping and Failure Mode Analysis",
        url: "https://asq.org/quality-resources/fmea",
        note: "تحليل خطوات العمليات وتحديد نقاط الفشل المحتملة وأسبابها وآثارها وأولويات معالجتها باستخدام FMEA.",
      },
      {
        id: "knowledge-23",
        title: "Risk Appetite and Tolerance",
        url: "https://www.coso.org/guidance-erm",
        note: "تحديد مستوى المخاطر المقبول وحدود التحمل ومتى يجب تصعيد المخاطر إلى الإدارة العليا أو لجنة المخاطر.",
      },
      {
        id: "knowledge-24",
        title: "Risk Reporting and Governance",
        url: "https://www.theirm.org/",
        note: "إعداد تقارير المخاطر التشغيلية، وتحليل الاتجاهات، وتوضيح التعرضات والحوادث والضوابط وخطط المعالجة للإدارة ولجان المخاطر.",
      },
      {
        id: "knowledge-25",
        title: "Operational Risk in Financial Institutions – EBA",
        url: "https://www.eba.europa.eu/",
        note: "التعرف على التوجهات الرقابية الأوروبية المتعلقة بالمخاطر التشغيلية والحوكمة والرقابة والمرونة التشغيلية في المؤسسات المالية.",
      },
      {
        id: "knowledge-26",
        title: "Operational Risk and Compliance – Central Bank of Egypt",
        url: "https://www.cbe.org.eg/",
        note: "متابعة التعليمات والضوابط الرقابية المصرية ذات الصلة بإدارة المخاطر والرقابة الداخلية والحوكمة في القطاع المصرفي. يجب الرجوع إلى التعليمات السارية حسب نوع المؤسسة.",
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
          title: "Statistical Process Control (SPC)",
          year: 1924,
          url: "",
          note: "استخدام خرائط الرقابة الإحصائية لمراقبة استقرار العمليات واكتشاف الانحرافات غير الطبيعية قبل تحولها إلى مشكلات تشغيلية أو خسائر.",
        },
        {
          id: "before-2",
          title: "Failure Mode and Effects Analysis (FMEA)",
          year: 1949,
          url: "",
          note: "تحليل طرق الفشل المحتملة في العمليات وتحديد أسبابها وآثارها وأولويات معالجتها قبل وقوع الحوادث.",
        },
        {
          id: "before-3",
          title: "Business Impact Analysis (BIA)",
          year: null,
          url: "",
          note: "تحليل أثر توقف العمليات والخدمات على المؤسسة، وتحديد العمليات الحرجة والموارد والأنظمة المطلوبة لاستعادتها وأهداف زمن التعافي.",
        },
        {
          id: "before-4",
          title: "Risk Assessment Matrix",
          year: null,
          url: "",
          note: "تقييم المخاطر باستخدام احتمالية الحدوث وحجم التأثير، وتصنيفها إلى مستويات تساعد على تحديد الأولويات وتوجيه إجراءات المعالجة.",
        },
        {
          id: "before-5",
          title: "Root Cause Analysis (RCA)",
          year: null,
          url: "",
          note: "تحليل الأسباب الجذرية للحوادث والأخطاء التشغيلية باستخدام أدوات مثل 5 Whys وFishbone Diagram، بدلًا من الاكتفاء بمعالجة الأعراض.",
        },
        {
          id: "before-6",
          title: "Failure Tree Analysis (FTA)",
          year: 1962,
          url: "",
          note: "تحليل شجرة الأعطال لتحديد الأحداث والأسباب التي قد تؤدي إلى فشل عملية أو نظام، وفهم العلاقات المنطقية بين أسباب الفشل.",
        },
        {
          id: "before-7",
          title: "COSO Internal Control Framework",
          year: 1992,
          url: "https://www.coso.org/",
          note: "إطار لتصميم وتقييم الرقابة الداخلية من خلال بيئة الرقابة وتقييم المخاطر والأنشطة الرقابية والمعلومات والتواصل والمتابعة.",
        },
        {
          id: "before-8",
          title: "ACFE Fraud Examination Methodology",
          year: 1988,
          url: "https://www.acfe.com/",
          note: "الاستفادة من منهجيات فحص الاحتيال لفهم مؤشرات الاشتباه وجمع الأدلة وتحليل المعاملات وتقييم أوجه القصور في الضوابط الوقائية والكاشفة.",
        },
        {
          id: "before-9",
          title: "COSO Enterprise Risk Management",
          year: 2004,
          url: "https://www.coso.org/",
          note: "إطار لإدارة المخاطر وربطها بالاستراتيجية والأهداف والأداء، وتحديد المخاطر وتقييمها والاستجابة لها ومتابعة فاعلية الإدارة.",
        },
        {
          id: "before-10",
          title: "Basel II Operational Risk Framework",
          year: 2004,
          url: "https://www.bis.org/",
          note: "مرجع رقابي مهم للمؤسسات المصرفية في فهم وإدارة مخاطر العمليات، بما يشمل الأشخاص والأنظمة والعمليات الداخلية والأحداث الخارجية.",
        },
        {
          id: "before-11",
          title: "ISO 31000 Risk Management",
          year: 2009,
          url: "https://www.iso.org/iso-31000-risk-management.html",
          note: "المعيار الدولي لمبادئ وإرشادات إدارة المخاطر، ويستخدم لبناء إطار لتحديد المخاطر وتحليلها وتقييمها ومعالجتها ومراقبتها.",
        },
        {
          id: "before-12",
          title: "ISO 22301 Business Continuity Management",
          year: 2012,
          url: "https://www.iso.org/standard/75106.html",
          note: "معيار إدارة استمرارية الأعمال، ويستخدم لتصميم خطط استمرار الخدمات والعمليات الحرجة والاستعداد للاضطرابات واختبار التعافي.",
        },
        {
          id: "before-13",
          title: "Three Lines Model",
          year: 2013,
          url: "https://www.theiia.org/",
          note: "نموذج لتوضيح مسؤوليات إدارة المخاطر والرقابة داخل المؤسسة: الإدارة التشغيلية، ووظائف المخاطر والامتثال، والتدقيق الداخلي المستقل.",
        },
        {
          id: "before-14",
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "إطار لتحديد وإدارة المخاطر السيبرانية المرتبطة بالعمليات والأنظمة والاعتماد على الخدمات التقنية، من خلال وظائف Govern وIdentify وProtect وDetect وRespond وRecover.",
        },
        {
          id: "before-15",
          title: "Risk and Control Self-Assessment (RCSA)",
          year: null,
          url: "",
          note: "منهجية لتقييم المخاطر والضوابط بالتعاون مع الإدارات المالكة للعمليات، وتحديد المخاطر المتأصلة والمخاطر المتبقية وفجوات الرقابة وخطط المعالجة.",
        },
        {
          id: "before-16",
          title: "Key Risk Indicators (KRIs)",
          year: null,
          url: "",
          note: "تصميم مؤشرات إنذار مبكر لمراقبة ارتفاع المخاطر، وتحديد حدود التحمل والمستويات الطبيعية ومستويات التنبيه والتصعيد.",
        },
        {
          id: "before-17",
          title: "Operational Loss Data Analysis",
          year: null,
          url: "",
          note: "تجميع وتحليل بيانات الخسائر التشغيلية حسب نوع الحادث والسبب والإدارة والتأثير المالي، واكتشاف الأنماط ومصادر الخسائر المتكررة.",
        },
        {
          id: "before-18",
          title: "Incident Management & Near-Miss Reporting",
          year: null,
          url: "",
          note: "تسجيل الحوادث التشغيلية والحالات التي كادت أن تسبب خسائر، وتصنيفها وتحديد أثرها وأسبابها والإجراءات التصحيحية والوقائية.",
        },
        {
          id: "before-19",
          title: "Scenario Analysis & Stress Testing",
          year: null,
          url: "",
          note: "اختبار قدرة العمليات على تحمل سيناريوهات اضطراب شديدة، مثل تعطل الأنظمة أو انقطاع الموردين أو الهجمات السيبرانية أو فقدان مواقع التشغيل.",
        },
        {
          id: "before-20",
          title: "Operational Resilience",
          year: null,
          url: "",
          note: "تحديد الخدمات المهمة والاعتماديات الداخلية والخارجية وحدود تحمل الاضطراب، والتأكد من قدرة المؤسسة على مواصلة تقديم الخدمات أو استعادتها.",
        },
        {
          id: "before-21",
          title: "Third-Party & Vendor Risk Management",
          year: null,
          url: "",
          note: "تقييم مخاطر الموردين ومقدمي الخدمات والأطراف الخارجية، ومراجعة الاعتماديات ومستويات الخدمة والأمن والاستمرارية وخطط الخروج.",
        },
        {
          id: "before-22",
          title: "Risk Appetite & Tolerance",
          year: null,
          url: "",
          note: "تحديد مستويات المخاطر التي تقبل المؤسسة تحملها والحدود التي لا ينبغي تجاوزها، وربطها بالمؤشرات وآليات التصعيد والإبلاغ.",
        },
        {
          id: "before-23",
          title: "Operational Risk KPIs",
          year: null,
          url: "",
          note: "قياس عدد الحوادث التشغيلية ومعدل تكرارها وقيمة الخسائر ونسبة إغلاق إجراءات المعالجة ومعدل فشل العمليات ونسبة تجاوز حدود KRIs ونتائج اختبارات الاستمرارية.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "IBM SPSS Statistics",
          year: 1968,
          url: "https://www.ibm.com/products/spss-statistics",
          note: "إجراء التحليلات الإحصائية ودراسة اتجاهات الحوادث والارتباطات والعوامل المؤثرة في معدلات الفشل والخسائر التشغيلية.",
        },
        {
          id: "tool-2",
          title: "Minitab",
          year: 1972,
          url: "https://www.minitab.com/",
          note: "تحليل جودة العمليات والعيوب والتباين واستخدام أدوات إحصائية مثل Control Charts وProcess Capability لتحسين العمليات وتقليل احتمالات الفشل.",
        },
        {
          id: "tool-3",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en/microsoft-365/excel",
          note: "إدارة Risk Registers وRCSA وIncident Logs، وحساب درجات المخاطر، وتحليل الخسائر، ومتابعة خطط المعالجة ومؤشرات KRIs.",
        },
        {
          id: "tool-4",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد عروض الإدارة ولجان المخاطر لتوضيح المخاطر الرئيسية والحوادث والاتجاهات وخطط المعالجة.",
        },
        {
          id: "tool-5",
          title: "Microsoft Visio",
          year: 1992,
          url: "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
          note: "رسم خرائط العمليات وتحديد نقاط الفشل والاعتماديات والضوابط ومناطق التعرض للمخاطر.",
        },
        {
          id: "tool-6",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "تحليل بيانات الحوادث والخسائر، واكتشاف الأنماط، وأتمتة التقارير، وبناء تحليلات تنبؤية عند توافر بيانات مناسبة.",
        },
        {
          id: "tool-7",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "استخراج وتخزين وتحليل بيانات المعاملات والأخطاء والحوادث والشكاوى من قواعد البيانات التشغيلية باستخدام SQL.",
        },
        {
          id: "tool-8",
          title: "Microsoft SharePoint",
          year: 2001,
          url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
          note: "حفظ سياسات المخاطر وسجلات الحوادث وأدلة الضوابط وخطط المعالجة وإدارة المستندات المشتركة.",
        },
        {
          id: "tool-9",
          title: "Jira",
          year: 2002,
          url: "https://www.atlassian.com/software/jira",
          note: "متابعة الإجراءات التصحيحية والوقائية وتوزيع المسؤوليات ومواعيد التنفيذ والتصعيد.",
        },
        {
          id: "tool-10",
          title: "Confluence",
          year: 2004,
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق إجراءات التشغيل والسياسات وسجلات الدروس المستفادة وتقارير الحوادث.",
        },
        {
          id: "tool-11",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد سجلات مخاطر مشتركة ومتابعة الإجراءات ومؤشرات المخاطر في الفرق الصغيرة أو المؤسسات التي تعتمد Google Workspace.",
        },
        {
          id: "tool-12",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تصميم لوحات تفاعلية لمراقبة المخاطر التشغيلية وتوزيع الحوادث حسب الإدارة والسبب والتأثير.",
        },
        {
          id: "tool-13",
          title: "ARIS",
          year: 1992,
          url: "https://www.softwareag.com/en_corporate/platform/aris.html",
          note: "توثيق وتحليل العمليات المؤسسية وربط خطوات العمل بالمسؤوليات والضوابط والمخاطر.",
        },
        {
          id: "tool-14",
          title: "iGrafx",
          year: null,
          url: "https://www.igrafx.com/",
          note: "نمذجة العمليات وتحليل المخاطر والاعتماديات واختناقات التشغيل ودعم Operational Resilience. لم أضع سنة إطلاق محددة لعدم وضوح تاريخ إصدار المنتج.",
        },
        {
          id: "tool-15",
          title: "IBM OpenPages",
          year: 2000,
          url: "https://www.ibm.com/products/openpages",
          note: "منصة GRC لإدارة المخاطر التشغيلية والحوكمة والامتثال والضوابط وتقييمات المخاطر وخطط المعالجة. بدأ تاريخ OpenPages كشركة مستقلة في أواخر التسعينيات، وأعيد توجيه نشاطها نحو GRC في 2000؛ استحوذت عليها IBM في 2010.",
        },
        {
          id: "tool-16",
          title: "MetricStream",
          year: 2008,
          url: "https://www.metricstream.com/",
          note: "منصة لإدارة Operational Risk وEnterprise Risk والامتثال والتدقيق والرقابة الداخلية. أُطلقت منصة GRC الخاصة بالشركة في 2008.",
        },
        {
          id: "tool-17",
          title: "Riskonnect",
          year: null,
          url: "https://riskonnect.com/",
          note: "إدارة المخاطر المؤسسية والتشغيلية والحوادث والمطالبات والتأمين والمرونة التشغيلية. تاريخ تأسيس الشركة لا يعني بالضرورة تاريخ إطلاق المنصة.",
        },
        {
          id: "tool-18",
          title: "Diligent",
          year: null,
          url: "https://www.diligent.com/",
          note: "دعم الحوكمة وإدارة اجتماعات ولجان المخاطر ومتابعة القرارات والتقارير الموجهة لمجلس الإدارة. لم أحدد سنة واحدة بسبب اختلاف تاريخ الشركة عن تاريخ منتجاتها الحالية.",
        },
        {
          id: "tool-19",
          title: "AuditBoard",
          year: 2014,
          url: "https://www.auditboard.com/",
          note: "تنظيم أعمال المخاطر والرقابة والتدقيق والامتثال وربط الملاحظات بالإجراءات التصحيحية. تأسست الشركة في 2014؛ السنة هنا سنة تأسيس الشركة وليست تأكيدًا لسنة إطلاق المنتج.",
        },
        {
          id: "tool-20",
          title: "LogicGate Risk Cloud",
          year: 2015,
          url: "https://www.logicgate.com/",
          note: "إنشاء سير عمل لتقييم المخاطر وتسجيل الحوادث ومتابعة إجراءات المعالجة والموافقات. تأسست LogicGate في 2015، ولا يمثل ذلك بالضرورة تاريخ الإطلاق التجاري للمنصة.",
        },
        {
          id: "tool-21",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "بناء لوحات متابعة الحوادث والخسائر التشغيلية والمخاطر المفتوحة ومواعيد المعالجة وتجاوز حدود المؤشرات.",
        },
        {
          id: "tool-22",
          title: "Microsoft Power Automate",
          year: 2016,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-automate",
          note: "أتمتة التنبيهات والموافقات والتصعيد ومتابعة إجراءات المعالجة عند تجاوز مؤشرات المخاطر حدودها.",
        },
        {
          id: "tool-23",
          title: "ServiceNow Integrated Risk Management",
          year: 2017,
          url: "https://www.servicenow.com/products/integrated-risk-management.html",
          note: "ربط المخاطر والضوابط والحوادث والامتثال وسير المعالجة بعمليات المؤسسة وأنظمة الخدمة. أطلقت ServiceNow إصدار GRC باسم Istanbul في 2017؛ وقد سبقت ذلك إصدارات أقدم من وظائف GRC.",
        },
        {
          id: "tool-24",
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "مرجع عملي لتقييم المخاطر السيبرانية المرتبطة بالعمليات والأنظمة والاعتماد على الخدمات التقنية. نُشرت النسخة الأولى من الإطار في 2014.",
        },
        {
          id: "tool-25",
          title: "Ready.gov Business Continuity Resources",
          year: 2003,
          url: "https://www.ready.gov/business",
          note: "أدلة وقوالب مساعدة لتخطيط استمرارية الأعمال والاستعداد للاضطرابات واختبار خطط التعافي. يعود تاريخ Ready.gov إلى 2003، وليس بالضرورة تاريخ إطلاق كل مورد خاص بالأعمال.",
        },
        {
          id: "tool-26",
          title: "ACFE Fraud Resources",
          year: 1988,
          url: "https://www.acfe.com/",
          note: "مراجع وأدوات معرفية لفهم مخاطر الاحتيال ومؤشرات الاشتباه وأساليب الوقاية والكشف. تأسست ACFE في 1988.",
        },
        {
          id: "tool-27",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "تحليل البيانات وتجربة النماذج الإحصائية وتوثيق خطوات تحليل الحوادث والاتجاهات التشغيلية.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تلخيص تقارير الحوادث، وتصنيف أسباب المخاطر، وتجهيز مسودات Risk Assessments، واستخراج الأنماط الأولية من بيانات الحوادث، واقتراح أسئلة لتحليل الأسباب الجذرية. يجب التحقق من النتائج باستخدام بيانات المؤسسة ومصادرها المعتمدة.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365-copilot",
          note: "المساعدة في تلخيص تقارير المخاطر والحوادث، وتحليل جداول Excel، وإعداد عروض PowerPoint ومحاضر اجتماعات لجان المخاطر، وفق صلاحيات الوصول وسياسات حماية البيانات.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "المساعدة في تحليل المستندات الطويلة مثل سياسات المخاطر وتقارير الحوادث وخطط استمرارية الأعمال، واستخراج الالتزامات والفجوات وإعداد ملخصات أولية للمراجعة.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تلخيص تقارير المخاطر وتنظيم المعلومات وتحليل المستندات وإعداد مسودات التقارير وخطط المعالجة، مع التحقق من دقة النتائج قبل اعتمادها.",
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
        title: "Build an Operational Risk Register",
        note: "أنشئ سجل مخاطر لإدارة خدمة العملاء في شركة اتصالات. حدد العمليات، ومصادر الخطر، والأسباب، والنتائج المحتملة، واحتمالية الحدوث، وحجم التأثير، والضوابط الحالية، ومستوى الخطر المتبقي، والمسؤول عن المعالجة. صنّف المخاطر إلى High وMedium وLow، وحدد موعدًا لمراجعة كل خطر.",
      },
      {
        id: "practice-2",
        title: "Conduct a Risk and Control Self-Assessment (RCSA)",
        note: "اجلس مع مدير العمليات وممثلي الإدارات لتقييم عملية صرف مستحقات الموردين. حدد المخاطر المتأصلة، مثل الدفع المكرر أو اعتماد فاتورة غير صحيحة، ثم اختبر الضوابط الحالية، وحدد مدى فعاليتها، واحسب مستوى المخاطر المتبقية. وثّق اختلاف وجهات النظر بين فريق المخاطر والإدارة المالكة للعملية.",
      },
      {
        id: "practice-3",
        title: "Investigate a Duplicate Payment Incident",
        note: "استقبل بلاغًا عن دفع فاتورة مورد مرتين. اجمع سجل الفواتير والموافقات والتحويلات البنكية، وارسم مسار العملية، وحدد كيف تجاوزت الفاتورة نظام المراجعة. استخدم Root Cause Analysis لتحديد السبب الجذري، ثم اقترح ضوابط تمنع تكرار الدفع.",
      },
      {
        id: "practice-4",
        title: "Design Key Risk Indicators (KRIs)",
        note: "صمم مؤشرات إنذار مبكر لمركز اتصال يتعامل مع آلاف الطلبات يوميًا. استخدم مؤشرات مثل نسبة الطلبات المتأخرة، ومعدل الأخطاء، والشكاوى المتكررة، وفشل الأنظمة. حدد لكل مؤشر قيمة طبيعية وحدًا للتحذير وحدًا للتصعيد، مع توضيح مصدر البيانات والمسؤول عن المتابعة.",
      },
      {
        id: "practice-5",
        title: "Perform a Business Impact Analysis (BIA)",
        note: "حلل أثر توقف نظام الطلبات والمبيعات لمدة 8 ساعات. حدد العمليات المتأثرة، وعدد العملاء، والخسائر المحتملة، والالتزامات التعاقدية، والاعتماديات التقنية والبشرية. اقترح أولويات الاستعادة وحدد Recovery Time Objective (RTO) وRecovery Point Objective (RPO) بالتعاون مع ملاك الأنظمة والعمليات.",
      },
      {
        id: "practice-6",
        title: "Assess Third-Party and Vendor Risk",
        note: "قيّم مخاطر التعاقد مع شركة خارجية لتشغيل خدمة الدفع الإلكتروني. راجع الاعتمادية المالية والتشغيلية، ومستوى الأمن السيبراني، واتفاقية مستوى الخدمة SLA، وموقع تخزين البيانات، وخطة استمرارية الأعمال، وآلية الإبلاغ عن الحوادث. أنشئ تقريرًا يحدد شروط التعاقد والضوابط المطلوبة قبل بدء الخدمة.",
      },
      {
        id: "practice-7",
        title: "Map an Operational Process",
        note: "ارسم Process Map لعملية استلام البضائع في مستودع. حدد نقاط التسليم بين الموظفين، ومراحل الفحص والتسجيل والموافقة، ومناطق احتمال فقدان المخزون أو إدخال بيانات خاطئة. اربط كل خطوة بالمخاطر والضوابط والمسؤول عنها.",
      },
      {
        id: "practice-8",
        title: "Conduct a Fraud Risk Assessment",
        note: "حلل سيناريو تواطؤ موظف مشتريات مع مورد لتمرير أسعار أعلى من السوق. حدد مؤشرات الاشتباه، ونقاط ضعف الفصل بين الصلاحيات، ومخاطر تضارب المصالح، والضوابط الوقائية والكاشفة. فرّق بين المؤشرات التي تستدعي تحقيقًا وبين الأدلة التي تثبت المخالفة.",
      },
      {
        id: "practice-9",
        title: "Evaluate Internal Controls",
        note: "راجع عملية اعتماد الخصومات للعملاء. تحقق من حدود الصلاحيات، وتسلسل الموافقات، وسجل التعديلات، وإمكانية اعتماد الموظف لطلبه بنفسه. قيّم تصميم كل Control وفعاليته التشغيلية من خلال عينات موثقة، ثم حدد الثغرات والإجراءات التصحيحية.",
      },
      {
        id: "practice-10",
        title: "Analyze Operational Loss Events",
        note: "استخدم بيانات افتراضية عن الحوادث والخسائر خلال سنة كاملة. صنّف الأحداث حسب الإدارة والسبب والنوع والقيمة والتكرار، وابحث عن الإدارات التي تتكرر فيها الخسائر. أنشئ تحليل اتجاهات يوضح ما إذا كانت الخسائر مرتبطة بضعف التدريب أو الأنظمة أو الإجراءات.",
      },
      {
        id: "practice-11",
        title: "Perform a Scenario Analysis",
        note: "اختبر سيناريو تعطل المورد الرئيسي لخدمة التوصيل لمدة أسبوع. قدّر التأثير على المبيعات والعملاء والتزامات التسليم والتكاليف، وحدد البدائل المتاحة والاعتماديات الحرجة. قدّم ثلاثة سيناريوهات: محدود، وشديد، وممتد، مع إجراءات الاستجابة لكل سيناريو.",
      },
      {
        id: "practice-12",
        title: "Review a Major Process Change",
        note: "تستعد المؤسسة لاستبدال نظام تخطيط الموارد ERP. أعد تقييم المخاطر قبل التنفيذ، بما يشمل فقد البيانات، وأخطاء الترحيل، وتعطل العمليات، وضعف صلاحيات المستخدمين، وعدم توافق الأنظمة. اشترط اختبار UAT وخطة Rollback وتدريب الموظفين وموافقة ملاك العمليات قبل الإطلاق.",
      },
      {
        id: "practice-13",
        title: "Create an Operational Risk Dashboard",
        note: "أنشئ لوحة Power BI تعرض المخاطر المفتوحة، والحوادث الجديدة، والخسائر، ومؤشرات KRIs المتجاوزة للحدود، ونسب تنفيذ خطط المعالجة. أضف فلاتر حسب الإدارة ونوع الخطر ومستوى التأثير، مع تاريخ آخر تحديث ومصدر كل مؤشر.",
      },
      {
        id: "practice-14",
        title: "Review Segregation of Duties",
        note: "افحص دورة المشتريات والمدفوعات في شركة متوسطة. اكتشف ما إذا كان الموظف نفسه يستطيع إنشاء المورد وتسجيل الفاتورة واعتماد الدفع. حدد تضارب الصلاحيات، وقيّم الضوابط التعويضية، واقترح توزيعًا للصلاحيات يقلل فرص الخطأ والاحتيال.",
      },
      {
        id: "practice-15",
        title: "Prepare an Incident Escalation Report",
        note: "تعامل مع حادث أدى إلى توقف خدمة أساسية للعملاء. جهّز تقريرًا يوضح وقت اكتشاف الحادث، والأنظمة والعمليات المتأثرة، وحجم التأثير، والإجراءات المتخذة، والمسؤوليات، وقرارات التصعيد. حدّد ما يجب إبلاغ الإدارة العليا به فورًا وما يمكن إدراجه في التقرير الدوري.",
      },
      {
        id: "practice-16",
        title: "Evaluate Business Continuity Plans",
        note: "راجع خطة استمرارية الأعمال لإدارة خدمة العملاء. تحقق من وجود بدائل للموظفين والأنظمة ومواقع العمل والاتصالات، ومن وضوح مسؤوليات التفعيل والتصعيد. صمم تمرينًا عمليًا لاختبار الخطة، وسجل الفجوات والإجراءات المطلوبة بعد التمرين.",
      },
      {
        id: "practice-17",
        title: "Assess Cyber-Related Operational Risks",
        note: "قيّم أثر هجوم Ransomware افتراضي على شركة تعتمد على نظام ERP وخدمة العملاء الرقمية. حدد العمليات الحرجة والاعتماديات ونقاط الضعف وتأثير توقف البيانات والخدمات. نسّق مع فريق الأمن السيبراني وتقنية المعلومات لتقييم الاستجابة والتعافي دون أن تتولى مهام التحقيق التقني بدلًا منهم.",
      },
      {
        id: "practice-18",
        title: "Develop a Risk Appetite Statement",
        note: "اكتب مسودة Risk Appetite Statement لمؤسسة تعتمد على المعاملات الرقمية. حدد أنواع المخاطر ومستوى التعرض المقبول وحدود التحمل ومؤشرات التجاوز وآلية التصعيد. اربط الحدود بالأهداف التشغيلية وقدرة المؤسسة على تحمل الخسائر والانقطاعات.",
      },
      {
        id: "practice-19",
        title: "Prepare a Corrective Action Plan",
        note: "استلم تقريرًا يوضح تكرار أخطاء إدخال بيانات العملاء. حدد السبب الجذري، والإجراء التصحيحي، والمسؤول، والموعد النهائي، والموارد المطلوبة، وطريقة قياس النجاح. لا تعتبر إغلاق المهمة دليلًا على نجاح المعالجة قبل اختبار فعالية الإجراء.",
      },
      {
        id: "practice-20",
        title: "Present Operational Risk to Executive Management",
        note: "جهّز عرضًا للجنة المخاطر يوضح أهم خمسة مخاطر تشغيلية في المؤسسة. اعرض مستوى التعرض واتجاه الخطر وأثره على الأهداف والضوابط الحالية والفجوات والقرارات المطلوبة. اختصر التفاصيل الفنية وركّز على ما يحتاج قرارًا أو تمويلًا أو تصعيدًا.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Departments Do Not Report Operational Incidents",
        note: "المشكلة: الإدارات تتجنب تسجيل الحوادث خوفًا من المساءلة أو التأثير على تقييم الأداء. التشخيص: قارن البلاغات الرسمية بمؤشرات الشكاوى والأخطاء والخسائر، وراجع ثقافة الإبلاغ. المعالجة: أنشئ قناة إبلاغ واضحة وسرية عند الحاجة، وافصل بين التعلم من الخطأ والمساءلة عن الإهمال أو المخالفة المتعمدة، وتابع معدلات الإبلاغ.",
      },
      {
        id: "troubleshooting-2",
        title: "Risk Register Contains Generic Risks",
        note: "المشكلة: السجل يحتوي على عبارات عامة مثل فشل العمليات دون تحديد مصدر أو أثر. التشخيص: راجع ارتباط كل خطر بعملية محددة وسبب ونتيجة. المعالجة: أعد صياغة المخاطر بصيغة Cause–Event–Impact، وحدد المالك والضوابط ومؤشرات المتابعة وخطة المعالجة.",
      },
      {
        id: "troubleshooting-3",
        title: "Risk Scores Are Inconsistent Across Departments",
        note: "المشكلة: إدارات مختلفة تقيم مخاطر متشابهة بدرجات مختلفة. التشخيص: افحص تعريفات Likelihood وImpact وطريقة استخدام Risk Matrix. المعالجة: اعتمد معايير تقييم موحدة وأمثلة مرجعية وجلسات معايرة، ووثق مبررات أي استثناء.",
      },
      {
        id: "troubleshooting-4",
        title: "Repeated Incidents Despite Corrective Actions",
        note: "المشكلة: الحادث يتكرر رغم إعلان الإدارة إغلاق الإجراء التصحيحي. التشخيص: تحقق مما إذا كان الإجراء عالج السبب الجذري أم العرض فقط، وافحص دليل التنفيذ ونتائج الاختبار. المعالجة: أعد فتح الإجراء عند الحاجة، وحدد اختبارًا لفعالية الضابط خلال فترة مناسبة.",
      },
      {
        id: "troubleshooting-5",
        title: "KRI Breaches Are Not Escalated",
        note: "المشكلة: مؤشر خطر يتجاوز الحد المسموح ولا يصل إلى صاحب القرار. التشخيص: راجع مصدر البيانات وتواتر التحديث ومالك المؤشر وقواعد التنبيه. المعالجة: حدد حدودًا واضحة للتنبيه والتصعيد، ومسؤولًا وبديلًا، ومسارًا موثقًا للتعامل مع التجاوز.",
      },
      {
        id: "troubleshooting-6",
        title: "Incomplete Incident Data",
        note: "المشكلة: سجلات الحوادث تفتقد وقت الحادث أو قيمته أو الإدارة المتأثرة أو السبب. التشخيص: افحص نموذج الإبلاغ ومصادر البيانات. المعالجة: استخدم نموذجًا موحدًا وحقولًا إلزامية مناسبة، وحدد مسؤولًا لاستكمال البيانات، مع توثيق ما لا يمكن التحقق منه بدل اختلاقه.",
      },
      {
        id: "troubleshooting-7",
        title: "Disagreement Between Risk and Operations Teams",
        note: "المشكلة: مدير العمليات يرفض تقييم المخاطر الذي أعده فريق المخاطر. التشخيص: حدد هل الخلاف على الوقائع أو الاحتمالية أو التأثير أو كفاية الضوابط. المعالجة: ناقش الأدلة ومعايير التقييم مع مالك العملية، ووثق وجهة نظر الطرفين، وصعّد الخلاف وفق الحوكمة المعتمدة.",
      },
      {
        id: "troubleshooting-8",
        title: "Controls Exist on Paper but Fail in Practice",
        note: "المشكلة: السياسات تنص على وجود موافقات ومراجعات، لكن العينات تكشف عدم تنفيذها. التشخيص: اختبر عينة من المعاملات وافحص الأدلة والتوقيت والصلاحيات. المعالجة: ميّز بين ضعف تصميم الضابط وفشل تنفيذه، وحدد السبب والمسؤول وخطة تصحيح قابلة للاختبار.",
      },
      {
        id: "troubleshooting-9",
        title: "Excessive Manual Processes",
        note: "المشكلة: العمليات تعتمد على ملفات Excel ورسائل البريد، مما يزيد أخطاء الإدخال وفقدان الموافقات. التشخيص: حدد حجم العمليات ونقاط التسليم والتكرار ومخاطر النسخ المتعددة. المعالجة: اقترح أتمتة تدريجية مع صلاحيات واضحة وسجل تدقيق واختبارات قبل الإطلاق، ولا تعتبر الأتمتة وحدها بديلًا عن الضوابط.",
      },
      {
        id: "troubleshooting-10",
        title: "Vendor Service Disruption",
        note: "المشكلة: مورد خارجي يتوقف عن تقديم خدمة أساسية للمؤسسة. التشخيص: راجع SLA ومدة التوقف والاعتماديات والبدائل وخطة الاستمرارية. المعالجة: فعّل إجراءات الاستجابة المتفق عليها، وقيّم البدائل، وصعّد الأثر، وراجع خطة الخروج من العلاقة إذا أصبح المورد غير موثوق.",
      },
      {
        id: "troubleshooting-11",
        title: "Unclear Ownership of Risks",
        note: "المشكلة: لا توجد إدارة تقبل مسؤولية متابعة خطر مشترك بين أكثر من قسم. التشخيص: حدد العملية المتأثرة والجهة صاحبة القرار والجهات المساهمة. المعالجة: عيّن Risk Owner واضحًا، وحدد Control Owners والجهات الداعمة ومسؤوليات التصعيد، واعتمد ذلك من الإدارة المختصة.",
      },
      {
        id: "troubleshooting-12",
        title: "Operational Losses Are Underreported",
        note: "المشكلة: قيمة الخسائر المسجلة أقل من الأثر الفعلي للحوادث. التشخيص: قارن سجلات المخاطر ببيانات المالية والتعويضات والشكاوى وساعات التوقف. المعالجة: اعتمد تعريفًا واضحًا للخسارة التشغيلية، وحدد ما يدخل ضمن الخسائر المباشرة وغير المباشرة وفق سياسة المؤسسة، ونسّق مع المالية لتجنب العد المزدوج.",
      },
      {
        id: "troubleshooting-13",
        title: "Business Continuity Plan Is Outdated",
        note: "المشكلة: خطة الاستمرارية لا تعكس الأنظمة والموردين والموظفين الحاليين. التشخيص: قارن الخطة بالواقع التشغيلي والتغييرات التي حدثت. المعالجة: حدّث BIA وقائمة الاتصالات والبدائل وأهداف التعافي، ثم اختبر الخطة بمشاركة الإدارات المعنية.",
      },
      {
        id: "troubleshooting-14",
        title: "Repeated System Outages",
        note: "المشكلة: النظام الأساسي يتوقف بشكل متكرر ويؤثر على خدمة العملاء. التشخيص: راجع سجل الأعطال وأوقات الذروة والتغييرات التقنية والاعتماديات. المعالجة: نسّق مع تقنية المعلومات لتحليل السبب الجذري، وقيّم الأثر التشغيلي، وتابع إجراءات منع التكرار وخطة الاستمرارية.",
      },
      {
        id: "troubleshooting-15",
        title: "Segregation of Duties Conflict",
        note: "المشكلة: موظف واحد يستطيع إنشاء المورد واعتماد الفاتورة وإصدار الدفع. التشخيص: افحص مصفوفة الصلاحيات وسجلات النظام وعينات المعاملات. المعالجة: افصل المهام المتعارضة، وطبّق ضوابط تعويضية مؤقتة إذا تعذر الفصل، مع مراقبة مستقلة وتوثيق الاستثناء.",
      },
      {
        id: "troubleshooting-16",
        title: "Risk Mitigation Actions Are Overdue",
        note: "المشكلة: الإدارات لا تنفذ خطط معالجة المخاطر في المواعيد المتفق عليها. التشخيص: افحص أسباب التأخير والموارد والعوائق وتكرار تمديد المواعيد. المعالجة: أعد تقييم مستوى الخطر أثناء التأخير، وحدد موعدًا ومسؤولًا واقعيين، وصعّد التأخير وفق حدود التحمل.",
      },
      {
        id: "troubleshooting-17",
        title: "New Product Launched Without Risk Review",
        note: "المشكلة: إطلاق منتج جديد دون تقييم المخاطر التشغيلية. التشخيص: راجع دورة الموافقات واختبارات المنتج والأنظمة والموردين والتدريب. المعالجة: نفّذ تقييمًا لاحقًا عاجلًا، وحدد المخاطر الحرجة والضوابط المطلوبة، وارفع توصية للإدارة بشأن استمرار الإطلاق أو تقييده أو إيقافه وفق الصلاحيات.",
      },
      {
        id: "troubleshooting-18",
        title: "Fraud Indicators Are Ignored",
        note: "المشكلة: معاملات غير معتادة تتكرر دون مراجعة. التشخيص: حلل نمط المعاملات وتجاوز الصلاحيات والعلاقات مع الموردين وسجلات التعديلات. المعالجة: أحِل الاشتباه إلى الجهة المختصة بالتحقيق أو مكافحة الاحتيال، واحفظ الأدلة وفق الإجراءات، ولا تواجه المشتبه به أو تستنتج الإدانة من مؤشر منفرد.",
      },
      {
        id: "troubleshooting-19",
        title: "Third-Party Risk Assessment Is Incomplete",
        note: "المشكلة: تم تقييم السعر والخبرة فقط دون الأمن السيبراني أو الاستمرارية أو الاعتماد التشغيلي. التشخيص: قارن ملف المورد بمعايير الفحص المعتمدة. المعالجة: استكمل تقييم المخاطر حسب أهمية الخدمة، واطلب أدلة مناسبة، وحدد شروطًا تعاقدية ومراقبة دورية وخطة خروج.",
      },
      {
        id: "troubleshooting-20",
        title: "Risk Dashboard Shows Conflicting Numbers",
        note: "المشكلة: تقارير الإدارات تعرض أرقامًا مختلفة للحوادث المفتوحة. التشخيص: راجع تعريف الحادث المفتوح ومصدر البيانات وتاريخ التحديث والفلاتر. المعالجة: أنشئ تعريفًا موحدًا ومصدر بيانات معتمدًا، وحدد مسؤولية التحديث، وأضف تاريخ استخراج البيانات إلى التقرير.",
      },
      {
        id: "troubleshooting-21",
        title: "Risk Appetite Is Not Translated into Limits",
        note: "المشكلة: المؤسسة لديها بيان شهية للمخاطر لكنه لا يحدد متى يجب التدخل. التشخيص: افحص غياب الحدود الكمية أو النوعية ومؤشرات التصعيد. المعالجة: حوّل التوجه العام إلى حدود تشغيلية قابلة للقياس، واربطها بملاك المخاطر والإجراءات المطلوبة عند التجاوز.",
      },
      {
        id: "troubleshooting-22",
        title: "Critical Process Has No Backup",
        note: "المشكلة: عملية أساسية تعتمد على موظف واحد أو نظام واحد. التشخيص: حدد نقاط الفشل الفردية والاعتماديات والمهارات غير البديلة. المعالجة: أنشئ بدائل مدربة، ووثّق الإجراءات، واختبر الوصول البديل للأنظمة والبيانات، وحدد خطة استمرار مناسبة.",
      },
      {
        id: "troubleshooting-23",
        title: "Audit Findings Keep Reappearing",
        note: "المشكلة: التدقيق الداخلي يعيد تسجيل نفس الملاحظة بعد إغلاقها. التشخيص: راجع دليل الإغلاق السابق واختبار الاستدامة وسبب تكرار الملاحظة. المعالجة: اربط خطة المعالجة بالسبب الجذري، وحدد مالكًا واضحًا، واطلب اختبارًا مستقلًا للفعالية عند الحاجة.",
      },
      {
        id: "troubleshooting-24",
        title: "Management Wants a Risk Rating Without Evidence",
        note: "المشكلة: الإدارة تطلب تصنيف خطر بأنه منخفض دون بيانات أو مبررات. التشخيص: حدد المعلومات الناقصة والافتراضات والضوابط غير المختبرة. المعالجة: اعرض التقييم المدعوم بالأدلة، ووضح درجة عدم اليقين، ولا تخفض التصنيف لمجرد ضغط إداري. وثّق الخلاف وصعّده وفق الحوكمة.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Operational Risk Manager
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Operational Risk Policies",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يبدأ اليوم بمراجعة سياسة إدارة المخاطر التشغيلية وإجراءات الإبلاغ والتصعيد المعتمدة. يتعرف على تعريفات الحوادث والخسائر والضوابط ومستويات المخاطر، ويسجل الأسئلة التي تحتاج إلى توضيح من المدير.",
        },
        {
          id: "junior-day-2",
          title: "Collect Incident Reports",
          url: "https://www.bis.org/publications/202103-guidelines-revisions-principles-sound-management-operational-risk",
          note: "يجمع بلاغات الحوادث من الإدارات المختلفة، ويتحقق من اكتمال البيانات مثل تاريخ الحادث والعملية المتأثرة والسبب الأولي والأثر والإجراء الفوري. يتابع المعلومات الناقصة مع أصحاب البلاغات.",
        },
        {
          id: "junior-day-3",
          title: "Update the Operational Risk Register",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يحدّث سجل المخاطر بناءً على نتائج الاجتماعات والبلاغات والتغييرات التشغيلية. يضيف المخاطر الجديدة، ويراجع حالة المخاطر القائمة، ويتأكد من وجود مالك لكل خطر وخطة متابعة.",
        },
        {
          id: "junior-day-4",
          title: "Prepare RCSA Documentation",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يساعد في تجهيز اجتماعات RCSA مع الإدارات، ويجمع وصف العمليات والضوابط الحالية وسجلات الحوادث. يوثق تقييمات أصحاب العمليات دون تغيير درجات المخاطر أو اعتمادها من تلقاء نفسه.",
        },
        {
          id: "junior-day-5",
          title: "Monitor Key Risk Indicators",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يجمع بيانات KRIs من الأنظمة والتقارير التشغيلية، ويقارن القيم بالحدود المعتمدة. يحدد المؤشرات التي اقتربت من حدود التحذير أو تجاوزتها ويرفعها إلى المسؤول المختص.",
        },
        {
          id: "junior-day-6",
          title: "Track Corrective Actions",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يراجع خطط المعالجة المفتوحة، ويتابع المسؤولين ومواعيد التنفيذ والأدلة المطلوبة. يحدّث حالة كل إجراء، ويبلغ المدير بالتأخيرات أو عدم وجود دليل كافٍ على التنفيذ.",
        },
        {
          id: "junior-day-7",
          title: "Analyze Incident Trends",
          url: "https://www.bis.org/publications/fsi-summary-principles-sound-management-operational-risk-psmor-executive-summary",
          note: "يحلل بيانات الحوادث حسب الإدارة والنوع والسبب والتكرار والتأثير. يستخدم Excel لإعداد Pivot Tables ورسوم توضح الأنماط المتكررة، ويقدم ملخصًا أوليًا للمشرف.",
        },
        {
          id: "junior-day-8",
          title: "Attend Operational Risk Meetings",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يحضر اجتماعات المخاطر مع فرق العمليات والمالية وتقنية المعلومات. يسجل القرارات والمخاطر الجديدة والمسؤوليات والمواعيد، ثم يوزع محضر الاجتماع وفق قواعد السرية والصلاحيات.",
        },
        {
          id: "junior-day-9",
          title: "Review Process Documentation",
          url: "https://www.bis.org/publications/202103-guidelines-revisions-principles-sound-management-operational-risk",
          note: "يراجع إجراءات عملية مثل المشتريات أو خدمة العملاء أو إدارة المخزون. يقارن المستندات بالتطبيق الفعلي الذي يشرحه مالك العملية، ويسجل نقاط التسليم والاعتماديات ومناطق الخطأ المحتملة.",
        },
        {
          id: "junior-day-10",
          title: "Support Business Continuity Updates",
          url: "https://www.iso.org/standard/22301",
          note: "يساعد في تحديث قوائم العمليات الحرجة وبيانات التواصل والأنظمة البديلة ومواقع العمل الاحتياطية. يتابع الإدارات لاستكمال المعلومات، ولا يعتمد أهداف التعافي دون مراجعة أصحاب الأنظمة والعمليات.",
        },
        {
          id: "junior-day-11",
          title: "Prepare Risk Dashboard Data",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "ينظف البيانات ويطابقها مع المصدر المعتمد قبل تحميلها إلى Power BI. يراجع عدد المخاطر المفتوحة والحوادث وخطط المعالجة والتجاوزات، ويتأكد من وضوح تاريخ آخر تحديث.",
        },
        {
          id: "junior-day-12",
          title: "Follow Up on Audit Findings",
          url: "https://www.theiia.org/en/resources/statements-of-position/",
          note: "يجمع ملاحظات التدقيق الداخلي المرتبطة بالمخاطر التشغيلية، ويتابع خطط الإدارات والأدلة المطلوبة. يميز بين الإجراء الذي تم تنفيذه والإجراء الذي ثبتت فعاليته بعد الاختبار.",
        },
        {
          id: "junior-day-13",
          title: "Assist with Vendor Risk Reviews",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/30",
          note: "يجمع مستندات الموردين ومعلومات مستوى الخدمة والاعتمادية وخطط الاستمرارية. ينظم نتائج الفحص في نموذج التقييم ويرفع الفجوات إلى مدير المخاطر والجهة المالكة للعلاقة.",
        },
        {
          id: "junior-day-14",
          title: "Prepare the Weekly Risk Report",
          url: "https://www.bis.org/publications/fsi-summary-principles-sound-management-operational-risk-psmor-executive-summary",
          note: "يجمع تحديثات الأسبوع حول المخاطر والحوادث والخسائر والمؤشرات والإجراءات المتأخرة. يراجع اتساق الأرقام والمصادر، ثم يجهز مسودة التقرير ليراجعها المدير قبل إرسالها للإدارة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Set Operational Risk Priorities",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يبدأ اليوم بمراجعة خريطة المخاطر المؤسسية والتغيرات التي طرأت على العمليات والأهداف. يحدد المخاطر التي تحتاج تدخلًا عاجلًا، ويوجه الفريق نحو الملفات ذات التأثير الأعلى على العملاء أو الإيرادات أو استمرارية الأعمال.",
        },
        {
          id: "senior-day-2",
          title: "Lead an RCSA Workshop",
          url: "https://www.bis.org/publications/202103-guidelines-revisions-principles-sound-management-operational-risk",
          note: "يقود جلسة تقييم مخاطر مع مديري الإدارات وملاك العمليات. يتحدى التقييمات غير المدعومة بالأدلة، ويفصل بين المخاطر المتأصلة والضوابط والخطر المتبقي، ويعتمد النتائج وفق صلاحيات الحوكمة.",
        },
        {
          id: "senior-day-3",
          title: "Challenge Risk Ownership and Accountability",
          url: "https://www.theiia.org/en/resources/statements-of-position/",
          note: "يراجع المخاطر التي لا يوجد لها مالك واضح أو التي تتداخل فيها مسؤوليات الإدارات. يتفق مع الإدارة التنفيذية على تحديد Risk Owners وControl Owners ومسارات التصعيد، مع الحفاظ على مسؤولية الإدارة التشغيلية عن مخاطرها.",
        },
        {
          id: "senior-day-4",
          title: "Investigate a Significant Operational Loss",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يقود مراجعة حادث ذي أثر مالي أو تشغيلي كبير. ينسق مع العمليات والمالية والامتثال والتقنية لجمع الوقائع، ويحدد الأسباب الجذرية والثغرات الرقابية والدروس المستفادة، ويتابع خطة المعالجة.",
        },
        {
          id: "senior-day-5",
          title: "Review Risk Appetite and Escalation Limits",
          url: "https://www.bis.org/publications/fsi-summary-principles-sound-management-operational-risk-psmor-executive-summary",
          note: "يراجع حدود المخاطر التشغيلية ومؤشرات الإنذار المبكر، ويتأكد من ارتباطها بقدرة المؤسسة على تحمل الانقطاعات والخسائر. يرفع مقترحات التعديل إلى لجنة المخاطر عند تغير حجم الأعمال أو طبيعة التعرض.",
        },
        {
          id: "senior-day-6",
          title: "Chair the Operational Risk Committee",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يدير اجتماع لجنة المخاطر التشغيلية، ويعرض الحوادث الجوهرية والتجاوزات والمخاطر المتصاعدة والإجراءات المتأخرة. يطلب قرارات واضحة من أصحاب الصلاحية، ويوثق المسؤوليات والمواعيد وآلية المتابعة.",
        },
        {
          id: "senior-day-7",
          title: "Review Business Continuity and Resilience",
          url: "https://www.iso.org/standard/22301",
          note: "يراجع نتائج اختبارات استمرارية الأعمال والاعتماديات الحرجة وفعالية خطط التعافي. يناقش مع الإدارات ما إذا كانت أهداف RTO وRPO واقعية ومناسبة، ويصعّد الفجوات التي قد تهدد استمرار الخدمات الأساسية.",
        },
        {
          id: "senior-day-8",
          title: "Assess Critical Third-Party Dependencies",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/30",
          note: "يراجع مخاطر الموردين الذين تعتمد عليهم عمليات أساسية، مثل مزود الدفع أو الاستضافة أو الخدمات اللوجستية. يقيم تركّز الاعتماد والمخاطر المالية والتقنية والتعاقدية وخيارات الاستبدال والخروج.",
        },
        {
          id: "senior-day-9",
          title: "Challenge Control Effectiveness",
          url: "https://www.theiia.org/en/resources/statements-of-position/",
          note: "يراجع نتائج اختبارات الضوابط ويحدد ما إذا كانت مصممة بشكل مناسب وتعمل فعليًا. يناقش حالات الفشل والاستثناءات مع ملاك الضوابط، ويطلب أدلة اختبار إضافية أو خطة إعادة تصميم عند الحاجة.",
        },
        {
          id: "senior-day-10",
          title: "Review Major Business and Technology Changes",
          url: "https://www.bis.org/publications/202103-guidelines-revisions-principles-sound-management-operational-risk",
          note: "يشارك في لجنة التغيير أو إطلاق المنتجات والأنظمة الجديدة. يراجع تقييم المخاطر وخطط الاختبار والرجوع للخلف وتدريب الموظفين، ويحدد الشروط الرقابية المطلوبة قبل الإطلاق.",
        },
        {
          id: "senior-day-11",
          title: "Oversee Fraud and Conduct Risk Escalations",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يراجع مؤشرات الاشتباه في الاحتيال أو سوء السلوك التي تم تصعيدها. ينسق مع التحقيقات والامتثال والموارد البشرية والجهات المختصة، ويتأكد من حماية الأدلة وسرية المعلومات وعدم تجاوز صلاحيات فريق المخاطر.",
        },
        {
          id: "senior-day-12",
          title: "Review Operational Risk Capital and Loss Analysis",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يتابع التحليلات المتعلقة بالخسائر التشغيلية ومتطلبات رأس المال إذا كانت المؤسسة خاضعة لإطار رقابي يطبقها. يناقش الافتراضات وجودة البيانات والمنهجية مع الفريق المالي أو فريق المخاطر الكمية، ويتأكد من الالتزام بالتعليمات السارية.",
        },
        {
          id: "senior-day-13",
          title: "Present Risk Exposure to Executive Management",
          url: "https://www.bis.org/publications/fsi-summary-principles-sound-management-operational-risk-psmor-executive-summary",
          note: "يعرض على الإدارة التنفيذية صورة المخاطر التشغيلية الرئيسية، واتجاهاتها، وحدود التحمل المتجاوزة، والتأثير المحتمل على الأهداف. يركز على القرارات المطلوبة والموارد اللازمة وخيارات المعالجة بدلًا من استعراض قوائم طويلة.",
        },
        {
          id: "senior-day-14",
          title: "Coordinate with Internal Audit",
          url: "https://www.theiia.org/en/resources/statements-of-position/",
          note: "يناقش مع التدقيق الداخلي نتائج المراجعات والملاحظات المتكررة وخطط المعالجة. يحافظ على استقلالية التدقيق، ويوضح مسؤوليات إدارة المخاطر والإدارة التشغيلية في المتابعة والرقابة.",
        },
        {
          id: "senior-day-15",
          title: "Manage a Major Operational Disruption",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/20",
          note: "يتابع استجابة المؤسسة لتعطل خدمة أساسية أو مورد حيوي. ينسق تقييم الأثر والتصعيد والتواصل مع أصحاب المصلحة، ويتأكد من تفعيل خطط الاستمرارية، ثم يقود مراجعة ما بعد الحادث.",
        },
        {
          id: "senior-day-16",
          title: "Review Risk Culture and Training",
          url: "https://www.bis.org/publications/fsi-summary-principles-sound-management-operational-risk-psmor-executive-summary",
          note: "يقيم مدى فهم الموظفين لمسؤوليات الإبلاغ والضوابط وحدود الصلاحيات. يراجع نتائج التدريب والاستبيانات والحوادث المتكررة، ويصمم مبادرات تستهدف السلوكيات التي تزيد المخاطر بدلًا من الاكتفاء بالتدريب العام.",
        },
        {
          id: "senior-day-17",
          title: "Approve Risk Reporting and Management Insights",
          url: "https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/orr/10",
          note: "يراجع تقارير المخاطر قبل رفعها إلى اللجان والإدارة العليا. يتحقق من صحة البيانات والاتجاهات والافتراضات، ويفصل بين الحقائق والتقديرات، ويضمن أن كل توصية مرتبطة بمسؤول وقرار أو إجراء واضح.",
        },
        {
          id: "senior-day-18",
          title: "Develop the Operational Risk Improvement Roadmap",
          url: "https://www.bis.org/publications/202103-guidelines-revisions-principles-sound-management-operational-risk",
          note: "يضع خطة تطوير سنوية تشمل تحسين منهجية RCSA، وأتمتة جمع بيانات الحوادث، وتطوير KRIs، وتحسين جودة الضوابط، واختبارات الاستمرارية. يحدد الأولويات والميزانية ومؤشرات نجاح التنفيذ، ثم يتابع التقدم مع الإدارة التنفيذية.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Operational Risk Research",
          description:
            "استخدام AI في البحث عن الأطر والمعايير الرقابية وأفضل الممارسات وتطوير منهجيات إدارة المخاطر التشغيلية.",
          days: [
            {
              id: "operational-risk-manager-research-basel",
              title: "Operational Risk Regulatory Framework Research",
              url: "https://www.bis.org/bcbs/",
              note: "استخدمي AI لفهم متطلبات Basel المتعلقة بالمخاطر التشغيلية ومبادئ Sound Management of Operational Risk. اطلبي منه إعداد Regulatory Requirements Matrix يربط كل مبدأ بالسياسة الداخلية والإجراء والضابط والدليل المطلوب. تحققي من النسخة الرقابية المطبقة على المؤسسة.",
            },
            {
              id: "operational-risk-manager-research-iso31000",
              title: "ISO 31000 Risk Management Framework",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "استخدمي AI لمقارنة منهجية إدارة المخاطر الحالية بمبادئ ISO 31000. حللي سياق المؤسسة وتحديد المخاطر وتحليلها وتقييمها ومعالجتها ومراقبتها، ثم جهزي Gap Assessment يوضح نقاط القوة والفجوات.",
            },
            {
              id: "operational-risk-manager-research-rcsa",
              title: "RCSA Methodology and Risk Assessment Design",
              url: "https://www.bis.org/",
              note: "اطلبي من AI بناء منهجية RCSA تناسب طبيعة العمليات، تشمل Process Mapping وRisk Identification وInherent Risk وControl Assessment وResidual Risk. قارني طرق التقييم الكمي والوصفي، وحددي قواعد التصعيد والمراجعة والاعتماد.",
            },
            {
              id: "operational-risk-manager-research-kri",
              title: "Key Risk Indicator Design and Benchmarking",
              url: "https://www.bis.org/",
              note: "استخدمي AI لاقتراح KRIs مرتبطة بأهداف العمليات ومصادر الخطر، مثل نسبة المعاملات الفاشلة ومعدل الشكاوى وتكرار الأعطال والتجاوزات الرقابية. لكل مؤشر حددي Formula وData Source وOwner وFrequency وThresholds، ولا تعتمدي أي مؤشر دون اختبار صلاحيته.",
            },
            {
              id: "operational-risk-manager-research-coso",
              title: "COSO Internal Control and ERM Research",
              url: "https://www.coso.org/",
              note: "استخدمي AI لفهم العلاقة بين إدارة المخاطر التشغيلية والرقابة الداخلية والحوكمة والأهداف المؤسسية. اطلبي ربط مخاطر العمليات بمكونات COSO وتحديد أوجه القصور في بيئة الرقابة وأنشطة التحكم والمعلومات والمتابعة.",
            },
            {
              id: "operational-risk-manager-research-incident",
              title: "Operational Incident and Loss Event Taxonomy",
              url: "https://www.bis.org/",
              note: "صممي بمساعدة AI تصنيفًا موحدًا للحوادث والخسائر التشغيلية، مثل Fraud وProcess Failure وSystem Failure وHuman Error وExternal Events. حددي قواعد التصنيف ومنهجية تسجيل الخسارة المباشرة والتكاليف المرتبطة بها والأثر غير المالي.",
            },
            {
              id: "operational-risk-manager-research-bcp",
              title: "Business Continuity and Operational Resilience Research",
              url: "https://www.iso.org/standard/75106.html",
              note: "استخدمي AI لمراجعة مفاهيم Business Continuity وOperational Resilience وBusiness Impact Analysis. اربطي العمليات الحرجة بالأنظمة والموردين والموظفين والاعتماديات، وحددي كيفية اختبار قدرة المؤسسة على استمرار الخدمات الأساسية.",
            },
            {
              id: "operational-risk-manager-research-third-party",
              title: "Third-Party and Outsourcing Risk Research",
              url: "https://www.bis.org/bcbs/publ/d516.htm",
              note: "استخدمي AI لبناء إطار تقييم الموردين ومقدمي الخدمات الخارجية. ابحثي في مخاطر الاعتماد والتركيز والتعاقد والأمن السيبراني واستمرارية الأعمال والوصول إلى البيانات، وحددي متطلبات الفحص قبل التعاقد والمراقبة المستمرة والخروج من العلاقة.",
            },
            {
              id: "operational-risk-manager-research-cyber",
              title: "Technology and Cyber Operational Risk Research",
              url: "https://www.nist.gov/cyberframework",
              note: "استخدمي AI لفهم المخاطر الناتجة عن الأعطال التقنية والاختراقات وفقد البيانات وتغيير الأنظمة والاعتماد على الخدمات السحابية. اربطي المخاطر بالعمليات المتأثرة والضوابط ومؤشرات الإنذار وخطط الاستجابة، مع التنسيق مع Cybersecurity.",
            },
            {
              id: "operational-risk-manager-research-emerging",
              title: "Emerging Operational Risk Intelligence",
              url: "https://www.weforum.org/publications/",
              note: "استخدمي AI لمتابعة المخاطر الناشئة مثل الاعتماد على AI في العمليات والاحتيال الرقمي وتغير سلوك العملاء وتعطل سلاسل الإمداد. صنفي كل خطر حسب مصدره وسرعة تطوره والتعرض المحتمل والعمليات المتأثرة، ثم ارفعي النتائج التي تستحق تقييمًا مؤسسيًا.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Operational Risk Analysis",
          description:
            "تحليل المخاطر والحوادث والضوابط والبيانات التشغيلية لاكتشاف الأنماط والثغرات وتحديد الأولويات.",
          days: [
            {
              id: "operational-risk-manager-analysis-register",
              title: "Operational Risk Register Analysis",
              url: "https://www.bis.org/",
              note: "استخدمي AI لتحليل سجل المخاطر واكتشاف المخاطر المتكررة والمتداخلة والمخاطر التي لا يوجد لها مالك أو خطة معالجة. جهزي Risk Register Quality Report يوضح اكتمال البيانات والتصنيفات والتقييمات والمواعيد.",
            },
            {
              id: "operational-risk-manager-analysis-rcsa",
              title: "RCSA Assessment Quality Review",
              url: "https://www.bis.org/",
              note: "حللي نتائج RCSA لاكتشاف التقييمات غير المدعومة بالأدلة والضوابط التي تم تقييمها بفعالية دون اختبارات كافية. قارني Inherent Risk وResidual Risk وحددي الحالات التي تحتاج Challenge من مدير المخاطر.",
            },
            {
              id: "operational-risk-manager-analysis-loss",
              title: "Operational Loss Data Analysis",
              url: "https://www.bis.org/",
              note: "حللي سجل الخسائر حسب الإدارة والعملية ونوع الحادث والسبب والقيمة والتكرار. استخدمي AI لاكتشاف الأنماط والحوادث ذات التكلفة المتزايدة وإعداد Loss Trend Analysis، مع التمييز بين الخسارة الفعلية والتقديرية والتعويضات المستردة.",
            },
            {
              id: "operational-risk-manager-analysis-root-cause",
              title: "Root Cause and Incident Pattern Analysis",
              url: "https://www.theiia.org/",
              note: "حللي تقارير الحوادث والشكاوى والأخطاء التشغيلية لتحديد الأسباب الجذرية بدلًا من الاكتفاء بالأعراض. استخدمي أدوات مثل 5 Whys وFishbone Analysis، ثم اربطي كل سبب بفشل عملية أو ضابط أو نظام أو تدريب.",
            },
            {
              id: "operational-risk-manager-analysis-kri",
              title: "KRI Threshold and Trend Analysis",
              url: "https://www.bis.org/",
              note: "استخدمي AI لتحليل اتجاهات KRIs ومقارنتها بالحدود المعتمدة. حددي المؤشرات التي تقترب من Red Threshold أو تتجاوزها بصورة متكررة، واختبري ما إذا كانت الحدود الحالية تعكس مستوى الخطر الفعلي.",
            },
            {
              id: "operational-risk-manager-analysis-control",
              title: "Control Design and Operating Effectiveness Analysis",
              url: "https://www.coso.org/",
              note: "حللي الضوابط من حيث التصميم والتطبيق والأدلة والاستثناءات. اطلبي من AI التمييز بين Control Design Gap وOperating Effectiveness Failure، وتحديد العمليات التي تعتمد على ضوابط يدوية أو على شخص واحد.",
            },
            {
              id: "operational-risk-manager-analysis-process",
              title: "Business Process Failure Analysis",
              url: "https://www.bis.org/",
              note: "حللي خطوات العمليات مثل المدفوعات والمشتريات والمبيعات وخدمة العملاء. استخدمي Process Mapping لاكتشاف نقاط التسليم اليدوية والاعتماديات والموافقات المتكررة ومناطق فقد البيانات والأخطاء المحتملة.",
            },
            {
              id: "operational-risk-manager-analysis-third-party",
              title: "Third-Party Concentration and Dependency Analysis",
              url: "https://www.bis.org/bcbs/publ/d516.htm",
              note: "حللي الموردين حسب أهمية الخدمة وقيمة الاعتماد ووجود بدائل ومدة الاستبدال ومخاطر الانقطاع. اكتشفي الخدمات التي تعتمد على مورد واحد أو مجموعة موردين مترابطة، وأعدي Third-Party Concentration Report.",
            },
            {
              id: "operational-risk-manager-analysis-bcp",
              title: "Business Impact and Recovery Analysis",
              url: "https://www.iso.org/standard/75106.html",
              note: "حللي نتائج Business Impact Analysis لتحديد العمليات الحرجة والحد الأقصى المقبول للانقطاع وRTO وRPO والاعتماديات. قارني أهداف التعافي بقدرات الأنظمة والفرق والموردين، وحددي فجوات الجاهزية.",
            },
            {
              id: "operational-risk-manager-analysis-change",
              title: "Operational Change Risk Assessment",
              url: "https://www.nist.gov/cyberframework",
              note: "حللي مخاطر إطلاق منتج أو نظام أو تغيير في عملية تشغيلية. راجعي أثر التغيير على البيانات والموافقات والصلاحيات والموظفين والموردين وخطط الرجوع للخلف. جهزي Change Risk Assessment قبل قرار الإطلاق.",
            },
            {
              id: "operational-risk-manager-analysis-fraud",
              title: "Fraud and Process Abuse Pattern Analysis",
              url: "https://www.acfe.com/",
              note: "استخدمي AI لتحليل الأنماط غير المعتادة في المعاملات والاستثناءات وتجاوز الصلاحيات وتكرار التعديلات. حددي Red Flags وأسئلة الفحص والأدلة المطلوبة، مع عدم اعتبار المؤشر وحده إثباتًا لحدوث احتيال.",
            },
            {
              id: "operational-risk-manager-analysis-audit",
              title: "Audit Finding and Remediation Effectiveness Analysis",
              url: "https://www.theiia.org/",
              note: "حللي ملاحظات التدقيق المتكررة وخطط المعالجة والأدلة ونتائج إعادة الاختبار. حددي الإجراءات التي أغلقت إداريًا دون إثبات فعاليتها، والإدارات التي تتكرر لديها نفس أوجه القصور.",
            },
            {
              id: "operational-risk-manager-analysis-scenario",
              title: "Operational Risk Scenario Analysis",
              url: "https://www.bis.org/",
              note: "استخدمي AI لبناء سيناريوهات مثل تعطل نظام المدفوعات أو فقد مورد حيوي أو تسريب بيانات أو توقف مركز تشغيل. حللي نطاق التأثير والاعتماديات ومدة التعطل والآثار المالية وغير المالية، ثم راجعي الافتراضات مع الخبراء.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Operational Risk Deliverables",
          description:
            "إنتاج الملفات والتقارير التي يعتمد عليها Operational Risk Manager في المتابعة والحوكمة ورفع المخاطر للإدارة.",
          days: [
            {
              id: "operational-risk-manager-production-register",
              title: "Operational Risk Register",
              url: "https://www.bis.org/",
              note: "استخدمي AI لتوحيد سجل المخاطر في ملف يحتوي على Risk ID وProcess وRisk Event وCause وImpact وInherent Rating وControls وResidual Rating وRisk Owner وTreatment Plan وDue Date. راجعي كل سجل مع مالك العملية.",
            },
            {
              id: "operational-risk-manager-production-rcsa",
              title: "RCSA Assessment Report",
              url: "https://www.bis.org/",
              note: "أنتجي تقرير RCSA لكل إدارة أو عملية، يشمل وصف العملية والمخاطر المتأصلة والضوابط الحالية ونتائج الاختبار والمخاطر المتبقية والإجراءات المطلوبة. أظهري تقييمات أصحاب العمليات وأي نقاط اختلاف تحتاج اعتمادًا.",
            },
            {
              id: "operational-risk-manager-production-kri",
              title: "Key Risk Indicator Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "جهزي لوحة KRIs تعرض القيمة الحالية والاتجاه والحدود ومستوى الإنذار والمالك وآخر تحديث. أضيفي Drill-down للمؤشرات الحرجة وسجلًا للتجاوزات والإجراءات المتخذة.",
            },
            {
              id: "operational-risk-manager-production-loss",
              title: "Operational Loss and Incident Report",
              url: "https://www.bis.org/",
              note: "جهزي تقريرًا دوريًا للحوادث والخسائر يتضمن نوع الحادث وتاريخه والعملية والأسباب والأثر المالي والتشغيلي والتعويضات والإجراءات التصحيحية. افصلي بين الأرقام الفعلية والتقديرات.",
            },
            {
              id: "operational-risk-manager-production-root-cause",
              title: "Root Cause Analysis Report",
              url: "https://www.theiia.org/",
              note: "أنتجي تقريرًا للحوادث الجوهرية يوضح وصف الواقعة والتسلسل الزمني والأسباب المباشرة والجذرية والثغرات الرقابية والأثر والدروس المستفادة وخطة المعالجة. اربطي كل استنتاج بدليل.",
            },
            {
              id: "operational-risk-manager-production-control",
              title: "Control Assessment and Testing Matrix",
              url: "https://www.coso.org/",
              note: "أنشئي Control Matrix تحتوي على Control ID وRisk Addressed وControl Owner وFrequency وEvidence وTest Result وException وRemediation. ميزي بين الضوابط الوقائية والكاشفة والتصحيحية.",
            },
            {
              id: "operational-risk-manager-production-treatment",
              title: "Risk Treatment and Action Plan",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "جهزي خطة معالجة لكل خطر تتجاوز مستوياته المقبولة، تشمل الإجراء والمالك والموارد والموعد والنتيجة المستهدفة والدليل المطلوب. أضيفي حالة التنفيذ ومؤشر الفعالية وخطة التصعيد.",
            },
            {
              id: "operational-risk-manager-production-third-party",
              title: "Third-Party Risk Assessment Report",
              url: "https://www.bis.org/bcbs/publ/d516.htm",
              note: "أعدي تقريرًا عن الموردين الحرجين يوضح نوع الخدمة والأهمية والاعتماد والتركيز والتقييم المالي والتقني والتعاقدي والاستمرارية وخطة الخروج. أبرزي الموردين الذين يحتاجون مراجعة أو ضوابط إضافية.",
            },
            {
              id: "operational-risk-manager-production-bcp",
              title: "Business Continuity and Resilience Assessment",
              url: "https://www.iso.org/standard/75106.html",
              note: "جهزي تقرير استمرارية الأعمال الذي يتضمن العمليات الحرجة ونتائج BIA وأهداف RTO وRPO ونتائج اختبارات التعافي والاعتماديات والفجوات. وضحي الاختبارات الناجحة والفاشلة وخطة التحسين.",
            },
            {
              id: "operational-risk-manager-production-committee",
              title: "Operational Risk Committee Pack",
              url: "https://www.bis.org/",
              note: "استخدمي AI لتجميع الحوادث الجوهرية وتجاوزات KRIs والمخاطر المتصاعدة وخطط المعالجة المتأخرة. جهزي Executive Summary والقرارات المطلوبة والموضوعات التي تحتاج تصعيدًا، مع تحديد مسؤول وموعد لكل قرار.",
            },
            {
              id: "operational-risk-manager-production-appetite",
              title: "Operational Risk Appetite and Tolerance Statement",
              url: "https://www.bis.org/",
              note: "جهزي مسودة Risk Appetite Statement توضح أنواع المخاطر ومستويات التحمل وحدود المؤشرات وشروط التصعيد. اربطي الحدود بأهداف المؤسسة وقدرتها على تحمل الخسائر والانقطاع، واتركي اعتمادها للجهة صاحبة الصلاحية.",
            },
            {
              id: "operational-risk-manager-production-roadmap",
              title: "Operational Risk Management Improvement Roadmap",
              url: "https://www.iso.org/iso-31000-risk-management.html",
              note: "أنتجي خطة تطوير تشمل نضج RCSA وجودة بيانات الحوادث وتغطية KRIs وفعالية الضوابط وإدارة الموردين واختبارات الاستمرارية. حددي المبادرات والأولوية والميزانية والمسؤول ومؤشرات نجاح التنفيذ.",
            },
          ],
        },

        automation: {
          title: "Operational Risk Workflow Automation",
          description:
            "أتمتة تجميع بيانات المخاطر والحوادث والمؤشرات وخطط المعالجة والتقارير مع إبقاء التقييمات والقرارات الجوهرية تحت المراجعة البشرية.",
          days: [
            {
              id: "operational-risk-manager-automation-incident",
              title: "Incident Intake and Classification Workflow",
              url: "https://n8n.io/",
              note: "أنشئي نموذجًا موحدًا لتسجيل الحوادث يلتقط التاريخ والإدارة والعملية ونوع الحدث والأثر والمرفقات. استخدمي AI لتصنيف البلاغ واقتراح البيانات الناقصة، ثم يحوله إلى مسؤول المخاطر للتحقق والتسجيل.",
            },
            {
              id: "operational-risk-manager-automation-register",
              title: "Risk Register Update Workflow",
              url: "https://www.make.com/",
              note: "اربطي نماذج RCSA والحوادث والتغييرات التشغيلية بسجل المخاطر. يمكن للأتمتة اقتراح تحديثات للسجل وإنشاء مهام للمراجعة، لكن لا تغير مستوى الخطر أو حالة قبوله دون موافقة صاحب الصلاحية.",
            },
            {
              id: "operational-risk-manager-automation-kri",
              title: "KRI Threshold Monitoring and Alerts",
              url: "https://www.n8n.io/",
              note: "اربطي مصادر بيانات المؤشرات بقاعدة مركزية، واحسبي القيم وفق الصيغ المعتمدة. عند تجاوز Green أو Amber أو Red Threshold أرسلي تنبيهًا إلى المالك ومدير المخاطر، مع تسجيل القيمة والمصدر ووقت التنبيه.",
            },
            {
              id: "operational-risk-manager-automation-actions",
              title: "Risk Treatment Action Tracking",
              url: "https://www.microsoft.com/en-us/microsoft-365/planner",
              note: "حوّلي خطط المعالجة إلى مهام مرتبطة بالمالك والموعد والدليل المطلوب. أرسلي تذكيرات وتصعيدات عند التأخير، ولا تغلقي الإجراء تلقائيًا بمجرد تغيير حالته إلى Completed دون التحقق من الأدلة.",
            },
            {
              id: "operational-risk-manager-automation-loss",
              title: "Operational Loss Data Collection",
              url: "https://www.make.com/",
              note: "اجمعي بيانات الخسائر من المالية والعمليات والشكاوى والأنظمة في سجل موحد. أضيفي قواعد للتحقق من التكرار واكتمال المبالغ والتواريخ والتصنيفات، مع تسوية أي اختلاف مع المصدر الأصلي.",
            },
            {
              id: "operational-risk-manager-automation-rcsa",
              title: "RCSA Assessment and Review Workflow",
              url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
              note: "أتمتي توزيع نماذج RCSA على ملاك العمليات وجمع التقييمات والأدلة ومتابعة المراجعات والاعتمادات. احتفظي بسجل يوضح من أدخل التقييم ومن راجعه ومن اعتمده.",
            },
            {
              id: "operational-risk-manager-automation-third-party",
              title: "Third-Party Risk Review and Renewal Alerts",
              url: "https://www.make.com/",
              note: "أنشئي سجلًا للموردين الحرجين يتضمن تاريخ الفحص والعقد وSLA وشهادات الأمن والاستمرارية وتاريخ التجديد. أرسلي تنبيهات للمراجعة الدورية، وصعّدي المستندات المنتهية أو نتائج التقييم غير المكتملة.",
            },
            {
              id: "operational-risk-manager-automation-bcp",
              title: "Business Continuity Test Scheduling",
              url: "https://www.iso.org/standard/75106.html",
              note: "أتمتي جدولة اختبارات BCP وDR ومتابعة المشاركين والسيناريوهات والنتائج والإجراءات التصحيحية. أرسلي تنبيهات للاختبارات المتأخرة، واحتفظي بنتائج الاختبار الفعلية بدل اعتبار مجرد تنفيذ الاختبار دليلًا على نجاح التعافي.",
            },
            {
              id: "operational-risk-manager-automation-change",
              title: "Change Risk Assessment Workflow",
              url: "https://n8n.io/",
              note: "عند تقديم طلب تغيير في نظام أو عملية أو منتج، أنشئي تلقائيًا قائمة تقييم للمخاطر تشمل التقنية والعمليات والبيانات والموردين والتدريب والاستمرارية. لا تسمحي بتمرير التغيير إلى مرحلة التنفيذ قبل اكتمال الموافقات المطلوبة.",
            },
            {
              id: "operational-risk-manager-automation-audit",
              title: "Audit Finding and Evidence Tracking",
              url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
              note: "اربطي ملاحظات التدقيق بخطط المعالجة والمسؤولين والأدلة وتواريخ إعادة الاختبار. أنشئي تنبيهات للملاحظات المتأخرة، واحتفظي بنتيجة اختبار الفعالية منفصلة عن إثبات تنفيذ الإجراء.",
            },
            {
              id: "operational-risk-manager-automation-reporting",
              title: "Operational Risk Reporting Automation",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "أتمتي تحديث لوحات المخاطر والتقارير الدورية من مصادر البيانات المعتمدة. أضيفي Data Quality Checks وسجلًا بتاريخ آخر تحديث، ولا تنشري تقريرًا إذا فشل التحقق من اكتمال البيانات.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Operational Risk Applications",
          description:
            "بناء أدوات داخلية لإدارة المخاطر التشغيلية ومراقبة المؤشرات والحوادث والضوابط والموردين واستمرارية الأعمال.",
          days: [
            {
              id: "operational-risk-manager-app-command-center",
              title: "Operational Risk Command Center",
              url: "https://retool.com/",
              note: "ابني منصة مركزية تجمع المخاطر والحوادث والخسائر وKRIs وخطط المعالجة والموردين والضوابط. أضيفي Executive Overview وفلاتر حسب الإدارة والعملية ومستوى الخطر والمالك.",
            },
            {
              id: "operational-risk-manager-app-register",
              title: "Dynamic Operational Risk Register",
              url: "https://bubble.io/",
              note: "أنشئي تطبيقًا لإدارة المخاطر يتضمن Inherent Risk وControl Assessment وResidual Risk وRisk Owner وTreatment Plan وDue Date. أضيفي سجل تغييرات ومراحل مراجعة واعتماد لكل تحديث.",
            },
            {
              id: "operational-risk-manager-app-rcsa",
              title: "RCSA Assessment Platform",
              url: "https://retool.com/",
              note: "ابني منصة تسمح لكل إدارة بتقييم عملياتها ومخاطرها وضوابطها وإرفاق الأدلة. أضيفي Workflow للمراجعة والتحدي والاعتماد، مع مقارنة نتائج الدورات السابقة.",
            },
            {
              id: "operational-risk-manager-app-kri",
              title: "KRI Monitoring and Alert Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "صممي لوحة تعرض كل KRI وقيمته واتجاهه والحدود والمالك والمصدر. أضيفي Historical Trends وThreshold Breaches وAlert History وDrill-down للبيانات.",
            },
            {
              id: "operational-risk-manager-app-incident",
              title: "Incident and Loss Event Management App",
              url: "https://retool.com/",
              note: "ابني نظامًا لتسجيل الحوادث والخسائر والتحقيق فيها ومتابعة الأسباب الجذرية والإجراءات التصحيحية. يشمل Incident ID وEvent Type وFinancial Impact وNon-Financial Impact وEvidence وStatus.",
            },
            {
              id: "operational-risk-manager-app-control",
              title: "Internal Control Testing Platform",
              url: "https://bubble.io/",
              note: "أنشئي تطبيقًا لتوثيق الضوابط واختبار عيناتها ونتائجها والاستثناءات وخطط المعالجة. افصلي بين تصميم الضابط ونتيجة الاختبار التشغيلي، وأضيفي Evidence Repository.",
            },
            {
              id: "operational-risk-manager-app-third-party",
              title: "Third-Party Risk Management Portal",
              url: "https://retool.com/",
              note: "ابني بوابة لإدارة الموردين تتضمن Criticality Assessment وDue Diligence وSLA وSecurity Review وBCP Evidence وRenewal Dates وExit Plans. أضيفي سجلًا للمخاطر والتركيز والاعتماديات.",
            },
            {
              id: "operational-risk-manager-app-bcp",
              title: "Business Continuity and Resilience Tracker",
              url: "https://bubble.io/",
              note: "أنشئي تطبيقًا لإدارة العمليات الحرجة ونتائج BIA وأهداف RTO وRPO واختبارات التعافي والملاحظات وخطط التحسين. أظهري الإدارات والأنظمة التي لم تستكمل اختباراتها أو لديها فجوات حرجة.",
            },
            {
              id: "operational-risk-manager-app-actions",
              title: "Risk Treatment and Remediation Tracker",
              url: "https://retool.com/",
              note: "ابني لوحة للمهام التصحيحية تربط كل إجراء بالخطر والضابط والمالك والموعد والدليل وحالة اختبار الفعالية. أضيفي Escalation Rules ومؤشرات للإجراءات المتأخرة.",
            },
            {
              id: "operational-risk-manager-app-scenario",
              title: "Operational Risk Scenario Simulator",
              url: "https://bubble.io/",
              note: "صممي أداة تسمح بتجربة سيناريوهات انقطاع الخدمات وتعطل الأنظمة وفقد الموردين والحوادث الكبرى. أدخلي مدة الانقطاع والعمليات المتأثرة والاعتماديات والموارد المتاحة، ثم اعرضي تقديرًا توضيحيًا للأثر وفق افتراضات معلنة.",
            },
            {
              id: "operational-risk-manager-app-reporting",
              title: "Risk Committee Reporting Portal",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "ابني بوابة تعرض تقارير لجنة المخاطر والإدارة التنفيذية، والقرارات المفتوحة والتجاوزات والمخاطر الحرجة ومؤشرات الأداء. اجعلي البيانات مرتبطة بالمصادر المعتمدة وبصلاحيات وصول مختلفة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Operational Risk Manager AI Copilot",
          description:
            "مساعد ذكي لمدير المخاطر التشغيلية، يقرأ البيانات المصرح بها ويحلل المخاطر والحوادث والضوابط ويجهز التقارير والتوصيات الأولية.",
          days: [
            {
              id: "operational-risk-manager-agent-risk-copilot",
              title: "Operational Risk Intelligence Copilot",
              url: "https://www.bis.org/",
              note: "يستقبل سؤالًا عن خطر أو عملية، ويجمع البيانات ذات الصلة من Risk Register وRCSA والحوادث والضوابط. يعرض ملخص التعرض والأسباب والاعتماديات والإجراءات المفتوحة والمعلومات الناقصة.",
            },
            {
              id: "operational-risk-manager-agent-incident",
              title: "Incident Investigation Assistant",
              url: "https://www.acfe.com/",
              note: "يقرأ بلاغ الحادث والمستندات المرتبطة به، ويبني Timeline ويقترح أسئلة Root Cause Analysis ويحدد الأدلة الناقصة. لا يقرر المسؤولية أو يصنف الواقعة كاحتيال دون تحقيق معتمد.",
            },
            {
              id: "operational-risk-manager-agent-rcsa",
              title: "RCSA Review Assistant",
              url: "https://www.bis.org/",
              note: "يراجع تقييمات المخاطر والضوابط ويكشف التناقضات والدرجات غير المدعومة بالأدلة والمخاطر المتبقية التي تحتاج تفسيرًا. يجهز Challenge Questions لمناقشتها مع مالك العملية.",
            },
            {
              id: "operational-risk-manager-agent-kri",
              title: "KRI Intelligence Assistant",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "يراقب قيم KRIs واتجاهاتها وحدودها، ويشرح أسباب التجاوز المحتملة بالاستناد إلى بيانات المصدر. ينشئ تنبيهًا يتضمن المؤشر والقيمة والحد والمالك والإجراء المطلوب.",
            },
            {
              id: "operational-risk-manager-agent-control",
              title: "Control Effectiveness Assistant",
              url: "https://www.coso.org/",
              note: "يراجع وصف الضوابط وأدلة اختبارها والاستثناءات المسجلة. يحدد أوجه القصور في التصميم أو التنفيذ ويقترح اختبارات إضافية، مع ترك نتيجة التقييم النهائي للمراجع المختص.",
            },
            {
              id: "operational-risk-manager-agent-third-party",
              title: "Third-Party Risk Assistant",
              url: "https://www.bis.org/bcbs/publ/d516.htm",
              note: "يجمع بيانات الموردين ومستوى الاعتماد والعقود ونتائج الفحص والاختبارات. يحدد الموردين الذين لديهم مستندات ناقصة أو مخاطر تركّز أو مشكلات استمرارية ويجهز تقرير المتابعة.",
            },
            {
              id: "operational-risk-manager-agent-bcp",
              title: "Business Continuity Assistant",
              url: "https://www.iso.org/standard/75106.html",
              note: "يراجع خطط الاستمرارية ونتائج BIA واختبارات التعافي، ويقارن RTO وRPO بالأهداف والنتائج الفعلية. يحدد الفجوات والعمليات التي تحتاج اختبارًا أو تحديثًا.",
            },
            {
              id: "operational-risk-manager-agent-executive",
              title: "Executive Risk Reporting Assistant",
              url: "https://www.bis.org/",
              note: "يحول نتائج المخاطر والحوادث والـ KRIs إلى تقرير تنفيذي يوضح أهم التغيرات والتجاوزات والقرارات المطلوبة والموارد اللازمة. يربط كل رقم بمصدره وتاريخ تحديثه.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Operational Risk Intelligence System",
          description:
            "فريق وكلاء متخصصين في المخاطر التشغيلية، يوزع المهام على الخبراء ويجمع نتائجهم في صورة موحدة لمدير المخاطر.",
          agents: {
            riskIntelligenceAgent: {
              title: "Operational Risk Intelligence Agent",
              description:
                "مسؤول عن تجميع معلومات المخاطر واكتشاف المخاطر الجديدة والتغيرات في التعرض التشغيلي.",
              days: [
                {
                  id: "operational-risk-manager-multi-intelligence-1",
                  title: "Emerging Risk Identification",
                  url: "https://www.weforum.org/publications/",
                  note: "يراجع التغيرات التشغيلية والتقنية والسوقية والمعلومات الخارجية، ويقترح مخاطر ناشئة تحتاج إلى تقييم وتسجيل.",
                },
              ],
            },

            riskRegisterAgent: {
              title: "Risk Register Management Agent",
              description:
                "مسؤول عن جودة سجل المخاطر وتوحيد التصنيفات ومتابعة المخاطر المفتوحة.",
              days: [
                {
                  id: "operational-risk-manager-multi-register-1",
                  title: "Risk Register Quality Monitoring",
                  url: "https://www.bis.org/",
                  note: "يكتشف السجلات الناقصة والمكررة والمخاطر بلا مالك أو خطة معالجة، ويجهز قائمة بالمراجعات المطلوبة.",
                },
              ],
            },

            rcsaAgent: {
              title: "RCSA Assessment Agent",
              description:
                "متخصص في مراجعة تقييم المخاطر والضوابط والمخاطر المتبقية.",
              days: [
                {
                  id: "operational-risk-manager-multi-rcsa-1",
                  title: "RCSA Challenge and Validation",
                  url: "https://www.bis.org/",
                  note: "يراجع تقييمات الإدارات ويحدد التناقضات والتقييمات غير المدعومة بالأدلة والأسئلة التي يجب مناقشتها مع ملاك العمليات.",
                },
              ],
            },

            incidentAgent: {
              title: "Incident and Loss Event Agent",
              description: "مسؤول عن تنظيم الحوادث والخسائر وتحليل اتجاهاتها.",
              days: [
                {
                  id: "operational-risk-manager-multi-incident-1",
                  title: "Incident and Loss Event Monitoring",
                  url: "https://www.bis.org/",
                  note: "يصنف الحوادث والخسائر ويحلل التكرار والأثر والإدارات المتأثرة ويكشف الأنماط التي تحتاج تحقيقًا.",
                },
              ],
            },

            rootCauseAgent: {
              title: "Root Cause Analysis Agent",
              description:
                "متخصص في تحليل الأسباب الجذرية للحوادث والثغرات التشغيلية.",
              days: [
                {
                  id: "operational-risk-manager-multi-rootcause-1",
                  title: "Root Cause and Recurrence Analysis",
                  url: "https://www.theiia.org/",
                  note: "يربط الحوادث المتكررة بأسبابها والضوابط التي فشلت والإجراءات السابقة، ويحدد ما إذا كانت المعالجة الحالية تعالج السبب أم العرض.",
                },
              ],
            },

            kriAgent: {
              title: "Key Risk Indicator Agent",
              description:
                "مسؤول عن متابعة مؤشرات المخاطر التشغيلية واتجاهاتها والتجاوزات.",
              days: [
                {
                  id: "operational-risk-manager-multi-kri-1",
                  title: "KRI Threshold and Trend Monitoring",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يراقب قيم المؤشرات وحدودها ويكشف التجاوزات والاتجاهات غير الطبيعية ويرسل التنبيهات إلى الملاك المعنيين.",
                },
              ],
            },

            controlAgent: {
              title: "Internal Control Effectiveness Agent",
              description:
                "متخصص في تقييم تصميم الضوابط واختبارات فعاليتها والأدلة والاستثناءات.",
              days: [
                {
                  id: "operational-risk-manager-multi-control-1",
                  title: "Control Gap and Testing Review",
                  url: "https://www.coso.org/",
                  note: "يفحص نتائج اختبار الضوابط ويصنف أوجه القصور ويحدد الأدلة الإضافية والاختبارات المطلوبة قبل اعتماد النتيجة.",
                },
              ],
            },

            thirdPartyAgent: {
              title: "Third-Party Risk Agent",
              description:
                "مسؤول عن تحليل مخاطر الموردين والخدمات الخارجية والاعتماد والتركيز.",
              days: [
                {
                  id: "operational-risk-manager-multi-thirdparty-1",
                  title: "Critical Vendor Risk Monitoring",
                  url: "https://www.bis.org/bcbs/publ/d516.htm",
                  note: "يراجع الموردين الحرجين والعقود ومستويات الخدمة ونتائج الفحص وخطط الاستمرارية والبدائل المتاحة.",
                },
              ],
            },

            continuityAgent: {
              title: "Business Continuity and Resilience Agent",
              description:
                "متخصص في استمرارية الأعمال وتحليل الأثر واختبارات التعافي.",
              days: [
                {
                  id: "operational-risk-manager-multi-continuity-1",
                  title: "Recovery Readiness and BCP Testing",
                  url: "https://www.iso.org/standard/75106.html",
                  note: "يتابع العمليات الحرجة وأهداف التعافي ونتائج الاختبارات والفجوات والإجراءات التصحيحية التي تحتاج إلى متابعة.",
                },
              ],
            },

            changeRiskAgent: {
              title: "Operational Change Risk Agent",
              description:
                "متخصص في تقييم المخاطر الناتجة عن تغيير الأنظمة والعمليات والمنتجات.",
              days: [
                {
                  id: "operational-risk-manager-multi-change-1",
                  title: "Change Risk and Go-Live Readiness",
                  url: "https://www.nist.gov/cyberframework",
                  note: "يراجع طلبات التغيير واختبارات الأنظمة والصلاحيات والتدريب وخطط الرجوع للخلف، ويحدد شروط الجاهزية التي تحتاج استكمالًا.",
                },
              ],
            },

            fraudRiskAgent: {
              title: "Fraud and Conduct Risk Agent",
              description:
                "متخصص في تحليل مؤشرات الاحتيال وسوء السلوك والاستثناءات التشغيلية.",
              days: [
                {
                  id: "operational-risk-manager-multi-fraud-1",
                  title: "Fraud Red Flag Monitoring",
                  url: "https://www.acfe.com/",
                  note: "يحلل المعاملات والاستثناءات والتجاوزات ويحدد الأنماط المشبوهة التي تحتاج إحالة إلى فريق التحقيق أو الامتثال.",
                },
              ],
            },

            auditRemediationAgent: {
              title: "Audit Findings and Remediation Agent",
              description:
                "مسؤول عن متابعة ملاحظات التدقيق وخطط المعالجة ونتائج اختبار الفعالية.",
              days: [
                {
                  id: "operational-risk-manager-multi-audit-1",
                  title: "Audit Finding Closure Validation",
                  url: "https://www.theiia.org/",
                  note: "يتابع الملاحظات والإجراءات والأدلة ونتائج إعادة الاختبار، ويكشف الحالات التي تم إغلاقها إداريًا دون إثبات فعالية المعالجة.",
                },
              ],
            },

            scenarioAgent: {
              title: "Operational Risk Scenario Agent",
              description:
                "متخصص في بناء وتحليل سيناريوهات المخاطر والانقطاعات والخسائر المحتملة.",
              days: [
                {
                  id: "operational-risk-manager-multi-scenario-1",
                  title: "Operational Disruption Scenario Analysis",
                  url: "https://www.bis.org/",
                  note: "يبني سيناريوهات انقطاع الأنظمة والموردين والخدمات، ويحلل العمليات المتأثرة والاعتماديات والأثر والخيارات البديلة وفق افتراضات موثقة.",
                },
              ],
            },

            reportingAgent: {
              title: "Operational Risk Reporting Agent",
              description:
                "متخصص في إعداد التقارير الدورية ولوحات المخاطر وملخصات اللجان.",
              days: [
                {
                  id: "operational-risk-manager-multi-reporting-1",
                  title: "Risk Committee and Executive Reporting",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يجمع النتائج من الوكلاء الآخرين ويجهز تقارير المخاطر والتجاوزات والقرارات المطلوبة، مع التحقق من مصادر الأرقام وتاريخ تحديثها.",
                },
              ],
            },

            dataQualityAgent: {
              title: "Risk Data Quality Agent",
              description:
                "مسؤول عن فحص اكتمال بيانات المخاطر ودقتها واتساقها بين الأنظمة.",
              days: [
                {
                  id: "operational-risk-manager-multi-dataquality-1",
                  title: "Risk Data Validation and Reconciliation",
                  url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
                  note: "يطابق بيانات الحوادث والخسائر والـ KRIs وسجل المخاطر مع مصادرها، ويكشف التكرار والقيم الناقصة والتناقضات قبل إعداد التقارير.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Operational Risk Orchestrator Agent",
              description:
                "الوكيل المنسق الذي يستقبل المهمة ويحدد الوكلاء المناسبين ويوزع العمل ويجمع النتائج ويعرضها على مدير المخاطر.",
              days: [
                {
                  id: "operational-risk-manager-multi-orchestrator-1",
                  title: "Multi-Agent Operational Risk Workflow",
                  url: "https://n8n.io/",
                  note: "عند وقوع حادث تشغيلي كبير، يوزع المهمة على Incident وRoot Cause وControl وLoss وKRI Agents. يجمع النتائج في Incident Assessment Pack يوضح الوقائع والأسباب والأثر والثغرات وخطة المعالجة، ويعرض النقاط المتعارضة والمعلومات الناقصة على مدير المخاطر قبل اعتماد أي قرار.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Operational Risk Manager
     * ----------------------------------------------------- */

    skills: [
      "Operational Risk Management Framework (ORMF)",
      "Risk Governance and Risk Appetite",
      "Enterprise Risk Management (ERM)",
      "Risk and Control Self-Assessment (RCSA)",
      "Risk Identification and Assessment",
      "Risk Register Development and Maintenance",
      "Risk and Control Matrix (RACM)",
      "Key Risk Indicators (KRIs) Design and Monitoring",
      "Operational Loss Data Collection and Analysis",
      "Incident and Near-Miss Management",
      "Root Cause Analysis (RCA)",
      "Risk Scoring and Heat Maps",
      "Control Design and Effectiveness Assessment",
      "Internal Control Frameworks",
      "Segregation of Duties (SoD)",
      "Fraud Risk Assessment",
      "Third-Party and Vendor Risk Management",
      "Business Impact Analysis (BIA)",
      "Business Continuity Management (BCM)",
      "Operational Resilience",
      "Scenario Analysis and Stress Testing",
      "Change and Project Risk Management",
      "Technology and Cyber Operational Risk",
      "Regulatory Compliance and Risk Reporting",
      "Risk Treatment and Remediation Tracking",
      "Executive and Board-Level Reporting",
      "Risk Committee Facilitation",
      "Stakeholder Management and Negotiation",
      "Cross-Functional Leadership",
      "Advanced Excel and Power BI",
      "SQL and Python for Risk Analytics",
      "IBM OpenPages, Archer, or ServiceNow IRM",
      "Policy and Procedure Development",
      "Audit Coordination and Issue Management",
      "Risk Culture and Awareness Programs",
      "Strategic Thinking and Decision Support",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Legal Specialist باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "إدارة المخاطر / المخاطر التشغيلية",
      level: "مستوى إداري وقيادي",
      title: "Operational Risk Manager",
      arabicTitle: "مدير المخاطر التشغيلية",
      intro:
        "يقود مدير المخاطر التشغيلية إطار تحديد وتقييم ومراقبة المخاطر الناتجة عن العمليات والأفراد والأنظمة والأحداث الخارجية. يعمل مع الإدارات المختلفة على تقوية الضوابط، وتحليل الحوادث والخسائر، ومتابعة مؤشرات المخاطر، وتعزيز استمرارية الأعمال والمرونة التشغيلية، مع رفع صورة واضحة عن مستوى التعرض للمخاطر إلى الإدارة العليا ولجان المخاطر.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "ملخص الدور",
      roleSummaryText:
        "مسؤول عن حوكمة المخاطر التشغيلية وتطوير منهجيات تقييمها ومراقبتها، والتأكد من أن المخاطر والضوابط والإجراءات التصحيحية تتم إدارتها بفاعلية داخل المؤسسة. لا يعني ذلك امتلاكه لكل المخاطر؛ فالإدارات التشغيلية تظل مسؤولة عن مخاطر أنشطتها، بينما يقدم فريق المخاطر المنهجية والرقابة والتحدي المستقل.",
      focus: "محاور التركيز",
      focusItems: [
        "قيادة إطار إدارة المخاطر التشغيلية وتطوير السياسات والمنهجيات.",
        "الإشراف على RCSA وسجلات المخاطر والضوابط ومؤشرات KRIs.",
        "تحليل الحوادث والخسائر وتحديد الأسباب الجذرية والإجراءات التصحيحية.",
        "متابعة مخاطر الموردين والأطراف الخارجية والتغييرات التشغيلية والتقنية.",
        "الإشراف على استمرارية الأعمال والمرونة التشغيلية وتحليل أثر توقف الخدمات.",
        "إعداد تقارير المخاطر والتصعيد إلى الإدارة العليا ولجان المخاطر.",
        "التنسيق مع الإدارات التشغيلية والامتثال والتدقيق الداخلي دون الإخلال باستقلالية التدقيق.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "يجمع الدور بين الحوكمة والتحليل والرقابة والتواصل القيادي. المدير لا يكتفي بتسجيل المخاطر؛ بل يختبر جودة التقييمات، ويتحدى الافتراضات غير المدعومة، ويتابع فعالية الضوابط، ويضمن وضوح المسؤوليات ومواعيد المعالجة والتصعيد.",
      sourceTitle: "مصادر التعلم والتطبيق",
      sourceHelp:
        "مصادر متخصصة لفهم إدارة المخاطر التشغيلية وتطبيقها في المؤسسات.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم العمل حسب المستوى",
      dayIntro:
        "تختلف طبيعة اليوم حسب حجم المؤسسة ونضج إطار المخاطر وصلاحيات المدير، لكن المسؤولية تنتقل من متابعة البيانات إلى قيادة القرارات والتصعيد.",
      junior: "مستوى تنفيذي / أقل خبرة",
      senior: "مستوى قيادي / أكثر خبرة",
      noDaysJunior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام مضافة لهذا المستوى حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "المهارات والمصادر والتمارين تمثل إطارًا عامًا، ويختلف التطبيق حسب القطاع واللوائح وحجم المؤسسة.",
      tabList: "قائمة أقسام التخصص",
      savingNote: "يتم حفظ تقدمك وفق إعدادات المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Risk Management / Operational Risk",
      level: "Management and Leadership",
      title: "Operational Risk Manager",
      arabicTitle: "مدير المخاطر التشغيلية",
      intro:
        "The Operational Risk Manager leads the framework for identifying, assessing, monitoring, and reporting risks arising from processes, people, systems, and external events. The role works across departments to strengthen controls, analyze incidents and losses, monitor key risk indicators, improve business continuity and operational resilience, and provide senior management and risk committees with a clear view of the organization's operational risk exposure.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Summary",
      roleSummaryText:
        "Responsible for governing operational risk management and developing the methods used to assess and monitor operational exposures. The manager oversees risk and control assessments, incident analysis, remediation, and reporting. Risk ownership remains with the operational departments that perform the activities; the risk function provides methodology, oversight, and constructive challenge.",
      focus: "Key Focus Areas",
      focusItems: [
        "Lead the operational risk management framework, policies, and methodologies.",
        "Oversee RCSA, risk registers, control assessments, and KRIs.",
        "Analyze incidents and losses, identify root causes, and monitor corrective actions.",
        "Oversee third-party, vendor, operational change, and technology-related risks.",
        "Strengthen business continuity, operational resilience, and service impact analysis.",
        "Prepare risk reports and escalate material exposures to senior management and risk committees.",
        "Coordinate with business units, compliance, and internal audit while preserving audit independence.",
      ],
      organize: "Nature of the Responsibility",
      organizeText:
        "The role combines governance, analysis, oversight, and leadership communication. It goes beyond maintaining a risk register: the manager challenges unsupported assessments, evaluates control effectiveness, tracks remediation, and ensures clear accountability and escalation.",
      sourceTitle: "Learning and Practice Sources",
      sourceHelp:
        "Specialized resources for understanding and applying operational risk management.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Working Day by Level",
      dayIntro:
        "Daily responsibilities vary by organization size, risk maturity, and delegated authority. The role develops from supporting assessments and monitoring data to leading decisions and escalations.",
      junior: "Execution / Less Experienced Level",
      senior: "Leadership / More Experienced Level",
      noDaysJunior: "No tasks have been added for this level yet.",
      noDaysSenior: "No tasks have been added for this level yet.",
      dayNumber: "Day",
      profileNote:
        "Skills, resources, and exercises provide a general framework. Actual practices vary by sector, regulation, and organizational size.",
      tabList: "Role sections",
      savingNote:
        "Your progress is saved according to the central engine settings.",
    },
  };

  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص مدير المخاطر التشغيلية داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Operational Risk Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "09-operational-risk-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Operational Risk Manager] Failed to register profile.");
    return;
  }

  console.info("[Operational Risk Manager] Profile registered successfully.");
})();
