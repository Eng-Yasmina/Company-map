(() => {
  "use strict";

  /* =========================================================
   * 1. ACCOUNTING MANAGER DATA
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
          title: "Accounting Stuff",
          url: "https://www.youtube.com/@AccountingStuff",
          note: "شرح المفاهيم المحاسبية والقيود والتقارير المالية بطريقة عملية، مناسب لتطوير أساس قوي ومراجعة المفاهيم مع الفريق.",
        },
        {
          id: "youtube-2",
          title: "Edspira",
          url: "https://www.youtube.com/@Edspira",
          note: "شرح المحاسبة المالية والإدارية والتكاليف والتحليل المالي، مع أمثلة تساعد Accounting Manager في مراجعة المعالجات والنتائج.",
        },
        {
          id: "youtube-3",
          title: "Farhat Lectures",
          url: "https://www.youtube.com/@FarhatLectures",
          note: "محتوى متقدم في المحاسبة المالية والمراجعة والمعايير المحاسبية، مفيد لفهم المسائل المعقدة ومراجعة القوائم المالية.",
        },
        {
          id: "youtube-4",
          title: "ACCA",
          url: "https://www.youtube.com/@ACCAOfficial",
          note: "محتوى مهني عن التقارير المالية والحوكمة والأخلاقيات والإدارة المالية والتطوير المهني للمحاسبين.",
        },
        {
          id: "youtube-5",
          title: "IFRS Foundation",
          url: "https://www.youtube.com/@IFRSFoundation",
          note: "مصدر لفهم المعايير الدولية للتقارير المالية والتحديثات والمناقشات المتعلقة بتطبيق IFRS.",
        },
        {
          id: "youtube-6",
          title: "AICPA & CIMA",
          url: "https://www.youtube.com/@AICPACIMA",
          note: "محتوى عن الإدارة المالية والمحاسبة الإدارية والقيادة واتخاذ القرارات وتحسين أداء وظيفة Finance.",
        },
        {
          id: "youtube-7",
          title: "The Finance Storyteller",
          url: "https://www.youtube.com/@TheFinanceStoryteller",
          note: "شرح التحليل المالي ومؤشرات الأداء والتخطيط والميزانيات وإعداد التقارير التي تساعد الإدارة على اتخاذ القرارات.",
        },
        {
          id: "youtube-8",
          title: "SAP",
          url: "https://www.youtube.com/@SAP",
          note: "محتوى عن أنظمة ERP والعمليات المالية والأتمتة وإدارة البيانات والرقابة داخل المؤسسات.",
        },
        {
          id: "youtube-9",
          title: "Microsoft Mechanics",
          url: "https://www.youtube.com/@MicrosoftMechanics",
          note: "شرح تقنيات Microsoft وبيئة العمل الرقمية والتكاملات التي يمكن الاستفادة منها في تحسين التقارير والعمليات المالية.",
        },
        {
          id: "youtube-10",
          title: "Corporate Finance Institute",
          url: "https://www.youtube.com/@corporatefinanceinstitute",
          note: "محتوى في Financial Analysis وBudgeting وFinancial Modeling وManagement Reporting وتقييم الأداء المالي.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "ACCA",
          url: "https://www.facebook.com/ACCA.Official",
          note: "متابعة الأخبار المهنية والموارد التعليمية والتحديثات المتعلقة بالمحاسبة والمالية.",
        },
        {
          id: "facebook-2",
          title: "IFRS Foundation",
          url: "https://www.facebook.com/IFRSFoundation",
          note: "متابعة أخبار المعايير الدولية والتحديثات والإصدارات المهنية.",
        },
        {
          id: "facebook-3",
          title: "AICPA & CIMA",
          url: "https://www.facebook.com/AICPACIMA",
          note: "محتوى مهني عن المحاسبة والإدارة المالية والحوكمة والقيادة.",
        },
        {
          id: "facebook-4",
          title: "Microsoft Excel",
          url: "https://www.facebook.com/MicrosoftExcel",
          note: "متابعة إمكانات Excel وتحديثاته واستخداماته في التحليل والتقارير المالية.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "ACCA",
          url: "https://www.instagram.com/acca/",
          note: "محتوى مهني عن المحاسبة والمالية والتطوير الوظيفي والشهادات المهنية.",
        },
        {
          id: "instagram-2",
          title: "AICPA & CIMA",
          url: "https://www.instagram.com/aicpacima/",
          note: "أفكار ومحتوى حول المحاسبة الإدارية والقيادة المالية وتطور المهنة.",
        },
        {
          id: "instagram-3",
          title: "IFRS Foundation",
          url: "https://www.instagram.com/ifrsfoundation/",
          note: "متابعة أخبار المعايير الدولية والتطورات المتعلقة بالتقارير المالية.",
        },
        {
          id: "instagram-4",
          title: "Corporate Finance Institute",
          url: "https://www.instagram.com/corporatefinanceinstitute/",
          note: "محتوى مرئي عن التحليل المالي والميزانيات والتخطيط ومؤشرات الأداء.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "ACCA",
          url: "https://www.tiktok.com/@acca",
          note: "محتوى مختصر عن المهنة والتطوير المهني والمحاسبة والمالية.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "أفكار واستخدامات أدوات Microsoft في بيئة العمل والإنتاجية الرقمية.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "AccountingWEB",
          url: "https://www.accountingweb.co.uk/",
          note: "مجتمع مهني لمناقشة الممارسات المحاسبية والضرائب والتقارير والإدارة المالية وتحديات العمل.",
        },
        {
          id: "community-2",
          title: "ACCA Global",
          url: "https://www.accaglobal.com/",
          note: "شبكة مهنية ومصادر تعليمية وتحديثات تساعد المحاسبين على تطوير خبراتهم ومعرفتهم بالمعايير.",
        },
        {
          id: "community-3",
          title: "AICPA & CIMA",
          url: "https://www.aicpa-cima.com/",
          note: "مجتمع ومؤسسة مهنية متخصصة في المحاسبة والمالية والمحاسبة الإدارية والقيادة.",
        },
        {
          id: "community-4",
          title: "IFRS Foundation",
          url: "https://www.ifrs.org/",
          note: "المصدر الرسمي للمعايير الدولية، ويمكن متابعة الإصدارات والمشروعات والمناقشات المهنية.",
        },
        {
          id: "community-5",
          title: "Accounting Stack Exchange",
          url: "https://accounting.stackexchange.com/",
          note: "مجتمع أسئلة وإجابات لمناقشة المسائل المحاسبية والقيود والمعايير والمعالجات الفنية.",
        },
        {
          id: "community-6",
          title: "Reddit r/Accounting",
          url: "https://www.reddit.com/r/Accounting/",
          note: "نقاشات وتجارب مهنية حول بيئة العمل المحاسبي والإقفال والمراجعة والأنظمة والتحديات الإدارية.",
        },
        {
          id: "community-7",
          title: "Institute of Management Accountants",
          url: "https://www.imanet.org/",
          note: "مجتمع مهني يركز على المحاسبة الإدارية والتخطيط والتحليل والرقابة وقياس الأداء.",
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
        title: "IFRS Accounting Standards",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/",
        note: "المصدر الرسمي للمعايير الدولية. يحتاج Accounting Manager إلى فهم المعايير المؤثرة على الاعتراف والقياس والعرض والإفصاح، ومتابعة التحديثات التي تؤثر على سياسات الشركة.",
      },
      {
        id: "knowledge-2",
        title: "IAS 1 — Presentation of Financial Statements",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
        note: "فهم إعداد وعرض القوائم المالية والتصنيف والإفصاحات والعرض العادل والاستمرارية.",
      },
      {
        id: "knowledge-3",
        title: "IFRS 15 — Revenue from Contracts with Customers",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
        note: "إدارة سياسات الاعتراف بالإيرادات ومراجعة العقود والتزامات الأداء وتوقيت الاعتراف بالإيراد.",
      },
      {
        id: "knowledge-4",
        title: "IAS 2 — Inventories",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
        note: "فهم تقييم المخزون وتحديد التكلفة وصافي القيمة القابلة للتحقق ومراجعة أثر المخزون على تكلفة المبيعات والربحية.",
      },
      {
        id: "knowledge-5",
        title: "IAS 16 — Property, Plant and Equipment",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
        note: "إدارة سياسات الأصول الثابتة والرسملة والإهلاك والاستبعاد ومراجعة سجل الأصول.",
      },
      {
        id: "knowledge-6",
        title: "IAS 36 — Impairment of Assets",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/",
        note: "فهم مؤشرات انخفاض قيمة الأصول ومراجعة اختبارات الانخفاض والافتراضات المستخدمة في التقييم.",
      },
      {
        id: "knowledge-7",
        title:
          "IAS 37 — Provisions, Contingent Liabilities and Contingent Assets",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/",
        note: "تحديد شروط الاعتراف بالمخصصات والالتزامات المحتملة ومراجعة التقديرات والإفصاحات.",
      },
      {
        id: "knowledge-8",
        title: "IFRS 16 — Leases",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/",
        note: "مراجعة عقود الإيجار وقياس أصول حق الاستخدام والتزامات الإيجار والإفصاحات المرتبطة بها.",
      },
      {
        id: "knowledge-9",
        title: "IAS 21 — The Effects of Changes in Foreign Exchange Rates",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/",
        note: "إدارة المعالجة المحاسبية للمعاملات والأرصدة بالعملات الأجنبية وفروق ترجمة العملات.",
      },
      {
        id: "knowledge-10",
        title: "IFRS 9 — Financial Instruments",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
        note: "فهم تصنيف وقياس الأدوات المالية والخسائر الائتمانية المتوقعة ومراجعة أثرها على الأصول والالتزامات المالية.",
      },
      {
        id: "knowledge-11",
        title: "IAS 12 — Income Taxes",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/",
        note: "فهم ضريبة الدخل والضرائب المؤجلة والفروق المؤقتة ومراجعة أثرها على القوائم المالية.",
      },
      {
        id: "knowledge-12",
        title: "IAS 7 — Statement of Cash Flows",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
        note: "إعداد ومراجعة قائمة التدفقات النقدية وتحليل التدفقات التشغيلية والاستثمارية والتمويلية.",
      },
      {
        id: "knowledge-13",
        title: "IFRS 10 — Consolidated Financial Statements",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
        note: "فهم متطلبات توحيد القوائم المالية والسيطرة على الشركات التابعة والاستبعادات بين الشركات.",
      },
      {
        id: "knowledge-14",
        title: "ACCA Financial Reporting",
        url: "https://www.accaglobal.com/",
        note: "تطوير المعرفة بإعداد القوائم المالية وتطبيق IFRS وتحليل المعالجات المحاسبية ومراجعة التقارير.",
      },
      {
        id: "knowledge-15",
        title: "ACCA Strategic Professional",
        url: "https://www.accaglobal.com/",
        note: "توسيع المعرفة في التقارير المالية المتقدمة والحوكمة والقيادة المالية وإدارة المخاطر واتخاذ القرارات.",
      },
      {
        id: "knowledge-16",
        title: "Corporate Finance Institute — Accounting Resources",
        url: "https://corporatefinanceinstitute.com/resources/accounting/",
        note: "مراجع عملية في المحاسبة والتقارير المالية والتسويات وتحليل القوائم والإدارة المالية.",
      },
      {
        id: "knowledge-17",
        title: "Corporate Finance Institute — Financial Analysis",
        url: "https://corporatefinanceinstitute.com/resources/financial-analysis/",
        note: "تعلم تحليل الأداء المالي والنسب ومؤشرات الربحية والسيولة والكفاءة ورأس المال العامل.",
      },
      {
        id: "knowledge-18",
        title: "AICPA & CIMA Resources",
        url: "https://www.aicpa-cima.com/resources",
        note: "مصادر حول المحاسبة الإدارية والحوكمة والرقابة والقيادة المالية والتطوير المهني.",
      },
      {
        id: "knowledge-19",
        title: "IMA — Institute of Management Accountants",
        url: "https://www.imanet.org/",
        note: "تطوير المعرفة في Financial Planning and Analysis وPerformance Management وInternal Controls والمحاسبة الإدارية.",
      },
      {
        id: "knowledge-20",
        title: "COSO Internal Control Framework",
        url: "https://www.coso.org/",
        note: "فهم إطار الرقابة الداخلية وتقييم المخاطر والأنشطة الرقابية والمعلومات والاتصال والمتابعة داخل المؤسسة.",
      },
      {
        id: "knowledge-21",
        title: "The Institute of Internal Auditors",
        url: "https://www.theiia.org/",
        note: "فهم المراجعة الداخلية وإدارة المخاطر والحوكمة والضوابط، والتعاون بفاعلية مع فرق المراجعة.",
      },
      {
        id: "knowledge-22",
        title: "Microsoft Excel Training",
        url: "https://support.microsoft.com/en-us/excel",
        note: "تطوير مهارات إعداد جداول التسويات والتحليلات المالية والتقارير باستخدام الدوال والجداول المحورية وأدوات معالجة البيانات.",
      },
      {
        id: "knowledge-23",
        title: "Microsoft Power Query",
        url: "https://learn.microsoft.com/en-us/power-query/",
        note: "تعلم استيراد وتنظيف ودمج البيانات المحاسبية وأتمتة خطوات إعداد التقارير المتكررة.",
      },
      {
        id: "knowledge-24",
        title: "Microsoft Power BI Learning",
        url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/",
        note: "تعلم بناء لوحات متابعة مالية وتحليل الإيرادات والمصروفات والميزانية والانحرافات ومؤشرات الأداء.",
      },
      {
        id: "knowledge-25",
        title: "SAP Learning",
        url: "https://learning.sap.com/",
        note: "التعلم العملي لوحدات SAP المالية وعمليات الأستاذ العام والعملاء والموردين والأصول والإقفال.",
      },
      {
        id: "knowledge-26",
        title: "Oracle NetSuite Learning",
        url: "https://www.netsuite.com/portal/services/training.shtml",
        note: "فهم العمليات المالية داخل ERP، وإدارة الحسابات والتقارير والمطابقات والإقفال وإجراءات الموافقات.",
      },
      {
        id: "knowledge-27",
        title: "Microsoft Dynamics 365 Finance Documentation",
        url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
        note: "مرجع لفهم وظائف الإدارة المالية في Dynamics 365، وإدارة الأستاذ العام والحسابات الدائنة والمدينة والأصول والإقفال.",
      },
      {
        id: "knowledge-28",
        title: "Odoo Accounting Documentation",
        url: "https://www.odoo.com/documentation/",
        note: "التعرف على إدارة القيود والفواتير والمطابقات والتقارير المالية داخل نظام Odoo.",
      },
      {
        id: "knowledge-29",
        title: "Egyptian Tax Authority",
        url: "https://www.eta.gov.eg/",
        note: "متابعة التشريعات والتعليمات والخدمات والإقرارات والفواتير والإيصالات الإلكترونية في مصر. يجب الرجوع إلى التعليمات السارية عند تطبيق المعالجة الضريبية.",
      },
      {
        id: "knowledge-30",
        title: "OECD Tax Policy and Administration",
        url: "https://www.oecd.org/en/topics/tax.html",
        note: "مصدر لفهم التطورات الدولية في السياسات والإدارة الضريبية والشفافية والتعاون الضريبي.",
      },
      {
        id: "knowledge-31",
        title: "Harvard Business Review — Finance",
        url: "https://hbr.org/",
        note: "تطوير مهارات القيادة والإدارة واتخاذ القرارات والتواصل مع الإدارة العليا وتحويل التقارير المالية إلى رؤى تدعم الأعمال.",
      },
      {
        id: "knowledge-32",
        title: "Financial Close Management",
        url: "https://www.floqast.com/",
        note: "التعرف على أفضل ممارسات إدارة الإقفال المالي وتوزيع المهام ومتابعة المطابقات وتحسين سرعة ودقة الإقفال.",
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
          title: "Double-Entry Bookkeeping",
          year: 1494,
          url: "",
          note: "نظام القيد المزدوج الذي يقوم على تسجيل كل معاملة مالية في طرف مدين وطرف دائن، مع الحفاظ على توازن الحسابات واكتشاف أخطاء التسجيل.",
        },
        {
          id: "before-2",
          title: "General Ledger Management",
          year: null,
          url: "",
          note: "إدارة دفتر الأستاذ العام وتصنيف الحسابات ومراجعة أرصدتها وحركة القيود لضمان دقة البيانات التي تُبنى عليها القوائم المالية.",
        },
        {
          id: "before-3",
          title: "Chart of Accounts Design",
          year: null,
          url: "",
          note: "تصميم دليل الحسابات وتقسيمه إلى أصول والتزامات وحقوق ملكية وإيرادات ومصروفات، مع إنشاء مستويات تفصيلية تناسب طبيعة الشركة.",
        },
        {
          id: "before-4",
          title: "Accounts Payable Management",
          year: null,
          url: "",
          note: "إدارة حسابات الموردين ومراجعة الفواتير والمستحقات ومواعيد السداد والتأكد من صحة المستندات والموافقات قبل الدفع.",
        },
        {
          id: "before-5",
          title: "Accounts Receivable Management",
          year: null,
          url: "",
          note: "متابعة مستحقات العملاء والفواتير والتحصيلات والأرصدة المتأخرة، ومراجعة أعمار الديون والإجراءات اللازمة لتحسين التحصيل.",
        },
        {
          id: "before-6",
          title: "Bank Reconciliation",
          year: null,
          url: "",
          note: "مطابقة أرصدة وحركات الحسابات البنكية مع السجلات المحاسبية، والتحقيق في الفروق الناتجة عن رسوم أو تحويلات أو معاملات غير مسجلة.",
        },
        {
          id: "before-7",
          title: "Account Reconciliation",
          year: null,
          url: "",
          note: "مطابقة أرصدة الحسابات مع المستندات والسجلات الداعمة، مثل أرصدة العملاء والموردين والمخزون والأصول والضرائب والحسابات الوسيطة.",
        },
        {
          id: "before-8",
          title: "Month-End & Year-End Closing",
          year: null,
          url: "",
          note: "إدارة إجراءات الإقفال الشهري والسنوي، بما يشمل مراجعة القيود والتسويات والمستحقات والمقدمات والإهلاك والمخصصات وإقفال الحسابات.",
        },
        {
          id: "before-9",
          title: "Accrual & Prepaid Expenses Accounting",
          year: null,
          url: "",
          note: "تسجيل المصروفات المستحقة والمصروفات المقدمة في الفترات المحاسبية الصحيحة، لضمان تطبيق أساس الاستحقاق وعدم تشويه نتائج الفترة.",
        },
        {
          id: "before-10",
          title: "Fixed Assets Accounting",
          year: null,
          url: "",
          note: "إدارة سجل الأصول الثابتة ومراجعة الإضافات والاستبعادات والإهلاك والعمر الإنتاجي والقيمة الدفترية للأصول.",
        },
        {
          id: "before-11",
          title: "Inventory Accounting",
          year: null,
          url: "",
          note: "مراجعة تقييم المخزون وتكلفة البضاعة المباعة والتسويات وفروق الجرد، والتأكد من توافق أرصدة المخزون مع السجلات الفعلية.",
        },
        {
          id: "before-12",
          title: "Financial Statement Preparation",
          year: null,
          url: "",
          note: "إعداد ومراجعة قائمة الدخل والميزانية العمومية وقائمة التدفقات النقدية والإيضاحات المتممة وفق المعايير المحاسبية المعمول بها.",
        },
        {
          id: "before-13",
          title: "IFRS & Egyptian Accounting Standards",
          year: 1973,
          url: "",
          note: "فهم المعايير الدولية للتقارير المالية والمعايير المحاسبية المصرية ذات الصلة، وتطبيق متطلبات الاعتراف والقياس والعرض والإفصاح على المعاملات.",
        },
        {
          id: "before-14",
          title: "Revenue Recognition",
          year: null,
          url: "",
          note: "تحديد توقيت وطريقة الاعتراف بالإيرادات وفق طبيعة العقود والالتزامات التي تم الوفاء بها، مع مراجعة الخصومات والمرتجعات والإيرادات المؤجلة.",
        },
        {
          id: "before-15",
          title: "Cost Accounting",
          year: null,
          url: "",
          note: "تحليل تكاليف المنتجات والخدمات والمواد والأجور والمصروفات غير المباشرة، ومراجعة تكلفة الوحدة وهوامش الربحية.",
        },
        {
          id: "before-16",
          title: "Budgeting & Financial Forecasting",
          year: null,
          url: "",
          note: "إعداد الموازنات التقديرية والتوقعات المالية بالتنسيق مع الإدارات، وتقدير الإيرادات والمصروفات والتدفقات النقدية والاحتياجات التمويلية.",
        },
        {
          id: "before-17",
          title: "Variance Analysis",
          year: null,
          url: "",
          note: "مقارنة النتائج الفعلية بالموازنة والتوقعات والفترات السابقة، وتحليل أسباب الانحرافات وتحديد المسؤوليات والإجراءات التصحيحية.",
        },
        {
          id: "before-18",
          title: "Cash Flow Management",
          year: null,
          url: "",
          note: "متابعة التدفقات النقدية الداخلة والخارجة وتوقع الاحتياجات النقدية، والتنسيق بشأن السيولة ومواعيد التحصيل والسداد.",
        },
        {
          id: "before-19",
          title: "Internal Financial Controls",
          year: null,
          url: "",
          note: "وضع وتطبيق ضوابط تقلل أخطاء التلاعب والتسجيل والصرف، مثل فصل المهام وتحديد صلاحيات الاعتماد ومراجعة العمليات الحساسة.",
        },
        {
          id: "before-20",
          title: "Audit Preparation & Coordination",
          year: null,
          url: "",
          note: "تجهيز المستندات والجداول المؤيدة وأرصدة الحسابات للمراجعة الداخلية والخارجية، ومتابعة ملاحظات المراجعين والرد عليها.",
        },
        {
          id: "before-21",
          title: "Tax Compliance & Tax Accounting",
          year: null,
          url: "",
          note: "مراجعة الالتزامات والإقرارات الضريبية ومواعيد التقديم والسداد، والتأكد من صحة المعالجة الضريبية للمعاملات وفق القوانين المحلية.",
        },
        {
          id: "before-22",
          title: "Egyptian Tax & E-Invoicing Compliance",
          year: 2020,
          url: "",
          note: "متابعة متطلبات مصلحة الضرائب المصرية، بما يشمل ضريبة القيمة المضافة والخصم والتحصيل تحت حساب الضريبة والفاتورة والإيصال الإلكتروني بحسب انطباقها على الشركة.",
        },
        {
          id: "before-23",
          title: "Financial Policies & Procedures",
          year: null,
          url: "",
          note: "إعداد وتحديث السياسات والإجراءات المحاسبية، وتحديد خطوات التسجيل والمراجعة والاعتماد وحفظ المستندات والمسؤوليات داخل الفريق.",
        },
        {
          id: "before-24",
          title: "Working Capital Management",
          year: null,
          url: "",
          note: "متابعة رأس المال العامل من خلال إدارة العملاء والموردين والمخزون، وتحليل دورة التحويل النقدي وتأثيرها على السيولة.",
        },
        {
          id: "before-25",
          title: "Financial Ratio Analysis",
          year: null,
          url: "",
          note: "تحليل مؤشرات السيولة والربحية والمديونية والكفاءة التشغيلية، مثل Current Ratio وGross Profit Margin وDebt-to-Equity.",
        },
        {
          id: "before-26",
          title: "Team Management & Review",
          year: null,
          url: "",
          note: "توزيع مهام المحاسبة ومراجعة عمل الفريق وتحديد المسؤوليات ومواعيد التسليم وتدريب المحاسبين وتحسين جودة العمل.",
        },
        {
          id: "before-27",
          title: "Financial Risk Assessment",
          year: null,
          url: "",
          note: "تحديد المخاطر المرتبطة بالأرصدة والمعاملات والضرائب والسيولة والاحتيال والأخطاء المحاسبية، وتقييم تأثيرها وطرق الحد منها.",
        },
        {
          id: "before-28",
          title: "Financial Performance KPIs",
          year: null,
          url: "",
          note: "قياس أداء الإدارة المالية باستخدام مؤشرات مثل Days Sales Outstanding وDays Payable Outstanding وClosing Cycle Time وReconciliation Completion Rate وBudget Variance.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/en-us/microsoft-365/word",
          note: "إعداد السياسات والإجراءات المحاسبية والتقارير والمذكرات الفنية والمراسلات الرسمية.",
        },
        {
          id: "tool-2",
          title: "QuickBooks",
          year: 1983,
          url: "https://quickbooks.intuit.com/",
          note: "إدارة العمليات المحاسبية والفواتير والمصروفات والبنوك والتقارير، خصوصًا في الشركات الصغيرة والمتوسطة.",
        },
        {
          id: "tool-3",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "الأداة الأساسية لتحليل الحسابات وإعداد التسويات والموازنات والتوقعات والتقارير. يحتاج Accounting Manager إلى إتقان Pivot Tables وXLOOKUP وSUMIFS والدوال المالية.",
        },
        {
          id: "tool-4",
          title: "TallyPrime",
          year: 1988,
          url: "https://tallysolutions.com/",
          note: "إدارة الدفاتر والقيود والمخزون والضرائب والتقارير المحاسبية، ويستخدم في عدد من الشركات والأسواق. أُطلق TallyPrime بهذا الاسم في 2020، بينما تعود جذور برنامج Tally إلى أواخر الثمانينيات.",
        },
        {
          id: "tool-5",
          title: "Microsoft SQL Server",
          year: 1989,
          url: "https://www.microsoft.com/en-us/sql-server",
          note: "التعامل مع قواعد البيانات واستخراج وتحليل البيانات المالية والتشغيلية من الأنظمة المؤسسية باستخدام SQL.",
        },
        {
          id: "tool-6",
          title: "Sage Accounting",
          year: 1981,
          url: "https://www.sage.com/",
          note: "إدارة الحسابات والفواتير والمصروفات والتقارير المالية ومتابعة العمليات المحاسبية. تعود جذور شركة Sage إلى 1981، وتختلف تواريخ إطلاق منتجاتها المحاسبية حسب الإصدار.",
        },
        {
          id: "tool-7",
          title: "Adobe Acrobat",
          year: 1993,
          url: "https://www.adobe.com/acrobat.html",
          note: "مراجعة الفواتير والعقود والمستندات المؤيدة وتجميع ملفات المراجعة والتعليقات والتوقيعات.",
        },
        {
          id: "tool-8",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل البيانات المالية والتشغيلية وإنشاء تقارير مرئية تساعد الإدارة على فهم الأداء والاتجاهات.",
        },
        {
          id: "tool-9",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إدارة توقيع واعتماد العقود والمستندات المالية إلكترونيًا وفق سياسات الشركة.",
        },
        {
          id: "tool-10",
          title: "Microsoft SharePoint",
          year: 2001,
          url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
          note: "تنظيم ملفات الإقفال والمستندات المؤيدة والسياسات والإجراءات وإدارة صلاحيات الوصول والمشاركة.",
        },
        {
          id: "tool-11",
          title: "Oracle NetSuite",
          year: 1998,
          url: "https://www.netsuite.com/",
          note: "نظام ERP لإدارة المحاسبة والدفاتر والتقارير المالية والعملاء والموردين والمخزون والعمليات متعددة الفروع.",
        },
        {
          id: "tool-12",
          title: "BlackLine",
          year: 2001,
          url: "https://www.blackline.com/",
          note: "إدارة الإقفال المالي والمطابقات وتسويات الحسابات والرقابة على العمليات المحاسبية وتقليل العمل اليدوي.",
        },
        {
          id: "tool-13",
          title: "Oracle Fusion Cloud Financials",
          year: 2011,
          url: "https://www.oracle.com/erp/financials/",
          note: "إدارة العمليات المالية للمؤسسات، بما يشمل الأستاذ العام والذمم والأصول والإيرادات وإدارة الإقفال والتقارير.",
        },
        {
          id: "tool-14",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "الاتصال بقواعد البيانات واستخراج بيانات المعاملات المحاسبية باستخدام SQL عند الحاجة إلى تحليل بيانات ERP.",
        },
        {
          id: "tool-15",
          title: "Power Query",
          year: 2010,
          url: "https://learn.microsoft.com/en-us/power-query/",
          note: "تنظيف ودمج بيانات الأستاذ العام والعملاء والموردين والبنوك، وأتمتة تجهيز ملفات المطابقة والتقارير الدورية.",
        },
        {
          id: "tool-16",
          title: "Power Pivot",
          year: 2010,
          url: "https://support.microsoft.com/en-us/excel",
          note: "إنشاء نماذج بيانات مالية مترابطة وتحليل مجموعات كبيرة من المعاملات باستخدام العلاقات وDAX.",
        },
        {
          id: "tool-17",
          title: "Xero",
          year: 2006,
          url: "https://www.xero.com/",
          note: "إدارة الحسابات والفواتير والمصروفات والمطابقات البنكية والتقارير المالية للشركات الصغيرة والمتوسطة.",
        },
        {
          id: "tool-18",
          title: "Microsoft Outlook",
          year: 1997,
          url: "https://www.microsoft.com/en-us/microsoft-365/outlook",
          note: "إدارة المراسلات ومتابعة الموافقات وطلبات المستندات ومواعيد الإقفال والتنسيق مع الإدارات والمراجعين.",
        },
        {
          id: "tool-19",
          title: "Workiva",
          year: 2008,
          url: "https://www.workiva.com/",
          note: "تنظيم التقارير المالية والإفصاحات وربط البيانات والمستندات وإدارة عمليات المراجعة والامتثال.",
        },
        {
          id: "tool-20",
          title: "FloQast",
          year: 2013,
          url: "https://www.floqast.com/",
          note: "تنظيم عمليات Month-End Close ومتابعة مهام الفريق والمطابقات والملفات المطلوبة للإقفال.",
        },
        {
          id: "tool-21",
          title: "Trintech Cadency",
          year: 2010,
          url: "https://www.trintech.com/",
          note: "إدارة الإقفال المالي والمطابقات والضوابط وأتمتة العمليات المحاسبية المتكررة.",
        },
        {
          id: "tool-22",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد عروض الأداء المالي ونتائج الإقفال والانحرافات والتوصيات للإدارة العليا.",
        },
        {
          id: "tool-23",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://powerbi.microsoft.com/",
          note: "إنشاء لوحات متابعة للإيرادات والمصروفات والربحية والسيولة والانحرافات ومؤشرات أداء فريق المحاسبة.",
        },
        {
          id: "tool-24",
          title: "Microsoft Dynamics 365 Finance",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/finance",
          note: "إدارة العمليات المالية والميزانيات والحسابات والتقارير والرقابة المالية داخل بيئة ERP متكاملة. سنة 2016 تخص إطلاق علامة Dynamics 365، بينما تعود جذور Dynamics AX إلى فترة أقدم.",
        },
        {
          id: "tool-25",
          title: "Looker Studio",
          year: 2016,
          url: "https://lookerstudio.google.com/",
          note: "إنشاء تقارير ولوحات متابعة مالية من مصادر بيانات متعددة ومشاركة النتائج مع أصحاب المصلحة. أُطلق أصل الخدمة باسم Google Data Studio قبل إعادة تسميتها إلى Looker Studio في 2022.",
        },
        {
          id: "tool-26",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "توزيع مهام الإقفال والمراجعة على أعضاء الفريق وتحديد المسؤوليات والمواعيد ومتابعة التنفيذ.",
        },
        {
          id: "tool-27",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "توثيق إجراءات المحاسبة وسياسات الإقفال وقوائم المراجعة ومتابعة المهام والمشكلات المتكررة.",
        },
        {
          id: "tool-28",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "التنسيق مع فريق المحاسبة والإدارات الأخرى ومتابعة اجتماعات الإقفال والمهام والمشكلات.",
        },
        {
          id: "tool-29",
          title: "Odoo Accounting",
          year: 2005,
          url: "https://www.odoo.com/app/accounting",
          note: "إدارة القيود والفواتير والعملاء والموردين والمطابقات البنكية والتقارير المالية، خاصة في الشركات التي تستخدم Odoo ERP. بدأت المنصة باسم TinyERP قبل إعادة تسميتها.",
        },
        {
          id: "tool-30",
          title: "Egyptian Tax Authority",
          year: 2006,
          url: "https://www.eta.gov.eg/",
          note: "الوصول إلى خدمات الضرائب والفواتير والإيصالات الإلكترونية والإقرارات ومتابعة المتطلبات الضريبية المصرية. تاريخ 2006 يشير إلى إنشاء مصلحة الضرائب المصرية، وليس تاريخ إطلاق كل خدمة إلكترونية.",
        },
        {
          id: "tool-31",
          title: "Wolters Kluwer CCH",
          year: null,
          url: "https://www.wolterskluwer.com/",
          note: "حلول مهنية للضرائب والتقارير والامتثال والمراجعة، وتختلف المنتجات المتاحة وتواريخ إطلاقها حسب الدولة والسوق.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تحليل البيانات المالية وتلخيص التقارير وشرح الانحرافات وصياغة السياسات والإجراءات المحاسبية وتجهيز مسودات التقارير. يجب مراجعة الأرقام والمعالجات المحاسبية وعدم رفع بيانات مالية سرية دون موافقة وسياسة الشركة.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة داخل Excel وWord وOutlook وPowerPoint في تحليل الجداول وتلخيص المراسلات وإعداد التقارير والعروض المالية، وفق الترخيص والصلاحيات المتاحة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل مستندات السياسات والعقود والتقارير المالية الطويلة، واستخراج النقاط المهمة ومقارنة المستندات وتجهيز مسودات المذكرات والتفسيرات المحاسبية.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تلخيص المستندات وتحليل المعلومات وتجهيز التقارير والمراسلات المالية، خصوصًا عند استخدام بيئة Google Workspace.",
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
        title: "Design an Accounting Department Structure",
        note: "صمّم هيكلًا لقسم المحاسبة داخل شركة متوسطة، وحدد الوظائف والمسؤوليات وخطوط الإشراف بين Junior Accountants وGeneral Accountants وSenior Accountants وAP/AR Accountants، مع وضع حدود واضحة للفصل بين التنفيذ والمراجعة والاعتماد.",
      },
      {
        id: "practice-2",
        title: "Develop an Accounting Policies Manual",
        note: "أنشئ دليل سياسات محاسبية يحدد طرق تسجيل الإيرادات والمصروفات والأصول والمخزون والمخصصات والإهلاك والتسويات، مع توضيح المستندات المطلوبة والمسؤوليات وإجراءات المراجعة والاعتماد.",
      },
      {
        id: "practice-3",
        title: "Build a Chart of Accounts Governance Framework",
        note: "راجع دليل الحسابات وصمّم هيكلًا موحدًا للحسابات الرئيسية والفرعية ومراكز التكلفة والفروع، وحدد قواعد إنشاء الحسابات الجديدة ومنع التكرار وضمان اتساق التقارير.",
      },
      {
        id: "practice-4",
        title: "Create a Month-End Closing Calendar",
        note: "أنشئ جدول إقفال شهري يحدد مهام كل محاسب والمستندات المطلوبة والمواعيد النهائية ونقاط المراجعة، بدءًا من إيقاف تسجيل معاملات الفترة وحتى إصدار التقارير المالية.",
      },
      {
        id: "practice-5",
        title: "Establish a Journal Entry Approval Matrix",
        note: "صمّم مصفوفة صلاحيات للقيود اليومية تحدد من ينشئ القيد ومن يراجعه ومن يعتمد التعديلات، مع وضع مستويات اعتماد حسب قيمة المعاملة ونوعها ومخاطرها.",
      },
      {
        id: "practice-6",
        title: "Manage General Ledger Integrity",
        note: "راجع الأستاذ العام وتأكد من صحة أرصدة الحسابات وترحيل القيود ومطابقة الحسابات الفرعية مع الحسابات الرقابية، وحدد آلية لمعالجة الأرصدة غير الطبيعية والقيود المعلقة.",
      },
      {
        id: "practice-7",
        title: "Review the Trial Balance",
        note: "استلم ميزان المراجعة وراجع الحسابات المدينة والدائنة والأرصدة الافتتاحية والحركات خلال الفترة، ثم حلل التغيرات غير المعتادة وحدد القيود التصحيحية المطلوبة قبل إعداد القوائم.",
      },
      {
        id: "practice-8",
        title: "Manage Balance Sheet Reconciliations",
        note: "ضع خطة لمطابقة حسابات الميزانية العمومية، تشمل البنوك والعملاء والموردين والمخزون والأصول والضرائب والمستحقات، وحدد المسؤول عن كل حساب وتاريخ آخر مطابقة والمشكلات المفتوحة.",
      },
      {
        id: "practice-9",
        title: "Supervise Bank Reconciliation",
        note: "راجع المطابقات البنكية التي أعدها الفريق، وافحص الشيكات المعلقة والتحويلات غير المسجلة والعمولات والإيداعات قيد التحصيل، وتأكد من وجود تفسير موثق لكل فرق.",
      },
      {
        id: "practice-10",
        title: "Manage Accounts Payable Controls",
        note: "صمّم دورة رقابية للموردين تبدأ من استلام الفاتورة ومطابقتها بأمر الشراء وإثبات الاستلام، ثم مراجعة الحساب والتأكد من عدم تكرار الفاتورة واعتماد الدفع.",
      },
      {
        id: "practice-11",
        title: "Manage Accounts Receivable and Collections",
        note: "راجع أرصدة العملاء وتقارير أعمار الديون والتحصيلات المتأخرة، وحدد آلية للتصعيد ومتابعة النزاعات وتقييم مخاطر عدم التحصيل بالتنسيق مع المبيعات والتحصيل.",
      },
      {
        id: "practice-12",
        title: "Review Revenue Recognition Policies",
        note: "راجع العقود والمعاملات للتأكد من الاعتراف بالإيرادات في الفترة الصحيحة وفق IFRS 15، وافحص التزامات الأداء والخصومات والمردودات والإيرادات المؤجلة والمستحقة.",
      },
      {
        id: "practice-13",
        title: "Supervise Inventory Accounting",
        note: "راجع طريقة تقييم المخزون وتكلفة الوحدات والبضاعة تحت التشغيل والمخزون التالف وبطيء الحركة، وتأكد من مطابقة أرصدة المخزون الفعلية مع السجلات المحاسبية.",
      },
      {
        id: "practice-14",
        title: "Review Cost of Goods Sold",
        note: "حلل تكلفة المبيعات وتأكد من ارتباطها بالمبيعات المسجلة، وراجع تكلفة المواد والأجور والتكاليف الصناعية والمصاريف المحملة، وحدد أسباب تغير هامش الربح.",
      },
      {
        id: "practice-15",
        title: "Manage Fixed Asset Accounting",
        note: "راجع سجل الأصول الثابتة وسياسات الرسملة والإضافات والاستبعادات والتحويلات بين الأصول، وتأكد من وجود مستندات ملكية واستلام وتحديد العمر الإنتاجي والقيمة المتبقية.",
      },
      {
        id: "practice-16",
        title: "Review Depreciation and Impairment",
        note: "افحص احتساب الإهلاك وتوزيعه على الفترات ومراكز التكلفة، وراجع مؤشرات انخفاض القيمة عند وجودها، وتأكد من اتساق المعالجة مع IAS 16 وIAS 36.",
      },
      {
        id: "practice-17",
        title: "Manage Accruals and Prepayments",
        note: "أنشئ جدولًا للمصروفات المستحقة والمقدمة، وراجع أساس التقدير وفترة الاستفادة وجدول التسوية الدوري، وتأكد من عدم تسجيل المصروف مرتين أو تحميله على فترة غير صحيحة.",
      },
      {
        id: "practice-18",
        title: "Review Provisions and Contingent Liabilities",
        note: "نسّق مع الإدارات القانونية والتشغيلية لتحديد الالتزامات المحتملة، وراجع أدلة الاعتراف بالمخصصات والتقديرات والإفصاحات وفق IAS 37.",
      },
      {
        id: "practice-19",
        title: "Supervise Lease Accounting",
        note: "راجع عقود الإيجار ومددها ومدفوعاتها ومعدلات الخصم والتعديلات، وتأكد من صحة احتساب أصول حق الاستخدام والتزامات الإيجار وفق IFRS 16.",
      },
      {
        id: "practice-20",
        title: "Manage Foreign Currency Revaluation",
        note: "راجع أرصدة العملاء والموردين والبنوك بالعملات الأجنبية، وتحقق من أسعار الصرف المستخدمة وفروق التقييم والترجمة، مع تطبيق IAS 21 حسب طبيعة المعاملة.",
      },
      {
        id: "practice-21",
        title: "Supervise VAT and Tax Reconciliations",
        note: "راجع حسابات ضريبة القيمة المضافة والمدخلات والمخرجات والإقرارات والفواتير الإلكترونية، وطابق البيانات الضريبية مع الدفاتر قبل تقديم الإقرارات.",
      },
      {
        id: "practice-22",
        title: "Review Payroll Accounting",
        note: "راجع ملخص الرواتب والاستقطاعات والمزايا والضرائب والتأمينات والالتزامات المستحقة، وتأكد من مطابقة كشوف الرواتب مع القيود المحاسبية والمبالغ المدفوعة.",
      },
      {
        id: "practice-23",
        title: "Manage Intercompany Reconciliations",
        note: "نسّق مع الشركات التابعة أو الفروع لمطابقة الأرصدة والمعاملات المتبادلة، وحدد فروق التوقيت والعملات والقيود غير المتطابقة، وجهّز البيانات اللازمة للتوحيد.",
      },
      {
        id: "practice-24",
        title: "Prepare Financial Statements",
        note: "أشرف على إعداد قائمة المركز المالي وقائمة الأرباح أو الخسائر والدخل الشامل والتدفقات النقدية والتغيرات في حقوق الملكية، وتأكد من اتساق الأرقام والإفصاحات.",
      },
      {
        id: "practice-25",
        title: "Conduct Financial Variance Analysis",
        note: "قارن النتائج الفعلية بالموازنة والفترات السابقة، وحلل انحرافات الإيرادات والمصروفات والهوامش والسيولة، واطلب تفسيرات موثقة من الإدارات المعنية.",
      },
      {
        id: "practice-26",
        title: "Build a Working Capital Monitoring Report",
        note: "حلل دورة التحويل النقدي وأيام التحصيل والمخزون والسداد، وراقب أثرها على السيولة واحتياجات التمويل، واقترح إجراءات لتحسين إدارة رأس المال العامل.",
      },
      {
        id: "practice-27",
        title: "Design an Internal Control Framework",
        note: "حدد المخاطر في دورات المشتريات والمبيعات والخزينة والأصول والرواتب، وصمّم ضوابط وقائية واكتشافية تشمل الفصل بين المهام والموافقات والتوثيق والمراجعة.",
      },
      {
        id: "practice-28",
        title: "Prepare an External Audit File",
        note: "نظّم مستندات المراجعة الخارجية من ميزان المراجعة وكشوف الحسابات والمطابقات والعقود وجداول الأصول والمخصصات والإيضاحات، وتابع طلبات المراجع حتى إغلاقها.",
      },
      {
        id: "practice-29",
        title: "Lead an Accounting Team Performance Review",
        note: "قيّم أداء أعضاء الفريق من حيث دقة القيود وسرعة الإقفال وجودة المطابقات والالتزام بالمواعيد، وحدد فجوات المهارات وخطة التدريب والتطوير لكل عضو.",
      },
      {
        id: "practice-30",
        title: "Implement an Accounting ERP Workflow",
        note: "حلل دورة العمل المحاسبية داخل ERP وحدد صلاحيات المستخدمين ومسارات الموافقات وربط الحسابات ومراكز التكلفة، واختبر القيود والتقارير قبل اعتماد التعديلات.",
      },
      {
        id: "practice-31",
        title: "Develop a Financial Reporting Dashboard",
        note: "صمّم لوحة متابعة للإدارة تعرض الإيرادات والمصروفات والربحية والسيولة والمديونيات والانحرافات ومؤشرات الإقفال، مع تحديد مصدر كل مؤشر ودورية تحديثه.",
      },
      {
        id: "practice-32",
        title: "Run an End-to-End Month-End Close Simulation",
        note: "نفّذ محاكاة إقفال شهر كامل لشركة افتراضية، بدءًا من استلام العمليات ومراجعة القيود والمطابقات والتسويات وحتى ميزان المراجعة والقوائم والتقرير التنفيذي، مع توزيع المهام ومراجعة جودة المخرجات.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Month-End Closing Is Consistently Delayed",
        note: "حلل أسباب التأخير حسب كل مرحلة ومسؤول، مثل تأخر الفواتير أو المطابقات أو القيود أو الموافقات. أنشئ Closing Calendar واضحًا، وحدد المهام الحرجة والمسؤوليات ومواعيد التصعيد، ثم قِس الالتزام بكل إقفال.",
      },
      {
        id: "troubleshooting-2",
        title: "Trial Balance Does Not Match Supporting Schedules",
        note: "قارن أرصدة الأستاذ العام مع كشوف الحسابات الفرعية، وحدد الحسابات التي تحتوي على قيود يدوية أو ترحيلات غير مكتملة أو أخطاء تصنيف. لا تعتمد القوائم قبل تفسير الفروق وتسويتها.",
      },
      {
        id: "troubleshooting-3",
        title: "Balance Sheet Accounts Have Unexplained Balances",
        note: "اطلب مطابقة تفصيلية لكل حساب، وافصل الأرصدة حسب تاريخ نشأتها وطبيعتها والمستند المؤيد لها. حدد الأرصدة القديمة أو غير المبررة، ثم عالجها وفق مستندات وموافقات معتمدة.",
      },
      {
        id: "troubleshooting-4",
        title: "Bank Reconciliation Contains Long-Outstanding Items",
        note: "حلل الشيكات والتحويلات والإيداعات المعلقة حسب العمر والقيمة، وتحقق من كشف البنك والمستندات الأصلية. حدد ما يحتاج إلى قيد تصحيحي أو إلغاء أو متابعة مع البنك، ولا تستخدم قيودًا مؤقتة لإخفاء الفروق.",
      },
      {
        id: "troubleshooting-5",
        title: "Accounts Receivable Does Not Match the General Ledger",
        note: "قارن كشف أعمار العملاء بإجمالي الحساب الرقابي في الأستاذ العام، وافحص المقبوضات غير المخصصة والإشعارات الدائنة والقيود اليدوية وفروق التوقيت، ثم وثّق التسوية وأسبابها.",
      },
      {
        id: "troubleshooting-6",
        title: "Accounts Payable Contains Duplicate Supplier Invoices",
        note: "افحص رقم الفاتورة والمورد والقيمة والتاريخ وأوامر الشراء، وحدد المعاملات المكررة قبل الدفع. راجع إعدادات منع التكرار وصلاحيات إدخال الفواتير، وضع إجراءً للمراجعة قبل اعتماد المدفوعات.",
      },
      {
        id: "troubleshooting-7",
        title: "Revenue Is Recognized in the Wrong Accounting Period",
        note: "راجع تاريخ تنفيذ التزامات الأداء وشروط العقد ومستندات التسليم والفواتير، وحدد ما إذا كان الاعتراف تم قبل أو بعد الفترة الصحيحة. صحح المعالجة وفق IFRS 15 ووثّق أثرها على النتائج.",
      },
      {
        id: "troubleshooting-8",
        title: "Revenue in the ERP Differs from the Sales Report",
        note: "افحص تعريف الإيرادات في النظامين، والخصومات والمرتجعات والضرائب والإلغاءات وتوقيت الترحيل. أنشئ Bridge يفسر الانتقال من بيانات المبيعات إلى الإيراد المحاسبي بدل افتراض أن الرقمين يجب أن يكونا متطابقين مباشرة.",
      },
      {
        id: "troubleshooting-9",
        title: "Inventory Valuation Is Incorrect",
        note: "راجع طريقة تحديد التكلفة وتكاليف الشراء والتحويل والإنتاج والمخزون التالف وبطيء الحركة، وتحقق من تطبيق الأقل من التكلفة وصافي القيمة القابلة للتحقق وفق IAS 2.",
      },
      {
        id: "troubleshooting-10",
        title: "Cost of Goods Sold Is Higher Than Expected",
        note: "حلل تكلفة الوحدات ومعدلات الهالك وأسعار الشراء وتكاليف الإنتاج وتوزيع المصروفات، وقارن النتائج بالفترات السابقة والموازنة. افصل أثر تغير الكميات عن تغير الأسعار وكفاءة التشغيل.",
      },
      {
        id: "troubleshooting-11",
        title: "Fixed Asset Register Does Not Match the General Ledger",
        note: "طابق الإضافات والاستبعادات والتحويلات والإهلاك المتراكم بين سجل الأصول والأستاذ العام، وافحص الأصول المسجلة مباشرة كمصروفات أو الأصول التي لم يتم استبعادها محاسبيًا.",
      },
      {
        id: "troubleshooting-12",
        title: "Depreciation Expense Is Incorrect",
        note: "راجع تاريخ جاهزية الأصل للاستخدام وتكلفته والعمر الإنتاجي والقيمة المتبقية وطريقة الإهلاك، وتأكد من إعدادات النظام وتوزيع المصروف على مراكز التكلفة.",
      },
      {
        id: "troubleshooting-13",
        title: "Prepaid Expenses Are Not Amortized Correctly",
        note: "راجع عقود التأمين والإيجار والاشتراكات والخدمات المدفوعة مقدمًا، وأعد جدولًا يربط قيمة الدفعة بالفترة المستفيدة. صحح القيود المتأخرة أو المكررة وراجع الأرصدة المتبقية.",
      },
      {
        id: "troubleshooting-14",
        title: "Accrued Expenses Are Missing",
        note: "افحص المصروفات المستحقة التي لم تصل فواتيرها قبل الإقفال، بالتنسيق مع المشتريات والموارد البشرية والتشغيل. استخدم تقديرات مدعومة بأدلة موثوقة، ثم سوّها عند وصول المستندات النهائية.",
      },
      {
        id: "troubleshooting-15",
        title: "VAT Return Does Not Match Accounting Records",
        note: "طابق المبيعات والمشتريات الخاضعة للضريبة مع حسابات ضريبة القيمة المضافة والفواتير الإلكترونية والإشعارات الدائنة، وحدد فروق التوقيت والتصنيف والأخطاء قبل تقديم الإقرار.",
      },
      {
        id: "troubleshooting-16",
        title: "Electronic Tax Invoices Are Rejected",
        note: "افحص بيانات التسجيل والأكواد الضريبية والرقم التعريفي للعميل وتفاصيل الأصناف والقيم والخصومات، ثم راجع سبب الرفض في منظومة الضرائب وصحح البيانات قبل إعادة الإرسال.",
      },
      {
        id: "troubleshooting-17",
        title: "Foreign Currency Balances Are Incorrect",
        note: "تحقق من العملة الوظيفية وأسعار الصرف وتاريخ التقييم وطبيعة البند النقدي أو غير النقدي، وأعد احتساب فروق العملة مع مراجعة القيود السابقة وتطبيق IAS 21.",
      },
      {
        id: "troubleshooting-18",
        title: "Intercompany Balances Do Not Reconcile",
        note: "قارن المعاملات بين الكيانات حسب رقم العملية والتاريخ والعملة، وحدد الفواتير أو التحويلات أو القيود المسجلة في طرف واحد. نسّق لتوحيد المعالجة قبل الإقفال والتجميع.",
      },
      {
        id: "troubleshooting-19",
        title: "Financial Statements Do Not Balance",
        note: "راجع ميزان المراجعة والحسابات المرتبطة بحقوق الملكية والأرباح المحتجزة والقيود الافتتاحية والتعديلات، وتحقق من سلامة خريطة الحسابات والتجميع قبل إعادة إصدار القوائم.",
      },
      {
        id: "troubleshooting-20",
        title: "Cash Flow Statement Does Not Match Cash Movement",
        note: "طابق رصيد النقدية أول وآخر الفترة مع الميزانية العمومية وكشوف البنوك، وافحص تصنيف التدفقات التشغيلية والاستثمارية والتمويلية وتأثير فروق العملة والمعاملات غير النقدية.",
      },
      {
        id: "troubleshooting-21",
        title: "Expenses Are Charged to Incorrect Cost Centers",
        note: "راجع بيانات القيود وقواعد التوزيع وأكواد مراكز التكلفة، وحدد المعاملات التي تم تحميلها على إدارات غير صحيحة. صحح التوزيع مع الحفاظ على أثر المراجعة والموافقات.",
      },
      {
        id: "troubleshooting-22",
        title: "Actual Expenses Exceed the Approved Budget",
        note: "حلل الانحراف حسب البند والإدارة والفترة، وافصل بين انحراف السعر والكمية والتوقيت والمصروفات غير المتكررة. اطلب تفسيرًا من صاحب الميزانية واقترح إجراءات تصحيحية.",
      },
      {
        id: "troubleshooting-23",
        title: "Provision Is Not Supported by Sufficient Evidence",
        note: "راجع الأساس القانوني أو التشغيلي والاحتمالية والتقدير المالي والمستندات المؤيدة، وتعاون مع الإدارات المختصة لتحديد المعالجة المناسبة وفق IAS 37 دون تكوين مخصصات لمجرد التحوط غير المدعوم.",
      },
      {
        id: "troubleshooting-24",
        title: "Lease Liability Does Not Match the Lease Schedule",
        note: "راجع مدة العقد والدفعات ومعدل الخصم والتعديلات والتجديدات والمدفوعات الفعلية، وأعد احتساب الالتزام وأصل حق الاستخدام وفق IFRS 16.",
      },
      {
        id: "troubleshooting-25",
        title: "ERP Account Mapping Produces Incorrect Reports",
        note: "افحص الربط بين الحسابات ومراكز التكلفة والفروع ومجموعات التقارير، واختبر القيود الناتجة عن كل دورة عمل. لا تعدّل إعدادات الإنتاج مباشرة دون اختبار واعتماد وتوثيق.",
      },
      {
        id: "troubleshooting-26",
        title: "Manual Journal Entries Bypass Internal Controls",
        note: "راجع صلاحيات إنشاء واعتماد وترحيل القيود، وحدد القيود التي لم تمر بمسار الموافقات. فعّل الفصل بين المهام وسجلًا لمراجعة القيود اليدوية والاستثنائية.",
      },
      {
        id: "troubleshooting-27",
        title: "External Auditors Keep Requesting Missing Documents",
        note: "أنشئ Audit PBC List موحدة تربط كل طلب بمسؤول وموعد وحالة ومستند، وراجع اكتمال الملفات قبل إرسالها، مع تصعيد الطلبات المتأخرة للإدارة المختصة.",
      },
      {
        id: "troubleshooting-28",
        title: "Accounting Team Repeats the Same Errors",
        note: "حلل الأخطاء المتكررة لمعرفة هل سببها نقص التدريب أم غموض الإجراءات أم ضعف النظام أو ضغط العمل. عالج السبب الجذري، وحدّث الإجراءات، وراقب معدل تكرار الأخطاء بعد التدريب.",
      },
      {
        id: "troubleshooting-29",
        title: "Accounting Team Performance Is Below Expectations",
        note: "قِس الأداء باستخدام مؤشرات مثل دقة القيود وسرعة الإقفال ونسبة المطابقات المكتملة وعدد الأخطاء والمهام المتأخرة. حدد فجوات كل موظف وقدّم تدريبًا وتوجيهًا وخطة تحسين قابلة للقياس.",
      },
      {
        id: "troubleshooting-30",
        title: "Management Challenges the Reported Financial Results",
        note: "ارجع إلى مصادر البيانات والقيود والتسويات والافتراضات المستخدمة، وأعد بناء الأرقام من مستنداتها الأصلية. وضّح الفرق بين النتائج المحاسبية والمؤشرات التشغيلية، وقدّم تفسيرًا موثقًا دون تعديل الأرقام لإرضاء التوقعات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Junior Accountant
     * ----------------------------------------------------- */

    ddays: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Daily Accounting Operations",
          url: "https://www.accountingtools.com/articles/accounting-process",
          note: "يبدأ اليوم بمراجعة سير العمل داخل قسم المحاسبة، ويتابع القيود والفواتير والمقبوضات والمدفوعات التي سجلها أعضاء الفريق. يحدد المعاملات المتأخرة أو غير المكتملة ويوزع المهام حسب الأولوية.",
        },
        {
          id: "junior-day-2",
          title: "Check Journal Entries and Approvals",
          url: "https://www.gao.gov/assets/gao-24-107278.pdf",
          note: "يراجع عينة من القيود اليومية، ويتأكد من صحة الحسابات والفترات والمستندات المؤيدة ومراكز التكلفة. يفحص القيود الاستثنائية أو ذات القيمة الكبيرة ويتأكد من مرورها بمسار الاعتماد المناسب.",
        },
        {
          id: "junior-day-3",
          title: "Monitor Accounts Payable and Payment Schedule",
          url: "https://quickbooks.intuit.com/r/accounts-payable/",
          note: "يتابع الفواتير المستحقة للموردين والمبالغ المتأخرة وجدول المدفوعات، وينسق مع المشتريات والخزينة للتأكد من اكتمال المستندات وتجنب الدفع المكرر أو غير المعتمد.",
        },
        {
          id: "junior-day-4",
          title: "Review Accounts Receivable and Collection Status",
          url: "https://quickbooks.intuit.com/r/accounts-receivable/",
          note: "يفحص تقارير أعمار ديون العملاء والمبالغ المتأخرة والتحصيلات اليومية، ويتابع النزاعات والفواتير غير المحصلة مع فريق المبيعات والتحصيل، ويرفع الحسابات عالية المخاطر.",
        },
        {
          id: "junior-day-5",
          title: "Monitor Bank Reconciliation Progress",
          url: "https://www.accountingcoach.com/bank-reconciliation/explanation",
          note: "يتابع تقدم المطابقات البنكية مع المحاسبين، ويراجع الفروق القديمة والتحويلات غير المعروفة والعمولات البنكية، ويتأكد من توثيق أسباب الفروق وخطط تسويتها.",
        },
        {
          id: "junior-day-6",
          title: "Review General Ledger and Account Balances",
          url: "https://www.accountingcoach.com/general-ledger/explanation",
          note: "يفحص الحسابات ذات الأرصدة غير الطبيعية والحركات الكبيرة وغير المعتادة، ويتابع الحسابات الوسيطة والمعلقة، ويطلب تفسيرًا من المحاسب المسؤول قبل اعتماد التسويات.",
        },
        {
          id: "junior-day-7",
          title: "Coordinate with Procurement and Operations",
          url: "https://www.accountingtools.com/articles/three-way-match",
          note: "يعقد اجتماعات قصيرة مع المشتريات والمخازن والتشغيل لمناقشة الفواتير غير المكتملة والاستلامات غير المفوترة والمخزون والفروق التشغيلية التي تؤثر على التسجيل المحاسبي.",
        },
        {
          id: "junior-day-8",
          title: "Review Inventory and Cost Accounting",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
          note: "يتابع مطابقة المخزون مع السجلات ويبحث في فروق الجرد وتغير تكلفة الوحدات والهالك، ويتأكد من وصول بيانات المخازن والإنتاج اللازمة لتسجيل تكلفة المبيعات.",
        },
        {
          id: "junior-day-9",
          title: "Supervise Fixed Asset Accounting",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
          note: "يتابع إضافات الأصول واستبعاداتها وطلبات الرسملة، ويراجع المستندات وجداول الإهلاك وسجل الأصول مع المحاسب المختص، ويتأكد من اكتمال بيانات الأصل قبل تسجيله.",
        },
        {
          id: "junior-day-10",
          title: "Monitor Tax Compliance Tasks",
          url: "https://invoicing.eta.gov.eg/content/",
          note: "يتابع الفواتير الإلكترونية والإقرارات والمطابقات الضريبية والمستندات المطلوبة، وينسق مع المحاسب الضريبي للتأكد من معالجة الملاحظات قبل المواعيد القانونية.",
        },
        {
          id: "junior-day-11",
          title: "Review Payroll Accounting",
          url: "https://www.accountingcoach.com/payroll-accounting/explanation",
          note: "يتابع إعداد قيود الرواتب ومطابقة كشوف الأجور والاستقطاعات والالتزامات، ويتأكد من وجود موافقات الموارد البشرية والسرية المناسبة للبيانات.",
        },
        {
          id: "junior-day-12",
          title: "Manage Month-End Closing Tasks",
          url: "https://nourabdelwahab.com/en/workflows/month-close",
          note: "يتابع Closing Checklist مع الفريق، ويراجع حالة المطابقات والتسويات والمستحقات والإهلاك والإيرادات، ويصعّد المهام المتأخرة التي قد تؤثر على موعد الإقفال.",
        },
        {
          id: "junior-day-13",
          title: "Review Financial Reports and Variances",
          url: "https://www.accountingcoach.com/financial-statements/explanation",
          note: "يفحص التقارير الأولية ويقارن الإيرادات والمصروفات والربحية بالفترات السابقة والموازنة، ثم يطلب تفسير الانحرافات الكبيرة من المحاسبين والإدارات المعنية.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Management Updates and Team Handover",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "ينهي اليوم بتجميع حالة العمليات والمطابقات والإقفال والمشكلات المفتوحة، ويعد تحديثًا مختصرًا للإدارة المالية، ويحدد أولويات اليوم التالي ومسؤولية كل مهمة.",
        },
      ],
      senior: [
        {
          id: "senior-day-1",
          title: "Set Accounting Department Priorities",
          url: "https://www.accountingtools.com/articles/accounting-department",
          note: "يبدأ اليوم بمراجعة أولويات القسم ومواعيد الإقفال والالتزامات الضريبية والمراجعة الخارجية. يحدد المخاطر التي تتطلب تدخلًا إداريًا، ويوزع الموارد بين العمليات اليومية والمشروعات التحسينية.",
        },
        {
          id: "senior-day-2",
          title: "Lead the Month-End Closing Review",
          url: "https://nourabdelwahab.com/en/workflows/month-close",
          note: "يقود اجتماع الإقفال مع Senior Accountants ومسؤولي الحسابات، ويراجع تقدم المهام الحرجة والمطابقات والتسويات، ويتخذ قرارات بشأن المشكلات التي تهدد موعد إصدار النتائج.",
        },
        {
          id: "senior-day-3",
          title: "Review Significant Accounting Judgments",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
          note: "يراجع المعالجات التي تتطلب حكمًا مهنيًا مثل الاعتراف بالإيرادات والمخصصات وانخفاض قيمة الأصول والالتزامات التعاقدية، ويتأكد من وجود أدلة كافية وتطبيق المعايير ذات الصلة.",
        },
        {
          id: "senior-day-4",
          title: "Oversee Financial Statement Preparation",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
          note: "يراجع مسودات القوائم المالية والإيضاحات، ويتحقق من اتساق الأرقام مع ميزان المراجعة والجداول المساندة، ويفحص التصنيفات والإفصاحات قبل إرسالها للمدير المالي.",
        },
        {
          id: "senior-day-5",
          title: "Analyze Profitability and Financial Performance",
          url: "https://www.accountingcoach.com/financial-statement-analysis/explanation",
          note: "يدرس الإيرادات وتكلفة المبيعات وهوامش الربح والمصروفات التشغيلية، ويحدد أسباب التغير في الأداء ويشرح للإدارة الأثر المالي للعوامل التشغيلية والتجارية.",
        },
        {
          id: "senior-day-6",
          title: "Manage Working Capital and Cash Flow Reviews",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
          note: "يراجع أرصدة العملاء والموردين والمخزون والتدفقات النقدية، ويناقش فرص تحسين التحصيل ودورة المخزون وشروط السداد مع الإدارات المعنية، ويعرض أثرها على السيولة.",
        },
        {
          id: "senior-day-7",
          title: "Meet with Finance and Business Department Heads",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يجتمع مع مسؤولي المبيعات والمشتريات والعمليات والموارد البشرية لمراجعة المشكلات المؤثرة على النتائج، ويتفق معهم على مسؤوليات واضحة لمعالجة الفروق وتحسين جودة البيانات.",
        },
        {
          id: "senior-day-8",
          title: "Review Budget Variances and Forecast Updates",
          url: "https://www.accountingtools.com/articles/budget-to-actual-variance-analysis",
          note: "يفحص الانحرافات بين الفعلي والموازنة والتوقعات، ويختبر الافتراضات المستخدمة في التوقعات المالية، ويتعاون مع FP&A والإدارات لتحديث الأرقام عند تغير ظروف الأعمال.",
        },
        {
          id: "senior-day-9",
          title: "Oversee Tax and Regulatory Compliance",
          url: "https://eta.gov.eg/en/home",
          note: "يراجع جاهزية الإقرارات والمطابقات والالتزامات الضريبية، ويتابع التغييرات التنظيمية مع المختصين، ويتأكد من معالجة الملاحظات وتوثيق الأدلة المطلوبة.",
        },
        {
          id: "senior-day-10",
          title: "Manage External Audit Coordination",
          url: "https://www.gao.gov/assets/gao-24-107278.pdf",
          note: "يعقد اجتماعات مع المراجعين الخارجيين، ويوزع طلبات المعلومات على الفريق، ويراجع الردود والمستندات، ويناقش الملاحظات المحاسبية الجوهرية وخطط إغلاقها مع الإدارة.",
        },
        {
          id: "senior-day-11",
          title: "Evaluate Internal Controls and Accounting Risks",
          url: "https://www.coso.org/guidance-on-ic",
          note: "يفحص فعالية الضوابط المتعلقة بالمشتريات والمبيعات والخزينة والرواتب والأصول، ويحدد نقاط الضعف واحتمالات الاحتيال أو الخطأ، ويضع إجراءات تصحيحية مع المسؤولين.",
        },
        {
          id: "senior-day-12",
          title: "Review ERP and Financial Reporting Improvements",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يتابع تطوير النظام المحاسبي ومسارات الموافقات وربط الحسابات والتقارير، ويختبر التعديلات ذات الأثر المالي قبل تطبيقها، ويتعاون مع فريق تقنية المعلومات لضمان سلامة البيانات.",
        },
        {
          id: "senior-day-13",
          title: "Coach and Develop the Accounting Team",
          url: "https://www.coursera.org/articles/coaching-leadership-style",
          note: "يراجع أداء المحاسبين ويعقد جلسات توجيه فردية، ويحدد الموظفين الذين يحتاجون إلى تطوير في IFRS أو التسويات أو الأنظمة، ويفوض المسؤوليات مع الحفاظ على جودة المراجعة.",
        },
        {
          id: "senior-day-14",
          title: "Resolve Complex Accounting Issues",
          url: "https://www.ifrs.org/issued-standards/",
          note: "يتولى الحالات التي لم يستطع الفريق حسمها، مثل فروق التوحيد أو المعالجات غير المعتادة أو الخلافات حول الاعتراف بالإيرادات، ويجمع الأدلة ويقيّم البدائل ويصعّد المسائل الجوهرية عند الحاجة.",
        },
        {
          id: "senior-day-15",
          title: "Prepare Executive Financial Reporting",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يحوّل نتائج المحاسبة إلى تقرير تنفيذي واضح يشرح الأداء والمخاطر والانحرافات والمشكلات المفتوحة، ويركز على الأثر المالي والقرارات المطلوبة بدل الاكتفاء بعرض الأرقام.",
        },
        {
          id: "senior-day-16",
          title: "Manage Multi-Entity and Consolidation Activities",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
          note: "يتابع إقفال الفروع أو الشركات التابعة ومطابقة الأرصدة المتبادلة، ويراجع القيود الموحدة والاستبعادات وفروق العملات، بالتنسيق مع الفرق المسؤولة عن التجميع المالي.",
        },
        {
          id: "senior-day-17",
          title: "Review Accounting Policies and Process Efficiency",
          url: "https://www.ifrs.org/issued-standards/",
          note: "يفحص السياسات والإجراءات الحالية ويقارنها بالممارسات والمعايير المطلوبة، ويحدد خطوات يمكن أتمتتها أو تبسيطها، ويقيس أثر التحسين على سرعة الإقفال ودقة التقارير.",
        },
        {
          id: "senior-day-18",
          title: "Align Accounting Performance with Finance Leadership",
          url: "https://www.corporatefinanceinstitute.com/resources/management/financial-reporting/",
          note: "يعقد مراجعة دورية مع المدير المالي لمناقشة جودة التقارير والالتزام والرقابة وأداء الفريق والمخاطر والمشروعات التطويرية، ويعرض القرارات المطلوبة وخطة العمل للفترة القادمة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Accounting Research",
          description:
            "استخدام AI للبحث في المعايير المحاسبية واللوائح والسياسات والأنظمة المالية لدعم القرارات المحاسبية.",
          days: [
            {
              id: "accounting-manager-research-1",
              title: "Accounting Standards Research",
              url: "https://www.ifrs.org/issued-standards/",
              note: "يستخدم AI للبحث في معايير IFRS وتلخيص المتطلبات المرتبطة بمعاملة معينة، مثل Revenue Recognition أو Leases أو Inventory. الناتج Accounting Research Brief يوضح المعيار والفقرات ذات الصلة والأسئلة التي تحتاج مراجعة مهنية.",
            },
            {
              id: "accounting-manager-research-2",
              title: "Tax Regulations and Compliance Research",
              url: "https://eta.gov.eg/",
              note: "يبحث في المتطلبات الضريبية والإجراءات الرسمية والتحديثات الصادرة عن مصلحة الضرائب المصرية، ويجهز ملخصًا بالالتزامات والمواعيد والمستندات المطلوبة. يجب الرجوع للمصدر الرسمي والتحقق من سريان النص.",
            },
            {
              id: "accounting-manager-research-3",
              title: "Accounting Policy Benchmarking",
              url: "https://www.ifrs.org/",
              note: "يقارن السياسات المحاسبية الداخلية بالمعايير والممارسات المهنية، ويحدد الموضوعات التي تحتاج إلى تحديث أو توضيح، مثل حدود الرسملة وسياسات الإهلاك والاعتراف بالإيراد.",
            },
            {
              id: "accounting-manager-research-4",
              title: "Internal Control Framework Research",
              url: "https://www.coso.org/guidance-on-ic",
              note: "يبحث في أطر الرقابة الداخلية وإدارة المخاطر، ويقارن الضوابط الحالية المتعلقة بالمشتريات والمدفوعات والتحصيل والرواتب والتسويات بالممارسات المرجعية.",
            },
            {
              id: "accounting-manager-research-5",
              title: "ERP and Accounting Technology Research",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "يدرس إمكانيات الأنظمة المالية والـ ERP في إدارة القيود والموافقات والتسويات والإقفال والتقارير، ويحدد فرص تحسين العمليات دون افتراض أن كل خاصية متاحة في النظام المستخدم.",
            },
            {
              id: "accounting-manager-research-6",
              title: "Audit Requirements and Documentation Research",
              url: "https://www.iaasb.org/",
              note: "يبحث في متطلبات المراجعة والتوثيق والأدلة المحاسبية، ويجهز قائمة بالمستندات والبيانات التي يجب توفيرها للمراجعين الداخليين والخارجيين.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Accounting Analysis",
          description:
            "تحليل البيانات المحاسبية والمالية لاكتشاف الأخطاء والانحرافات والمخاطر وتحسين جودة التقارير.",
          days: [
            {
              id: "accounting-manager-analysis-1",
              title: "General Ledger Anomaly Detection",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحلل بيانات General Ledger لاكتشاف القيود غير المعتادة، مثل المبالغ الكبيرة أو الحسابات غير المتوقعة أو التكرار أو التسجيل في فترات غير مناسبة. الناتج Exception Report يراجعه المحاسب المسؤول.",
            },
            {
              id: "accounting-manager-analysis-2",
              title: "Journal Entry Risk Analysis",
              url: "https://www.gao.gov/assets/gao-24-107278.pdf",
              note: "يحلل القيود حسب المستخدم والتوقيت والحساب والقيمة ونوع المعاملة، ويحدد القيود التي تستحق مراجعة إضافية، مثل القيود اليدوية خارج ساعات العمل أو القيود ذات الأوصاف غير الواضحة.",
            },
            {
              id: "accounting-manager-analysis-3",
              title: "Accounts Payable Analysis",
              url: "https://quickbooks.intuit.com/r/accounts-payable/",
              note: "يحلل فواتير الموردين والمدفوعات وتواريخ الاستحقاق، ويكشف احتمالات الفواتير المكررة وفروق القيم والمدفوعات غير المتوافقة مع شروط المورد.",
            },
            {
              id: "accounting-manager-analysis-4",
              title: "Accounts Receivable and Aging Analysis",
              url: "https://quickbooks.intuit.com/r/accounts-receivable/",
              note: "يحلل Aging Report ويصنف أرصدة العملاء حسب مدة التأخير والقيمة والمخاطر، ويحدد الحسابات التي تحتاج إلى متابعة تحصيل أو تصعيد.",
            },
            {
              id: "accounting-manager-analysis-5",
              title: "Bank Reconciliation Exception Analysis",
              url: "https://www.accountingcoach.com/bank-reconciliation/explanation",
              note: "يقارن بيانات البنك بالدفتر العام ويصنف الفروق إلى توقيتية أو رسوم بنكية أو تحويلات غير معروفة أو تسجيلات مكررة أو أخطاء محتملة، ويجهز Reconciliation Exception Report.",
            },
            {
              id: "accounting-manager-analysis-6",
              title: "Month-End Close Variance Analysis",
              url: "https://nourabdelwahab.com/en/workflows/month-close",
              note: "يقارن أرصدة الحسابات والحركات الشهرية بالفترات السابقة، ويحدد التغيرات الكبيرة وغير المتوقعة التي تحتاج تفسيرًا قبل اعتماد الإقفال.",
            },
            {
              id: "accounting-manager-analysis-7",
              title: "Budget vs Actual Variance Analysis",
              url: "https://www.accountingtools.com/articles/budget-to-actual-variance-analysis",
              note: "يحلل الفروق بين النتائج الفعلية والموازنة حسب الإدارة والحساب ومركز التكلفة، ويفصل بين Price Variance وVolume Variance والتغيرات التشغيلية متى توفرت البيانات اللازمة.",
            },
            {
              id: "accounting-manager-analysis-8",
              title: "Financial Statement Analysis",
              url: "https://www.accountingcoach.com/financial-statement-analysis/explanation",
              note: "يحلل قائمة الدخل والميزانية والتدفقات النقدية باستخدام مؤشرات السيولة والربحية والمديونية والكفاءة، ويجهز تفسيرًا للاتجاهات والتغيرات المهمة.",
            },
            {
              id: "accounting-manager-analysis-9",
              title: "Inventory and Cost Variance Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
              note: "يحلل فروق المخزون وتكلفة المبيعات والهالك والتسويات، ويربط الفروق ببيانات المشتريات والمخازن والإنتاج لتحديد أسبابها المحتملة.",
            },
            {
              id: "accounting-manager-analysis-10",
              title: "Fixed Asset and Depreciation Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
              note: "يراجع سجل الأصول والإضافات والاستبعادات ومعدلات الإهلاك والعمر الإنتاجي، ويكشف الحالات التي تحتاج مراجعة مثل أصل غير مستخدم أو أصل لا يتحرك إهلاكه كما هو متوقع.",
            },
            {
              id: "accounting-manager-analysis-11",
              title: "Cash Flow and Working Capital Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
              note: "يحلل حركة النقدية ودورة التحصيل والسداد والمخزون، ويحدد العوامل التي تضغط على رأس المال العامل والسيولة.",
            },
            {
              id: "accounting-manager-analysis-12",
              title: "Internal Control Exception Analysis",
              url: "https://www.coso.org/guidance-on-ic",
              note: "يحلل سجلات الموافقات والتعديلات والاستثناءات لاكتشاف ضعف الفصل بين المهام أو تجاوز الصلاحيات أو تكرار الاستثناءات، ويجهز Control Exception Register.",
            },
            {
              id: "accounting-manager-analysis-13",
              title: "Accounting Team Productivity Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحلل وقت تنفيذ التسويات والفواتير والمهام ومعدلات الأخطاء والمهام المتأخرة لكل عملية، بهدف اكتشاف اختناقات العمل وتحديد احتياجات التدريب أو إعادة توزيع المهام.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Accounting Production",
          description:
            "استخدام AI لإنتاج التقارير والمذكرات والجداول والقوائم والمستندات التي يحتاجها مدير المحاسبة.",
          days: [
            {
              id: "accounting-manager-production-1",
              title: "Monthly Financial Reporting Package",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يجهز مسودة حزمة التقارير الشهرية التي تشمل Income Statement وBalance Sheet وCash Flow وTrial Balance والتحليلات المساندة، مع مطابقة الأرقام بالمصادر الأصلية.",
            },
            {
              id: "accounting-manager-production-2",
              title: "Month-End Closing Checklist",
              url: "https://nourabdelwahab.com/en/workflows/month-close",
              note: "ينشئ Closing Checklist تتضمن المطابقات والتسويات والمستحقات والإهلاك والإيرادات والمصروفات والاعتمادات، مع مسؤول وموعد وحالة لكل مهمة.",
            },
            {
              id: "accounting-manager-production-3",
              title: "Account Reconciliation Workpapers",
              url: "https://www.accountingcoach.com/bank-reconciliation/explanation",
              note: "يساعد في تجهيز ملفات المطابقة البنكية ومطابقات العملاء والموردين والحسابات الوسيطة، ويعرض الرصيد الدفتري والرصيد المقابل والفروق والتسويات المقترحة.",
            },
            {
              id: "accounting-manager-production-4",
              title: "Journal Entry Review Memorandums",
              url: "https://www.accountingcoach.com/debits-and-credits/explanation",
              note: "يجهز مسودة مذكرة مراجعة للقيد توضح الغرض والمعالجة والحسابات والمبلغ والفترة والمستندات المؤيدة والاعتمادات المطلوبة.",
            },
            {
              id: "accounting-manager-production-5",
              title: "Accounting Policy and Procedure Manuals",
              url: "https://www.ifrs.org/issued-standards/",
              note: "ينظم إجراءات القسم في أدلة عملية تشمل دورة المستندات والقيود والمراجعة والاعتماد والإقفال وحفظ السجلات، ويربط كل إجراء بالسياسة المعتمدة.",
            },
            {
              id: "accounting-manager-production-6",
              title: "Accounts Payable and Receivable Reports",
              url: "https://quickbooks.intuit.com/",
              note: "يجهز تقارير أعمار الديون والموردين والتحصيل والمدفوعات المتوقعة، مع تصنيف المبالغ حسب المدة والقيمة والمسؤول والإجراء المطلوب.",
            },
            {
              id: "accounting-manager-production-7",
              title: "Budget Variance Commentary",
              url: "https://www.accountingtools.com/articles/budget-to-actual-variance-analysis",
              note: "يحول نتائج تحليل الانحرافات إلى تعليقات مالية واضحة تشرح قيمة الانحراف ونسبته وأسبابه المحتملة وتأثيره والتفسير المطلوب من الإدارة المعنية.",
            },
            {
              id: "accounting-manager-production-8",
              title: "Audit Evidence and PBC Schedule",
              url: "https://www.iaasb.org/",
              note: "ينظم قائمة Prepared by Client للمراجعة الخارجية، ويحدد المستندات المطلوبة والحسابات والفترات والمسؤول وحالة التجهيز والمراجعة.",
            },
            {
              id: "accounting-manager-production-9",
              title: "Tax Reconciliation and Filing Support",
              url: "https://invoicing.eta.gov.eg/content/",
              note: "يساعد في تنظيم بيانات المطابقة والفواتير والمستندات المؤيدة للإقرارات الضريبية، ويجهز قوائم الفروق والأسئلة التي تحتاج مراجعة المحاسب الضريبي.",
            },
            {
              id: "accounting-manager-production-10",
              title: "Internal Control Assessment Report",
              url: "https://www.coso.org/guidance-on-ic",
              note: "ينشئ مسودة تقرير يوضح الضوابط الحالية والاستثناءات والفجوات والمخاطر والتوصيات والمسؤول عن الإجراء التصحيحي.",
            },
            {
              id: "accounting-manager-production-11",
              title: "Executive Accounting Performance Report",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يجهز تقريرًا للإدارة العليا يوضح دقة التقارير وسرعة الإقفال والالتزام والمخاطر والانحرافات والمشروعات التحسينية والقرارات المطلوبة.",
            },
            {
              id: "accounting-manager-production-12",
              title: "Accounting Team Performance Reviews",
              url: "https://www.coursera.org/articles/coaching-leadership-style",
              note: "يحول نتائج العمل إلى مراجعات أداء فردية، تشمل جودة التسجيل ودقة المطابقات والالتزام بالمواعيد والقدرة على حل المشكلات واحتياجات التدريب.",
            },
            {
              id: "accounting-manager-production-13",
              title: "Accounting Process Improvement Proposals",
              url: "https://www.atlassian.com/team-playbook",
              note: "يجهز مقترحات لتحسين العمليات المحاسبية، مثل تقليل خطوات الموافقة أو أتمتة المطابقات أو تحسين جودة البيانات، مع توضيح التكلفة والمخاطر والعائد المتوقع.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Accounting Automation",
          description:
            "أتمتة العمليات المحاسبية المتكررة مع الحفاظ على ضوابط المراجعة والفصل بين المهام والاعتماد البشري.",
          days: [
            {
              id: "accounting-manager-automation-1",
              title: "Invoice Data Extraction and Validation",
              url: "https://learn.microsoft.com/en-us/ai-builder/",
              note: "ينشئ Workflow لاستخراج بيانات الفواتير مثل رقم الفاتورة والمورد والتاريخ والقيمة والضريبة، ثم يقارنها ببيانات المورد وأمر الشراء والاستلام، ويرسل الحالات غير المتطابقة للمراجعة.",
            },
            {
              id: "accounting-manager-automation-2",
              title: "Three-Way Matching Automation",
              url: "https://www.accountingtools.com/articles/three-way-match",
              note: "يربط Purchase Order وGoods Receipt وSupplier Invoice، ويكشف اختلاف الكميات أو الأسعار أو بيانات المورد، ويوقف الحالات التي تتجاوز حدود السماح المعتمدة.",
            },
            {
              id: "accounting-manager-automation-3",
              title: "Accounts Payable Approval Workflow",
              url: "https://n8n.io/",
              note: "يوجه فواتير الموردين إلى مسار الاعتماد حسب القيمة والإدارة ومركز التكلفة، ويرسل تذكيرات للمعتمدين ويتتبع الفواتير المعلقة.",
            },
            {
              id: "accounting-manager-automation-4",
              title: "Accounts Receivable Collection Reminders",
              url: "https://quickbooks.intuit.com/r/accounts-receivable/",
              note: "ينشئ تنبيهات للفواتير المستحقة والمتأخرة، ويجهز مسودات رسائل التحصيل حسب عمر الدين وحالة العميل، مع مراعاة النزاعات والاتفاقات القائمة.",
            },
            {
              id: "accounting-manager-automation-5",
              title: "Bank Reconciliation Automation",
              url: "https://www.blackline.com/",
              note: "يربط كشوف البنك ببيانات الحسابات ويطابق المعاملات باستخدام المراجع والمبالغ والتواريخ، ويحول المعاملات غير المتطابقة إلى قائمة استثناءات للمراجعة.",
            },
            {
              id: "accounting-manager-automation-6",
              title: "Journal Entry Preparation Workflow",
              url: "https://n8n.io/",
              note: "يجهز مسودات قيود متكررة مثل المصروفات المستحقة والمقدمات والإهلاك من جداول ومصادر معتمدة، ويطبق قواعد تحقق قبل إرسال القيد للمراجعة والاعتماد.",
            },
            {
              id: "accounting-manager-automation-7",
              title: "Month-End Close Task Automation",
              url: "https://www.blackline.com/",
              note: "ينشئ مهام الإقفال تلقائيًا ويوزعها على المسؤولين ويتابع المواعيد والاعتمادات والمطابقات، ويرسل تنبيهات عند وجود مهام تهدد موعد الإقفال.",
            },
            {
              id: "accounting-manager-automation-8",
              title: "Duplicate Transaction Detection",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يفحص سجلات الفواتير والمدفوعات والقيود لاكتشاف المعاملات المتشابهة أو المكررة، باستخدام رقم المستند والمورد والقيمة والتاريخ وبيانات أخرى.",
            },
            {
              id: "accounting-manager-automation-9",
              title: "Tax Invoice Reconciliation Workflow",
              url: "https://invoicing.eta.gov.eg/content/",
              note: "يجمع بيانات الفواتير الإلكترونية مع السجلات المحاسبية، ويحدد الفواتير غير المسجلة أو اختلافات القيم والضرائب أو البيانات الناقصة للمراجعة.",
            },
            {
              id: "accounting-manager-automation-10",
              title: "Fixed Asset Depreciation Schedule Automation",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "يحدث جداول الأصول والإهلاك وفق بيانات الأصل والسياسة المعتمدة، ويجهز قائمة بالأصول الجديدة والمستبعدة والحالات التي تحتاج مراجعة.",
            },
            {
              id: "accounting-manager-automation-11",
              title: "Financial Reporting Distribution",
              url: "https://www.microsoft.com/en-us/power-platform",
              note: "يوزع التقارير المالية المعتمدة على أصحاب الصلاحية حسب جدول محدد، مع التحكم في الوصول وحماية الملفات المالية الحساسة.",
            },
            {
              id: "accounting-manager-automation-12",
              title: "Audit Request Tracking",
              url: "https://www.atlassian.com/software/jira",
              note: "يستقبل طلبات المراجعين ويوزعها على أعضاء الفريق، ويتابع حالة المستندات والردود والملاحظات حتى الإغلاق.",
            },
            {
              id: "accounting-manager-automation-13",
              title: "Accounting Exception Escalation",
              url: "https://n8n.io/",
              note: "يرسل تنبيهًا عند اكتشاف قيد غير معتاد أو فرق جوهري أو تجاوز صلاحية أو تأخر في مهمة حرجة، ويوجه الحالة إلى المسؤول وفق مصفوفة التصعيد.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building for Accounting Management",
          description:
            "بناء أدوات داخلية لمراقبة العمليات المحاسبية والإقفال والمخاطر والتقارير وأداء الفريق.",
          days: [
            {
              id: "accounting-manager-app-1",
              title: "Accounting Management Command Center",
              url: "https://lovable.dev/",
              note: "يبني Dashboard تعرض حالة القيود والفواتير والمطابقات والإقفال والضرائب والمراجعة، مع مؤشرات المهام المتأخرة والمشكلات الحرجة.",
            },
            {
              id: "accounting-manager-app-2",
              title: "Month-End Close Management App",
              url: "https://retool.com/",
              note: "ينشئ تطبيقًا لإدارة Closing Checklist، وتوزيع المهام والمسؤوليات والمواعيد والاعتمادات، ومتابعة نسبة الإنجاز والمشكلات المفتوحة.",
            },
            {
              id: "accounting-manager-app-3",
              title: "General Ledger Anomaly Detector",
              url: "https://lovable.dev/",
              note: "يبني أداة تستورد بيانات GL وتكشف القيود ذات القيم أو التواريخ أو الحسابات غير المعتادة، مع إظهار سبب التنبيه ورابط المعاملة للمراجعة.",
            },
            {
              id: "accounting-manager-app-4",
              title: "Bank Reconciliation Workspace",
              url: "https://retool.com/",
              note: "ينشئ واجهة لمقارنة كشف البنك بالدفتر العام، وتصنيف المعاملات المتطابقة والفروق والتحويلات غير المعروفة وحالة التسوية.",
            },
            {
              id: "accounting-manager-app-5",
              title: "Accounts Payable and Receivable Monitor",
              url: "https://lovable.dev/",
              note: "يبني لوحة تجمع أرصدة العملاء والموردين وأعمار الديون ومواعيد الاستحقاق والمبالغ المتنازع عليها، وتعرض أولويات التحصيل والسداد.",
            },
            {
              id: "accounting-manager-app-6",
              title: "Budget vs Actual Analyzer",
              url: "https://bolt.new/",
              note: "ينشئ تطبيقًا يستورد بيانات الموازنة والفعلي ويحسب الانحرافات حسب الحساب والإدارة ومركز التكلفة، ويتيح إضافة تعليقات المسؤولين على الفروق.",
            },
            {
              id: "accounting-manager-app-7",
              title: "Financial Statement Analysis Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform",
              note: "يبني لوحة تعرض اتجاهات الإيرادات والمصروفات والربحية والسيولة والمديونية، مع مقارنة شهرية وسنوية وإظهار مصدر كل مؤشر.",
            },
            {
              id: "accounting-manager-app-8",
              title: "Internal Control and Risk Register",
              url: "https://retool.com/",
              note: "ينشئ تطبيقًا لتسجيل المخاطر والضوابط والاستثناءات والملاحظات والإجراءات التصحيحية والمسؤولين ومواعيد الإغلاق.",
            },
            {
              id: "accounting-manager-app-9",
              title: "Audit PBC Tracker",
              url: "https://lovable.dev/",
              note: "يبني أداة لمتابعة طلبات المراجعة والمستندات المطلوبة والفترة والحساب والمسؤول وحالة المراجعة، مع تنبيهات للطلبات المتأخرة.",
            },
            {
              id: "accounting-manager-app-10",
              title: "Accounting Team Workload Dashboard",
              url: "https://retool.com/",
              note: "ينشئ لوحة تعرض حجم المهام لكل محاسب ومواعيدها والأخطاء وإعادة العمل والمهام المتأخرة، لمساعدة المدير في توزيع الأحمال وتحديد احتياجات التدريب.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Accounting Manager Copilot",
          description:
            "مساعد ذكي لمدير المحاسبة يجمع بيانات العمليات ويحلل الاستثناءات ويتابع الإقفال ويجهز التقارير ويساعد في إدارة الفريق.",
          days: [
            {
              id: "accounting-manager-agent-single-1",
              title: "Daily Accounting Operations Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يبدأ اليوم بتجميع حالة القيود والفواتير والمطابقات والمدفوعات والمهام المتأخرة، ويجهز Daily Accounting Brief بأهم الأولويات.",
            },
            {
              id: "accounting-manager-agent-single-2",
              title: "Journal Entry Review Assistant",
              url: "https://www.datarails.com/",
              note: "يفحص بيانات القيود والمستندات المتاحة ويشير إلى الحسابات أو القيم أو الأوصاف غير المعتادة، ويجهز قائمة قيود تستحق المراجعة.",
            },
            {
              id: "accounting-manager-agent-single-3",
              title: "Reconciliation Assistant",
              url: "https://www.blackline.com/",
              note: "يساعد في مطابقة الأرصدة والمعاملات وتصنيف الفروق وتجهيز Reconciliation Summary يوضح الفروق القديمة والحالات التي تحتاج تسوية.",
            },
            {
              id: "accounting-manager-agent-single-4",
              title: "Month-End Close Copilot",
              url: "https://www.blackline.com/",
              note: "يتابع مهام الإقفال والمسؤوليات والاعتمادات والمواعيد، ويحدد المهام الحرجة التي قد تؤخر إصدار النتائج.",
            },
            {
              id: "accounting-manager-agent-single-5",
              title: "Financial Analysis Assistant",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحلل القوائم المالية والانحرافات والاتجاهات، ويجهز تفسيرًا أوليًا للأرقام مع فصل الحقائق عن الأسباب المحتملة التي تحتاج تأكيدًا.",
            },
            {
              id: "accounting-manager-agent-single-6",
              title: "Tax Compliance Assistant",
              url: "https://eta.gov.eg/",
              note: "يجمع بيانات الالتزامات والمواعيد والمستندات الضريبية، ويحدد الفروق والنواقص ويجهز قائمة بالمراجعات المطلوبة من المختص الضريبي.",
            },
            {
              id: "accounting-manager-agent-single-7",
              title: "Audit Preparation Assistant",
              url: "https://www.iaasb.org/",
              note: "ينظم طلبات المراجعة والمستندات المؤيدة والردود والملاحظات، ويجهز Audit Readiness Summary يوضح البنود المكتملة والمعلقة.",
            },
            {
              id: "accounting-manager-agent-single-8",
              title: "Internal Control Monitoring Assistant",
              url: "https://www.coso.org/guidance-on-ic",
              note: "يراجع سجلات الاستثناءات والموافقات والتعديلات، ويشير إلى أنماط المخاطر المحتملة ويجهز Control Monitoring Report.",
            },
            {
              id: "accounting-manager-agent-single-9",
              title: "Accounting Team Performance Assistant",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يتابع مؤشرات أداء الفريق وسرعة إنجاز المهام وجودة المطابقات ومواعيد التسليم، ويقترح أولويات التدريب وتوزيع العمل.",
            },
            {
              id: "accounting-manager-agent-single-10",
              title: "Accounting Executive Reporting Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
              note: "يحول النتائج المحاسبية إلى تقرير تنفيذي يوضح الأداء والمخاطر والانحرافات والقرارات المطلوبة، مع الإشارة إلى مصادر الأرقام.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Accounting Management System",
          description:
            "فريق من الوكلاء المتخصصين يتعاون في مراقبة دورة المحاسبة والإقفال والتقارير والضرائب والرقابة والمراجعة.",
          agents: {
            generalLedgerAgent: {
              title: "General Ledger Monitoring Agent",
              description:
                "مسؤول عن مراقبة دفتر الأستاذ والقيود والأرصدة والاستثناءات المحاسبية.",
              days: [
                {
                  id: "accounting-manager-agent-gl-1",
                  title: "Analyze General Ledger Transactions",
                  url: "https://www.accountingcoach.com/general-ledger/explanation",
                  note: "يفحص حركات الحسابات والأرصدة والتغيرات غير المعتادة ويجهز GL Exception Report.",
                },
                {
                  id: "accounting-manager-agent-gl-2",
                  title: "Identify Unusual Journal Entries",
                  url: "https://www.gao.gov/assets/gao-24-107278.pdf",
                  note: "يحدد القيود التي تستحق مراجعة إضافية وفق قواعد المخاطر والتوقيت والقيمة والمستخدم والحساب، دون اعتبار التنبيه إثباتًا لوجود خطأ أو احتيال.",
                },
                {
                  id: "accounting-manager-agent-gl-3",
                  title: "Monitor Suspense and Clearing Accounts",
                  url: "https://www.accountingcoach.com/general-ledger/explanation",
                  note: "يراقب الحسابات الوسيطة والمعلقة ويحدد الأرصدة القديمة والحركات غير المسواة والمسؤول عن المتابعة.",
                },
              ],
            },

            accountsPayableAgent: {
              title: "Accounts Payable Agent",
              description:
                "مسؤول عن مراقبة فواتير الموردين والمدفوعات والاستحقاقات.",
              days: [
                {
                  id: "accounting-manager-agent-ap-1",
                  title: "Extract and Validate Supplier Invoices",
                  url: "https://learn.microsoft.com/en-us/ai-builder/",
                  note: "يستخرج بيانات الفواتير ويقارنها ببيانات المورد وأمر الشراء والاستلام، ويحدد النواقص والاختلافات.",
                },
                {
                  id: "accounting-manager-agent-ap-2",
                  title: "Detect Duplicate Supplier Invoices",
                  url: "https://quickbooks.intuit.com/r/accounts-payable/",
                  note: "يفحص أرقام الفواتير والموردين والقيم والتواريخ لاكتشاف الفواتير المتكررة أو المتشابهة.",
                },
                {
                  id: "accounting-manager-agent-ap-3",
                  title: "Monitor Payment Due Dates",
                  url: "https://n8n.io/",
                  note: "يراقب تواريخ الاستحقاق وشروط الدفع والفواتير المعتمدة، ويجهز Payment Due Report دون تنفيذ التحويلات المالية.",
                },
              ],
            },

            accountsReceivableAgent: {
              title: "Accounts Receivable Agent",
              description:
                "مسؤول عن مراقبة أرصدة العملاء والتحصيل ومخاطر التأخير.",
              days: [
                {
                  id: "accounting-manager-agent-ar-1",
                  title: "Analyze Customer Aging",
                  url: "https://quickbooks.intuit.com/r/accounts-receivable/",
                  note: "يصنف أرصدة العملاء حسب فترات التأخير والقيمة ومعدل التحصيل، ويحدد الحسابات ذات الأولوية.",
                },
                {
                  id: "accounting-manager-agent-ar-2",
                  title: "Identify Collection Risks",
                  url: "https://www.datarails.com/",
                  note: "يحلل تاريخ السداد والنزاعات والرصيد المستحق لتحديد العملاء الذين قد يؤثر تأخرهم على التدفقات النقدية.",
                },
                {
                  id: "accounting-manager-agent-ar-3",
                  title: "Prepare Collection Follow-up",
                  url: "https://zapier.com/",
                  note: "يجهز مسودات متابعة التحصيل والتذكيرات حسب حالة العميل والاتفاقات القائمة، ويحول النزاعات إلى المسؤول المختص.",
                },
              ],
            },

            reconciliationAgent: {
              title: "Account Reconciliation Agent",
              description:
                "مسؤول عن متابعة المطابقات البنكية ومطابقات الحسابات وتحليل الفروق.",
              days: [
                {
                  id: "accounting-manager-agent-reconciliation-1",
                  title: "Match Bank and Ledger Transactions",
                  url: "https://www.blackline.com/",
                  note: "يطابق المعاملات بين كشوف البنك والدفتر العام باستخدام المبلغ والتاريخ والمرجع والوصف.",
                },
                {
                  id: "accounting-manager-agent-reconciliation-2",
                  title: "Classify Reconciliation Differences",
                  url: "https://www.accountingcoach.com/bank-reconciliation/explanation",
                  note: "يصنف الفروق إلى توقيتية ورسوم بنكية وتحويلات غير معروفة وأخطاء تسجيل، ويحدد المستندات المطلوبة للتسوية.",
                },
                {
                  id: "accounting-manager-agent-reconciliation-3",
                  title: "Track Unresolved Reconciliation Items",
                  url: "https://www.blackline.com/",
                  note: "يتابع الفروق القديمة والمبالغ غير المسواة والمسؤول عنها وموعد إغلاقها، ويصعّد الحالات المتأخرة.",
                },
              ],
            },

            inventoryCostAgent: {
              title: "Inventory and Cost Accounting Agent",
              description:
                "مسؤول عن تحليل المخزون والتكاليف وفروق الجرد وتكلفة المبيعات.",
              days: [
                {
                  id: "accounting-manager-agent-inventory-1",
                  title: "Analyze Inventory Reconciliation",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
                  note: "يقارن أرصدة المخزون بالسجلات المحاسبية ويحدد فروق الجرد والحركات غير المفسرة.",
                },
                {
                  id: "accounting-manager-agent-inventory-2",
                  title: "Review Cost of Goods Sold Variances",
                  url: "https://www.accountingtools.com/",
                  note: "يحلل تغير تكلفة المبيعات وتكلفة الوحدات والهالك ومكونات التكلفة، ويربط الفروق ببيانات التشغيل والمشتريات.",
                },
                {
                  id: "accounting-manager-agent-inventory-3",
                  title: "Monitor Inventory Valuation Issues",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
                  note: "يرصد الحالات التي قد تؤثر على تقييم المخزون مثل التلف أو التقادم أو انخفاض صافي القيمة القابلة للتحقق، ويجهزها للمراجعة.",
                },
              ],
            },

            fixedAssetAgent: {
              title: "Fixed Asset Accounting Agent",
              description:
                "مسؤول عن متابعة سجل الأصول والإهلاك والإضافات والاستبعادات.",
              days: [
                {
                  id: "accounting-manager-agent-fixed-assets-1",
                  title: "Monitor Fixed Asset Register",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
                  note: "يراجع بيانات الأصول ومواقعها وتواريخ الإضافة والتكلفة والقيمة الدفترية، ويكشف السجلات الناقصة أو غير المتسقة.",
                },
                {
                  id: "accounting-manager-agent-fixed-assets-2",
                  title: "Review Depreciation Schedules",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
                  note: "يقارن جداول الإهلاك بالسياسات والبيانات المعتمدة، ويحدد الفروق التي تحتاج مراجعة.",
                },
                {
                  id: "accounting-manager-agent-fixed-assets-3",
                  title: "Identify Asset Register Exceptions",
                  url: "https://www.accountingcoach.com/",
                  note: "يرصد الأصول التي تحتاج إلى تحقق من الاستخدام أو الموقع أو الاستبعاد أو انخفاض القيمة، ويجهز قائمة متابعة.",
                },
              ],
            },

            taxComplianceAgent: {
              title: "Tax Compliance Agent",
              description:
                "مسؤول عن تنظيم البيانات والمستندات الضريبية ومتابعة المطابقات والمواعيد.",
              days: [
                {
                  id: "accounting-manager-agent-tax-1",
                  title: "Monitor Tax Filing Calendar",
                  url: "https://eta.gov.eg/",
                  note: "يتابع المواعيد الضريبية والالتزامات والمستندات المطلوبة، وينشئ Tax Compliance Calendar.",
                },
                {
                  id: "accounting-manager-agent-tax-2",
                  title: "Reconcile Tax and Accounting Records",
                  url: "https://invoicing.eta.gov.eg/content/",
                  note: "يقارن بيانات الفواتير الإلكترونية والسجلات المحاسبية والبيانات الضريبية، ويحدد الاختلافات التي تحتاج تفسيرًا.",
                },
                {
                  id: "accounting-manager-agent-tax-3",
                  title: "Prepare Tax Exception Report",
                  url: "https://eta.gov.eg/",
                  note: "يجمع الفواتير غير المتطابقة والبيانات الناقصة والملاحظات الضريبية في تقرير للمراجعة من المحاسب الضريبي.",
                },
              ],
            },

            financialReportingAgent: {
              title: "Financial Reporting Agent",
              description: "مسؤول عن تجهيز وتحليل التقارير والقوائم المالية.",
              days: [
                {
                  id: "accounting-manager-agent-reporting-1",
                  title: "Prepare Financial Statement Drafts",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
                  note: "يجهز مسودات القوائم المالية من ميزان المراجعة والجداول المساندة، مع إظهار الحسابات التي تحتاج تصنيفًا أو إفصاحًا.",
                },
                {
                  id: "accounting-manager-agent-reporting-2",
                  title: "Analyze Financial Performance",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يحلل الإيرادات والمصروفات والربحية والسيولة والاتجاهات، ويجهز Management Commentary مدعومًا بالأرقام.",
                },
                {
                  id: "accounting-manager-agent-reporting-3",
                  title: "Generate Executive Financial Brief",
                  url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
                  note: "يختصر النتائج والمخاطر والانحرافات والقرارات المطلوبة في تقرير تنفيذي واضح مع الإشارة إلى مصادر الأرقام.",
                },
              ],
            },

            closeManagementAgent: {
              title: "Month-End Close Management Agent",
              description:
                "مسؤول عن متابعة مهام الإقفال الشهري والسنوي والاعتمادات.",
              days: [
                {
                  id: "accounting-manager-agent-close-1",
                  title: "Monitor Closing Checklist",
                  url: "https://www.blackline.com/",
                  note: "يتابع حالة كل مهمة في خطة الإقفال والموعد والمسؤول والاعتماد المطلوب.",
                },
                {
                  id: "accounting-manager-agent-close-2",
                  title: "Identify Closing Bottlenecks",
                  url: "https://nourabdelwahab.com/en/workflows/month-close",
                  note: "يحدد المهام المتأخرة والاعتماديات التي تمنع إتمام الإقفال، ويقترح ترتيب الأولويات.",
                },
                {
                  id: "accounting-manager-agent-close-3",
                  title: "Prepare Close Completion Report",
                  url: "https://www.blackline.com/",
                  note: "يجهز تقريرًا بحالة الإقفال والمطابقات المفتوحة والتسويات والمخاطر والبنود التي تحتاج قرار المدير.",
                },
              ],
            },

            internalControlAgent: {
              title: "Internal Control and Risk Agent",
              description:
                "مسؤول عن مراقبة الضوابط الداخلية والاستثناءات والمخاطر المحاسبية.",
              days: [
                {
                  id: "accounting-manager-agent-controls-1",
                  title: "Monitor Approval and Segregation of Duties",
                  url: "https://www.coso.org/guidance-on-ic",
                  note: "يفحص سجلات المستخدمين والصلاحيات ومسارات الموافقة لاكتشاف التعارضات المحتملة في الفصل بين المهام.",
                },
                {
                  id: "accounting-manager-agent-controls-2",
                  title: "Detect Control Exceptions",
                  url: "https://www.gao.gov/assets/gao-24-107278.pdf",
                  note: "يرصد المعاملات التي تجاوزت القواعد أو تمت دون المستندات أو الموافقات المطلوبة، ويجهز Control Exception Register.",
                },
                {
                  id: "accounting-manager-agent-controls-3",
                  title: "Track Corrective Actions",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يتابع الإجراءات التصحيحية والمسؤولين والمواعيد والأدلة المطلوبة حتى إغلاق الملاحظة.",
                },
              ],
            },

            auditSupportAgent: {
              title: "Audit Support Agent",
              description:
                "مسؤول عن تجهيز مستندات المراجعة ومتابعة طلبات المراجعين والملاحظات.",
              days: [
                {
                  id: "accounting-manager-agent-audit-1",
                  title: "Organize Audit PBC Requests",
                  url: "https://www.iaasb.org/",
                  note: "يصنف طلبات المراجعين حسب الحساب والفترة والمستند والمسؤول، ويجهز PBC Tracker.",
                },
                {
                  id: "accounting-manager-agent-audit-2",
                  title: "Retrieve Supporting Evidence",
                  url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
                  note: "يبحث داخل المستندات المصرح بها عن الفواتير والعقود والمطابقات والقيود المؤيدة، ويربط كل مستند بطلب المراجعة المناسب.",
                },
                {
                  id: "accounting-manager-agent-audit-3",
                  title: "Track Audit Findings",
                  url: "https://www.atlassian.com/software/jira",
                  note: "ينظم ملاحظات المراجعة ودرجة أهميتها والرد والإجراء التصحيحي والمسؤول وتاريخ الإغلاق.",
                },
              ],
            },

            accountingTeamAgent: {
              title: "Accounting Team Performance Agent",
              description:
                "مسؤول عن تحليل عبء العمل وجودة الأداء والتدريب داخل قسم المحاسبة.",
              days: [
                {
                  id: "accounting-manager-agent-team-1",
                  title: "Analyze Accounting Workload",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يحلل حجم المعاملات والمهام والمواعيد لكل عضو في الفريق، ويكشف الاختناقات وعدم توازن توزيع العمل.",
                },
                {
                  id: "accounting-manager-agent-team-2",
                  title: "Monitor Accounting Quality Metrics",
                  url: "https://www.microsoft.com/en-us/power-platform",
                  note: "يتابع معدلات الأخطاء وإعادة العمل والتأخير وجودة المطابقات، ويحدد العمليات التي تحتاج تدريبًا أو تحسينًا.",
                },
                {
                  id: "accounting-manager-agent-team-3",
                  title: "Generate Individual Development Plans",
                  url: "https://www.coursera.org/articles/coaching-leadership-style",
                  note: "يقترح خطط تطوير فردية بناءً على المهارات والمهام الفعلية، مثل IFRS والتسويات والإقفال والأنظمة والتقارير.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Accounting Management Orchestrator",
              description:
                "ينسق بين الوكلاء المتخصصين ويربط نتائج العمليات المحاسبية في دورة رقابية واحدة.",
              days: [
                {
                  id: "accounting-manager-agent-orchestrator-1",
                  title: "Coordinate Daily Accounting Monitoring",
                  url: "https://n8n.io/",
                  note: "يجمع تحديثات GL وAP وAR والمطابقات والضرائب والإقفال، ويجهز قائمة يومية بالاستثناءات والمهام الحرجة.",
                },
                {
                  id: "accounting-manager-agent-orchestrator-2",
                  title: "Manage Financial Close Workflow",
                  url: "https://n8n.io/",
                  note: "ينظم تسلسل مهام الإقفال والاعتماديات بين الفرق، ويتأكد من وصول نتائج المطابقات والتسويات قبل إعداد التقارير.",
                },
                {
                  id: "accounting-manager-agent-orchestrator-3",
                  title: "Escalate Material Accounting Issues",
                  url: "https://www.atlassian.com/software/jira",
                  note: "يصعّد الفروق الجوهرية ومخاطر الامتثال والمشكلات غير المحسومة إلى مدير المحاسبة أو المدير المالي وفق حدود الأهمية والصلاحيات.",
                },
                {
                  id: "accounting-manager-agent-orchestrator-4",
                  title: "Generate Accounting Management Brief",
                  url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
                  note: "يجمع نتائج الوكلاء في تقرير موحد يوضح حالة العمليات والأداء والإقفال والمخاطر والمراجعة والقرارات المطلوبة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Accounting Manager
     * ----------------------------------------------------- */

    skills: [
      "Accounting Management",
      "Financial Accounting",
      "Advanced Financial Reporting",
      "IFRS Standards",
      "International Accounting Standards (IAS)",
      "Accounting Policies and Procedures",
      "Accounting Operations Management",
      "General Ledger Management",
      "Chart of Accounts Management",
      "Journal Entry Review and Approval",
      "Trial Balance Review",
      "Financial Statement Preparation and Review",
      "Balance Sheet Reconciliation",
      "Bank Reconciliation",
      "Accounts Payable Management",
      "Accounts Receivable Management",
      "Accounts Aging Analysis",
      "Revenue Recognition (IFRS 15)",
      "Revenue Reconciliation",
      "Inventory Accounting (IAS 2)",
      "Inventory Valuation",
      "Cost of Goods Sold Analysis",
      "Cost Accounting Fundamentals",
      "Fixed Asset Accounting (IAS 16)",
      "Depreciation Management",
      "Asset Impairment (IAS 36)",
      "Prepaid Expenses Management",
      "Accrued Expenses Management",
      "Provisions and Contingent Liabilities (IAS 37)",
      "Lease Accounting (IFRS 16)",
      "Foreign Currency Accounting (IAS 21)",
      "Financial Instruments (IFRS 9)",
      "Income Tax Accounting (IAS 12)",
      "Deferred Tax Accounting",
      "VAT Accounting and Reconciliation",
      "Tax Compliance Management",
      "Electronic Invoicing Compliance",
      "Payroll Accounting Review",
      "Intercompany Reconciliation",
      "Financial Consolidation",
      "Month-End Closing Management",
      "Year-End Closing Management",
      "Financial Close Process Optimization",
      "Financial Variance Analysis",
      "Budget Monitoring",
      "Financial Forecasting",
      "Management Reporting",
      "Cash Flow Analysis",
      "Working Capital Management",
      "Profitability Analysis",
      "Financial Performance Analysis",
      "Financial Risk Assessment",
      "Internal Controls Management",
      "Accounting Governance",
      "Segregation of Duties",
      "Internal Audit Coordination",
      "External Audit Management",
      "Audit Documentation",
      "Regulatory Compliance",
      "Accounting Quality Assurance",
      "Financial Data Accuracy",
      "Accounting Process Improvement",
      "Accounting Automation",
      "ERP Implementation and Management",
      "Financial Systems Management",
      "Accounting Workflow Design",
      "Financial Reporting Controls",
      "Accounting Team Leadership",
      "Accounting Staff Supervision",
      "Team Performance Management",
      "Staff Training and Development",
      "Delegation and Workload Management",
      "Recruitment and Team Development",
      "Problem Solving",
      "Root Cause Analysis",
      "Critical Thinking",
      "Professional Judgment",
      "Analytical Thinking",
      "Attention to Detail",
      "Decision Making",
      "Time Management",
      "Prioritization",
      "Cross-Functional Collaboration",
      "Stakeholder Management",
      "Executive Communication",
      "Financial Presentation Skills",
      "Policy Documentation",
      "Process Documentation",
      "Microsoft Excel",
      "Advanced Excel Functions",
      "Pivot Tables",
      "Power Query",
      "Power Pivot",
      "DAX Fundamentals",
      "Microsoft Power BI",
      "Tableau",
      "Looker Studio",
      "SQL Fundamentals",
      "Microsoft Dynamics 365 Finance",
      "SAP S/4HANA Finance",
      "Oracle NetSuite",
      "Oracle Fusion Cloud Financials",
      "Odoo Accounting",
      "QuickBooks",
      "Xero",
      "Sage Accounting",
      "BlackLine",
      "FloQast",
      "Workiva",
      "Microsoft Word",
      "Microsoft PowerPoint",
      "Microsoft Teams",
      "SharePoint",
      "Financial Confidentiality",
      "Ethical Accounting Practices",
      "Professional Skepticism",
      "Continuous Improvement",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Accounting Manager باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المحاسبة والمالية / إدارة المحاسبة",
      level: "المستوى الوظيفي",
      title: "Accounting Manager",
      arabicTitle: "مدير المحاسبة",
      intro:
        "مسؤول عن قيادة قسم المحاسبة وضمان دقة السجلات والتقارير المالية، وإدارة الإقفال والتسويات والالتزامات المحاسبية والضريبية، وتطوير السياسات والرقابة الداخلية وقيادة فريق المحاسبين.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "ملخص الدور",
      roleSummaryText:
        "يقود Accounting Manager العمليات المحاسبية اليومية ويشرف على الفريق المسؤول عن الأستاذ العام والحسابات الدائنة والمدينة والأصول والمخزون والتسويات والإقفالات. يراجع جودة القيود والأرصدة والقوائم المالية، ويضمن الالتزام بالمعايير والسياسات واللوائح الضريبية. كما يطوّر إجراءات الرقابة الداخلية، ويتعاون مع المدير المالي والمراجعين والإدارات الأخرى لتقديم معلومات مالية دقيقة وفي الوقت المناسب تدعم القرارات الإدارية.",
      focus: "المسؤوليات الأساسية",
      focusItems: [
        "إدارة فريق المحاسبة وتوزيع المسؤوليات ومراجعة جودة العمل.",
        "الإشراف على القيود والأستاذ العام وميزان المراجعة والتسويات.",
        "إدارة الإقفال الشهري والسنوي وإعداد ومراجعة القوائم المالية.",
        "ضمان تطبيق المعايير المحاسبية والسياسات والالتزامات الضريبية.",
        "متابعة الرقابة الداخلية والمراجعة والتدقيق والامتثال.",
        "تحليل الأداء المالي والانحرافات وتحسين كفاءة العمليات المحاسبية.",
        "إدارة أنظمة ERP والتقارير المالية وتطوير إجراءات العمل.",
      ],
      organize: "الفرق بين الأدوار المحاسبية",
      organizeText:
        "Accounting Manager يقود قسم المحاسبة ويشرف على العمليات والفريق والسياسات وجودة التقارير. Senior Accountant يتولى مراجعة المعالجات والتسويات المعقدة وقد يوجّه المحاسبين الأقل خبرة، لكنه لا يدير القسم بالضرورة. General Accountant ينفذ نطاقًا أوسع من العمليات المحاسبية اليومية والإقفالات. Financial Controller يمتلك عادة نطاقًا أوسع من الرقابة المالية والتقارير والحوكمة وإدارة المخاطر، وقد يشرف على Accounting Manager. أما Finance Manager فيركز على الإدارة المالية والتخطيط والتحليل والتمويل إلى جانب مسؤوليات مالية أخرى. تختلف حدود هذه المسميات وصلاحياتها من شركة إلى أخرى.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "استكشف القنوات والمجتمعات والمراجع المتخصصة لتطوير مهارات إدارة المحاسبة والتقارير والرقابة المالية.",
      emptySource: "لا توجد مصادر متاحة حاليًا في هذا القسم.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة Accounting Manager",
      dayIntro:
        "تعرّف على طبيعة المهام اليومية والمسؤوليات حسب مستوى الخبرة، من متابعة العمليات والإقفال إلى قيادة القسم وتحسين الأداء المالي.",
      junior: "مستوى أقل خبرة",
      senior: "مستوى خبير",
      noDaysJunior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام متاحة لهذا المستوى حاليًا.",
      dayNumber: "اليوم",
      profileNote:
        "يتطلب الدور خبرة محاسبية قوية وقدرة على مراجعة المعالجات وإدارة فريق العمل والإقفال والرقابة الداخلية. تختلف الصلاحيات حسب حجم الشركة؛ فالمسمى لا يعني تلقائيًا أن صاحبه هو المدير المالي أو صاحب الاعتماد النهائي لكل المعاملات.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك ومتابعة تعلمك وفق إمكانات المنصة.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Accounting & Finance / Accounting Management",
      level: "Career Level",
      title: "Accounting Manager",
      arabicTitle: "Accounting Manager",
      intro:
        "Leads the accounting department and ensures accurate financial records and reporting, effective closing and reconciliation processes, accounting and tax compliance, strong internal controls, and effective team management.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Summary",
      roleSummaryText:
        "The Accounting Manager leads day-to-day accounting operations and supervises the team responsible for the general ledger, accounts payable and receivable, fixed assets, inventory, reconciliations, and financial closing. The role reviews journal entries, account balances, and financial statements while ensuring compliance with accounting standards, internal policies, and tax regulations. The Accounting Manager also strengthens internal controls, improves accounting processes, and collaborates with the Finance Director, auditors, and other departments to deliver accurate and timely financial information that supports business decisions.",
      focus: "Core Responsibilities",
      focusItems: [
        "Lead the accounting team, allocate responsibilities, and review work quality.",
        "Oversee journal entries, general ledger, trial balance, and reconciliations.",
        "Manage month-end and year-end closing and financial statement preparation.",
        "Ensure compliance with accounting standards, policies, and tax obligations.",
        "Monitor internal controls, audits, and regulatory compliance.",
        "Analyze financial performance and variances and improve accounting efficiency.",
        "Manage ERP workflows, financial reporting, and accounting process improvements.",
      ],
      organize: "Understanding Related Accounting Roles",
      organizeText:
        "The Accounting Manager leads the accounting department and oversees its operations, team, policies, and reporting quality. A Senior Accountant handles complex accounting reviews and reconciliations and may guide junior staff, but does not necessarily manage the entire department. A General Accountant performs a broader range of day-to-day accounting operations and closing activities. A Financial Controller typically has a wider remit covering financial control, reporting, governance, and risk management, and may supervise the Accounting Manager. A Finance Manager focuses more broadly on financial management, planning, analysis, and funding alongside other finance responsibilities. Actual responsibilities and authority vary between organizations.",
      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore professional channels, communities, and references to strengthen accounting management, reporting, and financial control skills.",
      emptySource: "No sources are currently available in this section.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of an Accounting Manager",
      dayIntro:
        "Explore the daily responsibilities at different experience levels, from supervising accounting operations and closing activities to leading the department and improving financial performance.",
      junior: "Developing Level",
      senior: "Experienced Level",
      noDaysJunior: "No tasks are currently available for this level.",
      noDaysSenior: "No tasks are currently available for this level.",
      dayNumber: "Day",
      profileNote:
        "The role requires strong accounting expertise and the ability to review accounting treatments, manage a team, oversee closing, and maintain internal controls. Authority varies by company size and structure; the title does not automatically make the role equivalent to Finance Director or the final approver of every transaction.",
      tabList: "Role Sections",
      savingNote:
        "Your learning progress is tracked according to the platform's available features.",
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
      "[Accounting Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "07-accounting-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Accounting Manager] Failed to register profile.");
    return;
  }

  console.info("[Accounting Manager] Profile registered successfully.");
})();
