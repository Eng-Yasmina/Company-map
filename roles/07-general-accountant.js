(() => {
  "use strict";

  /* =========================================================
   * 1. General Accountant DATA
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
          note: "شرح مبسط ومرئي للمحاسبة المالية والقيود اليومية ودفتر الأستاذ والتسويات والقوائم المالية، مع أمثلة عملية مناسبة للمحاسب العام.",
        },
        {
          id: "youtube-2",
          title: "Edspira",
          url: "https://www.youtube.com/@Edspira",
          note: "دروس أكاديمية في Financial Accounting وManagerial Accounting وCost Accounting وFinancial Statements، مع تطبيقات ومسائل محاسبية.",
        },
        {
          id: "youtube-3",
          title: "Farhat Lectures",
          url: "https://www.youtube.com/@FarhatLectures",
          note: "شرح موضوعات المحاسبة المالية والمتوسطة والمتقدمة، مثل Adjusting Entries وInventory وDepreciation وCash Flow Statements.",
        },
        {
          id: "youtube-4",
          title: "OpenTuition",
          url: "https://www.youtube.com/@OpenTuition",
          note: "محاضرات تعليمية في المحاسبة والمالية ومبادئ IFRS ومواد ACCA، تساعد المحاسب العام على تطوير فهمه للمعايير والتقارير.",
        },
        {
          id: "youtube-5",
          title: "AccountingCoach",
          url: "https://www.youtube.com/@AccountingCoach",
          note: "محتوى تعليمي يشرح المفاهيم المحاسبية والمصطلحات والعمليات الأساسية، مع أمثلة على المعالجة المحاسبية.",
        },
        {
          id: "youtube-6",
          title: "The Finance Storyteller",
          url: "https://www.youtube.com/@TheFinanceStoryteller",
          note: "شرح موضوعات المحاسبة والمالية وتحليل القوائم والمؤشرات المالية بطريقة عملية تربط الأرقام بقرارات الأعمال.",
        },
        {
          id: "youtube-7",
          title: "Microsoft Excel",
          url: "https://www.youtube.com/@Microsoft",
          note: "تعلم استخدام Excel في تنظيم البيانات المالية وإعداد التقارير والجداول والتحليلات التي يحتاجها المحاسب العام.",
        },
        {
          id: "youtube-8",
          title: "SAP",
          url: "https://www.youtube.com/@SAP",
          note: "محتوى تعريفي وتطبيقي حول أنظمة ERP والعمليات المالية والمحاسبية داخل المؤسسات التي تستخدم SAP.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "ACCA",
          url: "https://www.facebook.com/ACCA.Official",
          note: "متابعة محتوى المحاسبة المهنية والتحديثات التعليمية والموضوعات المتعلقة بالمعايير والتقارير المالية.",
        },
        {
          id: "facebook-2",
          title: "AICPA & CIMA",
          url: "https://www.facebook.com/AICPA",
          note: "محتوى مهني في المحاسبة والإدارة المالية والحوكمة والتقارير ودور المحاسب داخل المؤسسات.",
        },
        {
          id: "facebook-3",
          title: "IFRS Foundation",
          url: "https://www.facebook.com/IFRSFoundation",
          note: "متابعة أخبار وتحديثات المعايير الدولية لإعداد التقارير المالية والمستجدات المتعلقة بتطبيق IFRS.",
        },
        {
          id: "facebook-4",
          title: "Microsoft Excel",
          url: "https://www.facebook.com/MicrosoftExcel",
          note: "أفكار وشروحات تساعد في تحسين استخدام Excel لتنظيم السجلات والحسابات والتقارير.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "ACCA",
          url: "https://www.instagram.com/acca/",
          note: "محتوى مهني وتعليمي حول المحاسبة والمالية والتطوير المهني والشهادات المحاسبية.",
        },
        {
          id: "instagram-2",
          title: "AICPA & CIMA",
          url: "https://www.instagram.com/aicpa_cima/",
          note: "محتوى حول مهنة المحاسبة والإدارة المالية والتطورات المهنية والمهارات المطلوبة في المؤسسات.",
        },
        {
          id: "instagram-3",
          title: "IFRS Foundation",
          url: "https://www.instagram.com/ifrsfoundation/",
          note: "متابعة مستجدات IFRS والتوعية بالمعايير الدولية للتقارير المالية.",
        },
        {
          id: "instagram-4",
          title: "Microsoft Excel",
          url: "https://www.instagram.com/microsoft/",
          note: "أفكار ومحتوى عن أدوات Microsoft، بما فيها Excel المستخدم في التحليل وإعداد التقارير المالية.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "ACCA",
          url: "https://www.tiktok.com/@acca",
          note: "محتوى قصير حول المحاسبة والتطوير المهني والمهارات المطلوبة للعمل في المجال المالي.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "محتوى عن أدوات Microsoft والإنتاجية، ويمكن الاستفادة منه في اكتشاف استخدامات Excel وبيئة العمل الرقمية.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "AccountingWEB Community",
          url: "https://www.accountingweb.co.uk/",
          note: "مجتمع مهني يناقش الممارسات المحاسبية والضرائب والتقارير المالية والتحديات اليومية التي تواجه المحاسبين.",
        },
        {
          id: "community-2",
          title: "ACCA Community",
          url: "https://www.accaglobal.com/",
          note: "مصادر ومجتمع مهني يساعدان في متابعة الممارسات المحاسبية والتطورات المهنية والتعلم المستمر.",
        },
        {
          id: "community-3",
          title: "AICPA & CIMA",
          url: "https://www.aicpa-cima.com/",
          note: "منصة مهنية للمحاسبين والمتخصصين في المالية، تضم محتوى حول المعايير والممارسات والتقارير والإدارة المالية.",
        },
        {
          id: "community-4",
          title: "IFRS Community",
          url: "https://www.ifrs.org/",
          note: "المصدر الرسمي لمتابعة المعايير الدولية للتقارير المالية والمواد التوضيحية والتحديثات المتعلقة بها.",
        },
        {
          id: "community-5",
          title: "Accounting Stack Exchange",
          url: "https://accounting.stackexchange.com/",
          note: "مجتمع أسئلة وإجابات يناقش مسائل محاسبية محددة، مثل القيود والتسويات والتصنيف والمعالجة المحاسبية.",
        },
        {
          id: "community-6",
          title: "r/Accounting",
          url: "https://www.reddit.com/r/Accounting/",
          note: "مجتمع يناقش تجارب العمل المحاسبي والمهارات والأنظمة والوظائف والتحديات اليومية في مهنة المحاسبة.",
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
        note: "المصدر الرسمي للمعايير الدولية لإعداد التقارير المالية، ويحتاج المحاسب العام إلى فهم المعايير المرتبطة بالإيرادات والمخزون والأصول والإيجارات والمخصصات والعرض والإفصاح.",
      },
      {
        id: "knowledge-2",
        title: "IAS 1 – Presentation of Financial Statements",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
        note: "فهم متطلبات عرض القوائم المالية وتصنيف الأصول والالتزامات والإيرادات والمصروفات والإفصاحات المطلوبة.",
      },
      {
        id: "knowledge-3",
        title: "IAS 2 – Inventories",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
        note: "تعلم المعالجة المحاسبية للمخزون وتحديد التكلفة وصافي القيمة القابلة للتحقق ومعالجة تكلفة البضاعة المباعة.",
      },
      {
        id: "knowledge-4",
        title: "IAS 16 – Property, Plant and Equipment",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
        note: "فهم الاعتراف بالأصول الثابتة وقياس تكلفتها والإهلاك والاستبعادات وإعادة التقييم وفق متطلبات المعيار.",
      },
      {
        id: "knowledge-5",
        title: "IFRS 15 – Revenue from Contracts with Customers",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
        note: "دراسة الاعتراف بالإيرادات وتحديد التزامات الأداء وتوقيت تسجيل الإيراد وقيمته في العقود مع العملاء.",
      },
      {
        id: "knowledge-6",
        title:
          "IAS 37 – Provisions, Contingent Liabilities and Contingent Assets",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/",
        note: "فهم المخصصات والالتزامات المحتملة والأصول المحتملة، وشروط الاعتراف بها والإفصاح عنها.",
      },
      {
        id: "knowledge-7",
        title: "IAS 7 – Statement of Cash Flows",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
        note: "تعلم إعداد قائمة التدفقات النقدية وتصنيف التدفقات إلى أنشطة تشغيلية واستثمارية وتمويلية.",
      },
      {
        id: "knowledge-8",
        title: "IAS 12 – Income Taxes",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/",
        note: "التعرف على المعالجة المحاسبية لضرائب الدخل والضرائب الحالية والمؤجلة والفروق المؤقتة.",
      },
      {
        id: "knowledge-9",
        title: "IAS 21 – The Effects of Changes in Foreign Exchange Rates",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/",
        note: "فهم المعالجة المحاسبية للمعاملات بالعملات الأجنبية وأسعار الصرف والفروقات الناتجة عن تحويل العملات.",
      },
      {
        id: "knowledge-10",
        title: "IFRS 16 – Leases",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/",
        note: "دراسة المعالجة المحاسبية لعقود الإيجار والاعتراف بأصول حق الاستخدام والتزامات الإيجار.",
      },
      {
        id: "knowledge-11",
        title: "ACCA Financial Accounting (FA)",
        url: "https://www.accaglobal.com/",
        note: "مرجع تعليمي لفهم أساسيات المحاسبة المالية وتسجيل المعاملات وإعداد ميزان المراجعة والقوائم المالية.",
      },
      {
        id: "knowledge-12",
        title: "ACCA Financial Reporting (FR)",
        url: "https://www.accaglobal.com/",
        note: "تطوير القدرة على تطبيق المعايير المحاسبية وإعداد وتحليل القوائم المالية والتعامل مع المعاملات الأكثر تعقيدًا.",
      },
      {
        id: "knowledge-13",
        title: "AccountingCoach",
        url: "https://www.accountingcoach.com/",
        note: "مكتبة تعليمية تشرح دورة المحاسبة والقيود ودفتر الأستاذ والتسويات البنكية والمخزون والأصول الثابتة والتقارير المالية.",
      },
      {
        id: "knowledge-14",
        title: "OpenStax – Principles of Accounting",
        url: "https://openstax.org/subjects/business",
        note: "كتب تعليمية مفتوحة لتطوير المعرفة بالمحاسبة المالية والمحاسبة الإدارية وتحليل المعاملات وإعداد التقارير.",
      },
      {
        id: "knowledge-15",
        title: "Corporate Finance Institute – Accounting",
        url: "https://corporatefinanceinstitute.com/resources/accounting/",
        note: "مقالات ودروس حول المحاسبة والقوائم المالية والتسويات والتحليل المالي والمفاهيم التي يحتاجها المحاسب في بيئة الأعمال.",
      },
      {
        id: "knowledge-16",
        title: "Microsoft Excel Training",
        url: "https://support.microsoft.com/en-us/excel",
        note: "تعلم Excel واستخدام الدوال والجداول المحورية والتحقق من البيانات والتنسيق الشرطي وتحليل السجلات وإعداد التقارير المحاسبية.",
      },
      {
        id: "knowledge-17",
        title: "Microsoft Power Query Documentation",
        url: "https://learn.microsoft.com/en-us/power-query/",
        note: "تعلم استيراد البيانات وتنظيفها وتحويلها ودمج ملفات المعاملات المالية لتقليل العمل اليدوي وتحسين جودة التقارير.",
      },
      {
        id: "knowledge-18",
        title: "SAP Learning – Financial Accounting",
        url: "https://learning.sap.com/",
        note: "مصادر تعلم لفهم العمليات المالية داخل أنظمة SAP، مثل General Ledger وAccounts Payable وAccounts Receivable وAsset Accounting.",
      },
      {
        id: "knowledge-19",
        title: "Oracle NetSuite Documentation",
        url: "https://docs.oracle.com/en/cloud/saas/netsuite/",
        note: "التعرف على عمليات المحاسبة وإدارة الحسابات والفواتير والمصروفات والتسويات والتقارير داخل نظام ERP.",
      },
      {
        id: "knowledge-20",
        title: "Odoo Accounting Documentation",
        url: "https://www.odoo.com/documentation/",
        note: "تعلم استخدام نظام Odoo في إدارة القيود والفواتير والمدفوعات والمطابقات البنكية والضرائب والتقارير المالية.",
      },
      {
        id: "knowledge-21",
        title: "QuickBooks Online Tutorials",
        url: "https://quickbooks.intuit.com/learn-support/",
        note: "مصادر تعليمية حول إدارة الحسابات والفواتير والمصروفات والموردين والعملاء والتسويات والتقارير في QuickBooks.",
      },
      {
        id: "knowledge-22",
        title: "Xero Central – Accounting Guides",
        url: "https://central.xero.com/",
        note: "مركز مساعدة وتعلم لفهم العمليات المحاسبية اليومية وإدارة الفواتير والمطابقات البنكية والتقارير باستخدام Xero.",
      },
      {
        id: "knowledge-23",
        title: "Egyptian Tax Authority",
        url: "https://www.eta.gov.eg/",
        note: "المصدر الرسمي في مصر لمتابعة التشريعات والإجراءات الضريبية وخدمات الفاتورة والإيصال الإلكتروني وضريبة القيمة المضافة.",
      },
      {
        id: "knowledge-24",
        title: "Egyptian Tax E-Invoice Portal",
        url: "https://www.eta.gov.eg/",
        note: "التعرف على منظومة الفاتورة الإلكترونية المصرية ومتطلبات التسجيل والإصدار والتحقق من المستندات الضريبية وفق التعليمات الرسمية.",
      },
      {
        id: "knowledge-25",
        title: "Egyptian Tax Legislation and VAT Guidance",
        url: "https://www.eta.gov.eg/",
        note: "مراجعة القوانين والقرارات والتعليمات الضريبية المصرية السارية، مع فهم المعالجة المحلية لضريبة القيمة المضافة والالتزامات المرتبطة بها.",
      },
      {
        id: "knowledge-26",
        title: "AICPA & CIMA – Accounting and Finance Resources",
        url: "https://www.aicpa-cima.com/resources",
        note: "مواد مهنية حول المحاسبة والإدارة المالية والرقابة الداخلية والتقارير والتحول الرقمي في الوظائف المالية.",
      },
      {
        id: "knowledge-27",
        title: "COSO Internal Control Framework",
        url: "https://www.coso.org/",
        note: "فهم مبادئ الرقابة الداخلية وإدارة المخاطر والضوابط التي تساعد على حماية الأصول ورفع موثوقية البيانات المالية.",
      },
      {
        id: "knowledge-28",
        title: "IIA – Internal Audit Resources",
        url: "https://www.theiia.org/",
        note: "التعرف على مبادئ المراجعة الداخلية والحوكمة وإدارة المخاطر وفصل المهام وأهمية الأدلة والمستندات في العمليات المالية.",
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
          note: "نظام القيد المزدوج الذي يقوم على تسجيل كل معاملة مالية في طرف مدين وطرف دائن، وهو الأساس الذي تُبنى عليه الدفاتر المحاسبية الحديثة.",
        },
        {
          id: "before-2",
          title: "Chart of Accounts (COA)",
          year: null,
          url: "",
          note: "إنشاء دليل حسابات منظم يصنف الأصول والالتزامات وحقوق الملكية والإيرادات والمصروفات، مع ترميز الحسابات لتسهيل التسجيل والتقارير.",
        },
        {
          id: "before-3",
          title: "Journal Entries",
          year: null,
          url: "",
          note: "إعداد قيود اليومية لتسجيل المعاملات المالية، مثل المبيعات والمشتريات والمصروفات والرواتب والإهلاك والمخصصات.",
        },
        {
          id: "before-4",
          title: "General Ledger (GL)",
          year: null,
          url: "",
          note: "ترحيل القيود إلى دفتر الأستاذ العام ومراجعة حركة وأرصدة الحسابات والتأكد من صحة التصنيف المحاسبي.",
        },
        {
          id: "before-5",
          title: "Trial Balance",
          year: null,
          url: "",
          note: "إعداد ميزان المراجعة للتأكد من تساوي إجمالي الأرصدة المدينة والدائنة، واكتشاف الأخطاء قبل إعداد القوائم المالية.",
        },
        {
          id: "before-6",
          title: "Accounts Payable (AP)",
          year: null,
          url: "",
          note: "إدارة حسابات الموردين ومراجعة فواتير المشتريات والاستحقاقات والمدفوعات ومطابقة الفواتير بأوامر الشراء والاستلام.",
        },
        {
          id: "before-7",
          title: "Accounts Receivable (AR)",
          year: null,
          url: "",
          note: "إدارة حسابات العملاء وتسجيل المبيعات والتحصيلات ومتابعة الأرصدة المستحقة والمتأخرة ومراجعة أعمار الديون.",
        },
        {
          id: "before-8",
          title: "Bank Reconciliation",
          year: null,
          url: "",
          note: "مطابقة كشف حساب البنك مع السجلات المحاسبية وتحديد الفروق الناتجة عن الشيكات المعلقة أو الرسوم أو التحويلات غير المسجلة.",
        },
        {
          id: "before-9",
          title: "Customer & Supplier Reconciliation",
          year: null,
          url: "",
          note: "مطابقة أرصدة العملاء والموردين مع كشوف حساباتهم، والتحقق من الفواتير والمدفوعات والإشعارات الدائنة والمدينة.",
        },
        {
          id: "before-10",
          title: "Petty Cash Management",
          year: null,
          url: "",
          note: "إدارة العهدة النقدية ومراجعة المصروفات اليومية والمستندات المؤيدة، وتسوية العهدة وإعادة تغذيتها وفق سياسة الشركة.",
        },
        {
          id: "before-11",
          title: "Accounts Receivable Aging",
          year: null,
          url: "",
          note: "تصنيف مديونيات العملاء حسب فترات التأخير، مثل Current و30 و60 و90 Days، لتحديد الديون المتأخرة ومتابعة التحصيل.",
        },
        {
          id: "before-12",
          title: "Accounts Payable Aging",
          year: null,
          url: "",
          note: "تحليل مستحقات الموردين حسب مواعيد الاستحقاق لمتابعة الالتزامات وتنظيم المدفوعات وتجنب التأخير.",
        },
        {
          id: "before-13",
          title: "Inventory Accounting",
          year: null,
          url: "",
          note: "تسجيل حركة المخزون ومراجعة الوارد والمنصرف والرصيد وتكلفة البضاعة المباعة، مع مطابقة الأرصدة الدفترية بالجرد الفعلي.",
        },
        {
          id: "before-14",
          title: "Cost of Goods Sold (COGS)",
          year: null,
          url: "",
          note: "حساب تكلفة البضاعة المباعة وربطها بالمبيعات والمخزون لتحديد مجمل الربح ومراجعة تأثير تكلفة المنتجات على النتائج.",
        },
        {
          id: "before-15",
          title: "Fixed Asset Accounting",
          year: null,
          url: "",
          note: "تسجيل الأصول الثابتة ومتابعة الإضافات والاستبعادات والإهلاك ومراجعة العمر الإنتاجي والقيمة الدفترية للأصول.",
        },
        {
          id: "before-16",
          title: "Accruals & Prepayments",
          year: null,
          url: "",
          note: "تسجيل المصروفات والإيرادات المستحقة والمصروفات المقدمة والإيرادات المقدمة لضمان تحميل كل فترة مالية بما يخصها.",
        },
        {
          id: "before-17",
          title: "Depreciation & Amortization",
          year: null,
          url: "",
          note: "حساب الإهلاك للأصول الملموسة والإطفاء للأصول غير الملموسة وفق السياسات والمعايير المحاسبية المعتمدة.",
        },
        {
          id: "before-18",
          title: "Revenue Recognition",
          year: null,
          url: "",
          note: "تحديد توقيت الاعتراف بالإيرادات وفق طبيعة العقد والتزامات الأداء والمعايير المحاسبية ذات الصلة، وليس بمجرد استلام النقد.",
        },
        {
          id: "before-19",
          title: "Month-End Closing",
          year: null,
          url: "",
          note: "تنفيذ إجراءات الإقفال الشهري، بما يشمل مراجعة القيود والتسويات والمطابقات والإهلاك والاستحقاقات وإعداد ميزان المراجعة.",
        },
        {
          id: "before-20",
          title: "Year-End Closing",
          year: null,
          url: "",
          note: "تنفيذ الإقفال السنوي ومراجعة الأرصدة والتسويات والجرد وإعداد الحسابات الختامية والمستندات المطلوبة للمراجعة الخارجية.",
        },
        {
          id: "before-21",
          title: "Financial Statements Preparation",
          year: null,
          url: "",
          note: "إعداد قائمة الدخل وقائمة المركز المالي وقائمة التدفقات النقدية والإيضاحات وفق الإطار المحاسبي المطبق.",
        },
        {
          id: "before-22",
          title: "Cash Flow Management",
          year: null,
          url: "",
          note: "متابعة المقبوضات والمدفوعات والحركة النقدية اليومية ومراجعة أرصدة الصندوق والبنوك والالتزامات قصيرة الأجل.",
        },
        {
          id: "before-23",
          title: "Tax Accounting & Compliance",
          year: null,
          url: "",
          note: "تجهيز البيانات والمستندات الضريبية ومراجعة المعاملات والإقرارات والالتزامات وفق القوانين المحلية، بما يشمل ضريبة القيمة المضافة وضريبة الدخل في مصر حسب حالة المنشأة.",
        },
        {
          id: "before-24",
          title: "Egyptian E-Invoicing & E-Receipt Compliance",
          year: null,
          url: "",
          note: "مراجعة بيانات الفواتير والإيصالات الإلكترونية والتأكد من سلامة التسجيل والإرسال والربط مع متطلبات مصلحة الضرائب المصرية.",
        },
        {
          id: "before-25",
          title: "Internal Controls",
          year: null,
          url: "",
          note: "تطبيق الضوابط المالية مثل فصل المهام والموافقات وحدود الصلاحيات ومراجعة المستندات للحد من الأخطاء والتلاعب.",
        },
        {
          id: "before-26",
          title: "Audit Preparation",
          year: null,
          url: "",
          note: "تجهيز ميزان المراجعة وكشوف الحسابات والمطابقات والفواتير والعقود والمستندات الداعمة لمراجعة الحسابات الداخلية والخارجية.",
        },
        {
          id: "before-27",
          title: "IFRS & Egyptian Accounting Standards",
          year: null,
          url: "",
          note: "الرجوع إلى المعايير الدولية والمعايير المحاسبية المصرية المطبقة لفهم المعالجة المحاسبية والعرض والإفصاح عن المعاملات.",
        },
        {
          id: "before-28",
          title: "Financial Ratios Analysis",
          year: null,
          url: "",
          note: "حساب وتحليل نسب السيولة والربحية والمديونية والنشاط، مثل Current Ratio وGross Profit Margin وDebt-to-Equity وInventory Turnover.",
        },
        {
          id: "before-29",
          title: "Accounting Documentation & Filing",
          year: null,
          url: "",
          note: "تنظيم وأرشفة الفواتير والإيصالات وكشوف الحسابات والقيود والعقود والمستندات المؤيدة بطريقة تسهل المراجعة والاسترجاع.",
        },
        {
          id: "before-30",
          title: "Accounting KPIs",
          year: null,
          url: "",
          note: "متابعة مؤشرات مثل Days Sales Outstanding وDays Payable Outstanding وDays Inventory Outstanding وClose Cycle Time وUnreconciled Transactions.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/en-us/microsoft-365/word",
          note: "إعداد المذكرات المحاسبية وخطابات المطابقة والتقارير والتوثيق الرسمي والإجراءات المالية.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "الأداة الأساسية لتنظيم البيانات المحاسبية وإعداد جداول القيود والتسويات والمطابقات وتحليل المصروفات وإعداد التقارير باستخدام المعادلات والجداول المحورية.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "إعداد عروض وتقارير مالية مبسطة لعرض النتائج والمؤشرات والملاحظات المحاسبية على الإدارة.",
        },
        {
          id: "tool-4",
          title: "Microsoft SQL Server",
          year: 1989,
          url: "https://www.microsoft.com/en-us/sql-server",
          note: "قاعدة بيانات تستخدمها بعض المؤسسات لتخزين بيانات ERP والعمليات المالية، وتساعد معرفة SQL على استخراج البيانات وتحليلها.",
        },
        {
          id: "tool-5",
          title: "Adobe Acrobat",
          year: 1993,
          url: "https://www.adobe.com/acrobat.html",
          note: "عرض ومراجعة ملفات PDF والفواتير وكشوف الحسابات والعقود، وإضافة التعليقات وتنظيم المستندات المستخدمة في العمل المحاسبي.",
        },
        {
          id: "tool-6",
          title: "Microsoft Outlook",
          year: 1997,
          url: "https://www.microsoft.com/en-us/microsoft-365/outlook",
          note: "إدارة المراسلات مع الموردين والعملاء والإدارات الداخلية، ومتابعة طلبات المستندات ومواعيد الدفع والموافقات.",
        },
        {
          id: "tool-7",
          title: "Oracle NetSuite",
          year: 1998,
          url: "https://www.netsuite.com/",
          note: "منصة ERP لإدارة الحسابات العامة والفواتير والمدفوعات والمصروفات والأصول والتقارير المالية.",
        },
        {
          id: "tool-8",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إدارة التوقيعات الإلكترونية والموافقات على العقود والمستندات المالية وفق صلاحيات وسياسات المؤسسة.",
        },
        {
          id: "tool-9",
          title: "Sage Accounting",
          year: null,
          url: "https://www.sage.com/en-us/products/sage-accounting/",
          note: "إدارة الحسابات والفواتير والمدفوعات والمصروفات والتقارير المالية للشركات الصغيرة والمتوسطة. تاريخ إطلاق المنتج الحالي غير محدد هنا؛ لا تخلطيه بتاريخ تأسيس شركة Sage.",
        },
        {
          id: "tool-10",
          title: "QuickBooks Online",
          year: 2001,
          url: "https://quickbooks.intuit.com/",
          note: "تسجيل المعاملات اليومية وإدارة الفواتير والموردين والعملاء والمصروفات والمطابقات البنكية وإعداد التقارير. بدأ QuickBooks كمنتج مكتبي عام 1983، بينما إصدار Online جاء لاحقًا.",
        },
        {
          id: "tool-11",
          title: "SharePoint",
          year: 2001,
          url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
          note: "تنظيم وحفظ المستندات المالية ومشاركتها داخليًا مع التحكم في الصلاحيات والإصدارات وسهولة الوصول إلى الملفات.",
        },
        {
          id: "tool-12",
          title: "Xero",
          year: 2006,
          url: "https://www.xero.com/",
          note: "برنامج محاسبي سحابي لإدارة الفواتير والمصروفات والبنوك والحسابات والتقارير المالية، مناسب خصوصًا للشركات الصغيرة والمتوسطة.",
        },
        {
          id: "tool-13",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد سجلات محاسبية وجداول متابعة ومطابقات وتقارير مشتركة، مع إمكانية التعاون بين أعضاء الفريق.",
        },
        {
          id: "tool-14",
          title: "Microsoft Power Query",
          year: 2010,
          url: "https://learn.microsoft.com/en-us/power-query/",
          note: "تنظيف وتجميع وتحويل البيانات المالية من ملفات متعددة، مثل كشوف البنوك والفواتير وتقارير المبيعات، لتقليل الإدخال اليدوي. الأداة متاحة في Excel وPower BI.",
        },
        {
          id: "tool-15",
          title: "Microsoft Power Pivot",
          year: 2010,
          url: "https://support.microsoft.com/en-us/excel",
          note: "بناء نماذج بيانات مترابطة وتحليل كميات كبيرة من السجلات المالية باستخدام العلاقات ومقاييس DAX.",
        },
        {
          id: "tool-16",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "أداة لإدارة قواعد البيانات واستعراض البيانات والاستعلام عنها، ويمكن الاستفادة منها في استخراج بيانات الأنظمة المالية عند توفر صلاحية مناسبة.",
        },
        {
          id: "tool-17",
          title: "Odoo Accounting",
          year: 2005,
          url: "https://www.odoo.com/app/accounting",
          note: "إدارة القيود اليومية والفواتير والمصروفات والمدفوعات والمطابقات البنكية والضرائب والتقارير المحاسبية. بدأ المشروع باسم TinyERP قبل اعتماد اسم Odoo.",
        },
        {
          id: "tool-18",
          title: "FreshBooks",
          year: 2003,
          url: "https://www.freshbooks.com/",
          note: "إدارة الفواتير والمصروفات والمدفوعات وتتبع الوقت والتقارير، خاصة في بيئات الخدمات والأعمال الصغيرة.",
        },
        {
          id: "tool-19",
          title: "TallyPrime",
          year: 2020,
          url: "https://tallysolutions.com/",
          note: "برنامج لإدارة الحسابات والقيود والمخزون والفواتير والضرائب والتقارير المالية. اسم TallyPrime أُطلق في 2020، بينما تعود جذور برنامج Tally إلى فترة أقدم.",
        },
        {
          id: "tool-20",
          title: "Zoho Books",
          year: 2011,
          url: "https://www.zoho.com/books/",
          note: "إدارة الفواتير والمشتريات والمصروفات والعملاء والموردين والمخزون والتسويات والتقارير المحاسبية.",
        },
        {
          id: "tool-21",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء لوحات متابعة مالية تعرض الإيرادات والمصروفات والأرصدة والتدفقات النقدية ومؤشرات الأداء من مصادر البيانات المختلفة.",
        },
        {
          id: "tool-22",
          title: "SAP S/4HANA Finance",
          year: 2015,
          url: "https://www.sap.com/products/erp/s4hana.html",
          note: "نظام ERP لإدارة العمليات المالية، بما يشمل General Ledger وAccounts Payable وAccounts Receivable وAsset Accounting والتقارير.",
        },
        {
          id: "tool-23",
          title: "Microsoft Dynamics 365 Finance",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/finance",
          note: "إدارة العمليات المالية والمحاسبية والميزانيات والحسابات المدينة والدائنة والأصول الثابتة والإقفالات والتقارير. سنة 2016 تخص علامة Dynamics 365، بينما تعود جذور Dynamics AX إلى فترة أقدم.",
        },
        {
          id: "tool-24",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "التواصل مع فرق المالية والمشتريات والمبيعات والموارد البشرية لمتابعة المعاملات والموافقات والمستندات المعلقة.",
        },
        {
          id: "tool-25",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "رسم وتوثيق تدفقات العمليات المالية، مثل دورة المشتريات والمدفوعات والتحصيل والموافقات، لتوضيح خطوات العمل ونقاط الرقابة.",
        },
        {
          id: "tool-26",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم قوائم مهام الإقفال الشهري والإجراءات المحاسبية وسجلات متابعة المستندات والملاحظات الداخلية.",
        },
        {
          id: "tool-27",
          title: "Asana",
          year: 2008,
          url: "https://asana.com/",
          note: "تنظيم مهام الفريق المالي ومتابعة مواعيد التسويات والإقفالات وطلبات المستندات وتوزيع المسؤوليات.",
        },
        {
          id: "tool-28",
          title: "Egyptian Tax Authority Portal",
          year: 2006,
          url: "https://www.eta.gov.eg/",
          note: "الوصول إلى الخدمات الضريبية الرسمية في مصر ومتابعة الإجراءات المتعلقة بالتسجيل والإقرارات والفواتير الإلكترونية وفق الصلاحيات المتاحة. السنة تشير إلى تأسيس مصلحة الضرائب المصرية، وليس تاريخ إطلاق البوابة الحالية.",
        },
        {
          id: "tool-29",
          title: "Egyptian E-Invoice System",
          year: 2020,
          url: "https://www.eta.gov.eg/",
          note: "التعامل مع منظومة الفاتورة الإلكترونية والتحقق من المستندات ومتابعة حالة الفواتير وفق متطلبات مصلحة الضرائب المصرية. بدأت مراحل تطبيق المنظومة في 2020.",
        },
        {
          id: "tool-30",
          title: "IFRS Standards Navigator",
          year: null,
          url: "https://www.ifrs.org/issued-standards/",
          note: "الرجوع إلى المعايير الدولية ذات الصلة بالمعالجة المحاسبية والعرض والإفصاح عند مراجعة المعاملات وإعداد التقارير. تاريخ إطلاق أداة Navigator الحالية غير محدد.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في فهم المعالجات المحاسبية وتفسير الفروق في الحسابات وتلخيص المستندات وتجهيز مسودات التقارير وشرح المعادلات. يجب مراجعة النتائج وعدم إدخال بيانات مالية سرية دون تصريح.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة داخل Excel وWord وOutlook في تلخيص البيانات والمراسلات وتجهيز التقارير وتحليل الجداول وصياغة المستندات المالية، حسب الترخيص والصلاحيات.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "مراجعة المستندات المحاسبية الطويلة وتلخيص السياسات والإجراءات والمساعدة في تفسير الفروق وتجهيز مسودات المذكرات والتقارير.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تلخيص المستندات والمراسلات وتحليل المعلومات وتجهيز مسودات التقارير، خصوصًا عند استخدام Google Workspace.",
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
        title: "Build and Maintain a Chart of Accounts",
        note: "صمّم دليل حسابات متكاملًا لشركة، وصنّف الحسابات إلى أصول والتزامات وحقوق ملكية وإيرادات ومصروفات، وأنشئ أكوادًا ومستويات للحسابات تراعي طبيعة النشاط ومتطلبات التقارير.",
      },
      {
        id: "practice-2",
        title: "Manage the General Ledger",
        note: "أدر دفتر الأستاذ العام من خلال تسجيل وترحيل ومراجعة القيود، وتحليل حركة الحسابات وأرصدتها، والتأكد من توافقها مع الدفاتر المساعدة والمستندات المؤيدة.",
      },
      {
        id: "practice-3",
        title: "Review and Approve Journal Entries",
        note: "راجع القيود اليومية قبل اعتمادها وفق صلاحياتك، وتحقق من الحسابات المدينة والدائنة والمبالغ والتواريخ والوصف والمستندات والموافقات المطلوبة.",
      },
      {
        id: "practice-4",
        title: "Prepare an Adjusted Trial Balance",
        note: "استخرج ميزان المراجعة قبل التسويات، وسجّل قيود التسوية المعتمدة، ثم أعد ميزان مراجعة معدلًا وتحقق من توازن الأرصدة واكتمال الحسابات.",
      },
      {
        id: "practice-5",
        title: "Perform Comprehensive Bank Reconciliation",
        note: "طابق حسابات البنوك مع كشوف الحسابات البنكية، وحقق في الشيكات المعلقة والتحويلات والرسوم والفوائد والإيداعات العابرة، ووثّق الفروقات غير المحلولة.",
      },
      {
        id: "practice-6",
        title: "Reconcile Accounts Receivable",
        note: "طابق إجمالي أرصدة العملاء في الأستاذ العام مع تقرير حسابات العملاء التفصيلي، وراجع الفواتير والتحصيلات والإشعارات الدائنة والأرصدة غير المخصصة.",
      },
      {
        id: "practice-7",
        title: "Reconcile Accounts Payable",
        note: "طابق حساب الموردين في الأستاذ العام مع الدفاتر المساعدة وكشوف الموردين، وراجع الفواتير والمدفوعات والمرتجعات والإشعارات الدائنة والفروقات.",
      },
      {
        id: "practice-8",
        title: "Manage the Accounts Receivable Cycle",
        note: "تابع إصدار فواتير العملاء وتسجيل الإيرادات والتحصيلات والخصومات والمرتجعات، وأعد تقارير أعمار الديون وحدد الحسابات المعرضة للتأخر أو التعثر.",
      },
      {
        id: "practice-9",
        title: "Manage the Accounts Payable Cycle",
        note: "راجع فواتير الموردين وأوامر الشراء ومستندات الاستلام، وتابع الالتزامات ومواعيد السداد والخصومات وشروط الائتمان لضمان دقة المستحقات.",
      },
      {
        id: "practice-10",
        title: "Apply Revenue Recognition",
        note: "حلّل عقود العملاء والتزامات الأداء وتوقيت انتقال السيطرة، وطبّق متطلبات IFRS 15 لتحديد متى وبأي قيمة يتم الاعتراف بالإيراد.",
      },
      {
        id: "practice-11",
        title: "Perform Inventory Valuation",
        note: "راجع أرصدة المخزون وحركات الشراء والصرف والمرتجعات، وطبّق طريقة قياس التكلفة المعتمدة مثل FIFO أو المتوسط المرجح، وقارن التكلفة بصافي القيمة القابلة للتحقق وفق IAS 2.",
      },
      {
        id: "practice-12",
        title: "Calculate Cost of Goods Sold",
        note: "احسب تكلفة البضاعة المباعة باستخدام المخزون أول الفترة والمشتريات والتكاليف المرتبطة والمخزون آخر الفترة، وراجع توافق الناتج مع سجلات المخزون والأستاذ العام.",
      },
      {
        id: "practice-13",
        title: "Manage Fixed Asset Register",
        note: "أنشئ وراجع سجل الأصول الثابتة، وسجّل الإضافات والاستبعادات والتحويلات، واربط كل أصل بتكلفته وتاريخ استخدامه وموقعه ومسؤوله وعمره الإنتاجي.",
      },
      {
        id: "practice-14",
        title: "Calculate Depreciation and Asset Impairment",
        note: "احسب الإهلاك وفق IAS 16 وراجع الأعمار الإنتاجية والقيم التخريدية، وتعرّف على مؤشرات انخفاض القيمة وتطبيق متطلبات IAS 36 عند الحاجة.",
      },
      {
        id: "practice-15",
        title: "Account for Prepayments and Accruals",
        note: "راجع المصروفات المدفوعة مقدمًا والمصروفات المستحقة والإيرادات المستحقة والإيرادات المؤجلة، وأعد جداول التسوية والقيود الدورية المناسبة.",
      },
      {
        id: "practice-16",
        title: "Prepare Payroll Accounting Entries",
        note: "راجع إجمالي الرواتب والبدلات والاستقطاعات والمستحقات المرتبطة بالموظفين، وطابق كشف الرواتب المعتمد مع القيد المحاسبي وحسابات الالتزامات.",
      },
      {
        id: "practice-17",
        title: "Calculate and Reconcile VAT",
        note: "راجع ضريبة المدخلات والمخرجات على المعاملات، وطابق الفواتير مع السجلات الضريبية، وأعد تسوية ضريبية توضح الرصيد المستحق أو القابل للخصم وفق التشريعات المحلية.",
      },
      {
        id: "practice-18",
        title: "Prepare Tax Reconciliation Schedules",
        note: "أنشئ جداول تسوية بين الأرصدة المحاسبية والبيانات الضريبية، وراجع الفروقات والتعديلات والإعفاءات والمستندات المؤيدة قبل إعداد الإقرارات.",
      },
      {
        id: "practice-19",
        title: "Account for Foreign Currency Transactions",
        note: "سجّل المعاملات بالعملات الأجنبية باستخدام أسعار الصرف المناسبة، وأعد تقييم الأرصدة النقدية بالعملات الأجنبية في تاريخ التقرير وفق IAS 21.",
      },
      {
        id: "practice-20",
        title: "Calculate Provisions and Contingent Liabilities",
        note: "حلّل الالتزامات المحتملة والمطالبات القانونية والضمانات، وقيّم شروط الاعتراف بالمخصصات وقياسها والإفصاح عنها وفق IAS 37.",
      },
      {
        id: "practice-21",
        title: "Prepare Lease Accounting Schedules",
        note: "حلّل عقود الإيجار وحدد مدة العقد والمدفوعات ومعدل الخصم، وساعد في احتساب أصل حق الاستخدام والتزام الإيجار وفق IFRS 16.",
      },
      {
        id: "practice-22",
        title: "Prepare Monthly Financial Statements",
        note: "استخرج البيانات من ميزان المراجعة المعدل وأعد قائمة الدخل والمركز المالي والتدفقات النقدية والتغيرات في حقوق الملكية وفق إطار التقارير المعتمد.",
      },
      {
        id: "practice-23",
        title: "Prepare Cash Flow Statement",
        note: "صنّف التدفقات النقدية إلى تشغيلية واستثمارية وتمويلية، وأعد قائمة التدفقات بالطريقة المباشرة أو غير المباشرة مع مطابقة رصيد النقدية.",
      },
      {
        id: "practice-24",
        title: "Perform Balance Sheet Reconciliation",
        note: "أنشئ جداول تسوية تفصيلية لحسابات الأصول والالتزامات وحقوق الملكية، واربط كل رصيد بحركة الحساب والمستندات والأدلة المؤيدة.",
      },
      {
        id: "practice-25",
        title: "Manage Month-End Closing",
        note: "أعد جدول إقفال شهري يشمل مراجعة القيود والتسويات والمطابقات والمخصصات والإهلاك والضرائب، وتابع المسؤوليات والمواعيد حتى اعتماد الأرصدة.",
      },
      {
        id: "practice-26",
        title: "Manage Year-End Closing",
        note: "جهّز الحسابات للإقفال السنوي، وراجع الأرصدة الافتتاحية والختامية والتسويات والمخزون والأصول والالتزامات، وجهّز ملفات القوائم المالية والمراجعة الخارجية.",
      },
      {
        id: "practice-27",
        title: "Analyze General Ledger Variances",
        note: "حلّل التغيرات الكبيرة وغير المعتادة في أرصدة الحسابات مقارنة بالفترات السابقة والميزانية، وحدد أسباب الانحرافات والمستندات أو العمليات المرتبطة بها.",
      },
      {
        id: "practice-28",
        title: "Prepare Management Accounting Reports",
        note: "جهّز تقارير دورية للإدارة عن الإيرادات والمصروفات والتكاليف والربحية والسيولة، مع توضيح أهم المؤشرات والانحرافات والملاحظات.",
      },
      {
        id: "practice-29",
        title: "Perform Intercompany Reconciliation",
        note: "طابق الحسابات والمعاملات بين الشركات التابعة أو الكيانات المرتبطة، وتحقق من توافق الأرصدة والمعاملات المتبادلة وتوقيت تسجيلها قبل التجميع.",
      },
      {
        id: "practice-30",
        title: "Support Financial Audit and Compliance",
        note: "جهّز مستندات المراجعة الخارجية والداخلية، واربط الأرصدة بالقيود والعقود والفواتير والتسويات، وتابع طلبات المراجعين والملاحظات حتى إغلاقها.",
      },
      {
        id: "practice-31",
        title: "Operate ERP Financial Modules",
        note: "نفّذ دورة محاسبية متكاملة داخل نظام ERP مثل SAP أو Oracle NetSuite أو Microsoft Dynamics 365، بدءًا من تسجيل المعاملات وحتى استخراج التقارير ومراجعة الأرصدة.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End General Accounting Cycle",
        note: "نفّذ محاكاة شهر مالي كامل تشمل تسجيل المعاملات وترحيلها والتسويات والمطابقات والإقفالات وإعداد القوائم المالية والتحقق من سلامة النتائج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "General Ledger Does Not Match Subsidiary Ledgers",
        note: "قارن حساب الرقابة في الأستاذ العام بإجمالي الدفاتر المساعدة، وحدد الفواتير أو المدفوعات أو القيود غير المرحلة أو المكررة، وراجع توقيت استخراج التقارير.",
      },
      {
        id: "troubleshooting-2",
        title: "Unexplained Trial Balance Difference",
        note: "افحص القيود غير المتوازنة والترحيلات الجزئية والحسابات المستبعدة من التقرير وأخطاء الأرصدة الافتتاحية، ولا تستخدم حسابًا مؤقتًا لإخفاء الفرق دون تحديد سببه.",
      },
      {
        id: "troubleshooting-3",
        title: "Bank Reconciliation Has Long-Standing Differences",
        note: "حلّل الفروقات حسب تاريخ نشأتها ونوعها، وراجع الشيكات والتحويلات والإيداعات المعلقة والعمليات البنكية غير المسجلة، وصعّد البنود القديمة غير المحلولة.",
      },
      {
        id: "troubleshooting-4",
        title: "Accounts Receivable Control Account Is Incorrect",
        note: "راجع ترحيل فواتير العملاء والتحصيلات والإشعارات الدائنة والقيود اليدوية، وطابق إجمالي العملاء التفصيلي مع حساب الرقابة في الأستاذ العام.",
      },
      {
        id: "troubleshooting-5",
        title: "Accounts Payable Control Account Is Incorrect",
        note: "افحص فواتير الموردين والمدفوعات والمرتجعات والخصومات والدفعات المقدمة، وحدد أي قيد تم تسجيله في الأستاذ العام دون تحديث حساب المورد أو العكس.",
      },
      {
        id: "troubleshooting-6",
        title: "Revenue Recognized in the Wrong Period",
        note: "راجع شروط العقد وتاريخ تنفيذ التزامات الأداء ومستندات التسليم، وحدد ما إذا كان الإيراد قد سُجّل قبل أو بعد الفترة الصحيحة، ثم قيّم التصحيح وفق IFRS 15.",
      },
      {
        id: "troubleshooting-7",
        title: "Revenue and Sales Reports Do Not Match",
        note: "تحقق من اختلاف أساس التقارير بين تاريخ الفاتورة وتاريخ الاعتراف بالإيراد، وراجع المرتجعات والخصومات والإشعارات الدائنة والضرائب والحسابات المستبعدة.",
      },
      {
        id: "troubleshooting-8",
        title: "Inventory Valuation Does Not Match the Ledger",
        note: "قارن تقرير المخزون التفصيلي بحساب المخزون في الأستاذ العام، وراجع حركات الاستلام والصرف والتحويلات والتسويات وتكلفة الأصناف.",
      },
      {
        id: "troubleshooting-9",
        title: "Negative Inventory Quantity or Value",
        note: "راجع توقيت حركات الاستلام والصرف وأخطاء وحدات القياس والمرتجعات والتحويلات بين المخازن، وتحقق من سلامة تسلسل المستندات قبل إجراء أي تعديل.",
      },
      {
        id: "troubleshooting-10",
        title: "Cost of Goods Sold Is Abnormally High",
        note: "حلّل تكلفة الشراء والمخزون الافتتاحي والختامي والخصومات ومصاريف الشحن وطريقة تقييم المخزون، وابحث عن أخطاء التكلفة أو الصرف أو الترحيل.",
      },
      {
        id: "troubleshooting-11",
        title: "Fixed Asset Register Does Not Match the General Ledger",
        note: "طابق تكلفة الأصول ومجمع الإهلاك وصافي القيمة الدفترية مع الحسابات العامة، وراجع الإضافات والاستبعادات والتحويلات والقيود غير المسجلة.",
      },
      {
        id: "troubleshooting-12",
        title: "Depreciation Expense Is Incorrect",
        note: "راجع تكلفة الأصل والقيمة التخريدية والعمر الإنتاجي وطريقة الإهلاك وتاريخ الجاهزية للاستخدام، وتحقق من التغييرات في التقديرات المحاسبية.",
      },
      {
        id: "troubleshooting-13",
        title: "Prepaid Expenses Are Not Amortized Correctly",
        note: "افحص تواريخ بداية ونهاية التغطية والفترة المستفيدة وجدول توزيع المصروف، وتحقق من عدم تسجيل كامل المبلغ كمصروف أو تكرار التسوية.",
      },
      {
        id: "troubleshooting-14",
        title: "Accrued Expenses Are Missing from the Closing",
        note: "راجع العقود والخدمات المستلمة والفواتير غير المستلمة والالتزامات الدورية، وحدد المصروفات التي تخص الفترة ولم تُسجل بعد.",
      },
      {
        id: "troubleshooting-15",
        title: "VAT Control Account Does Not Reconcile",
        note: "طابق ضريبة المدخلات والمخرجات مع الفواتير والسجلات والإقرارات، وافحص المعاملات المعفاة أو غير الخاضعة والإشعارات الدائنة والتعديلات.",
      },
      {
        id: "troubleshooting-16",
        title: "Tax Invoice Rejected by the Tax System",
        note: "راجع بيانات البائع والمشتري والرقم الضريبي والأصناف والقيم ونوع الضريبة ومتطلبات التنسيق الإلكتروني، ثم صحّح المستند وفق إجراءات الجهة الضريبية.",
      },
      {
        id: "troubleshooting-17",
        title: "Foreign Currency Revaluation Difference Is Incorrect",
        note: "تحقق من العملة الأصلية وسعر الصرف المستخدم وتاريخ التقرير وطبيعة البند النقدي، وأعد حساب فروقات العملة وفق IAS 21.",
      },
      {
        id: "troubleshooting-18",
        title: "Unrealized Foreign Exchange Gains or Losses Are Missing",
        note: "افحص أرصدة العملاء والموردين والبنوك والقروض بالعملات الأجنبية، وتأكد من إعادة تقييم البنود النقدية في تاريخ التقرير وتسجيل الفروقات المناسبة.",
      },
      {
        id: "troubleshooting-19",
        title: "Intercompany Balances Do Not Match",
        note: "قارن كشوف الشركات المرتبطة، وراجع اختلاف تواريخ التسجيل والعملات والمعاملات غير المتبادلة والقيود اليدوية، ونسّق تسوية موحدة قبل التجميع.",
      },
      {
        id: "troubleshooting-20",
        title: "Month-End Closing Is Delayed",
        note: "حلّل المهام المتأخرة والمطابقات غير المكتملة والمستندات الناقصة والاعتمادات المعلقة، وحدد مسؤولًا وموعدًا لكل بند مع تصعيد المعوقات الجوهرية.",
      },
      {
        id: "troubleshooting-21",
        title: "Financial Statements Do Not Balance",
        note: "راجع ميزان المراجعة المعدل وتصنيف الحسابات والقيود الختامية والأرصدة الافتتاحية، وتحقق من معادلة الأصول والالتزامات وحقوق الملكية.",
      },
      {
        id: "troubleshooting-22",
        title: "Cash Flow Statement Does Not Match Cash Balances",
        note: "راجع النقدية أول وآخر الفترة والتغيرات في الحسابات البنكية والتصنيف التشغيلي والاستثماري والتمويلي، وافحص البنود غير النقدية وتأثير تغيرات العملة.",
      },
      {
        id: "troubleshooting-23",
        title: "Expense Is Posted to the Wrong Cost Center",
        note: "راجع طبيعة المصروف والجهة المستفيدة ومركز التكلفة المعتمد، وتحقق من الأبعاد المحاسبية في النظام، ثم نفّذ إعادة التصنيف بعد الموافقة.",
      },
      {
        id: "troubleshooting-24",
        title: "Unusual Increase in Operating Expenses",
        note: "قارن المصروفات بالميزانية والفترات السابقة، وحلّل الانحراف حسب الحساب والإدارة والمورد، وافحص الفواتير المكررة أو المصروفات غير المعتادة.",
      },
      {
        id: "troubleshooting-25",
        title: "Provision Is Not Supported by Sufficient Evidence",
        note: "راجع طبيعة الالتزام واحتمالية التدفق النقدي والمبلغ المقدر والمعلومات المتاحة، وحدد مدى استيفاء شروط الاعتراف والإفصاح وفق IAS 37.",
      },
      {
        id: "troubleshooting-26",
        title: "Lease Liability Does Not Match the Lease Schedule",
        note: "راجع مدة العقد ومعدل الخصم والمدفوعات والتعديلات والتجديدات والإنهاءات، وأعد مطابقة التزام الإيجار وأصل حق الاستخدام وفق IFRS 16.",
      },
      {
        id: "troubleshooting-27",
        title: "ERP Posting Error or Incorrect Account Mapping",
        note: "افحص إعدادات الحسابات وربط الوحدات المحاسبية والضرائب ومراكز التكلفة وصلاحيات المستخدم، واختبر التصحيح في بيئة مناسبة قبل تطبيقه على البيانات الفعلية.",
      },
      {
        id: "troubleshooting-28",
        title: "Duplicate or Missing Journal Entries",
        note: "استخدم رقم المستند ومعرّف المعاملة وتاريخها لاكتشاف التكرار أو النقص، ثم قارن سجلات المصدر بسجل الترحيل وسجل التعديلات قبل التصحيح.",
      },
      {
        id: "troubleshooting-29",
        title: "Audit Finding Related to Insufficient Documentation",
        note: "حدّد الحساب والمعاملة محل الملاحظة، واجمع العقود والفواتير والموافقات وكشوف الحسابات والتسويات، ووثّق سبب نقص الأدلة والإجراء التصحيحي.",
      },
      {
        id: "troubleshooting-30",
        title: "Financial Results Differ from Management Expectations",
        note: "حلّل الإيرادات والتكاليف والهوامش والمصروفات والتوقيت المحاسبي، وافصل بين الانحرافات التشغيلية والمحاسبية، ثم أعد تقريرًا يوضح الأسباب والأثر والتوصيات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Junior Accountant
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Daily Financial Transactions",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/general-ledger",
          note: "يبدأ اليوم بمراجعة المعاملات الواردة من المبيعات والمشتريات والخزينة، ويتأكد من اكتمال المستندات والموافقات قبل التسجيل، ثم يرتب المعاملات حسب الأولوية والفترة المحاسبية.",
        },
        {
          id: "junior-day-2",
          title: "Record and Review Journal Entries",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يسجل قيود اليومية الخاصة بالمصروفات والإيرادات والمشتريات والمقبوضات والمدفوعات، ويراجع الحسابات المدينة والدائنة والمبالغ والأوصاف والمرفقات.",
        },
        {
          id: "junior-day-3",
          title: "Monitor Accounts Payable and Supplier Invoices",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable",
          note: "يراجع فواتير الموردين وأوامر الشراء ومستندات الاستلام، ويتابع الفواتير المستحقة والمدفوعات القادمة والإشعارات الدائنة والفروقات التي تحتاج إلى توضيح.",
        },
        {
          id: "junior-day-4",
          title: "Monitor Accounts Receivable and Collections",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/accounts-receivable",
          note: "يتابع فواتير العملاء والتحصيلات والإيصالات، ويراجع أرصدة العملاء والفواتير المتأخرة والمبالغ غير المخصصة، ويجهّز كشفًا بالحسابات التي تحتاج متابعة.",
        },
        {
          id: "junior-day-5",
          title: "Update General Ledger and Subsidiary Accounts",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/ledger-subledger",
          note: "يتأكد من ترحيل المعاملات إلى الحسابات الصحيحة، ويراجع تفاصيل الأستاذ العام والدفاتر المساعدة ويبلغ المشرف عن القيود المفقودة أو الأرصدة غير المعتادة.",
        },
        {
          id: "junior-day-6",
          title: "Perform Bank and Cash Reconciliation",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
          note: "يقارن حركات البنوك والصندوق بالسجلات المحاسبية، ويراجع التحويلات والرسوم والإيداعات والشيكات المعلقة، ويوثق الفروقات التي تحتاج إلى تحقيق.",
        },
        {
          id: "junior-day-7",
          title: "Review Expense and Cost Documentation",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-invoices",
          note: "يراجع المصروفات التشغيلية ومطالبات الموظفين وفواتير الخدمات، ويتحقق من الحساب ومركز التكلفة والمستندات والموافقات وفق سياسة الشركة.",
        },
        {
          id: "junior-day-8",
          title: "Support Inventory and Cost Accounting",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/inventory-posting",
          note: "يراجع مستندات استلام وصرف وتحويل المخزون، ويساعد في مطابقة تقارير المخازن مع الأرصدة المحاسبية وتجهيز بيانات تكلفة البضاعة المباعة.",
        },
        {
          id: "junior-day-9",
          title: "Update Fixed Asset Records",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
          note: "يسجل بيانات الأصول الجديدة والإضافات والاستبعادات، ويحدّث سجل الأصول الثابتة ويتحقق من التكلفة والموقع وتاريخ الاستخدام والمستندات المؤيدة.",
        },
        {
          id: "junior-day-10",
          title: "Prepare Supporting Schedules",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
          note: "يحدّث جداول العملاء والموردين والمصروفات المقدمة والمستحقة والأصول، ويربط الأرصدة بالتفاصيل والمستندات لتسهيل مراجعتها.",
        },
        {
          id: "junior-day-11",
          title: "Support VAT and Tax Documentation",
          url: "https://eta.gov.eg/ar/content/adlt-almmwlyn-lltaml-m-alfatwrt-alalktrwnyt",
          note: "يراجع الفواتير الضريبية وبيانات المعاملات ويصنّف المستندات، ويساعد في مطابقة حسابات الضرائب مع السجلات قبل مراجعتها بواسطة المسؤول المختص.",
        },
        {
          id: "junior-day-12",
          title: "Assist in Month-End Adjustments",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يجهّز بيانات الإهلاك والمصروفات المستحقة والمقدمة والإيرادات المؤجلة، ويحسب التسويات الأولية ويقدمها للمحاسب المسؤول للمراجعة والاعتماد.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Accounting Reports",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يستخرج تقارير الأستاذ العام وميزان المراجعة وأعمار الديون والمصروفات، ويراجع اكتمال البيانات والفلاتر والفترة قبل تسليمها.",
        },
        {
          id: "junior-day-14",
          title: "Support Month-End Closing and Handover",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "ينفذ مهام الإقفال المسندة إليه، ويتابع الحسابات غير المكتملة والمستندات المعلقة، ويوثق الفروقات والقيود التي تحتاج مراجعة ويسلّم تقريرًا للمشرف.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review General Ledger Integrity",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/general-ledger",
          note: "يراجع حركة الحسابات الرئيسية والأرصدة غير المعتادة والقيود اليدوية، ويتأكد من سلامة الترحيل وتوافق الأستاذ العام مع الدفاتر المساعدة.",
        },
        {
          id: "senior-day-2",
          title: "Supervise Daily Accounting Operations",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يتابع تنفيذ معاملات الحسابات اليومية، ويوزع مهام التسجيل والمراجعة، ويحل المشكلات التشغيلية ويضمن الالتزام بالمواعيد والإجراءات المعتمدة.",
        },
        {
          id: "senior-day-3",
          title: "Review Bank and Balance Sheet Reconciliations",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
          note: "يراجع المطابقات البنكية وتسويات حسابات الأصول والالتزامات، ويتابع الفروقات القديمة ويعتمد التسويات وفق حدود الصلاحيات.",
        },
        {
          id: "senior-day-4",
          title: "Oversee Receivables and Payables",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يراجع أرصدة العملاء والموردين وأعمار الديون والالتزامات القادمة، ويتابع النزاعات والفواتير غير المتطابقة والمبالغ المعرضة للتأخير.",
        },
        {
          id: "senior-day-5",
          title: "Review Revenue and Expense Recognition",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
          note: "يفحص المعاملات الجوهرية وتوقيت الاعتراف بالإيرادات والمصروفات، ويتأكد من تطبيق السياسات والمعايير المحاسبية والفصل الصحيح بين الفترات.",
        },
        {
          id: "senior-day-6",
          title: "Review Inventory Valuation and Costing",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/inventory-posting",
          note: "يراجع تسويات المخزون وتقييم الأصناف وتكلفة البضاعة المباعة والفروقات بين سجلات المخازن والأستاذ العام، وينسق مع إدارة المخازن والتكاليف.",
        },
        {
          id: "senior-day-7",
          title: "Supervise Fixed Asset Accounting",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
          note: "يراجع إضافات واستبعادات الأصول والإهلاك ومؤشرات انخفاض القيمة، ويتحقق من توافق سجل الأصول مع الحسابات والسياسات المحاسبية.",
        },
        {
          id: "senior-day-8",
          title: "Review Accruals, Prepayments and Provisions",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يفحص جداول التسويات والمخصصات والالتزامات المقدرة، ويتحقق من اكتمال البيانات وصحة الافتراضات والمعالجة المحاسبية والإفصاحات المطلوبة.",
        },
        {
          id: "senior-day-9",
          title: "Review Tax Reconciliations and Compliance",
          url: "https://eta.gov.eg/ar/content/adlt-almmwlyn-lltaml-m-alfatwrt-alalktrwnyt",
          note: "يراجع تسويات الضرائب وضريبة القيمة المضافة والفواتير الإلكترونية، ويتحقق من توافق الأرصدة مع المستندات والإقرارات والمتطلبات القانونية المحلية.",
        },
        {
          id: "senior-day-10",
          title: "Coordinate Month-End Closing",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يدير جدول الإقفال الشهري، ويتابع القيود والتسويات والمطابقات والتقارير، ويحل المعوقات ويصعّد البنود التي قد تؤثر على موعد إصدار النتائج.",
        },
        {
          id: "senior-day-11",
          title: "Prepare and Review Financial Statements",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
          note: "يراجع ميزان المراجعة المعدل وجداول الدعم، ويشارك في إعداد قائمة الدخل والمركز المالي والتدفقات النقدية ويتحقق من الاتساق بين القوائم.",
        },
        {
          id: "senior-day-12",
          title: "Analyze Financial Variances",
          url: "https://www.corporatefinanceinstitute.com/resources/management/variance-analysis/",
          note: "يقارن النتائج الفعلية بالميزانية والفترات السابقة، ويحلل الانحرافات في الإيرادات والتكاليف والمصروفات والهوامش، ويشرح أسباب التغيرات للإدارة.",
        },
        {
          id: "senior-day-13",
          title: "Manage Intercompany Reconciliations",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/intercompany-accounting",
          note: "ينسق مع الشركات التابعة والأقسام المالية لمطابقة المعاملات والأرصدة المتبادلة، ويحل فروقات التوقيت والعملات والتصنيف قبل إعداد التقارير المجمعة.",
        },
        {
          id: "senior-day-14",
          title: "Coordinate Audit Requests",
          url: "https://www.ifac.org/knowledge-gateway",
          note: "يتابع طلبات المراجعة الداخلية والخارجية، ويجهّز جداول التسوية والمستندات والأدلة، ويرد على الاستفسارات ويتابع الملاحظات والإجراءات التصحيحية.",
        },
        {
          id: "senior-day-15",
          title: "Monitor Internal Financial Controls",
          url: "https://www.coso.org/",
          note: "يراجع تطبيق صلاحيات الاعتماد وفصل المهام وضوابط التسجيل والمدفوعات وحماية الأصول، ويحدد نقاط الضعف ويرفع التوصيات المناسبة.",
        },
        {
          id: "senior-day-16",
          title: "Review ERP Financial Processes",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يراقب سلامة إعدادات الحسابات والضرائب ومراكز التكلفة وربط الوحدات المحاسبية في النظام، ويتابع أخطاء الترحيل والتكامل مع الإدارات الأخرى.",
        },
        {
          id: "senior-day-17",
          title: "Lead Accounting Team Reviews",
          url: "https://www.accaglobal.com/",
          note: "يراجع جودة عمل المحاسبين وتوزيع المهام ومعدلات الأخطاء والالتزام بالمواعيد، ويوجه الفريق في المعالجات المعقدة ويحدد احتياجات التدريب.",
        },
        {
          id: "senior-day-18",
          title: "Report Financial Closing Status to Management",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يقدم ملخصًا للإدارة عن نتائج الإقفال والأرصدة الجوهرية والفروقات والمخاطر والملاحظات المفتوحة، ويحدد القرارات والموافقات المطلوبة للمرحلة التالية.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Accounting Research",
          description:
            "استخدام AI للبحث المحاسبي والضريبي وفهم المعايير والسياسات والإجراءات، مع الرجوع دائمًا للمصادر الرسمية.",
          days: [
            {
              id: "general-accountant-research-1",
              title: "Research Accounting Standards and Treatments",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/",
              note: "استخدمي AI لفهم المعالجة المحاسبية لحالات مثل Accruals وPrepayments وProvisions وRevenue Recognition، واطلبي منه تحديد المعيار والفقرة ذات الصلة. راجعي النص الأصلي للمعيار قبل اعتماد أي معالجة.",
            },
            {
              id: "general-accountant-research-2",
              title: "Research Egyptian Tax and E-Invoicing Requirements",
              url: "https://www.eta.gov.eg/",
              note: "استخدمي AI لتلخيص متطلبات ضريبة القيمة المضافة والفاتورة والإيصال الإلكتروني والإجراءات الضريبية المصرية، مع التحقق من آخر التعليمات والمنشورات الرسمية لمصلحة الضرائب.",
            },
            {
              id: "general-accountant-research-3",
              title: "Research ERP Accounting Procedures",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "اطلبي من AI شرح دورة المعاملة داخل ERP، من تسجيل فاتورة المورد إلى اعتمادها وترحيلها إلى General Ledger، وحددي الخطوات التي تختلف حسب إعدادات النظام المستخدم.",
            },
            {
              id: "general-accountant-research-4",
              title: "Investigate Accounting Errors and Exceptions",
              url: "https://www.accaglobal.com/",
              note: "عند ظهور فرق في Bank Reconciliation أو Trial Balance، استخدمي AI لتكوين قائمة بالأسباب المحتملة وخطوات التحقيق والمستندات المطلوبة، بدل افتراض سبب واحد للمشكلة.",
            },
            {
              id: "general-accountant-research-5",
              title: "Research Internal Controls and Accounting Policies",
              url: "https://www.coso.org/",
              note: "استخدمي AI لفهم ضوابط الموافقات وفصل المهام ومراجعة المدفوعات وحماية الأصول، ثم قارني المقترحات بسياسات الشركة وصلاحيات الاعتماد.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Accounting Analysis",
          description:
            "تحليل البيانات المحاسبية واكتشاف الأخطاء والفروقات والمخاطر قبل اعتماد التقارير.",
          days: [
            {
              id: "general-accountant-analysis-1",
              title: "Analyze General Ledger and Trial Balance",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/general-ledger",
              note: "حمّلي نسخة مصرحًا بمشاركتها من Trial Balance وGL، واطلبي من AI تحديد الأرصدة غير المعتادة والحسابات ذات الحركة غير الطبيعية والتغيرات الكبيرة مقارنة بالفترة السابقة. تحققي من كل ملاحظة داخل ERP.",
            },
            {
              id: "general-accountant-analysis-2",
              title: "Detect Duplicate and Unusual Supplier Invoices",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-invoices",
              note: "استخدمي AI لتحليل أرقام الفواتير وأسماء الموردين والتواريخ والقيم واكتشاف الفواتير المحتمل تكرارها أو المعاملات غير المعتادة. النتيجة قائمة استثناءات للمراجعة وليست قرارًا تلقائيًا برفض الفاتورة.",
            },
            {
              id: "general-accountant-analysis-3",
              title: "Analyze Accounts Payable and Receivable Aging",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/",
              note: "حللي تقارير أعمار ديون العملاء والموردين، واطلبي من AI تحديد الحسابات المتأخرة والمبالغ المتراكمة والتغيرات المهمة ومناطق التركيز التي تحتاج متابعة.",
            },
            {
              id: "general-accountant-analysis-4",
              title: "Investigate Bank Reconciliation Differences",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
              note: "استخدمي AI لتصنيف الفروقات المحتملة بين كشف البنك والدفاتر، مثل رسوم البنك والتحويلات المعلقة والإيداعات غير المسجلة. احتفظي بقائمة بالحركات غير المطابقة مع مستنداتها.",
            },
            {
              id: "general-accountant-analysis-5",
              title: "Analyze Expense Trends and Cost Center Variances",
              url: "https://www.accountingtools.com/articles/variance-analysis",
              note: "قارني المصروفات حسب الإدارة ومركز التكلفة والفترة، واستخدمي AI لتحديد الزيادات غير المعتادة والبنود التي تحتاج تفسيرًا من أصحاب المصروفات.",
            },
            {
              id: "general-accountant-analysis-6",
              title: "Review Inventory and Costing Exceptions",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
              note: "حللي فروقات المخزون وتكلفة البضاعة المباعة وحركات الأصناف، واطلبي من AI إبراز الفروقات بين سجلات المخازن والأرصدة المحاسبية والمناطق التي تحتاج جردًا أو تحقيقًا.",
            },
            {
              id: "general-accountant-analysis-7",
              title: "Analyze Fixed Asset and Depreciation Data",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
              note: "استخدمي AI لمراجعة سجل الأصول وتواريخ الإضافة والاستبعاد وقيم الإهلاك، واكتشاف الأصول التي قد تكون بياناتها ناقصة أو حسابات إهلاكها غير متسقة.",
            },
            {
              id: "general-accountant-analysis-8",
              title: "Identify Month-End Closing Exceptions",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "اجمعي قائمة الحسابات غير المطابقة والقيود المعلقة والمستندات الناقصة، واستخدمي AI لترتيبها حسب الأهمية وتأثيرها المحتمل على الإقفال.",
            },
            {
              id: "general-accountant-analysis-9",
              title: "Analyze Tax Reconciliation Differences",
              url: "https://www.eta.gov.eg/",
              note: "استخدمي AI لمقارنة ملخصات الحسابات الضريبية بالفواتير وسجلات المبيعات والمشتريات، وتحديد الفروقات المحتملة التي تحتاج مراجعة المسؤول الضريبي.",
            },
            {
              id: "general-accountant-analysis-10",
              title: "Review Accounting Data Quality",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "استخدمي AI مع Excel أو Power Query لاكتشاف القيم الفارغة والتواريخ الخاطئة وتكرار السجلات واختلاف أسماء الحسابات ومراكز التكلفة، ثم جهزي Exception Report.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Accounting Deliverables",
          description:
            "إنتاج ملفات العمل المحاسبية والمطابقات والتقارير والتوثيق المهني باستخدام AI مع مراجعة المحاسب.",
          days: [
            {
              id: "general-accountant-production-1",
              title: "Prepare Journal Entry Supporting Schedules",
              url: "https://support.microsoft.com/en-us/excel",
              note: "استخدمي AI لتنظيم بيانات القيود المقترحة في جدول يتضمن الحساب المدين والدائن والمبلغ والوصف والفترة والمستند المؤيد. راجعي التوازن والمعالجة والموافقة قبل التسجيل.",
            },
            {
              id: "general-accountant-production-2",
              title: "Build Bank Reconciliation Workpapers",
              url: "https://support.microsoft.com/en-us/excel",
              note: "اطلبي من AI مساعدتك في تجهيز ملف Bank Reconciliation يحتوي على رصيد البنك ورصيد الدفاتر والحركات المطابقة والفروقات وأسبابها والمستندات المطلوبة.",
            },
            {
              id: "general-accountant-production-3",
              title: "Prepare Accounts Receivable and Payable Reports",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "استخدمي AI لتنظيم تقارير العملاء والموردين، وإعداد ملخص للأرصدة المستحقة والفواتير المتأخرة والنزاعات والمبالغ غير المخصصة.",
            },
            {
              id: "general-accountant-production-4",
              title: "Create Month-End Closing Checklists",
              url: "https://www.atlassian.com/work-management/project-management/checklists",
              note: "استخدمي AI لإنشاء Checklist للإقفال تشمل مراجعة الإيرادات والمصروفات والتسويات والإهلاك والمطابقات وميزان المراجعة، مع تحديد المسؤول والموعد وحالة التنفيذ.",
            },
            {
              id: "general-accountant-production-5",
              title: "Prepare Accruals and Prepayments Schedules",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
              note: "استخدمي AI لتنظيم جداول المصروفات المقدمة والمستحقة، وتوضيح الفترة والمبلغ وطريقة التوزيع والمستند المؤيد، مع مراجعة الحسابات والافتراضات.",
            },
            {
              id: "general-accountant-production-6",
              title: "Prepare Fixed Asset and Depreciation Schedules",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
              note: "استخدمي AI للمساعدة في إعداد سجل الأصول وجدول الإهلاك والإضافات والاستبعادات، مع توثيق طريقة الإهلاك والعمر الإنتاجي والقيمة المتبقية المعتمدة.",
            },
            {
              id: "general-accountant-production-7",
              title: "Create Accounting Reconciliation Reports",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
              note: "جهزي ملفًا لكل حساب يتضمن رصيد الأستاذ العام وتفاصيل الرصيد والمستندات والفروقات والإجراءات المطلوبة، واستخدمي AI لصياغة ملخص واضح للمراجع.",
            },
            {
              id: "general-accountant-production-8",
              title: "Prepare Audit Supporting Documents",
              url: "https://www.ifac.org/",
              note: "استخدمي AI لتنظيم Audit Schedules وملفات الدعم وقائمة المستندات المطلوبة، وربط كل رصيد بالمستندات والمطابقات ذات الصلة.",
            },
            {
              id: "general-accountant-production-9",
              title: "Draft Accounting Procedures and SOPs",
              url: "https://www.accaglobal.com/",
              note: "استخدمي AI لتحويل خطوات العمل المتكررة إلى SOPs تشمل الهدف والمسؤوليات والمستندات والخطوات والمراجعة والموافقات والاستثناءات.",
            },
            {
              id: "general-accountant-production-10",
              title: "Prepare Accounting Exception and Handover Reports",
              url: "https://support.microsoft.com/en-us/word",
              note: "استخدمي AI لإعداد تقرير تسليم يوضح الأعمال المنفذة والفروقات المفتوحة والمستندات الناقصة والمخاطر والمهام المطلوبة من المحاسب أو المشرف التالي.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Accounting Automation",
          description:
            "أتمتة الأعمال المتكررة في دورة المحاسبة مع الاحتفاظ بالمراجعة البشرية ونقاط الاعتماد.",
          days: [
            {
              id: "general-accountant-automation-1",
              title: "Automate Invoice Data Extraction",
              url: "https://learn.microsoft.com/en-us/ai-builder/",
              note: "استخدمي OCR وAI لاستخراج رقم الفاتورة والمورد والتاريخ والضريبة والإجمالي من المستندات، ثم أرسلي البيانات إلى قائمة مراجعة قبل إدخالها إلى ERP.",
            },
            {
              id: "general-accountant-automation-2",
              title: "Automate Invoice Approval Routing",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "صممي Workflow يوجه الفاتورة إلى صاحب مركز التكلفة ثم المسؤول صاحب صلاحية الاعتماد، ويرسل تذكيرات عند التأخير ويحفظ سجل الموافقات.",
            },
            {
              id: "general-accountant-automation-3",
              title: "Automate Bank Transaction Matching",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "استخدمي قواعد مطابقة تعتمد على التاريخ والمبلغ والمرجع ووصف الحركة، مع تحويل المعاملات غير المطابقة إلى Exception Queue للمراجعة اليدوية.",
            },
            {
              id: "general-accountant-automation-4",
              title: "Automate Accounts Payable Alerts",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "أنشئي تنبيهات للفواتير المستحقة والفواتير المكررة المحتملة والمبالغ غير المطابقة، بحيث تصل للمحاسب المسؤول قبل موعد الدفع.",
            },
            {
              id: "general-accountant-automation-5",
              title: "Automate Accounts Receivable Follow-Up",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "أعدّي تنبيهات لأعمار ديون العملاء ومواعيد الاستحقاق والمبالغ المتأخرة، مع تجهيز مسودة متابعة للمراجعة قبل إرسال أي رسالة للعميل.",
            },
            {
              id: "general-accountant-automation-6",
              title: "Automate Month-End Task Reminders",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "اربطي جدول الإقفال بمواعيد المهام والمسؤولين، وفعّلي التذكيرات والتصعيد عند التأخير، مع لوحة تعرض نسبة الإنجاز والمهام المتوقفة.",
            },
            {
              id: "general-accountant-automation-7",
              title: "Automate Financial Data Cleaning",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "استخدمي Power Query لتنظيف وتوحيد ملفات البنوك والموردين والمصروفات، وتحويل خطوات التنظيف المتكررة إلى خطوات Refresh قابلة لإعادة الاستخدام.",
            },
            {
              id: "general-accountant-automation-8",
              title: "Automate Accounting Report Refresh",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اربطي مصادر البيانات المعتمدة بلوحات التقارير، وحددي مواعيد التحديث وآلية التحقق من نجاحه، مع تنبيه عند فشل الاتصال أو وجود بيانات ناقصة.",
            },
            {
              id: "general-accountant-automation-9",
              title: "Automate Audit Evidence Organization",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "أنشئي Workflow لتسمية المستندات وتصنيفها حسب الحساب والفترة ونوع المعاملة، وتجهيز قائمة بالمستندات الناقصة قبل تسليم ملف المراجعة.",
            },
            {
              id: "general-accountant-automation-10",
              title: "Automate Accounting Data Validation",
              url: "https://learn.microsoft.com/en-us/power-query/",
              note: "أنشئي اختبارات للتحقق من توازن القيود واكتمال الحقول وصحة التواريخ ومراكز التكلفة، مع تقرير بالاستثناءات بدل تعديل البيانات تلقائيًا.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Accounting Applications",
          description:
            "بناء تطبيقات داخلية صغيرة تساعد المحاسب على متابعة الحسابات والمطابقات والإقفال والرقابة.",
          days: [
            {
              id: "general-accountant-app-1",
              title: "Build an Accounting Reconciliation Tracker",
              url: "https://retool.com/",
              note: "ابني تطبيقًا يعرض الحساب ورصيد ERP ورصيد المستندات والفروقات والمسؤول وحالة المطابقة، مع إمكانية إرفاق الأدلة وتسجيل الملاحظات.",
            },
            {
              id: "general-accountant-app-2",
              title: "Build a Month-End Closing Dashboard",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "صممي لوحة تعرض مهام الإقفال حسب الحساب والمسؤول والموعد والحالة، وتظهر المهام المتأخرة والحسابات التي لم تتم مراجعتها.",
            },
            {
              id: "general-accountant-app-3",
              title: "Build an AP and AR Monitoring App",
              url: "https://www.glideapps.com/",
              note: "ابني واجهة لمتابعة فواتير الموردين والعملاء ومواعيد الاستحقاق والمبالغ المتأخرة والنزاعات والإجراءات التالية، مع صلاحيات حسب المستخدم.",
            },
            {
              id: "general-accountant-app-4",
              title: "Build an Invoice Exception Review Tool",
              url: "https://retool.com/",
              note: "أنشئي شاشة تعرض الفواتير التي اكتشف النظام بها نقصًا أو تكرارًا محتملًا أو اختلافًا في القيمة، وتسمح للمراجع بتوثيق قراره وسبب الاستثناء.",
            },
            {
              id: "general-accountant-app-5",
              title: "Build a Fixed Asset Register Review App",
              url: "https://www.glideapps.com/",
              note: "صممي تطبيقًا يعرض بيانات الأصول ومواقعها وتواريخ الإضافة والإهلاك والاستبعاد، ويتيح متابعة المستندات والمراجعات الدورية.",
            },
            {
              id: "general-accountant-app-6",
              title: "Build an Audit Evidence Tracker",
              url: "https://retool.com/",
              note: "ابني بوابة لمتابعة طلبات المراجع الخارجي والداخلي، والمستندات المطلوبة والمرفوعة والناقصة والمسؤول وتاريخ التسليم.",
            },
            {
              id: "general-accountant-app-7",
              title: "Build an Accounting Policy Knowledge Base",
              url: "https://www.notion.com/",
              note: "أنشئي قاعدة معرفة للسياسات والإجراءات المحاسبية المعتمدة، مع بحث ذكي يجيب من المستندات الرسمية للشركة ويعرض مصدر كل إجابة.",
            },
            {
              id: "general-accountant-app-8",
              title: "Build a Cash and Bank Reconciliation Monitor",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
              note: "ابني لوحة تعرض أرصدة البنوك والصندوق والحركات غير المطابقة والفروقات القديمة، وتساعد على تحديد الحسابات التي تحتاج تدخلًا.",
            },
            {
              id: "general-accountant-app-9",
              title: "Build an Accounting Controls Checklist",
              url: "https://www.glideapps.com/",
              note: "صممي أداة لمراجعة تنفيذ ضوابط الاعتماد وفصل المهام ومراجعة الفواتير والمدفوعات، مع تسجيل نتيجة الاختبار والأدلة والإجراءات التصحيحية.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "General Accountant AI Copilot",
          description:
            "مساعد ذكي للمحاسب العام يتابع الأعمال اليومية ويجهز التحليلات والمسودات، لكنه لا يعتمد القيود أو ينفذ المدفوعات بدلًا من المحاسب.",
          days: [
            {
              id: "general-accountant-agent-1",
              title: "Daily Accounting Operations Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-copilot",
              note: "يستقبل قائمة المعاملات والمهام المصرح بها، ويلخص الفواتير والقيود والمطابقات المطلوبة، ويجهز قائمة أولويات يومية بالمستندات الناقصة والاستثناءات.",
            },
            {
              id: "general-accountant-agent-2",
              title: "Invoice and Journal Entry Review Assistant",
              url: "https://learn.microsoft.com/en-us/ai-builder/",
              note: "يفحص بيانات الفاتورة أو مسودة القيد مقابل قواعد التحقق المعتمدة، ويشير إلى نقص المستندات أو عدم توازن القيد أو اختلاف الحساب المقترح، ثم يحيل الحالة للمراجع.",
            },
            {
              id: "general-accountant-agent-3",
              title: "Reconciliation Investigation Assistant",
              url: "https://www.microsoft.com/en-us/microsoft-copilot",
              note: "يحلل الفروقات في المطابقات ويقترح أسبابًا محتملة وخطوات تحقق، ويربط كل ملاحظة بالحركة والمستند الذي يدعمها.",
            },
            {
              id: "general-accountant-agent-4",
              title: "Month-End Closing Assistant",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يتابع تقدم مهام الإقفال ويعرض المهام المتأخرة والمستندات الناقصة والحسابات غير المطابقة، ويجهز تقرير حالة يوميًا للمحاسب المسؤول.",
            },
            {
              id: "general-accountant-agent-5",
              title: "Accounting Policy and Standards Assistant",
              url: "https://www.ifrs.org/",
              note: "يجيب عن الاستفسارات المحاسبية بالاعتماد على مكتبة السياسات والمعايير المصرح بها، ويذكر المصدر والفقرة ويحول الحالات غير الواضحة للمحاسب الأقدم.",
            },
            {
              id: "general-accountant-agent-6",
              title: "Audit Preparation Assistant",
              url: "https://www.ifac.org/",
              note: "يجمع طلبات المراجعة ويحدد المستندات المطلوبة والناقصة، ويجهز مسودات الردود وجداول الدعم دون إرسالها للمراجع قبل مراجعة المسؤول.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Accounting Operations System",
          description:
            "مجموعة وكلاء متخصصين يتعاونون في دورة المحاسبة؛ كل وكيل مسؤول عن مجموعة مهام، مع بقاء المراجعة والاعتماد النهائي للمحاسب المخول.",
          agents: {
            invoiceAgent: {
              title: "Invoice Processing Agent",
              description:
                "مسؤول عن استقبال الفواتير واستخراج بياناتها وفحص اكتمالها.",
              days: [
                {
                  id: "general-accountant-multi-invoice-1",
                  title: "Extract and Validate Invoice Data",
                  url: "https://learn.microsoft.com/en-us/ai-builder/",
                  note: "يستخرج بيانات المورد ورقم الفاتورة والتاريخ والقيمة والضريبة، ويقارنها بالحقول والمستندات المطلوبة ويحول الحالات الناقصة للمراجعة.",
                },
              ],
            },

            accountsPayableAgent: {
              title: "Accounts Payable Agent",
              description: "يتابع فواتير الموردين والاستحقاقات والمطابقات.",
              days: [
                {
                  id: "general-accountant-multi-ap-1",
                  title: "Monitor Supplier Invoices and Payment Due Dates",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/",
                  note: "يراقب الفواتير المستحقة والفروقات والفواتير المكررة المحتملة، ويجهز قائمة بالمبالغ التي تحتاج مراجعة قبل دورة الدفع.",
                },
              ],
            },

            accountsReceivableAgent: {
              title: "Accounts Receivable Agent",
              description: "يتابع أرصدة العملاء والتحصيلات والفواتير المتأخرة.",
              days: [
                {
                  id: "general-accountant-multi-ar-1",
                  title: "Monitor Customer Balances and Collections",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/",
                  note: "يحلل أعمار الديون والتحصيلات والمبالغ غير المخصصة، ويجهز أولويات المتابعة ومسودات التواصل للمراجعة.",
                },
              ],
            },

            reconciliationAgent: {
              title: "Reconciliation Agent",
              description:
                "يتولى تحليل المطابقات البنكية ومطابقات الحسابات والأرصدة.",
              days: [
                {
                  id: "general-accountant-multi-recon-1",
                  title: "Identify and Investigate Reconciliation Exceptions",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
                  note: "يقارن الأرصدة والحركات بين المصادر، ويصنف الفروقات حسب النوع والعمر والقيمة ويجهز قائمة التحقيقات المطلوبة.",
                },
              ],
            },

            generalLedgerAgent: {
              title: "General Ledger Review Agent",
              description:
                "يراجع بيانات الأستاذ العام وميزان المراجعة ويكشف الأنماط غير المعتادة.",
              days: [
                {
                  id: "general-accountant-multi-gl-1",
                  title: "Review GL Transactions and Trial Balance",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/general-ledger",
                  note: "يرصد القيود غير المعتادة والأرصدة الشاذة والتغيرات الكبيرة، ويربط كل استثناء بالحساب والفترة والمرجع المحاسبي.",
                },
              ],
            },

            taxAgent: {
              title: "Tax Documentation Agent",
              description:
                "يساعد في تنظيم المستندات والتسويات الضريبية والتحقق من اكتمالها.",
              days: [
                {
                  id: "general-accountant-multi-tax-1",
                  title:
                    "Review Tax Documentation and Reconciliation Exceptions",
                  url: "https://www.eta.gov.eg/",
                  note: "يقارن بيانات الفواتير والملخصات الضريبية بالسجلات المتاحة، ويحدد الفروقات والمستندات الناقصة، دون تقديم إقرار أو اعتماد معالجة ضريبية.",
                },
              ],
            },

            fixedAssetsAgent: {
              title: "Fixed Assets Agent",
              description:
                "يتابع سجل الأصول الثابتة والإهلاك والإضافات والاستبعادات.",
              days: [
                {
                  id: "general-accountant-multi-assets-1",
                  title: "Review Fixed Asset Register and Depreciation",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
                  note: "يراجع سجل الأصول ومواعيد الإهلاك والإضافات والاستبعادات، ويشير إلى السجلات غير المكتملة أو غير المتسقة.",
                },
              ],
            },

            inventoryAgent: {
              title: "Inventory Accounting Agent",
              description:
                "يراقب الفروقات بين حركة المخزون والسجلات المحاسبية.",
              days: [
                {
                  id: "general-accountant-multi-inventory-1",
                  title: "Analyze Inventory and Costing Differences",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
                  note: "يراجع حركات المخزون وتكلفة الأصناف والفروقات بين تقارير المخازن والأستاذ العام، ويجهز استثناءات للمحاسب المسؤول.",
                },
              ],
            },

            closingAgent: {
              title: "Month-End Closing Agent",
              description: "ينسق مهام الإقفال ويتابع حالة الحسابات والتسويات.",
              days: [
                {
                  id: "general-accountant-multi-close-1",
                  title: "Coordinate Month-End Closing Tasks",
                  url: "https://learn.microsoft.com/en-us/power-automate/",
                  note: "يتابع مهام الإقفال والمسؤولين والمواعيد، ويكتشف التأخير والحسابات غير المكتملة ويصدر تقرير تقدم.",
                },
              ],
            },

            auditAgent: {
              title: "Audit Support Agent",
              description: "ينظم طلبات المراجعة والأدلة والمستندات الداعمة.",
              days: [
                {
                  id: "general-accountant-multi-audit-1",
                  title: "Prepare Audit Evidence and Supporting Schedules",
                  url: "https://www.ifac.org/",
                  note: "يربط طلبات المراجع بالمستندات وجداول الدعم، ويحدد الأدلة الناقصة ويجهز مسودات الردود للمراجعة.",
                },
              ],
            },

            controlsAgent: {
              title: "Internal Controls Agent",
              description: "يراجع تنفيذ ضوابط المحاسبة والاعتماد وفصل المهام.",
              days: [
                {
                  id: "general-accountant-multi-controls-1",
                  title: "Monitor Accounting Control Exceptions",
                  url: "https://www.coso.org/",
                  note: "يراجع سجلات الموافقات وصلاحيات المستخدمين والاستثناءات، ويشير إلى المعاملات التي قد تخالف ضوابط الشركة.",
                },
              ],
            },

            reportingAgent: {
              title: "Accounting Reporting Agent",
              description: "يجهز ملخصات الأرصدة والمطابقات وحالة الإقفال.",
              days: [
                {
                  id: "general-accountant-multi-report-1",
                  title: "Generate Accounting Operations Reports",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع مؤشرات الحسابات والمطابقات والمهام المفتوحة، ويجهز تقارير متابعة يومية وشهرية للمحاسب المسؤول.",
                },
              ],
            },

            orchestrationAgent: {
              title: "Accounting Workflow Orchestrator",
              description:
                "ينسق تسليم المهام بين الوكلاء ويتأكد من اكتمال المخرجات والمراجعات.",
              days: [
                {
                  id: "general-accountant-multi-orchestrator-1",
                  title: "Coordinate Accounting Workflow and Escalations",
                  url: "https://learn.microsoft.com/en-us/power-automate/",
                  note: "يتابع انتقال المستند من الاستخراج إلى المراجعة والمطابقة والتسجيل والإقفال، ويوقف المسار عند وجود استثناء يحتاج موافقة بشرية.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Junior Accountant
     * ----------------------------------------------------- */

    skills: [
      "General Accounting",
      "Financial Accounting",
      "Advanced Bookkeeping",
      "Double-Entry Accounting",
      "Accounting Principles",
      "Accrual Basis Accounting",
      "Cash Basis Accounting",
      "Accounting Standards",
      "IFRS",
      "IAS Standards",
      "GAAP Fundamentals",
      "Chart of Accounts Management",
      "General Ledger Management",
      "Subsidiary Ledger Management",
      "Journal Entry Preparation",
      "Journal Entry Review",
      "Journal Entry Approval",
      "Ledger Posting",
      "Trial Balance Preparation",
      "Adjusted Trial Balance",
      "Account Reconciliation",
      "Balance Sheet Reconciliation",
      "Bank Reconciliation",
      "Intercompany Reconciliation",
      "Control Account Reconciliation",
      "Accounts Payable Management",
      "Accounts Receivable Management",
      "Customer Account Reconciliation",
      "Supplier Account Reconciliation",
      "Accounts Aging Analysis",
      "Credit Control Fundamentals",
      "Revenue Recognition",
      "IFRS 15",
      "Expense Recognition",
      "Inventory Accounting",
      "Inventory Valuation",
      "FIFO Inventory Method",
      "Weighted Average Cost Method",
      "Cost of Goods Sold",
      "Cost Accounting Fundamentals",
      "Fixed Asset Accounting",
      "Fixed Asset Register Management",
      "Asset Capitalization",
      "Depreciation Accounting",
      "Asset Impairment",
      "IAS 16",
      "IAS 36",
      "Prepaid Expense Accounting",
      "Accrued Expense Accounting",
      "Deferred Revenue Accounting",
      "Provisions Accounting",
      "IAS 37",
      "Lease Accounting",
      "IFRS 16",
      "Foreign Currency Accounting",
      "Foreign Exchange Revaluation",
      "IAS 21",
      "Payroll Accounting",
      "Employee Benefits Accounting",
      "VAT Accounting",
      "Input VAT Reconciliation",
      "Output VAT Reconciliation",
      "Tax Compliance",
      "Tax Reconciliation",
      "Electronic Invoicing",
      "Tax Documentation",
      "Egyptian Tax Regulations",
      "Financial Statement Preparation",
      "Income Statement Preparation",
      "Statement of Financial Position",
      "Balance Sheet Preparation",
      "Cash Flow Statement Preparation",
      "Statement of Changes in Equity",
      "Financial Reporting",
      "Month-End Closing",
      "Year-End Closing",
      "Closing Entries",
      "Opening Balances Review",
      "Financial Cut-Off Procedures",
      "Financial Data Validation",
      "Financial Variance Analysis",
      "Budget vs Actual Analysis",
      "Expense Analysis",
      "Revenue Analysis",
      "Profitability Analysis",
      "Working Capital Analysis",
      "Cash Flow Analysis",
      "Financial Ratio Analysis",
      "Management Reporting",
      "Audit Preparation",
      "External Audit Coordination",
      "Internal Audit Support",
      "Audit Trail Management",
      "Internal Controls",
      "Segregation of Duties",
      "Financial Risk Awareness",
      "Accounting Policies and Procedures",
      "Financial Documentation",
      "Financial Record Management",
      "ERP Financial Modules",
      "SAP S/4HANA Finance",
      "Oracle NetSuite",
      "Microsoft Dynamics 365 Finance",
      "Odoo Accounting",
      "QuickBooks",
      "Xero",
      "Sage Accounting",
      "TallyPrime",
      "Microsoft Excel",
      "Advanced Excel",
      "Excel Pivot Tables",
      "Excel Financial Formulas",
      "XLOOKUP and VLOOKUP",
      "SUMIFS and COUNTIFS",
      "Power Query",
      "Power Pivot",
      "Microsoft Power BI",
      "DAX Fundamentals",
      "Google Sheets",
      "SQL Fundamentals",
      "Microsoft Word",
      "Microsoft PowerPoint",
      "Microsoft Outlook",
      "SharePoint",
      "Attention to Detail",
      "Analytical Thinking",
      "Financial Problem Solving",
      "Numerical Accuracy",
      "Critical Thinking",
      "Time Management",
      "Task Prioritization",
      "Deadline Management",
      "Professional Communication",
      "Cross-Functional Collaboration",
      "Stakeholder Coordination",
      "Team Supervision",
      "Review and Delegation",
      "Confidentiality",
      "Professional Ethics",
      "Compliance Awareness",
      "Process Improvement",
      "Continuous Learning",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Junior Accountant باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المحاسبة والمالية / المحاسبة العامة",
      level: "مستوى متوسط",
      title: "General Accountant",
      arabicTitle: "محاسب عام",
      intro:
        "تعرّف على دور المحاسب العام في إدارة العمليات المحاسبية اليومية، ومراجعة الحسابات والتسويات، وإعداد القوائم المالية، ومتابعة الإقفالات والالتزامات الضريبية والرقابة على دقة البيانات المالية.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "عن وظيفة المحاسب العام",
      roleSummaryText:
        "المحاسب العام مسؤول عن إدارة ومراجعة نطاق واسع من العمليات والحسابات المالية داخل المؤسسة، بدايةً من تسجيل المعاملات وترحيلها إلى الأستاذ العام، مرورًا بمطابقة حسابات العملاء والموردين والبنوك والمخزون والأصول، وحتى إعداد التسويات والإقفالات الدورية والقوائم المالية. يتأكد من تطبيق السياسات المحاسبية والمعايير ذات الصلة، ومراجعة المعالجات الضريبية، والحفاظ على دقة السجلات والضوابط الداخلية. كما يساهم في تحليل النتائج المالية وتقديم تقارير موثوقة للإدارة والمساعدة في أعمال المراجعة الداخلية والخارجية.",
      focus: "المهام والمسؤوليات الأساسية",
      focusItems: [
        "إدارة ومراجعة القيود اليومية ودفتر الأستاذ العام والدفاتر المساعدة.",
        "تنفيذ ومراجعة التسويات البنكية ومطابقات العملاء والموردين والحسابات الأخرى.",
        "متابعة الإيرادات والمصروفات والمخزون والأصول الثابتة والإهلاك.",
        "تطبيق المعالجات المحاسبية المناسبة وفق المعايير والسياسات المعتمدة.",
        "مراجعة ضريبة القيمة المضافة والمستندات والفواتير والالتزامات الضريبية.",
        "إدارة إجراءات الإقفال الشهري والسنوي وإعداد ميزان المراجعة المعدل.",
        "إعداد ومراجعة القوائم المالية والتقارير الدورية للإدارة.",
        "دعم أعمال المراجعة والتدقيق وتعزيز الرقابة الداخلية ودقة البيانات.",
      ],
      organize: "حدود الدور والتخصصات القريبة",
      organizeText:
        "المحاسب العام يتولى نطاقًا واسعًا من الحسابات والتسويات والإقفالات والتقارير المالية، وقد يكون مسؤولًا عن دورة محاسبية كاملة في الشركات الصغيرة والمتوسطة. يختلف عن Junior Accountant الذي ينفذ مهامًا محاسبية تحت الإشراف، وعن Accounts Payable Accountant وAccounts Receivable Accountant اللذين يركزان على حسابات الموردين والعملاء. أما Cost Accountant فيركز على تحليل التكاليف وتكلفة الإنتاج، وFinancial Reporting Accountant يركز على إعداد التقارير والقوائم والإفصاحات، بينما Senior Accountant يتولى عادةً مراجعة الأعمال الأكثر تعقيدًا والإشراف على جودة المعالجات المحاسبية. تختلف هذه الحدود والمسميات حسب حجم المؤسسة وهيكل الإدارة المالية.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومجتمعات ومصادر تعليمية تساعدك على تطوير المعرفة المحاسبية وتطبيق المعايير والأنظمة المالية في بيئة العمل.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة المحاسب العام",
      dayIntro:
        "استكشف طبيعة العمل اليومي للمحاسب العام، من مراجعة القيود والتسويات إلى إدارة الإقفالات وتحليل النتائج وإعداد التقارير المالية.",
      junior: "محاسب عام",
      senior: "محاسب عام أول",
      noDaysJunior: "لا توجد مهام يومية مضافة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى المتقدم حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يختلف نطاق مسؤوليات المحاسب العام حسب حجم الشركة وهيكل الإدارة المالية. في المؤسسات الصغيرة قد يدير الدورة المحاسبية بالكامل، بينما يعمل في المؤسسات الكبيرة ضمن فريق متخصص وتحت إشراف Accounting Manager أو Financial Controller. معرفة IFRS والأنظمة الضريبية المحلية مطلوبة بحسب طبيعة النشاط والدولة.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك في تعلم هذا التخصص وفق آلية المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Accounting & Finance / General Accounting",
      level: "Mid-Level",
      title: "General Accountant",
      arabicTitle: "General Accountant",
      intro:
        "Explore the role of a General Accountant in managing daily accounting operations, reviewing accounts and reconciliations, preparing financial statements, overseeing closing activities, and monitoring tax compliance and financial data accuracy.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the General Accountant Role",
      roleSummaryText:
        "A General Accountant manages and reviews a broad range of an organization's financial and accounting activities. The role covers recording and posting transactions to the general ledger, reconciling customer, supplier, bank, inventory, and fixed asset accounts, preparing adjusting entries and periodic closings, and supporting financial statement preparation. The General Accountant ensures compliance with applicable accounting standards and internal policies, reviews tax treatments, and maintains accurate financial records and internal controls. The role also contributes to financial performance analysis, management reporting, and internal and external audit activities.",
      focus: "Core Responsibilities",
      focusItems: [
        "Manage and review journal entries, the general ledger, and subsidiary ledgers.",
        "Perform and review bank reconciliations and customer, supplier, and other account reconciliations.",
        "Monitor revenue, expenses, inventory, fixed assets, and depreciation.",
        "Apply appropriate accounting treatments in accordance with approved standards and policies.",
        "Review VAT, invoices, supporting documents, and tax obligations.",
        "Manage month-end and year-end closing procedures and prepare adjusted trial balances.",
        "Prepare and review financial statements and periodic management reports.",
        "Support audit activities and strengthen internal controls and financial data accuracy.",
      ],
      organize: "Role Boundaries and Related Specializations",
      organizeText:
        "A General Accountant handles a broad range of accounts, reconciliations, closing activities, and financial reports. In smaller and medium-sized businesses, the role may cover the entire accounting cycle. A Junior Accountant performs accounting tasks under supervision, while Accounts Payable and Accounts Receivable Accountants focus on supplier and customer accounts respectively. A Cost Accountant specializes in cost analysis and production costing, while a Financial Reporting Accountant focuses on financial statements, reporting, and disclosures. A Senior Accountant typically reviews more complex accounting work and supervises the quality of accounting treatments. These boundaries and job titles vary according to company size and finance team structure.",
      sourceTitle: "Learning Sources",
      sourceHelp:
        "Channels, communities, and educational resources that help develop accounting knowledge and apply standards and financial systems in the workplace.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a General Accountant",
      dayIntro:
        "Explore the daily work of a General Accountant, from reviewing journal entries and reconciliations to managing closing activities, analyzing results, and preparing financial reports.",
      junior: "General Accountant",
      senior: "Senior General Accountant",
      noDaysJunior: "No daily tasks have been added for this level yet.",
      noDaysSenior: "No daily tasks have been added for the senior level yet.",
      dayNumber: "Task",
      profileNote:
        "The scope of a General Accountant's responsibilities depends on company size and finance team structure. In smaller businesses, the role may manage the entire accounting cycle, while in larger organizations it operates within a specialized team under an Accounting Manager or Financial Controller. IFRS knowledge and local tax regulations are required depending on the industry and country.",
      tabList: "Role Sections",
      savingNote:
        "Your learning progress for this role is saved through the central engine.",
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
      "[General Accountant] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "07-general-accountant",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[General Accountant] Failed to register profile.");
    return;
  }

  console.info("[General Accountant] Profile registered successfully.");
})();
