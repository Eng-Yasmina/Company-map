(() => {
  "use strict";

  /* =========================================================
   * 1. Senior Accountant DATA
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
          note: "مراجعات مرئية للمحاسبة المالية والقيود والتسويات والقوائم المالية، تساعد على ترسيخ الأساس المحاسبي ومراجعة المعالجات قبل اعتمادها.",
        },
        {
          id: "youtube-2",
          title: "Edspira",
          url: "https://www.youtube.com/@Edspira",
          note: "شرح متقدم للمحاسبة المالية والإدارية والتكاليف وتحليل القوائم، مع مسائل تطبيقية على المعالجات المحاسبية.",
        },
        {
          id: "youtube-3",
          title: "Farhat Lectures",
          url: "https://www.youtube.com/@FarhatLectures",
          note: "دروس في Intermediate Accounting وAdvanced Accounting وAuditing وIFRS، مفيدة لمراجعة المعاملات المعقدة والتقديرات المحاسبية.",
        },
        {
          id: "youtube-4",
          title: "ACCA",
          url: "https://www.youtube.com/@ACCAOfficial",
          note: "محتوى مهني عن التقارير المالية والمعايير والمراجعة والحوكمة والتطوير المهني للمحاسبين ذوي الخبرة.",
        },
        {
          id: "youtube-5",
          title: "IFRS Foundation",
          url: "https://www.youtube.com/@IFRSFoundation",
          note: "مواد رسمية حول المعايير الدولية للتقارير المالية وتطوراتها، مع مناقشات تساعد على فهم متطلبات العرض والإفصاح.",
        },
        {
          id: "youtube-6",
          title: "AICPA & CIMA",
          url: "https://www.youtube.com/@AICPACIMA",
          note: "محتوى في المحاسبة والإدارة المالية والرقابة وإدارة المخاطر والتحول الرقمي والقيادة داخل الإدارات المالية.",
        },
        {
          id: "youtube-7",
          title: "The Finance Storyteller",
          url: "https://www.youtube.com/@TheFinanceStoryteller",
          note: "شرح عملي لتحليل القوائم المالية ومؤشرات الأداء والربحية والسيولة ورأس المال العامل، وربط النتائج المحاسبية بقرارات الإدارة.",
        },
        {
          id: "youtube-8",
          title: "SAP",
          url: "https://www.youtube.com/@SAP",
          note: "محتوى حول أنظمة ERP والعمليات المالية المتكاملة، بما يشمل الإقفال والتقارير وإدارة الحسابات والرقابة على البيانات.",
        },
        {
          id: "youtube-9",
          title: "Microsoft Mechanics",
          url: "https://www.youtube.com/@MicrosoftMechanics",
          note: "شروحات لبيئة Microsoft وأدوات البيانات والإنتاجية التي يمكن توظيفها في تحسين التقارير المالية وسير العمل.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "ACCA",
          url: "https://www.facebook.com/ACCA.Official",
          note: "متابعة التطورات المهنية والمعايير والموضوعات المتقدمة في المحاسبة والتقارير المالية.",
        },
        {
          id: "facebook-2",
          title: "AICPA & CIMA",
          url: "https://www.facebook.com/AICPA",
          note: "محتوى حول القيادة المالية والمحاسبة المهنية والحوكمة وإدارة المخاطر والرقابة الداخلية.",
        },
        {
          id: "facebook-3",
          title: "IFRS Foundation",
          url: "https://www.facebook.com/IFRSFoundation",
          note: "متابعة إصدارات وتحديثات المعايير الدولية للتقارير المالية والمواد الرسمية المرتبطة بها.",
        },
        {
          id: "facebook-4",
          title: "SAP",
          url: "https://www.facebook.com/SAP",
          note: "متابعة أخبار وتطبيقات أنظمة ERP والتحول الرقمي والعمليات المالية داخل المؤسسات.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "ACCA",
          url: "https://www.instagram.com/acca/",
          note: "محتوى مهني عن المحاسبة والتقارير المالية والشهادات والتطورات في سوق العمل.",
        },
        {
          id: "instagram-2",
          title: "AICPA & CIMA",
          url: "https://www.instagram.com/aicpa_cima/",
          note: "محتوى حول الإدارة المالية والقيادة المهنية والرقابة والمهارات المتقدمة للمحاسبين.",
        },
        {
          id: "instagram-3",
          title: "IFRS Foundation",
          url: "https://www.instagram.com/ifrsfoundation/",
          note: "متابعة أخبار المعايير الدولية للتقارير المالية والمبادرات التعليمية والمهنية.",
        },
        {
          id: "instagram-4",
          title: "SAP",
          url: "https://www.instagram.com/sap/",
          note: "التعرف على تطبيقات الأنظمة المؤسسية والعمليات المالية والتحول الرقمي.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "ACCA",
          url: "https://www.tiktok.com/@acca",
          note: "محتوى قصير عن المحاسبة المهنية والتطوير الوظيفي والموضوعات المالية.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "أفكار مختصرة عن أدوات الإنتاجية والتحليل الرقمي التي يمكن الاستفادة منها في بيئة العمل المالي.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "AccountingWEB",
          url: "https://www.accountingweb.co.uk/",
          note: "منصة مهنية لمناقشة الممارسات المحاسبية والضرائب والتقارير والإدارة المالية والتحديات العملية التي تواجه المحاسبين.",
        },
        {
          id: "community-2",
          title: "ACCA Global",
          url: "https://www.accaglobal.com/",
          note: "مصادر ومجتمع مهني للتطوير المستمر ومتابعة المعايير والممارسات المحاسبية والموضوعات المتقدمة.",
        },
        {
          id: "community-3",
          title: "AICPA & CIMA",
          url: "https://www.aicpa-cima.com/",
          note: "منصة مهنية تجمع موارد المحاسبة والتقارير والرقابة والإدارة المالية والقيادة المهنية.",
        },
        {
          id: "community-4",
          title: "IFRS Foundation",
          url: "https://www.ifrs.org/",
          note: "المصدر الرسمي للمعايير الدولية للتقارير المالية والتحديثات والمواد التوضيحية المتعلقة بالتطبيق والإفصاح.",
        },
        {
          id: "community-5",
          title: "Accounting Stack Exchange",
          url: "https://accounting.stackexchange.com/",
          note: "مجتمع أسئلة وإجابات لمناقشة المعالجات المحاسبية والتسويات والتصنيف والعرض والإشكالات الفنية.",
        },
        {
          id: "community-6",
          title: "r/Accounting",
          url: "https://www.reddit.com/r/Accounting/",
          note: "مجتمع لتبادل الخبرات المهنية ومناقشة تحديات الإقفال والمراجعة والأنظمة المحاسبية والمسارات الوظيفية.",
        },
        {
          id: "community-7",
          title: "Institute of Management Accountants",
          url: "https://www.imanet.org/",
          note: "مجتمع مهني يهتم بالمحاسبة الإدارية والتحليل المالي والرقابة وإدارة الأداء واتخاذ القرارات.",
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
        note: "المرجع الأساسي لمراجعة متطلبات المعايير الدولية، وتقييم المعالجات المحاسبية المعقدة، وتحديد متطلبات القياس والعرض والإفصاح.",
      },
      {
        id: "knowledge-2",
        title: "IAS 1 – Presentation of Financial Statements",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
        note: "مراجعة هيكل القوائم المالية وتصنيف الأصول والالتزامات والإيرادات والمصروفات ومتطلبات العرض والإفصاح.",
      },
      {
        id: "knowledge-3",
        title: "IFRS 15 – Revenue from Contracts with Customers",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
        note: "تحليل العقود وتحديد التزامات الأداء وتوقيت الاعتراف بالإيرادات والمعاملات التي تتضمن خصومات أو تعديلات أو أكثر من عنصر أداء.",
      },
      {
        id: "knowledge-4",
        title: "IAS 2 – Inventories",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
        note: "مراجعة طرق تقييم المخزون وتكلفته وصافي القيمة القابلة للتحقق ومعالجة الهبوط والفروقات وتأثيرها على تكلفة المبيعات.",
      },
      {
        id: "knowledge-5",
        title: "IAS 16 – Property, Plant and Equipment",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
        note: "مراجعة رسملة الأصول والإهلاك والتقديرات المحاسبية والاستبعادات وإعادة التقييم، والتحقق من سلامة سجل الأصول الثابتة.",
      },
      {
        id: "knowledge-6",
        title: "IAS 36 – Impairment of Assets",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-36-impairment-of-assets/",
        note: "تقييم مؤشرات انخفاض قيمة الأصول ومراجعة القيمة القابلة للاسترداد والوحدات المولدة للنقد والافتراضات المستخدمة في الاختبارات.",
      },
      {
        id: "knowledge-7",
        title: "IAS 37 – Provisions and Contingencies",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-37-provisions-contingent-liabilities-and-contingent-assets/",
        note: "مراجعة المخصصات والالتزامات المحتملة والمطالبات القانونية، وتقييم شروط الاعتراف والقياس والإفصاح.",
      },
      {
        id: "knowledge-8",
        title: "IFRS 16 – Leases",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-16-leases/",
        note: "مراجعة عقود الإيجار وقياس أصول حق الاستخدام والتزامات الإيجار ومعدلات الخصم والتعديلات والإنهاءات.",
      },
      {
        id: "knowledge-9",
        title: "IAS 21 – Foreign Exchange",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-21-the-effects-of-changes-in-foreign-exchange-rates/",
        note: "مراجعة المعاملات والأرصدة بالعملات الأجنبية وفروقات الصرف وإعادة التقييم ومتطلبات ترجمة العمليات الأجنبية.",
      },
      {
        id: "knowledge-10",
        title: "IAS 12 – Income Taxes",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-12-income-taxes/",
        note: "فهم الضرائب الحالية والمؤجلة والفروق المؤقتة والاعتراف بالأصول والالتزامات الضريبية والإفصاحات المرتبطة بها.",
      },
      {
        id: "knowledge-11",
        title: "IAS 7 – Statement of Cash Flows",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows/",
        note: "مراجعة إعداد قائمة التدفقات النقدية وتصنيف الأنشطة التشغيلية والاستثمارية والتمويلية والتسويات بين الأرباح والتدفقات.",
      },
      {
        id: "knowledge-12",
        title: "IFRS 10 – Consolidated Financial Statements",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
        note: "فهم مبادئ توحيد القوائم المالية وتحديد السيطرة ومعالجة الشركات التابعة والاستبعادات بين الشركات عند إعداد التقارير المجمعة.",
      },
      {
        id: "knowledge-13",
        title: "IAS 24 – Related Party Disclosures",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-24-related-party-disclosures/",
        note: "تحديد الأطراف ذات العلاقة ومراجعة المعاملات والأرصدة والإفصاحات المطلوبة لتجنب نقص المعلومات أو عرضها بصورة غير صحيحة.",
      },
      {
        id: "knowledge-14",
        title: "IFRS 9 – Financial Instruments",
        url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-9-financial-instruments/",
        note: "فهم تصنيف وقياس الأدوات المالية ومبادئ الخسائر الائتمانية المتوقعة، بالتعاون مع المختصين عند التعامل مع المعاملات المعقدة.",
      },
      {
        id: "knowledge-15",
        title: "ACCA Strategic Professional – Financial Reporting",
        url: "https://www.accaglobal.com/",
        note: "تطوير القدرة على تطبيق المعايير وتحليل المعاملات المتقدمة وإعداد تقارير مالية دقيقة والتعامل مع المسائل المحاسبية المركبة.",
      },
      {
        id: "knowledge-16",
        title: "ACCA Audit and Assurance",
        url: "https://www.accaglobal.com/",
        note: "فهم إجراءات المراجعة والأدلة ومخاطر التحريف الجوهري والضوابط الداخلية وكيفية تجهيز الحسابات وملفات الدعم للمراجعين.",
      },
      {
        id: "knowledge-17",
        title: "Corporate Finance Institute – Accounting",
        url: "https://corporatefinanceinstitute.com/resources/accounting/",
        note: "مواد متقدمة حول تحليل القوائم المالية والإقفال وإعداد التقارير والتقييمات المالية والرقابة على الأداء.",
      },
      {
        id: "knowledge-18",
        title: "COSO Internal Control Framework",
        url: "https://www.coso.org/",
        note: "دراسة إطار الرقابة الداخلية وتقييم تصميم الضوابط وفعاليتها، وفصل المهام وإدارة المخاطر والحد من الأخطاء والاحتيال.",
      },
      {
        id: "knowledge-19",
        title: "The Institute of Internal Auditors",
        url: "https://www.theiia.org/",
        note: "مصادر حول المراجعة الداخلية والحوكمة وإدارة المخاطر والرقابة، وكيفية التعامل مع الملاحظات وخطط الإجراءات التصحيحية.",
      },
      {
        id: "knowledge-20",
        title: "AICPA & CIMA – Financial Reporting Resources",
        url: "https://www.aicpa-cima.com/resources",
        note: "مراجع مهنية في التقارير المالية والرقابة وإدارة الأداء والقيادة المالية والتطوير المستمر.",
      },
      {
        id: "knowledge-21",
        title: "IMA – Management Accounting Resources",
        url: "https://www.imanet.org/",
        note: "تعميق المعرفة بالمحاسبة الإدارية وتحليل التكاليف والموازنات ومؤشرات الأداء والرقابة واتخاذ القرارات.",
      },
      {
        id: "knowledge-22",
        title: "Microsoft Excel Advanced Training",
        url: "https://support.microsoft.com/en-us/excel",
        note: "تطوير استخدام Excel في مراجعة البيانات المالية الكبيرة، وبناء جداول التسوية والنماذج والتحليلات باستخدام الدوال المتقدمة والجداول المحورية.",
      },
      {
        id: "knowledge-23",
        title: "Microsoft Power Query Documentation",
        url: "https://learn.microsoft.com/en-us/power-query/",
        note: "تعلم أتمتة استيراد وتنظيف ودمج البيانات المحاسبية من أنظمة وملفات متعددة، مع بناء خطوات تحويل قابلة لإعادة الاستخدام.",
      },
      {
        id: "knowledge-24",
        title: "Microsoft Power BI Learning",
        url: "https://learn.microsoft.com/en-us/training/powerplatform/power-bi/",
        note: "بناء نماذج بيانات مالية ولوحات مؤشرات للإدارة، وتحليل الإيرادات والمصروفات والسيولة والانحرافات باستخدام DAX.",
      },
      {
        id: "knowledge-25",
        title: "SAP Learning – Financial Accounting",
        url: "https://learning.sap.com/",
        note: "التعمق في عمليات SAP Finance، بما يشمل الأستاذ العام والحسابات المدينة والدائنة والأصول والإقفال والتقارير.",
      },
      {
        id: "knowledge-26",
        title: "Oracle NetSuite Documentation",
        url: "https://docs.oracle.com/en/cloud/saas/netsuite/",
        note: "مرجع لتطبيقات ERP المالية وإدارة الحسابات والتسويات والضرائب والتقارير والصلاحيات وسير العمل.",
      },
      {
        id: "knowledge-27",
        title: "Microsoft Dynamics 365 Finance Documentation",
        url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
        note: "دراسة العمليات المالية في Dynamics 365، وإعداد الحسابات وإدارة الأصول والإقفال والتقارير والضوابط.",
      },
      {
        id: "knowledge-28",
        title: "Egyptian Tax Authority",
        url: "https://www.eta.gov.eg/",
        note: "المصدر الرسمي لمتابعة التشريعات والقرارات والإجراءات الضريبية المصرية، ومتطلبات ضريبة القيمة المضافة والفاتورة والإيصال الإلكتروني.",
      },
      {
        id: "knowledge-29",
        title: "Egyptian Tax Legislation and E-Invoicing",
        url: "https://www.eta.gov.eg/",
        note: "مراجعة التعليمات الرسمية المتعلقة بالمنظومة الضريبية والفاتورة الإلكترونية والإقرارات والتسويات، مع التحقق من آخر التعديلات السارية.",
      },
      {
        id: "knowledge-30",
        title: "OECD – International Tax Standards",
        url: "https://www.oecd.org/en/topics/tax.html",
        note: "التعرف على المبادئ والتطورات الضريبية الدولية، خاصة عند التعامل مع شركات متعددة الجنسيات أو معاملات عابرة للحدود.",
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
          note: "الاعتماد على نظام القيد المزدوج في تسجيل المعاملات المالية، بحيث يكون لكل قيد طرف مدين وطرف دائن، مع التأكد من توازن القيود وصحة المعالجة.",
        },
        {
          id: "before-2",
          title: "Chart of Accounts (COA)",
          year: null,
          url: "",
          note: "مراجعة دليل الحسابات والتأكد من صحة تصنيف الحسابات وترميزها، وربطها بالقوائم المالية ومراكز التكلفة والإدارات.",
        },
        {
          id: "before-3",
          title: "General Ledger Review",
          year: null,
          url: "",
          note: "مراجعة دفتر الأستاذ العام وتحليل حركة الحسابات والأرصدة واكتشاف القيود غير المعتادة والأرصدة المدينة أو الدائنة غير الطبيعية.",
        },
        {
          id: "before-4",
          title: "Journal Entry Review & Approval",
          year: null,
          url: "",
          note: "مراجعة القيود اليومية والتأكد من صحة الحسابات والمبالغ والفترات والمستندات المؤيدة، واعتماد القيود وفق مصفوفة الصلاحيات.",
        },
        {
          id: "before-5",
          title: "Trial Balance Review",
          year: null,
          url: "",
          note: "مراجعة ميزان المراجعة وتحليل الأرصدة غير الطبيعية ومتابعة الحسابات المعلقة والتأكد من جاهزية الأرصدة لإعداد القوائم المالية.",
        },
        {
          id: "before-6",
          title: "Account Reconciliation",
          year: null,
          url: "",
          note: "إعداد ومراجعة مطابقات الحسابات بين الأستاذ العام والدفاتر المساعدة والمستندات الخارجية، وتوثيق الفروق وأسبابها وخطة تسويتها.",
        },
        {
          id: "before-7",
          title: "Bank & Cash Reconciliation",
          year: null,
          url: "",
          note: "مراجعة مطابقات البنوك والصندوق والتحويلات والشيكات والرسوم البنكية، والتحقق من البنود المعلقة ومتابعة تسويتها.",
        },
        {
          id: "before-8",
          title: "Accounts Payable & Receivable Control",
          year: null,
          url: "",
          note: "مراجعة أرصدة العملاء والموردين والفواتير والمدفوعات والتحصيلات، والتحقق من المطابقات والأرصدة المتأخرة والقيود غير المسواة.",
        },
        {
          id: "before-9",
          title: "Intercompany Reconciliation",
          year: null,
          url: "",
          note: "مطابقة المعاملات والأرصدة بين الشركات التابعة أو الفروع داخل المجموعة، والتحقق من الفروق وتنسيق تسويتها قبل إعداد التقارير الموحدة.",
        },
        {
          id: "before-10",
          title: "Accruals & Prepayments Review",
          year: null,
          url: "",
          note: "مراجعة المصروفات والإيرادات المستحقة والمقدمة، والتحقق من صحة التقديرات وتوقيت الاعتراف والتسويات الدورية.",
        },
        {
          id: "before-11",
          title: "Fixed Asset Accounting & Depreciation",
          year: null,
          url: "",
          note: "مراجعة سجل الأصول والإضافات والاستبعادات والعمر الإنتاجي وطرق الإهلاك، والتحقق من صحة مصروف الإهلاك والقيم الدفترية.",
        },
        {
          id: "before-12",
          title: "Inventory Valuation & Reconciliation",
          year: null,
          url: "",
          note: "مراجعة تقييم المخزون وتكلفة البضاعة المباعة والجرد الفعلي والفروق، والتحقق من تطبيق طريقة التقييم والسياسة المحاسبية المعتمدة.",
        },
        {
          id: "before-13",
          title: "Revenue Recognition",
          year: null,
          url: "",
          note: "مراجعة توقيت وقيمة الاعتراف بالإيرادات وفق العقود والتزامات الأداء والمعايير المحاسبية، والتحقق من عدم تسجيل الإيراد في فترة غير صحيحة.",
        },
        {
          id: "before-14",
          title: "Month-End Closing",
          year: null,
          url: "",
          note: "إدارة ومراجعة خطوات الإقفال الشهري، بما يشمل القيود والتسويات والمطابقات والإهلاك والاستحقاقات ومراجعة ميزان المراجعة.",
        },
        {
          id: "before-15",
          title: "Year-End Closing",
          year: null,
          url: "",
          note: "الإشراف على الإقفال السنوي ومراجعة الأرصدة والجرد والتسويات والمخصصات والقيود الختامية وتجهيز الحسابات للمراجعة الخارجية.",
        },
        {
          id: "before-16",
          title: "Financial Statements Preparation",
          year: null,
          url: "",
          note: "إعداد ومراجعة قائمة الدخل وقائمة المركز المالي وقائمة التدفقات النقدية والإيضاحات، والتأكد من اتساق الأرقام والتصنيفات والإفصاحات.",
        },
        {
          id: "before-17",
          title: "IFRS & Egyptian Accounting Standards",
          year: null,
          url: "",
          note: "تطبيق المعايير الدولية والمعايير المحاسبية المصرية ذات الصلة، وتحليل أثرها على الاعتراف والقياس والعرض والإفصاح في القوائم المالية.",
        },
        {
          id: "before-18",
          title: "Tax Accounting & Compliance",
          year: null,
          url: "",
          note: "مراجعة المعالجات والبيانات الضريبية والتأكد من صحة المستندات والإقرارات والالتزامات وفق القوانين المحلية، بما يشمل ضريبة القيمة المضافة وضريبة الدخل في مصر.",
        },
        {
          id: "before-19",
          title: "Egyptian E-Invoicing & E-Receipt Compliance",
          year: null,
          url: "",
          note: "مراجعة إجراءات الفاتورة والإيصال الإلكتروني وحالات الإرسال والقبول والرفض، والتحقق من توافق البيانات مع متطلبات مصلحة الضرائب المصرية.",
        },
        {
          id: "before-20",
          title: "Audit Preparation & Coordination",
          year: null,
          url: "",
          note: "تجهيز ملفات المراجعة وكشوف الحسابات والمطابقات والمستندات المؤيدة، والرد على استفسارات المراجعين ومتابعة الملاحظات حتى إغلاقها.",
        },
        {
          id: "before-21",
          title: "Internal Controls & Segregation of Duties",
          year: null,
          url: "",
          note: "مراجعة الضوابط المالية وفصل المهام وصلاحيات الاعتماد ومسارات الموافقة، وتحديد نقاط الضعف ومخاطر الأخطاء أو التلاعب.",
        },
        {
          id: "before-22",
          title: "Financial Variance Analysis",
          year: null,
          url: "",
          note: "تحليل الفروق بين الفترات المالية أو بين النتائج الفعلية والموازنات، وتحديد أسباب الانحرافات بالتعاون مع الإدارات المعنية.",
        },
        {
          id: "before-23",
          title: "Working Capital Analysis",
          year: null,
          url: "",
          note: "تحليل رأس المال العامل ومتابعة أرصدة العملاء والموردين والمخزون، ومؤشرات DSO وDPO وDIO لتقييم كفاءة إدارة السيولة التشغيلية.",
        },
        {
          id: "before-24",
          title: "Financial Ratios & Performance Analysis",
          year: null,
          url: "",
          note: "تحليل نسب السيولة والربحية والمديونية والنشاط، مثل Current Ratio وGross Profit Margin وNet Profit Margin وDebt-to-Equity.",
        },
        {
          id: "before-25",
          title: "Accounting Policies & Procedures",
          year: null,
          url: "",
          note: "إعداد ومراجعة السياسات والإجراءات المحاسبية وتوحيد طريقة تسجيل المعاملات والموافقات والتسويات بين أعضاء الفريق والفروع.",
        },
        {
          id: "before-26",
          title: "Team Review & Supervision",
          year: null,
          url: "",
          note: "مراجعة أعمال المحاسبين الأقل خبرة وتوزيع مهام الإقفال ومتابعة جودة القيود والمطابقات وتقديم الملاحظات والتوجيه الفني.",
        },
        {
          id: "before-27",
          title: "Accounting KPIs",
          year: null,
          url: "",
          note: "متابعة مؤشرات مثل Close Cycle Time وReconciliation Completion Rate وUnreconciled Balances وAudit Adjustments وDays Sales Outstanding وDays Payable Outstanding.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/en-us/microsoft-365/word",
          note: "إعداد المذكرات المحاسبية والسياسات والإجراءات وتقارير التسويات والملاحظات الفنية وملفات المراجعة.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "مراجعة القيود والتسويات وتحليل الأرصدة وبناء جداول الإقفال والموازنات والتقارير المالية باستخدام الدوال المتقدمة وPivot Tables.",
        },
        {
          id: "tool-3",
          title: "Microsoft PowerPoint",
          year: 1987,
          url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
          note: "عرض نتائج الإقفال والتحليل المالي والانحرافات والمخاطر والتوصيات للإدارة التنفيذية بصورة منظمة.",
        },
        {
          id: "tool-4",
          title: "Microsoft SQL Server",
          year: 1989,
          url: "https://www.microsoft.com/en-us/sql-server",
          note: "استخراج ومراجعة البيانات المالية من قواعد بيانات الأنظمة المؤسسية باستخدام SQL، وفق الصلاحيات وسياسات أمن المعلومات.",
        },
        {
          id: "tool-5",
          title: "Adobe Acrobat",
          year: 1993,
          url: "https://www.adobe.com/acrobat.html",
          note: "مراجعة وتجميع وتنظيم ملفات الفواتير والعقود وكشوف الحسابات والأدلة والمرفقات الخاصة بالمراجعة.",
        },
        {
          id: "tool-6",
          title: "Microsoft Outlook",
          year: 1997,
          url: "https://www.microsoft.com/en-us/microsoft-365/outlook",
          note: "تنسيق المراسلات مع الإدارات والموردين والمراجعين ومتابعة طلبات المستندات والموافقات ومواعيد الإقفال.",
        },
        {
          id: "tool-7",
          title: "Oracle NetSuite",
          year: 1998,
          url: "https://www.netsuite.com/",
          note: "إدارة الحسابات والتسويات والإقفالات والفواتير والأصول والتقارير المالية داخل نظام ERP متكامل.",
        },
        {
          id: "tool-8",
          title: "BlackLine",
          year: 2001,
          url: "https://www.blackline.com/",
          note: "إدارة عمليات الإقفال المالي ومطابقة الحسابات والتسويات ومراقبة المهام والضوابط، خصوصًا في المؤسسات الكبيرة.",
        },
        {
          id: "tool-9",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إدارة التوقيعات الإلكترونية ومسارات اعتماد المستندات والعقود والموافقات المالية وفق صلاحيات المؤسسة.",
        },
        {
          id: "tool-10",
          title: "Odoo Accounting",
          year: 2005,
          url: "https://www.odoo.com/app/accounting",
          note: "إدارة القيود والفواتير والمصروفات والمطابقات البنكية والضرائب والتقارير، ومراجعة تكامل العمليات المحاسبية. بدأ المشروع باسم TinyERP.",
        },
        {
          id: "tool-11",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد جداول المطابقة ومتابعة الأرصدة والمهام ومشاركة ملفات العمل بين أعضاء فريق المالية.",
        },
        {
          id: "tool-12",
          title: "Microsoft SharePoint",
          year: 2001,
          url: "https://www.microsoft.com/en-us/microsoft-365/sharepoint/collaboration",
          note: "تنظيم ملفات الإقفال والمراجعة والعقود والمستندات المؤيدة، وإدارة الصلاحيات والإصدارات ومسارات التعاون.",
        },
        {
          id: "tool-13",
          title: "DBeaver",
          year: 2010,
          url: "https://dbeaver.io/",
          note: "استعراض قواعد البيانات وتنفيذ الاستعلامات ومراجعة سجلات المعاملات عند توفر اتصال وصلاحية مناسبة.",
        },
        {
          id: "tool-14",
          title: "Microsoft Power Query",
          year: 2010,
          url: "https://learn.microsoft.com/en-us/power-query/",
          note: "استيراد وتنظيف ودمج البيانات من ملفات وأنظمة متعددة، وأتمتة إعداد جداول المطابقة والتقارير الدورية بدلًا من تكرار المعالجة اليدوية.",
        },
        {
          id: "tool-15",
          title: "Microsoft Power Pivot",
          year: 2010,
          url: "https://support.microsoft.com/en-us/excel",
          note: "إنشاء نماذج بيانات مالية مترابطة وتحليل أحجام كبيرة من المعاملات باستخدام العلاقات ومقاييس DAX.",
        },
        {
          id: "tool-16",
          title: "Oracle Fusion Cloud Financials",
          year: 2011,
          url: "https://www.oracle.com/erp/financials/",
          note: "إدارة العمليات المالية المؤسسية والإقفال والتقارير والذمم والمصروفات والأصول والرقابة على المعاملات.",
        },
        {
          id: "tool-17",
          title: "Miro",
          year: 2011,
          url: "https://miro.com/",
          note: "رسم وتوثيق دورات العمل المالية ومسارات الموافقات والضوابط ونقاط التسليم بين المحاسبة والمشتريات والمبيعات والخزينة.",
        },
        {
          id: "tool-18",
          title: "Trintech Cadency",
          year: 2016,
          url: "https://www.trintech.com/",
          note: "إدارة الإقفال والتسويات والرقابة المالية وأتمتة بعض عمليات المطابقة والمراجعة في المؤسسات. سنة 2016 تشير إلى منصة Cadency الحديثة، وليس تاريخ تأسيس Trintech.",
        },
        {
          id: "tool-19",
          title: "FloQast",
          year: 2014,
          url: "https://floqast.com/",
          note: "تنظيم مهام الإقفال الشهري والسنوي ومتابعة المطابقات وجداول الدعم ومسؤوليات الفريق المالي. بدأ طرح المنتج تجاريًا في 2015 بعد تأسيس الشركة في 2013.",
        },
        {
          id: "tool-20",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "بناء لوحات متابعة مالية للإدارة تعرض الإيرادات والمصروفات والربحية والسيولة والانحرافات ومؤشرات الأداء.",
        },
        {
          id: "tool-21",
          title: "SAP S/4HANA Finance",
          year: 2015,
          url: "https://www.sap.com/products/erp/s4hana.html",
          note: "إدارة العمليات المالية المتكاملة، ومراجعة الأستاذ العام والحسابات المدينة والدائنة والأصول والإقفال والتقارير.",
        },
        {
          id: "tool-22",
          title: "Microsoft Dynamics 365 Finance",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/finance",
          note: "إدارة الحسابات العامة والموازنات والأصول والحسابات المدينة والدائنة والإقفالات والعمليات المالية المؤسسية. سنة 2016 تخص علامة Dynamics 365.",
        },
        {
          id: "tool-23",
          title: "Microsoft Teams",
          year: 2017,
          url: "https://www.microsoft.com/en-us/microsoft-teams/group-chat-software",
          note: "تنسيق العمل بين فريق المحاسبة والمراجعين والإدارات الأخرى، ومتابعة المستندات والموافقات ومواعيد الإقفال.",
        },
        {
          id: "tool-24",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم إجراءات الإقفال والسياسات المحاسبية وقوائم المراجعة وسجلات المشكلات ومتابعة التحسينات داخل فريق المالية.",
        },
        {
          id: "tool-25",
          title: "Wolters Kluwer CCH",
          year: null,
          url: "https://www.wolterskluwer.com/",
          note: "حلول ومراجع مهنية للضرائب والتقارير والامتثال والمحاسبة، بحسب المنتجات المتاحة في السوق. لا يوجد تاريخ واحد مناسب لجميع منتجات CCH.",
        },
        {
          id: "tool-26",
          title: "Workiva",
          year: 2008,
          url: "https://www.workiva.com/",
          note: "إعداد ومراجعة التقارير المالية والإفصاحات وربط البيانات والمستندات وتعزيز مسارات المراجعة والاعتماد.",
        },
        {
          id: "tool-27",
          title: "QuickBooks Online",
          year: 2001,
          url: "https://quickbooks.intuit.com/",
          note: "مراجعة الحسابات والفواتير والمصروفات والتسويات والتقارير في الشركات الصغيرة والمتوسطة. QuickBooks الأصلي أقدم من إصدار Online.",
        },
        {
          id: "tool-28",
          title: "Xero",
          year: 2006,
          url: "https://www.xero.com/",
          note: "إدارة الحسابات والفواتير والبنوك والمصروفات والتقارير ومراجعة المعاملات المالية في بيئة سحابية.",
        },
        {
          id: "tool-29",
          title: "TallyPrime",
          year: 2020,
          url: "https://tallysolutions.com/",
          note: "إدارة الحسابات والمخزون والفواتير والضرائب والتقارير، مع مراجعة القيود والأرصدة وحركة الحسابات. اسم TallyPrime أُطلق في 2020، بينما تعود جذور Tally إلى فترة أقدم.",
        },
        {
          id: "tool-30",
          title: "Sage Accounting",
          year: null,
          url: "https://www.sage.com/en-us/products/sage-accounting/",
          note: "إدارة السجلات المالية والفواتير والمدفوعات والمصروفات والتقارير، بحسب إصدار النظام والسوق. تاريخ المنتج المحدد غير محسوم.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في تفسير المعالجات المحاسبية وتحليل الفروق وشرح المعايير وتجهيز مسودات المذكرات والتقارير وصيغ Excel وSQL. يجب التحقق من النتائج وعدم إدخال بيانات مالية سرية دون تصريح.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة داخل Excel وWord وOutlook في تلخيص البيانات والمراسلات وتجهيز التقارير وتحليل الجداول، وفق الترخيص والصلاحيات المتاحة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "تحليل المستندات والسياسات المحاسبية الطويلة وتلخيص ملفات المراجعة ومقارنة الإفصاحات وتجهيز مسودات المذكرات الفنية والتقارير.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تحليل المعلومات وتلخيص المستندات والمراسلات وتجهيز مسودات التقارير، خصوصًا ضمن بيئة Google Workspace.",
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
        title: "Review the General Ledger",
        note: "استلم نسخة من الأستاذ العام وراجع أرصدة الحسابات والحركات المدينة والدائنة، وابحث عن القيود غير المعتادة أو الحسابات ذات الأرصدة غير المنطقية. جهّز قائمة بالملاحظات وحدد القيود التي تحتاج إلى مستندات أو إعادة تصنيف.",
      },
      {
        id: "practice-2",
        title: "Review and Validate Journal Entries",
        note: "راجع مجموعة من القيود التي أعدها المحاسبون، وتحقق من صحة الحسابات ومراكز التكلفة والتواريخ والمبالغ والمستندات المؤيدة. اختبر توافق القيد مع السياسة المحاسبية وصلاحيات الاعتماد قبل ترحيله أو اعتماده.",
      },
      {
        id: "practice-3",
        title: "Prepare and Review the Trial Balance",
        note: "أنشئ ميزان مراجعة من بيانات الأستاذ العام، وتأكد من تساوي إجمالي المدين والدائن. حلل الأرصدة غير المعتادة والحسابات المعلقة، ثم جهّز التسويات المطلوبة للوصول إلى Adjusted Trial Balance.",
      },
      {
        id: "practice-4",
        title: "Perform Balance Sheet Reconciliation",
        note: "اختر حسابات الميزانية مثل النقدية والمخزون والأصول والموردين والعملاء، وقارن أرصدة الأستاذ العام بالمستندات والسجلات المساعدة. وثّق الفروقات وحدد المسؤول عن معالجتها والموعد المستهدف.",
      },
      {
        id: "practice-5",
        title: "Review Bank Reconciliation",
        note: "طابق كشف البنك مع حساب البنك في الأستاذ العام، وحدد الشيكات المعلقة والتحويلات غير المسجلة والرسوم البنكية والإيداعات تحت التحصيل. راجع البنود القديمة وتأكد من وجود تفسير ومستند لكل فرق.",
      },
      {
        id: "practice-6",
        title: "Review Accounts Receivable",
        note: "حلل أرصدة العملاء وأعمار الديون والتحصيلات اللاحقة وتجاوزات الائتمان. راجع الأرصدة المتنازع عليها والديون المتأخرة، وقيّم الحاجة إلى مخصص خسائر ائتمانية متوقعة وفق السياسة والمعيار المطبق.",
      },
      {
        id: "practice-7",
        title: "Review Accounts Payable",
        note: "راجع أرصدة الموردين والفواتير غير المسددة والإشعارات الدائنة والدفعات المقدمة. طابق كشوف الموردين مع الأستاذ العام، وابحث عن الفواتير المكررة أو الالتزامات غير المسجلة.",
      },
      {
        id: "practice-8",
        title: "Analyze Accounts Aging Reports",
        note: "أنشئ تقارير أعمار الديون للعملاء والموردين، وقسّم الأرصدة حسب فترات الاستحقاق. حدد الحالات عالية المخاطر، وناقش خطة التحصيل أو التسوية مع الإدارات المعنية.",
      },
      {
        id: "practice-9",
        title: "Review Revenue Recognition",
        note: "اختر مجموعة من العقود والفواتير، وطبّق خطوات IFRS 15 لتحديد العقد والتزامات الأداء وسعر المعاملة وتخصيصه وتوقيت الاعتراف بالإيراد. افحص الإيرادات المقدمة والمستحقة والتعديلات والخصومات.",
      },
      {
        id: "practice-10",
        title: "Perform Revenue Cut-Off Testing",
        note: "راجع معاملات البيع والشحن والتسليم حول نهاية الفترة المالية. قارن تاريخ انتقال السيطرة بالمستندات وشروط العقد، وتأكد من تسجيل الإيرادات في الفترة الصحيحة وعدم تقديمها أو تأخيرها.",
      },
      {
        id: "practice-11",
        title: "Review Inventory Valuation",
        note: "راجع تكلفة المخزون باستخدام طريقة التقييم المعتمدة مثل FIFO أو Weighted Average، وقارن التكلفة بصافي القيمة القابلة للتحقق وفق IAS 2. افحص المخزون الراكد والتالف والفروقات بين الجرد الفعلي والسجلات.",
      },
      {
        id: "practice-12",
        title: "Analyze Cost of Goods Sold",
        note: "حلل تكلفة المبيعات حسب المنتج أو الفرع أو الفترة، وقارنها بالمبيعات والمخزون والمشتريات. حدد أسباب تغير هامش الربح، وافحص أخطاء التحميل والتكاليف غير المباشرة وتوقيت الاعتراف.",
      },
      {
        id: "practice-13",
        title: "Review Fixed Asset Register",
        note: "راجع سجل الأصول الثابتة وقارنه بالأستاذ العام ومحاضر الاستلام والجرد الفعلي. تحقق من تاريخ بدء الاستخدام والتصنيف والعمر الإنتاجي والقيمة المتبقية وسياسة الرسملة.",
      },
      {
        id: "practice-14",
        title: "Validate Depreciation Calculations",
        note: "أعد حساب الإهلاك لعينة من الأصول وفق IAS 16، وتحقق من الطريقة والعمر الإنتاجي وتاريخ بدء الإهلاك ومراجعة التقديرات. افحص الأصول المستبعدة أو المتوقفة عن الاستخدام وأثرها على المصروف.",
      },
      {
        id: "practice-15",
        title: "Assess Asset Impairment",
        note: "راجع مؤشرات انخفاض قيمة الأصول، وحدد الحالات التي تستلزم اختبار انخفاض القيمة وفق IAS 36. افحص الافتراضات المستخدمة في تقدير القيمة القابلة للاسترداد، ونسّق مع المختصين عند الحاجة إلى نماذج تقييم.",
      },
      {
        id: "practice-16",
        title: "Review Accruals and Prepayments",
        note: "راجع المصروفات المستحقة والمدفوعة مقدمًا، وتأكد من توزيعها على الفترات الصحيحة. أعد جداول التسوية الشهرية، وتحقق من عكس القيود المؤقتة وتحديث أرصدتها عند استلام الفواتير.",
      },
      {
        id: "practice-17",
        title: "Review Provisions and Contingencies",
        note: "اجمع بيانات المطالبات القانونية والضمانات والالتزامات المحتملة، وقيّم شروط الاعتراف والقياس وفق IAS 37. راجع تقديرات الإدارة والمستندات المؤيدة وتأكد من اكتمال الإفصاحات.",
      },
      {
        id: "practice-18",
        title: "Review Lease Accounting",
        note: "راجع عقود الإيجار ومددها وخيارات التجديد والإنهاء ومعدلات الخصم. افحص احتساب أصول حق الاستخدام والتزامات الإيجار ومصروف الفائدة والإهلاك وفق IFRS 16.",
      },
      {
        id: "practice-19",
        title: "Perform Foreign Currency Revaluation",
        note: "استخرج الأرصدة النقدية بالعملات الأجنبية في نهاية الفترة، وطبّق أسعار الصرف المناسبة وفق IAS 21. احسب فروق إعادة التقييم وراجع تسجيلها وتصنيفها في الحسابات الصحيحة.",
      },
      {
        id: "practice-20",
        title: "Review VAT Reconciliation",
        note: "طابق حسابات ضريبة القيمة المضافة مع سجلات المبيعات والمشتريات والفواتير والإقرار الضريبي. تحقق من ضريبة المدخلات والمخرجات والتسويات والفترات الضريبية، وفق التشريعات المحلية السارية.",
      },
      {
        id: "practice-21",
        title: "Review Payroll Accounting",
        note: "طابق كشف الرواتب مع ملفات الموظفين والمستحقات والاستقطاعات والتحويلات البنكية. راجع توزيع الرواتب على مراكز التكلفة والتزامات التأمينات والضرائب والمزايا وفق القواعد المعمول بها.",
      },
      {
        id: "practice-22",
        title: "Perform Intercompany Reconciliation",
        note: "قارن أرصدة ومعاملات الشركات الشقيقة، وحدد الفروقات الناتجة عن التوقيت أو اختلاف العملات أو القيود غير المتطابقة. نسّق تأكيد الأرصدة وتسوية الفروقات قبل إعداد القوائم المجمعة.",
      },
      {
        id: "practice-23",
        title: "Prepare Month-End Adjusting Entries",
        note: "جهّز قيود الإقفال المتعلقة بالإهلاك والمستحقات والمقدمات والمخصصات وفروق العملة والإيرادات والمصروفات. اربط كل قيد بجدول دعم وموافقة مناسبة، وراجع أثره على القوائم.",
      },
      {
        id: "practice-24",
        title: "Lead the Month-End Closing Process",
        note: "أنشئ Closing Checklist تشمل مسؤوليات الفريق والمواعيد والحسابات المطلوب مراجعتها. تابع اكتمال القيود والتسويات والمطابقات، وحدد المعوقات وصعّد البنود التي تهدد موعد الإقفال.",
      },
      {
        id: "practice-25",
        title: "Prepare Financial Statements",
        note: "استخدم ميزان المراجعة المعدل لإعداد قائمة الدخل والمركز المالي والتدفقات النقدية والتغيرات في حقوق الملكية. راجع التصنيفات والمقارنات والإيضاحات واتساق الأرقام بين القوائم.",
      },
      {
        id: "practice-26",
        title: "Perform Financial Variance Analysis",
        note: "قارن النتائج الفعلية بالموازنة والفترات السابقة، وحلل الانحرافات في الإيرادات والمصروفات والربحية والسيولة. افصل بين العوامل التشغيلية والمحاسبية، وقدّم تفسيرًا مدعومًا بالأرقام.",
      },
      {
        id: "practice-27",
        title: "Prepare Working Capital Analysis",
        note: "حلل أرصدة العملاء والمخزون والموردين، واحسب مؤشرات مثل DSO وDIO وDPO ودورة التحويل النقدي. حدد فرص تحسين التحصيل وإدارة المخزون وشروط السداد دون الإضرار بالتشغيل.",
      },
      {
        id: "practice-28",
        title: "Review Cash Flow Statement",
        note: "أعد أو راجع قائمة التدفقات النقدية، وصنّف التدفقات التشغيلية والاستثمارية والتمويلية. طابق التغير في النقدية مع الميزانية والتسويات، وفسّر الاختلاف بين صافي الربح والتدفق النقدي.",
      },
      {
        id: "practice-29",
        title: "Prepare Audit Supporting Schedules",
        note: "جهّز ملفات دعم الحسابات والمطابقات والتحليلات والعقود والفواتير وكشوف البنوك والأصول. تأكد من وجود مسار تدقيق واضح يربط كل رقم في القوائم بالمصدر والمستند المؤيد.",
      },
      {
        id: "practice-30",
        title: "Evaluate Internal Controls",
        note: "راجع دورة المشتريات والمدفوعات والمبيعات والتحصيل والمخزون والرواتب. اختبر فصل المهام وصلاحيات الاعتماد والتوثيق، وحدد نقاط الضعف واقترح ضوابط عملية قابلة للتنفيذ.",
      },
      {
        id: "practice-31",
        title: "Supervise and Review Accounting Team Work",
        note: "وزّع مهام الإقفال والمطابقات على أعضاء الفريق، وحدد معايير المراجعة والمواعيد. راجع جودة القيود والتسويات، وقدّم ملاحظات تصحيحية ودرّب المحاسبين الأقل خبرة.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Financial Close Simulation",
        note: "استخدم بيانات شركة افتراضية لتنفيذ دورة إقفال كاملة: مراجعة الأستاذ العام، المطابقات، التسويات، الإهلاك، الضرائب، قيود الإقفال، القوائم المالية، تحليل الانحرافات وملف المراجعة. قدّم النتائج في تقرير يوضح الأخطاء والتعديلات والمخاطر.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "General Ledger Does Not Match the Trial Balance",
        note: "ابدأ بتحديد الحسابات التي تختلف أرصدتها بين الأستاذ العام وميزان المراجعة. افحص القيود غير المرحلة والقيود المعكوسة وفترات الترحيل وتكامل الدفاتر المساعدة. لا تعدّل الرصيد مباشرة قبل تحديد مصدر الاختلاف.",
      },
      {
        id: "troubleshooting-2",
        title: "Unexplained Balance Sheet Reconciliation Differences",
        note: "قسّم الفرق حسب تاريخ نشأته ونوع المعاملة، ثم طابق الأستاذ العام مع السجلات والمستندات الخارجية. حدد ما إذا كان الفرق توقيتيًا أو خطأ تسجيل أو رصيدًا قديمًا، ووثّق خطة المعالجة والمسؤول عنها.",
      },
      {
        id: "troubleshooting-3",
        title: "Bank Reconciliation Contains Old Outstanding Items",
        note: "افحص الشيكات والتحويلات والإيداعات المعلقة منذ فترات سابقة. تحقق من تنفيذها فعليًا ومن احتمال إلغائها أو تسجيلها مرتين. عالج القيود وفق المستندات والسياسات المعتمدة، ولا تستخدم قيودًا عشوائية لإغلاق الفرق.",
      },
      {
        id: "troubleshooting-4",
        title: "Accounts Receivable Does Not Match Customer Statements",
        note: "قارن الفواتير والإشعارات الدائنة والتحصيلات والخصومات مع كشف العميل. افحص فروقات التوقيت والتخصيص الخاطئ للمدفوعات والقيود المكررة، ثم اتفق مع فريق التحصيل على تسوية موثقة.",
      },
      {
        id: "troubleshooting-5",
        title: "Accounts Payable Contains Unrecorded Supplier Invoices",
        note: "راجع فواتير الموردين ومحاضر استلام البضائع والخدمات والمدفوعات اللاحقة لنهاية الفترة. حدد الالتزامات التي تخص الفترة ولم تسجل، وقيّم الحاجة إلى قيد استحقاق أو تعديل وفق سياسة الإقفال.",
      },
      {
        id: "troubleshooting-6",
        title: "Duplicate Supplier Invoices",
        note: "افحص رقم الفاتورة والمورد والقيمة والتاريخ ورقم أمر الشراء والمستندات المرفقة. تحقق من عدم وجود نسخ مسجلة بأرقام مختلفة، ثم أوقف الدفع المكرر واتبع إجراء التصحيح المعتمد.",
      },
      {
        id: "troubleshooting-7",
        title: "Revenue Was Recognized in the Wrong Period",
        note: "راجع العقد وتاريخ التسليم أو تقديم الخدمة وانتقال السيطرة. طبّق متطلبات IFRS 15، وحدد ما إذا كان يلزم عكس القيد أو إثبات إيراد مستحق أو مؤجل، مع توثيق أثر التصحيح على الفترات.",
      },
      {
        id: "troubleshooting-8",
        title: "Revenue Report Does Not Match Sales Records",
        note: "قارن تقارير المبيعات بالفواتير والأستاذ العام وحركات المرتجعات والخصومات والضرائب. افحص الفلاتر والفترات ومراكز التكلفة وتوقيت الترحيل، وحدد الفرق بين قيمة المبيعات والإيراد المحاسبي.",
      },
      {
        id: "troubleshooting-9",
        title: "Inventory Valuation Is Inconsistent",
        note: "راجع طريقة تقييم المخزون وتكاليف الشراء والتحويل والتكاليف المباشرة، ثم اختبر حساب متوسط التكلفة أو FIFO. افحص المخزون السالب والراكد والتالف، وقارن التكلفة بصافي القيمة القابلة للتحقق وفق IAS 2.",
      },
      {
        id: "troubleshooting-10",
        title: "Cost of Goods Sold Increased Without a Clear Reason",
        note: "حلل تكلفة المبيعات حسب المنتج والفترة والفرع، وراجع أسعار الشراء وكميات الصرف والهالك والتكاليف الصناعية غير المباشرة. تحقق من أخطاء تحميل التكلفة أو اختلاف توقيت تسجيل المشتريات والمخزون.",
      },
      {
        id: "troubleshooting-11",
        title: "Fixed Asset Register Does Not Match the General Ledger",
        note: "طابق سجل الأصول مع حسابات التكلفة والإهلاك المتراكم والمصروفات. افحص الأصول الجديدة والمستبعدة والتحويلات بين الفئات والقيود غير المرحلة، ثم صحح السجل والدفتر وفق المستندات.",
      },
      {
        id: "troubleshooting-12",
        title: "Depreciation Expense Is Incorrect",
        note: "راجع تكلفة الأصل والعمر الإنتاجي والقيمة المتبقية وطريقة الإهلاك وتاريخ بدء الاستخدام. افحص التعديلات والاستبعادات وتغيير التقديرات، وأعد حساب العينة لتحديد مصدر الخطأ قبل تعديل القيود.",
      },
      {
        id: "troubleshooting-13",
        title: "Prepaid Expenses Are Not Amortized Correctly",
        note: "راجع العقود والفواتير وفترات الاستفادة وجدول توزيع المصروف. حدد المبالغ التي انتهت فترة الاستفادة منها أو التي لم توزع بصورة صحيحة، ثم أعد جدول التسوية والقيود المطلوبة.",
      },
      {
        id: "troubleshooting-14",
        title: "Accrued Expenses Are Missing at Period-End",
        note: "افحص الخدمات المستلمة والفواتير الواردة بعد الإقفال والعقود الدورية ومحاضر الاستلام. حدد الالتزامات التي تخص الفترة، وقدّر المبالغ بصورة موثقة عند الحاجة، ثم راجع عكس القيد في الفترة التالية.",
      },
      {
        id: "troubleshooting-15",
        title: "VAT Control Accounts Do Not Match the Tax Return",
        note: "طابق سجلات الفواتير مع حسابات ضريبة المدخلات والمخرجات والإقرار. افحص الفواتير غير المقبولة والإشعارات الدائنة وتوقيت التسجيل والمعاملات ذات المعاملة الضريبية الخاصة، وفق القانون المحلي.",
      },
      {
        id: "troubleshooting-16",
        title: "Electronic Tax Invoice Was Rejected",
        note: "راجع بيانات البائع والمشتري والأكواد والتصنيف الضريبي والتوقيع أو متطلبات الإرسال. صحح سبب الرفض من خلال النظام المعتمد، واحتفظ بسجل الفاتورة الأصلية والتعديل وإعادة الإرسال.",
      },
      {
        id: "troubleshooting-17",
        title: "Foreign Currency Revaluation Produces Unexpected Results",
        note: "تحقق من العملة الوظيفية ونوع الرصيد وسعر الصرف وتاريخ القياس. افصل البنود النقدية عن غير النقدية وراجع فروق الصرف والقيود السابقة، مع الالتزام بمتطلبات IAS 21.",
      },
      {
        id: "troubleshooting-18",
        title: "Intercompany Balances Do Not Match",
        note: "اطلب تأكيد الأرصدة من الشركات المقابلة، وقارن الفواتير والتحويلات والقروض والمصروفات المشتركة. صنّف الفروقات إلى توقيت أو عملة أو تسجيل، واتفق على تسويتها قبل التوحيد.",
      },
      {
        id: "troubleshooting-19",
        title: "Month-End Closing Is Consistently Delayed",
        note: "حلل جدول الإقفال وحدد المهام التي تتسبب في التأخير مثل المستندات المتأخرة أو المطابقات غير المكتملة أو القيود اليدوية. عيّن مسؤولًا وموعدًا لكل مهمة، وأتمت الأعمال المتكررة حيثما أمكن.",
      },
      {
        id: "troubleshooting-20",
        title: "Financial Statements Do Not Balance",
        note: "تتبع الأرقام من ميزان المراجعة إلى القوائم، وراجع ترحيل الأرباح والخسائر وحقوق الملكية والقيود الختامية. افحص المعادلات والروابط والتصنيفات، ولا تعتمد القوائم قبل تفسير الفرق بالكامل.",
      },
      {
        id: "troubleshooting-21",
        title: "Cash Flow Statement Does Not Reconcile with Cash Balances",
        note: "راجع رصيد النقدية أول وآخر الفترة، وحركات البنوك والصندوق والتغيرات في الأصول والالتزامات. افحص تصنيف التدفقات والتغيرات غير النقدية وفروق العملة، وتأكد من تطابق الرصيد النهائي مع الميزانية.",
      },
      {
        id: "troubleshooting-22",
        title: "Expense Recorded Under the Wrong Cost Center",
        note: "راجع المستند الأصلي وطبيعة المصروف والجهة المستفيدة وسياسة توزيع التكلفة. حدّد مركز التكلفة الصحيح، ثم نفّذ إعادة التصنيف بموافقة مناسبة مع المحافظة على أثر التدقيق.",
      },
      {
        id: "troubleshooting-23",
        title: "Actual Expenses Exceed the Budget Significantly",
        note: "حلل الانحراف حسب الحساب والإدارة والفترة، وافصل بين زيادة الأسعار وزيادة الكميات والمصروفات غير المتكررة وأخطاء التصنيف. اعرض الأسباب والتوقعات والإجراءات المقترحة على الإدارة.",
      },
      {
        id: "troubleshooting-24",
        title: "Provision Balance Has No Supporting Evidence",
        note: "اطلب المستندات القانونية والتشغيلية والبيانات التاريخية التي تدعم التقدير. قيّم شروط الاعتراف واحتمالية التدفق النقدي وإمكانية التقدير الموثوق وفق IAS 37، وصعّد المسائل القانونية أو التقديرية المعقدة.",
      },
      {
        id: "troubleshooting-25",
        title: "Lease Liability Does Not Match the Lease Schedule",
        note: "راجع مدة العقد والدفعات ومعدل الخصم وتواريخ السداد والتعديلات وخيارات التجديد. أعد احتساب الالتزام وأصل حق الاستخدام وفق IFRS 16، وتحقق من فصل الفائدة عن سداد أصل الالتزام.",
      },
      {
        id: "troubleshooting-26",
        title: "ERP Posts Transactions to Incorrect Accounts",
        note: "افحص إعدادات ربط الحسابات ومجموعات الضرائب وأنواع المستندات ومراكز التكلفة. اختبر المعاملة في بيئة مناسبة، ونسّق مع مسؤول النظام لتصحيح الإعدادات قبل معالجة القيود المتأثرة.",
      },
      {
        id: "troubleshooting-27",
        title: "Manual Journal Entries Lack Proper Approval",
        note: "راجع سجل المستخدمين ومسار الموافقات والمستندات المؤيدة. حدد القيود التي تمت خارج الصلاحيات، وقيّم أثرها، ثم اتبع إجراءات التصحيح والتصعيد مع تعزيز فصل المهام ومنع تكرار المشكلة.",
      },
      {
        id: "troubleshooting-28",
        title: "Audit Team Reports Missing Supporting Documents",
        note: "اربط كل رصيد أو معاملة بالمستندات الأصلية وجداول المطابقة والموافقات. أنشئ قائمة بالنواقص والمسؤولين ومواعيد الاستكمال، ولا تنشئ مستندات بديلة توحي بأنها أصلية.",
      },
      {
        id: "troubleshooting-29",
        title: "Financial Results Differ Significantly from Expectations",
        note: "حلل الإيرادات وهوامش الربح والمصروفات والمخصصات والمخزون ورأس المال العامل. تحقق من صحة البيانات والتوقيت والتقديرات المحاسبية، ثم افصل بين التغير التشغيلي والخطأ المحاسبي.",
      },
      {
        id: "troubleshooting-30",
        title: "Accounting Team Repeats the Same Closing Errors",
        note: "حلل أسباب الأخطاء المتكررة مثل ضعف التوثيق أو غموض المسؤوليات أو عدم كفاية التدريب أو أخطاء إعداد النظام. أنشئ Checklists موحدة ومراجعات رقابية، وحدد تدريبًا ومؤشرات لقياس انخفاض الأخطاء.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Senior Accountant
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Daily Accounting Transactions",
          url: "https://www.accountingcoach.com/accounting-basics/explanation",
          note: "يبدأ اليوم بمراجعة المعاملات التي سجلها أعضاء فريق المحاسبة، والتأكد من اكتمال المستندات وصحة الحسابات والتواريخ ومراكز التكلفة. يحدد القيود التي تحتاج إلى تصحيح أو استكمال قبل الترحيل.",
        },
        {
          id: "junior-day-2",
          title: "Review General Ledger Balances",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/general-ledger",
          note: "يفحص أرصدة الحسابات الرئيسية والحركات غير المعتادة، ويتأكد من عدم وجود قيود معلقة أو تصنيفات خاطئة. يركز على الحسابات ذات الأثر الكبير على القوائم المالية.",
        },
        {
          id: "junior-day-3",
          title: "Supervise Bank and Cash Reconciliations",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
          note: "يتابع مطابقة الحسابات البنكية والصندوق، ويراجع الفروقات والبنود القديمة مع المحاسبين المسؤولين. يطلب المستندات اللازمة ويعتمد خطوات المعالجة وفق صلاحياته.",
        },
        {
          id: "junior-day-4",
          title: "Review Accounts Payable and Receivable",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يراجع تقارير العملاء والموردين والدفعات والفواتير المتأخرة، ويتأكد من سلامة المطابقات وأعمار الديون. ينسق مع المشتريات والمبيعات والتحصيل لمعالجة الأرصدة المعلقة.",
        },
        {
          id: "junior-day-5",
          title: "Monitor Revenue and Expense Recognition",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
          note: "يفحص تسجيل الإيرادات والمصروفات في الفترات الصحيحة، ويراجع الفواتير والعقود والمستندات المؤيدة. يحدد المعاملات التي تتطلب استحقاقًا أو تأجيلًا أو إعادة تصنيف.",
        },
        {
          id: "junior-day-6",
          title: "Review Inventory and Cost Accounting",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
          note: "يتابع حركة المخزون وتكلفة المبيعات وفروقات الجرد، ويراجع تقارير المخزون السالب والراكد والتالف. يتعاون مع المخازن والتكاليف لتحديد أسباب الفروقات.",
        },
        {
          id: "junior-day-7",
          title: "Review Fixed Assets and Depreciation",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
          note: "يتابع إضافات الأصول واستبعاداتها وسجل الأصول والإهلاك الدوري. يتحقق من وجود مستندات الرسملة وتواريخ الاستخدام والتصنيفات الصحيحة.",
        },
        {
          id: "junior-day-8",
          title: "Review Accruals and Prepayments",
          url: "https://www.accountingcoach.com/accrual-accounting/explanation",
          note: "يتأكد من تحديث جداول المصروفات المستحقة والمدفوعة مقدمًا، ومراجعة الفترات التي تخصها الأرصدة. يتابع القيود الدورية والتعديلات المطلوبة قبل الإقفال.",
        },
        {
          id: "junior-day-9",
          title: "Monitor Tax Reconciliation",
          url: "https://eta.gov.eg/",
          note: "يراجع مطابقة الفواتير والسجلات الضريبية مع حسابات الضريبة، ويتابع حالات الرفض أو المستندات الناقصة. ينسق مع المسؤول الضريبي لتجهيز البيانات المطلوبة.",
        },
        {
          id: "junior-day-10",
          title: "Review Accounting Adjustments",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يفحص قيود التسويات التي أعدها أعضاء الفريق، ويتأكد من وجود جداول دعم وشرح واضح لكل قيد. يراجع الأثر على الحسابات والقوائم قبل الاعتماد حسب الصلاحيات.",
        },
        {
          id: "junior-day-11",
          title: "Monitor Month-End Closing Checklist",
          url: "https://www.accountingtools.com/articles/month-end-close",
          note: "يتابع تقدم مهام الإقفال مع أعضاء الفريق، ويراجع حالة المطابقات والقيود والمستندات. يحدد البنود المتأخرة ويعيد توزيع المهام عند الحاجة.",
        },
        {
          id: "junior-day-12",
          title: "Review Financial Reports",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
          note: "يراجع مسودات التقارير والقوائم المالية ويقارن الأرقام بالفترات السابقة. يتحقق من اتساق الأرصدة والتصنيفات ويطلب تفسيرًا لأي تغير غير معتاد.",
        },
        {
          id: "junior-day-13",
          title: "Coordinate Audit Requirements",
          url: "https://www.ifac.org/knowledge-gateway",
          note: "يتابع طلبات المراجعين ويجهز جداول الدعم والمطابقات والعقود والفواتير. يتأكد من أن كل طلب له مسؤول وموعد ومصدر موثق.",
        },
        {
          id: "junior-day-14",
          title: "Report Issues and Hand Over Pending Tasks",
          url: "https://support.microsoft.com/en-us/excel",
          note: "ينهي اليوم بمراجعة المشكلات المفتوحة والقيود التي لم تعتمد والمطابقات غير المكتملة. يرفع تقريرًا مختصرًا للمدير أو المراقب المالي يوضح ما تم إنجازه والمخاطر والمهام التالية.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Overall Financial Position",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
          note: "يبدأ اليوم بمراجعة ملخص الأرصدة والتدفقات النقدية والالتزامات والنتائج المالية. يحدد الحسابات أو المعاملات التي تحتاج إلى تدخل عاجل، ويرتب أولويات الفريق وفق أثرها المالي ومواعيد التقارير.",
        },
        {
          id: "senior-day-2",
          title: "Lead Daily Accounting Operations",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يتابع توزيع الأعمال بين المحاسبين ويراجع القيود والمطابقات والمعاملات ذات المخاطر المرتفعة. يتدخل في الحالات المعقدة ويضمن الالتزام بالسياسات ومواعيد التنفيذ.",
        },
        {
          id: "senior-day-3",
          title: "Review Critical Balance Sheet Accounts",
          url: "https://www.accountingcoach.com/balance-sheet/explanation",
          note: "يركز على الحسابات الجوهرية مثل البنوك والعملاء والموردين والمخزون والأصول والمخصصات. يراجع جداول المطابقة وأعمار الأرصدة ويطلب تفسيرًا موثقًا للفروقات القديمة أو الكبيرة.",
        },
        {
          id: "senior-day-4",
          title: "Review Revenue and Expense Cut-Off",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
          note: "يفحص المعاملات المحيطة بنهاية الفترة، ويراجع توقيت الاعتراف بالإيرادات والمصروفات وفق العقود والمستندات. يتأكد من اكتمال الالتزامات والإيرادات المستحقة وعدم انتقال معاملات بين فترات بصورة غير صحيحة.",
        },
        {
          id: "senior-day-5",
          title: "Oversee Inventory and Cost Valuation",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
          note: "يراجع نتائج الجرد وتقييم المخزون وتكلفة المبيعات وهوامش الربح. يناقش فروقات المخازن والإنتاج والمشتريات، ويحدد المعالجات المطلوبة للمخزون التالف أو الراكد أو منخفض القيمة.",
        },
        {
          id: "senior-day-6",
          title: "Review Fixed Assets and Capital Expenditure",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
          note: "يتابع إضافات الأصول والاستبعادات والمشروعات تحت التنفيذ، ويفحص قرارات الرسملة والإهلاك ومؤشرات انخفاض القيمة. يراجع توافق سجل الأصول مع الأستاذ العام والمستندات.",
        },
        {
          id: "senior-day-7",
          title: "Approve and Monitor Adjusting Entries",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يراجع قيود الإهلاك والاستحقاقات والمقدمات والمخصصات وفروق العملة والتسويات الأخرى. يتحقق من الأساس المحاسبي والحسابات والأثر المالي والموافقات قبل الاعتماد وفق حدود الصلاحيات.",
        },
        {
          id: "senior-day-8",
          title: "Oversee Tax Reconciliation and Compliance",
          url: "https://eta.gov.eg/",
          note: "يتابع مطابقة الحسابات الضريبية مع الفواتير والإقرارات، ويراجع المعاملات غير الاعتيادية والتسويات الضريبية. ينسق مع مسؤول الضرائب أو المستشار المختص بشأن التغييرات التشريعية والمخاطر.",
        },
        {
          id: "senior-day-9",
          title: "Lead Month-End Closing Activities",
          url: "https://www.accountingtools.com/articles/month-end-close",
          note: "يدير اجتماع متابعة الإقفال، ويحدد الحسابات التي لم تكتمل مطابقتها والقيود المتأخرة. يراجع جاهزية كل إدارة ويصعّد العقبات ويضمن عدم إغلاق الفترة قبل استكمال المتطلبات الأساسية.",
        },
        {
          id: "senior-day-10",
          title: "Review Adjusted Trial Balance and Financial Statements",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
          note: "يراجع ميزان المراجعة المعدل، ويتتبع الأرصدة الجوهرية إلى جداول الدعم، ثم يفحص اتساق قائمة الدخل والمركز المالي والتدفقات النقدية. يتأكد من اكتمال الإفصاحات والتصنيفات.",
        },
        {
          id: "senior-day-11",
          title: "Analyze Financial Performance and Variances",
          url: "https://www.corporatefinanceinstitute.com/resources/management/variance-analysis/",
          note: "يقارن الأداء الفعلي بالموازنة والفترات السابقة، ويحلل تغير الإيرادات والمصروفات والربحية والسيولة ورأس المال العامل. يجهز تفسيرات مدعومة بالأرقام للإدارة المالية.",
        },
        {
          id: "senior-day-12",
          title: "Coordinate with Finance and Operational Departments",
          url: "https://www.accountingcoach.com/accounting-basics/explanation",
          note: "يعقد اجتماعات مع المشتريات والمبيعات والمخازن والموارد البشرية والخزينة لمناقشة البيانات الناقصة والفروقات التشغيلية. يحول الملاحظات إلى إجراءات ومسؤوليات ومواعيد واضحة.",
        },
        {
          id: "senior-day-13",
          title: "Manage Audit and Compliance Requests",
          url: "https://www.ifac.org/knowledge-gateway",
          note: "يتابع طلبات المراجعة الداخلية والخارجية، ويراجع ملفات الدعم والردود المقدمة على الملاحظات. يحدد الثغرات في المستندات أو الضوابط، ويتأكد من وجود خطة تصحيح ومتابعة.",
        },
        {
          id: "senior-day-14",
          title: "Review Internal Controls and Accounting Risks",
          url: "https://www.coso.org/",
          note: "يفحص صلاحيات النظام وفصل المهام ومسارات الاعتماد والقيود اليدوية والتسويات الحساسة. يقيّم احتمالات الخطأ أو الاحتيال ويقترح تحسينات قابلة للتطبيق بالتنسيق مع الإدارة.",
        },
        {
          id: "senior-day-15",
          title: "Review Intercompany and Consolidation Adjustments",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
          note: "يتابع تأكيد الأرصدة والمعاملات بين الشركات، ويراجع فروقات العملات والقيود المتبادلة والاستبعادات المطلوبة. ينسق مع فرق الشركات التابعة لضمان جاهزية بيانات التوحيد.",
        },
        {
          id: "senior-day-16",
          title: "Coach and Evaluate Accounting Team Performance",
          url: "https://www.accaglobal.com/",
          note: "يراجع جودة عمل المحاسبين وسرعة إنجازهم ودقة التسويات، ويقدم ملاحظات فنية وتدريبًا على الأخطاء المتكررة. يطور Checklists وإجراءات موحدة تقلل الاعتماد على المعالجة الفردية.",
        },
        {
          id: "senior-day-17",
          title: "Present Financial Findings to Finance Management",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يعرض نتائج الإقفال والانحرافات والمخاطر والحسابات التي تحتاج إلى قرار. يوضح الفرق بين المشكلة المحاسبية والمشكلة التشغيلية، ويقدم توصيات تستند إلى مستندات وأرقام قابلة للتحقق.",
        },
        {
          id: "senior-day-18",
          title: "Improve Accounting Processes and Closing Efficiency",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يحلل أسباب تأخر الإقفال وتكرار أخطاء القيود والمطابقات، ويقترح أتمتة التقارير أو تحسين إعدادات ERP أو إعادة تصميم سير الموافقات. يتابع أثر التغييرات على الوقت والدقة والرقابة.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Accounting Research",
          description:
            "استخدام AI للبحث المحاسبي المتقدم وفهم المعايير والسياسات واللوائح والضوابط قبل مراجعة المعاملات واتخاذ الموقف المحاسبي.",
          days: [
            {
              id: "senior-accountant-research-1",
              title: "IFRS Standards and Accounting Treatment Research",
              url: "https://www.ifrs.org/issued-standards/",
              note: "يستخدم AI للبحث عن المعالجة المحاسبية للمعاملات المعقدة مثل الاعتراف بالإيراد والإيجارات والمخصصات وانخفاض قيمة الأصول، ثم يرجع إلى المعيار الأصلي والسياسة المعتمدة لتأكيد المعالجة.",
            },
            {
              id: "senior-accountant-research-2",
              title: "Accounting Policy Benchmarking",
              url: "https://www.ifrs.org/",
              note: "يقارن السياسات المحاسبية المستخدمة بالشركة بالممارسات والمتطلبات المحاسبية ذات الصلة، ويحدد البنود التي تحتاج تحديثًا أو توثيقًا أو توحيدًا.",
            },
            {
              id: "senior-accountant-research-3",
              title: "Egyptian Tax and E-Invoicing Updates",
              url: "https://eta.gov.eg/",
              note: "يستخدم AI لتلخيص التحديثات الضريبية ومتطلبات الفاتورة والإيصال الإلكتروني، ويحدد المعاملات والإجراءات التي قد تتأثر بالتغيير، مع التحقق من المنشورات الرسمية.",
            },
            {
              id: "senior-accountant-research-4",
              title: "Internal Control Framework Research",
              url: "https://www.coso.org/",
              note: "يبحث في أطر الرقابة الداخلية وفصل المهام وإدارة المخاطر، ويقارن الضوابط الحالية بالمخاطر الفعلية في دورة المشتريات والمبيعات والخزينة والإقفال.",
            },
            {
              id: "senior-accountant-research-5",
              title: "Audit Standards and Evidence Research",
              url: "https://www.iaasb.org/",
              note: "يستخدم AI لفهم متطلبات أدلة المراجعة والتوثيق وتقييم المخاطر، ويساعد في تجهيز المستندات المطلوبة للمراجع دون اعتبار مخرجاته رأيًا مهنيًا نهائيًا.",
            },
            {
              id: "senior-accountant-research-6",
              title: "ERP Accounting Process Research",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "يبحث عن أفضل طرق ضبط دورات العمل داخل ERP، مثل صلاحيات القيود اليدوية والموافقات ومطابقة الحسابات وإغلاق الفترات، ويجهز مقترحات لتحسين الإعدادات.",
            },
            {
              id: "senior-accountant-research-7",
              title: "Industry Accounting Practice Research",
              url: "https://www.accaglobal.com/",
              note: "يدرس المعالجات والتحديات المحاسبية الشائعة في قطاع الشركة، مثل المخزون والتكاليف والمشروعات والإيرادات والعقود، ويحدد الموضوعات التي تحتاج مراجعة متخصصة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Accounting Analysis",
          description:
            "استخدام AI وتحليل البيانات لاكتشاف المخاطر والأخطاء والفروقات وفحص الأرصدة الجوهرية ودعم قرارات المراجعة.",
          days: [
            {
              id: "senior-accountant-analysis-1",
              title: "General Ledger Anomaly Detection",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/",
              note: "يحلل حركات الأستاذ العام لاكتشاف القيود غير المعتادة والتغيرات الكبيرة والقيود المتكررة أو المسجلة في حسابات غير متوقعة، ثم يحدد الحالات التي تحتاج فحصًا.",
            },
            {
              id: "senior-accountant-analysis-2",
              title: "Balance Sheet Reconciliation Analysis",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
              note: "يحلل جداول تسوية حسابات الميزانية ويقارن أرصدة الأستاذ العام بالدفاتر المساعدة والمستندات، ويصنف الفروقات حسب القيمة والعمر ودرجة المخاطر.",
            },
            {
              id: "senior-accountant-analysis-3",
              title: "Revenue and Expense Cut-Off Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
              note: "يفحص المعاملات المسجلة قرب نهاية الفترة ويحدد العمليات التي قد تكون سُجلت في فترة غير صحيحة، ويربطها بالعقود والفواتير ومستندات التسليم والاستلام.",
            },
            {
              id: "senior-accountant-analysis-4",
              title: "Inventory and Cost Variance Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
              note: "يحلل فروقات الجرد وتكلفة المبيعات والمخزون الراكد والتالف والسلبي، ويقارن النتائج بالحركة التشغيلية لتحديد مصدر الاختلاف.",
            },
            {
              id: "senior-accountant-analysis-5",
              title: "Accounts Payable and Receivable Risk Analysis",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "يحلل أعمار ديون الموردين والعملاء والأرصدة القديمة والدفعات غير المخصصة، ويحدد البنود التي قد تؤثر على السيولة أو دقة الأرصدة.",
            },
            {
              id: "senior-accountant-analysis-6",
              title: "Accruals and Prepayments Review",
              url: "https://www.accountingcoach.com/accrual-accounting/explanation",
              note: "يفحص جداول الاستحقاقات والمصروفات المدفوعة مقدمًا ويقارنها بالفترات السابقة والعقود والفواتير، ويحدد الأرصدة التي تحتاج تحديثًا أو تسوية.",
            },
            {
              id: "senior-accountant-analysis-7",
              title: "Fixed Asset and Depreciation Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
              note: "يحلل سجل الأصول والإضافات والاستبعادات والإهلاك، ويبحث عن الاختلافات بين سجل الأصول والأستاذ العام أو الأصول التي تحتاج فحصًا إضافيًا.",
            },
            {
              id: "senior-accountant-analysis-8",
              title: "Tax Account Reconciliation Analysis",
              url: "https://eta.gov.eg/",
              note: "يقارن أرصدة الحسابات الضريبية بسجلات المبيعات والمشتريات والفواتير والإقرارات، ويحدد الفروقات التي تحتاج تفسيرًا أو مستندات إضافية.",
            },
            {
              id: "senior-accountant-analysis-9",
              title: "Financial Statement Trend Analysis",
              url: "https://www.accountingcoach.com/financial-statement-analysis/explanation",
              note: "يقارن القوائم المالية عبر الفترات ويحلل تغير الإيرادات والمصروفات والأصول والالتزامات والربحية، ويجهز تفسيرًا أوليًا للحركات الجوهرية.",
            },
            {
              id: "senior-accountant-analysis-10",
              title: "Journal Entry Risk Analysis",
              url: "https://www.coso.org/",
              note: "يفحص القيود اليدوية حسب توقيت التسجيل والمستخدم والحساب والقيمة والوصف، ويحدد الأنماط غير المعتادة التي تستحق مراجعة إضافية.",
            },
            {
              id: "senior-accountant-analysis-11",
              title: "Intercompany Reconciliation Analysis",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
              note: "يقارن الأرصدة والمعاملات المتبادلة بين الشركات التابعة ويحدد اختلافات التوقيت والعملات والتصنيف والقيم التي تحتاج تأكيدًا من الأطراف الأخرى.",
            },
            {
              id: "senior-accountant-analysis-12",
              title: "Month-End Closing Bottleneck Analysis",
              url: "https://www.accountingtools.com/articles/month-end-close",
              note: "يحلل مدة إنجاز مهام الإقفال ونسب التأخير والأخطاء المتكررة، ويحدد الحسابات والإدارات التي تسبب تأخر إصدار النتائج المالية.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Accounting Production",
          description:
            "إعداد ملفات المراجعة والتسويات والتقارير والسياسات ومذكرات المعالجة التي يحتاجها Senior Accountant لتسليم عمل موثق وقابل للمراجعة.",
          days: [
            {
              id: "senior-accountant-production-1",
              title: "Prepare Balance Sheet Reconciliation Pack",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يجهز ملف تسويات الحسابات الجوهرية، ويشمل رصيد الأستاذ العام والرصيد المؤيد والمستندات والفروقات وأعمار البنود والتفسير والإجراء التصحيحي المقترح.",
            },
            {
              id: "senior-accountant-production-2",
              title: "Prepare Month-End Closing Pack",
              url: "https://www.accountingtools.com/articles/month-end-close",
              note: "يجمع مستندات الإقفال في ملف منظم يشمل ميزان المراجعة والتسويات والمطابقات والقيود المعتمدة والبنود المفتوحة وحالة كل مهمة.",
            },
            {
              id: "senior-accountant-production-3",
              title: "Prepare Adjusting Journal Entry Memos",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/",
              note: "يستخدم AI لإعداد مذكرة لكل قيد تسوية تتضمن سبب القيد والأساس المحاسبي والحسابات والأثر المالي والمستندات الداعمة، ثم يراجعها المسؤول قبل الاعتماد.",
            },
            {
              id: "senior-accountant-production-4",
              title: "Generate Financial Statement Supporting Schedules",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
              note: "يجهز جداول دعم بنود القوائم المالية مثل الأصول والمخزون والعملاء والموردين والمصروفات المستحقة والمقدمات، مع ربط كل جدول برصيد الأستاذ العام.",
            },
            {
              id: "senior-accountant-production-5",
              title: "Prepare Variance Analysis Commentary",
              url: "https://www.corporatefinanceinstitute.com/resources/management/variance-analysis/",
              note: "يحول نتائج مقارنة الفعلي بالموازنة والفترة السابقة إلى تعليقات واضحة توضح قيمة الانحراف ونسبته وأسبابه المثبتة والأسئلة التي تحتاج إجابة من الإدارات.",
            },
            {
              id: "senior-accountant-production-6",
              title: "Create Accounting Policies and SOPs",
              url: "https://www.coso.org/",
              note: "يجهز مسودات السياسات وإجراءات العمل لدورات المشتريات والمبيعات والبنوك والمصروفات والأصول والإقفال، مع تحديد المسؤوليات والموافقات والضوابط.",
            },
            {
              id: "senior-accountant-production-7",
              title: "Prepare Audit PBC Documentation",
              url: "https://www.ifac.org/knowledge-gateway",
              note: "ينظم مستندات طلبات المراجعة PBC ويربط كل طلب بالجدول والمستند المؤيد والمسؤول وحالة التجهيز، ويحدد المستندات الناقصة قبل إرسال الملف.",
            },
            {
              id: "senior-accountant-production-8",
              title: "Build Internal Control Matrix",
              url: "https://www.coso.org/",
              note: "ينشئ مصفوفة تربط كل دورة محاسبية بالمخاطر والضوابط والمسؤول عن التنفيذ والمراجع ودليل تطبيق الرقابة وتكرار الاختبار.",
            },
            {
              id: "senior-accountant-production-9",
              title: "Prepare Tax Reconciliation Schedules",
              url: "https://eta.gov.eg/",
              note: "يجهز جداول مطابقة الحسابات الضريبية مع السجلات والفواتير والبيانات المقدمة للمسؤول الضريبي، مع توثيق الفروقات ومصدر كل رقم.",
            },
            {
              id: "senior-accountant-production-10",
              title: "Create Accounting Team Performance Report",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يجهز تقريرًا عن حجم المعاملات ومعدلات الأخطاء والمهام المتأخرة ومدة التسويات والالتزام بمواعيد الإقفال، لمساعدة المدير في تقييم أداء الفريق.",
            },
            {
              id: "senior-accountant-production-11",
              title: "Prepare Intercompany Reconciliation Report",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
              note: "ينشئ تقريرًا يوضح أرصدة كل شركة مع الأطراف المرتبطة والفروقات والقيود المتبادلة والمبالغ التي تحتاج تأكيدًا أو معالجة قبل التوحيد.",
            },
            {
              id: "senior-accountant-production-12",
              title: "Prepare Management Accounting Handover",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يجهز ملخصًا للإدارة المالية يتضمن نتائج الإقفال والمشكلات الجوهرية والمخاطر والفروقات والقرارات المطلوبة والمسؤوليات ومواعيد المعالجة.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Accounting Automation",
          description:
            "تصميم عمليات آلية لمتابعة التسويات والإقفال والمستندات والتقارير وتقليل الأخطاء اليدوية مع الحفاظ على الرقابة والموافقات.",
          days: [
            {
              id: "senior-accountant-automation-1",
              title: "Automate Month-End Closing Workflow",
              url: "https://n8n.io/",
              note: "يبني Workflow يوزع مهام الإقفال ويرسل التذكيرات ويحدث حالة الإنجاز ويصعد المهام المتأخرة للمسؤول، مع الاحتفاظ بسجل لكل تغيير.",
            },
            {
              id: "senior-accountant-automation-2",
              title: "Automate Account Reconciliation Matching",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
              note: "يستخدم قواعد مطابقة آلية للأرصدة والحركات بين الأستاذ العام والدفاتر المساعدة، ويحول الاختلافات إلى Exception Queue للمراجعة.",
            },
            {
              id: "senior-accountant-automation-3",
              title: "Automate Journal Entry Review Alerts",
              url: "https://n8n.io/",
              note: "ينشئ تنبيهات للقيود التي تتجاوز حدودًا محددة أو تحتوي على حسابات حساسة أو تواريخ غير معتادة أو مستندات ناقصة، دون اعتماد القيد تلقائيًا.",
            },
            {
              id: "senior-accountant-automation-4",
              title: "Automate Duplicate and Unusual Transaction Checks",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يشغل فحوصات دورية على بيانات الفواتير والقيود لاكتشاف التكرار والقيم غير المعتادة والبيانات الناقصة، ويجهز قائمة بالملاحظات للمراجع.",
            },
            {
              id: "senior-accountant-automation-5",
              title: "Automate Financial Reporting Refresh",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يربط لوحات التقارير بمصادر البيانات المعتمدة ويحدث مؤشرات الأداء والأرصدة بعد تحديث البيانات، مع توضيح تاريخ آخر تحديث.",
            },
            {
              id: "senior-accountant-automation-6",
              title: "Automate Audit Evidence Collection",
              url: "https://www.make.com/en",
              note: "يجمع المستندات المطلوبة للمراجعة من مصادرها المعتمدة وينظمها حسب الحساب والفترة وطلب المراجع، مع تسجيل المستندات التي لم يتم العثور عليها.",
            },
            {
              id: "senior-accountant-automation-7",
              title: "Automate Accounts Payable and Receivable Monitoring",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يراقب أعمار الديون والفواتير المستحقة ويصدر تنبيهات عند تجاوز حدود التأخير أو ظهور أرصدة قديمة تحتاج متابعة.",
            },
            {
              id: "senior-accountant-automation-8",
              title: "Automate Tax Data Validation",
              url: "https://eta.gov.eg/",
              note: "ينفذ فحوصات اتساق على بيانات الفواتير والسجلات الضريبية قبل تسليمها للمسؤول المختص، ويعرض حالات الرفض أو البيانات غير المكتملة.",
            },
            {
              id: "senior-accountant-automation-9",
              title: "Automate Accounting Master Data Checks",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "يراجع بيانات الموردين والعملاء والحسابات ومراكز التكلفة لاكتشاف التكرار والحقول الناقصة والتصنيفات غير المتوافقة.",
            },
            {
              id: "senior-accountant-automation-10",
              title: "Automate Intercompany Confirmation Workflow",
              url: "https://n8n.io/",
              note: "يرسل طلبات تأكيد الأرصدة بين الشركات ويتابع الردود والفروقات المفتوحة ويجهز تقريرًا بالبنود غير المؤكدة قبل التوحيد.",
            },
            {
              id: "senior-accountant-automation-11",
              title: "Automate Accounting Control Testing Reminders",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "ينظم مواعيد اختبارات الضوابط الدورية ويرسل المهام للمسؤولين ويجمع أدلة التنفيذ ويصعد حالات عدم الالتزام.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Accounting App Building",
          description:
            "بناء تطبيقات داخلية تساعد Senior Accountant على إدارة الإقفال والمطابقات والمخاطر والتقارير والرقابة المحاسبية.",
          days: [
            {
              id: "senior-accountant-app-1",
              title: "Build Month-End Closing Command Center",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني تطبيقًا مركزيًا يعرض مهام الإقفال حسب الإدارة والحساب والمسؤول والموعد والحالة، مع مؤشرات التأخير والمشكلات التي تحتاج تصعيدًا.",
            },
            {
              id: "senior-accountant-app-2",
              title: "Build Balance Sheet Reconciliation Tracker",
              url: "https://www.glideapps.com/",
              note: "ينشئ تطبيقًا لمتابعة تسويات حسابات الميزانية، بحيث يحتوي كل حساب على رصيد الدفاتر والمستندات والفروقات والمسؤول وحالة المراجعة.",
            },
            {
              id: "senior-accountant-app-3",
              title: "Build Accounting Exception Management App",
              url: "https://www.softr.io/",
              note: "يبني نظامًا لتسجيل الاستثناءات المحاسبية وتصنيفها حسب الخطورة والقيمة والنوع، وتعيين مسؤول وموعد لمعالجة كل حالة.",
            },
            {
              id: "senior-accountant-app-4",
              title: "Build Journal Entry Review Portal",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ينشئ بوابة تعرض القيود التي تحتاج مراجعة، مع المستندات والأسباب والحسابات والأثر المالي وسجل الملاحظات والاعتمادات.",
            },
            {
              id: "senior-accountant-app-5",
              title: "Build Financial Close Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يصمم Dashboard تعرض نسبة إنجاز الإقفال والمهام المتأخرة والحسابات غير المسواة والقيود المفتوحة والمشكلات المؤثرة على التقارير.",
            },
            {
              id: "senior-accountant-app-6",
              title: "Build Audit Request Management Portal",
              url: "https://www.softr.io/",
              note: "يبني بوابة لإدارة طلبات المراجعة تتضمن رقم الطلب والمستند المطلوب والمسؤول والموعد وحالة التجهيز والملاحظات.",
            },
            {
              id: "senior-accountant-app-7",
              title: "Build Internal Control Testing App",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ينشئ تطبيقًا لتوثيق اختبارات الضوابط، وعينات الفحص ونتائج الاختبار والملاحظات والأدلة والإجراءات التصحيحية.",
            },
            {
              id: "senior-accountant-app-8",
              title: "Build Accounting Risk Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يعرض المخاطر المحاسبية حسب الحساب والدورة وقيمة التعرض وتكرار المشكلة وحالة المعالجة، ليساعد في ترتيب أولويات المراجعة.",
            },
            {
              id: "senior-accountant-app-9",
              title: "Build Fixed Asset Review App",
              url: "https://www.glideapps.com/",
              note: "ينشئ تطبيقًا لمراجعة سجل الأصول والإضافات والاستبعادات والإهلاك ومطابقة السجل مع الأستاذ العام.",
            },
            {
              id: "senior-accountant-app-10",
              title: "Build Accounting Policy Knowledge Base",
              url: "https://www.notion.com/",
              note: "ينظم السياسات المحاسبية وإجراءات العمل وأدلة الحسابات ونماذج التسويات في مرجع موحد يمكن البحث فيه والرجوع إلى النسخ المعتمدة.",
            },
            {
              id: "senior-accountant-app-11",
              title: "Build Accounting Team Performance Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يعرض حجم العمل ومعدلات الأخطاء ومدة إنجاز التسويات والمهام المتأخرة وأداء الإقفال لكل عضو أو فريق.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Senior Accountant AI Copilot",
          description:
            "مساعد محاسبي متقدم يعمل مع Senior Accountant على مراجعة الحسابات والتسويات وتحليل المخاطر وتجهيز ملفات الإقفال والتقارير، مع الالتزام بالسياسات والصلاحيات المعتمدة.",
          days: [
            {
              id: "senior-accountant-agent-single-1",
              title: "General Ledger Review Assistant",
              url: "https://openai.com/",
              note: "يفحص بيانات الأستاذ العام ويحدد القيود غير المعتادة والحسابات ذات التغيرات الكبيرة ويجهز قائمة مراجعة مرتبطة بالمستندات.",
            },
            {
              id: "senior-accountant-agent-single-2",
              title: "Balance Sheet Reconciliation Assistant",
              url: "https://openai.com/",
              note: "يحلل ملفات تسويات الحسابات ويقارن الأرصدة ويحدد البنود القديمة والفروقات غير المفسرة ويجهز مسودة تقرير بالملاحظات.",
            },
            {
              id: "senior-accountant-agent-single-3",
              title: "Accounting Treatment Assistant",
              url: "https://openai.com/",
              note: "يساعد في دراسة المعالجة المحاسبية للمعاملات ويعرض المعيار والسياسة ذات الصلة والافتراضات والمعلومات الناقصة التي تحتاج مراجعة.",
            },
            {
              id: "senior-accountant-agent-single-4",
              title: "Month-End Closing Copilot",
              url: "https://openai.com/",
              note: "يتابع تقدم الإقفال ويحلل المهام المتأخرة والتسويات غير المكتملة ويجهز ملخصًا يوميًا بالمخاطر والعقبات.",
            },
            {
              id: "senior-accountant-agent-single-5",
              title: "Financial Statement Review Assistant",
              url: "https://openai.com/",
              note: "يراجع اتساق الأرقام والتصنيفات بين القوائم والجداول الداعمة ويحدد التغيرات التي تحتاج تفسيرًا أو مستندًا إضافيًا.",
            },
            {
              id: "senior-accountant-agent-single-6",
              title: "Audit Preparation Assistant",
              url: "https://openai.com/",
              note: "ينظم طلبات المراجعة والمستندات المؤيدة ويجهز مسودات الردود ويحدد الطلبات التي ما زالت غير مكتملة.",
            },
            {
              id: "senior-accountant-agent-single-7",
              title: "Accounting Team Supervisor Assistant",
              url: "https://openai.com/",
              note: "يلخص المهام المسندة للفريق ومعدلات الإنجاز والأخطاء المتكررة ويقترح موضوعات تدريب وتحسين إجراءات العمل.",
            },
          ],
        },

        multiAgent: {
          title: "Senior Accountant Multi-Agent System",
          description:
            "فريق من الوكلاء المتخصصين في دورات المحاسبة والمراجعة والإقفال. كل وكيل يحلل نطاقًا محددًا، ثم يجمع المنسق النتائج في تقرير واحد يعرض الاستثناءات والأدلة والقرارات المطلوبة من Senior Accountant.",
          agents: {
            generalLedgerAgent: {
              title: "General Ledger Review Agent",
              description:
                "متخصص في مراجعة الأستاذ العام والقيود والأرصدة والحركات غير المعتادة.",
              days: [
                {
                  id: "senior-accountant-multi-gl-1",
                  title: "Review General Ledger Transactions",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/",
                  note: "يفحص القيود حسب الحساب والتاريخ والمستخدم والقيمة والوصف، ويحدد الحركات التي تحتاج مراجعة إضافية.",
                },
                {
                  id: "senior-accountant-multi-gl-2",
                  title: "Detect Unusual Journal Entries",
                  url: "https://openai.com/",
                  note: "يكتشف القيود التي تختلف عن الأنماط المعتادة ويعرض سبب الاشتباه والمستندات المطلوبة للتحقق.",
                },
              ],
            },

            reconciliationAgent: {
              title: "Reconciliation Review Agent",
              description:
                "متخصص في مطابقة الأرصدة وتحليل الفروقات والحسابات غير المسواة.",
              days: [
                {
                  id: "senior-accountant-multi-rec-1",
                  title: "Review Balance Sheet Reconciliations",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
                  note: "يقارن أرصدة الحسابات بجداول الدعم والدفاتر المساعدة ويحدد الفروقات والقيم غير المؤيدة.",
                },
                {
                  id: "senior-accountant-multi-rec-2",
                  title: "Track Long-Outstanding Reconciling Items",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "يتابع البنود القديمة في التسويات ويصنفها حسب العمر والقيمة والمسؤول وخطة المعالجة.",
                },
              ],
            },

            accountsPayableAgent: {
              title: "Accounts Payable Control Agent",
              description:
                "متخصص في مراجعة أرصدة الموردين وفواتيرهم والالتزامات والمدفوعات.",
              days: [
                {
                  id: "senior-accountant-multi-ap-1",
                  title: "Review Supplier Balances",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/",
                  note: "يقارن أرصدة الموردين بكشوف الحسابات والفواتير والمدفوعات ويحدد البنود غير المتطابقة.",
                },
                {
                  id: "senior-accountant-multi-ap-2",
                  title: "Detect Duplicate and Unusual Payments",
                  url: "https://openai.com/",
                  note: "يفحص سجلات المدفوعات لاكتشاف التكرار أو القيم غير المعتادة أو الموردين الذين يحتاجون مراجعة إضافية.",
                },
              ],
            },

            accountsReceivableAgent: {
              title: "Accounts Receivable Control Agent",
              description:
                "متخصص في مراجعة العملاء والتحصيل وأعمار الديون والأرصدة غير المخصصة.",
              days: [
                {
                  id: "senior-accountant-multi-ar-1",
                  title: "Review Customer Aging",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/",
                  note: "يحلل أعمار ديون العملاء ويحدد الأرصدة القديمة والعملاء ذوي المديونيات المرتفعة.",
                },
                {
                  id: "senior-accountant-multi-ar-2",
                  title: "Investigate Unallocated Receipts",
                  url: "https://openai.com/",
                  note: "يفحص المقبوضات غير المخصصة ويقترح العملاء أو الفواتير المحتمل ارتباطها بها بناءً على المرجع والقيمة والتاريخ.",
                },
              ],
            },

            revenueCutoffAgent: {
              title: "Revenue and Cut-Off Review Agent",
              description:
                "متخصص في فحص توقيت الاعتراف بالإيرادات والمصروفات ومعاملات نهاية الفترة.",
              days: [
                {
                  id: "senior-accountant-multi-cutoff-1",
                  title: "Review Revenue Recognition Evidence",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
                  note: "يراجع بيانات العقود والفواتير ومستندات التسليم ويحدد المعاملات التي تحتاج تحققًا من توقيت الاعتراف بالإيراد.",
                },
                {
                  id: "senior-accountant-multi-cutoff-2",
                  title: "Identify Period Cut-Off Exceptions",
                  url: "https://openai.com/",
                  note: "يفحص المعاملات القريبة من نهاية الفترة ويحدد العمليات التي قد تكون مسجلة في فترة غير صحيحة.",
                },
              ],
            },

            inventoryCostAgent: {
              title: "Inventory and Cost Review Agent",
              description:
                "متخصص في تحليل المخزون وتكلفة المبيعات وفروقات الجرد والتقييم.",
              days: [
                {
                  id: "senior-accountant-multi-inventory-1",
                  title: "Analyze Inventory Reconciliation",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-2-inventories/",
                  note: "يقارن أرصدة المخزون بين النظام وسجلات الأستاذ العام ونتائج الجرد ويحدد الفروقات.",
                },
                {
                  id: "senior-accountant-multi-inventory-2",
                  title: "Detect Slow-Moving and Negative Inventory",
                  url: "https://openai.com/",
                  note: "يحلل حركة الأصناف ويحدد المخزون الراكد والسلبي والتالف أو الذي يحتاج مراجعة في التقييم.",
                },
              ],
            },

            fixedAssetsAgent: {
              title: "Fixed Assets Review Agent",
              description:
                "متخصص في مراجعة سجل الأصول والإضافات والاستبعادات والإهلاك.",
              days: [
                {
                  id: "senior-accountant-multi-assets-1",
                  title: "Review Fixed Asset Register",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
                  note: "يقارن سجل الأصول بالأستاذ العام ويتحقق من الإضافات والاستبعادات والتصنيفات والأرصدة.",
                },
                {
                  id: "senior-accountant-multi-assets-2",
                  title: "Review Depreciation Exceptions",
                  url: "https://openai.com/",
                  note: "يحلل جداول الإهلاك ويحدد الأصول التي بها اختلافات في العمر الإنتاجي أو تاريخ بدء الإهلاك أو القيمة الدفترية.",
                },
              ],
            },

            taxReconciliationAgent: {
              title: "Tax Reconciliation Agent",
              description:
                "متخصص في تنظيم البيانات الضريبية ومطابقة الحسابات والفواتير والمستندات.",
              days: [
                {
                  id: "senior-accountant-multi-tax-1",
                  title: "Reconcile Tax Accounts",
                  url: "https://eta.gov.eg/",
                  note: "يقارن أرصدة الضرائب بالسجلات والفواتير والإقرارات ويجهز قائمة بالفروقات التي تحتاج تفسيرًا.",
                },
                {
                  id: "senior-accountant-multi-tax-2",
                  title: "Monitor Tax Documentation Exceptions",
                  url: "https://eta.gov.eg/",
                  note: "يتابع المستندات والفواتير التي بها أخطاء أو بيانات ناقصة ويجهز تقريرًا للمسؤول الضريبي.",
                },
              ],
            },

            closingCoordinatorAgent: {
              title: "Month-End Closing Coordinator Agent",
              description:
                "متخصص في متابعة مهام الإقفال والمواعيد والتسويات والمشكلات التي تؤخر إصدار النتائج.",
              days: [
                {
                  id: "senior-accountant-multi-close-1",
                  title: "Monitor Closing Task Completion",
                  url: "https://n8n.io/",
                  note: "يتابع المهام والمسؤولين والمواعيد النهائية ويحدد البنود المتأخرة أو التي تعتمد على إدارات أخرى.",
                },
                {
                  id: "senior-accountant-multi-close-2",
                  title: "Prepare Closing Readiness Report",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع حالة التسويات والقيود والمطابقات والاعتمادات ويجهز تقرير جاهزية الإقفال.",
                },
              ],
            },

            financialReportingAgent: {
              title: "Financial Reporting Review Agent",
              description:
                "متخصص في فحص اتساق القوائم المالية وجداول الدعم والتغيرات بين الفترات.",
              days: [
                {
                  id: "senior-accountant-multi-report-1",
                  title: "Cross-Check Financial Statements",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
                  note: "يفحص الاتساق بين القوائم المالية وميزان المراجعة والجداول الداعمة ويحدد الاختلافات.",
                },
                {
                  id: "senior-accountant-multi-report-2",
                  title: "Prepare Financial Movement Commentary",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يحلل تغيرات الحسابات الجوهرية ويجهز تعليقات أولية مدعومة بالقيم والفترات والمصادر.",
                },
              ],
            },

            auditEvidenceAgent: {
              title: "Audit and PBC Management Agent",
              description:
                "متخصص في تجهيز ملفات المراجعة ومتابعة طلبات المدققين والأدلة الداعمة.",
              days: [
                {
                  id: "senior-accountant-multi-audit-1",
                  title: "Organize Audit Evidence",
                  url: "https://www.ifac.org/knowledge-gateway",
                  note: "ينظم المستندات والجداول حسب طلبات المراجعة والحسابات والفترات، ويتحقق من وجود المرفقات المطلوبة.",
                },
                {
                  id: "senior-accountant-multi-audit-2",
                  title: "Track Audit Requests and Findings",
                  url: "https://n8n.io/",
                  note: "يتابع طلبات المراجع والملاحظات المفتوحة والمسؤول عن الرد والموعد وحالة الإجراء التصحيحي.",
                },
              ],
            },

            internalControlsAgent: {
              title: "Internal Controls and Risk Agent",
              description:
                "متخصص في فحص الضوابط المحاسبية واكتشاف نقاط الضعف ومتابعة الإجراءات التصحيحية.",
              days: [
                {
                  id: "senior-accountant-multi-controls-1",
                  title: "Review Segregation of Duties",
                  url: "https://www.coso.org/",
                  note: "يفحص توزيع صلاحيات إنشاء المعاملة ومراجعتها واعتمادها وتنفيذ الدفع، ويحدد حالات تعارض المهام.",
                },
                {
                  id: "senior-accountant-multi-controls-2",
                  title: "Monitor Control Exceptions",
                  url: "https://openai.com/",
                  note: "يجمع حالات تجاوز الإجراءات أو نقص الموافقات أو ضعف المستندات ويصنفها حسب مستوى المخاطر.",
                },
              ],
            },

            intercompanyAgent: {
              title: "Intercompany Reconciliation Agent",
              description:
                "متخصص في مطابقة الأرصدة والمعاملات بين الشركات التابعة ودعم عملية التوحيد.",
              days: [
                {
                  id: "senior-accountant-multi-intercompany-1",
                  title: "Match Intercompany Balances",
                  url: "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-10-consolidated-financial-statements/",
                  note: "يقارن الأرصدة بين الشركات ويحدد الاختلافات في القيم والتواريخ والعملات والتصنيفات.",
                },
                {
                  id: "senior-accountant-multi-intercompany-2",
                  title: "Track Consolidation Exceptions",
                  url: "https://openai.com/",
                  note: "يجهز قائمة بالمعاملات غير المؤكدة والقيود المتبادلة والفروقات التي تحتاج معالجة قبل التوحيد.",
                },
              ],
            },

            accountingPolicyAgent: {
              title: "Accounting Policy and SOP Agent",
              description:
                "متخصص في توثيق السياسات والإجراءات المحاسبية وتوحيد طرق تنفيذ العمل.",
              days: [
                {
                  id: "senior-accountant-multi-policy-1",
                  title: "Maintain Accounting Policy Library",
                  url: "https://www.notion.com/",
                  note: "ينظم السياسات المحاسبية المعتمدة ويربط كل سياسة بالإجراء والنموذج والمسؤول عن تطبيقها.",
                },
                {
                  id: "senior-accountant-multi-policy-2",
                  title: "Identify Procedure Improvement Opportunities",
                  url: "https://www.coso.org/",
                  note: "يحلل الأخطاء والتأخيرات المتكررة ويقترح تحديثات على إجراءات العمل والضوابط والنماذج.",
                },
              ],
            },

            teamPerformanceAgent: {
              title: "Accounting Team Performance Agent",
              description:
                "متخصص في تحليل إنتاجية فريق المحاسبة وجودة التسويات والالتزام بمواعيد العمل.",
              days: [
                {
                  id: "senior-accountant-multi-team-1",
                  title: "Monitor Accounting Workload",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يحلل حجم المهام الموزعة على أعضاء الفريق والمهام المتأخرة وتوزيع عبء العمل.",
                },
                {
                  id: "senior-accountant-multi-team-2",
                  title: "Identify Recurring Training Needs",
                  url: "https://www.accaglobal.com/",
                  note: "يرصد الأخطاء المتكررة ويقترح موضوعات تدريبية وإجراءات تساعد الفريق على رفع جودة العمل.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Accounting Operations Orchestrator",
              description:
                "الوكيل المنسق الذي يوزع مهام المراجعة على الوكلاء المتخصصين ويجمع نتائجهم في تقرير موحد لـ Senior Accountant.",
              days: [
                {
                  id: "senior-accountant-multi-orchestrator-1",
                  title: "Route Accounting Review Tasks",
                  url: "https://n8n.io/",
                  note: "يستقبل مهمة المراجعة ويحدد الوكيل المختص بها، مثل الأستاذ العام أو البنوك أو الضرائب أو الأصول أو الإقفال.",
                },
                {
                  id: "senior-accountant-multi-orchestrator-2",
                  title: "Consolidate Accounting Findings",
                  url: "https://n8n.io/",
                  note: "يجمع نتائج الوكلاء ويزيل التكرار ويصنف الملاحظات حسب الخطورة والقيمة والحساب والمسؤول.",
                },
                {
                  id: "senior-accountant-multi-orchestrator-3",
                  title: "Prepare Senior Accountant Review Brief",
                  url: "https://openai.com/",
                  note: "ينشئ تقريرًا تنفيذيًا يوضح أهم الفروقات والمخاطر والأدلة الناقصة والقرارات المطلوبة، مع روابط لمصادر كل ملاحظة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Senior Accountant
     * ----------------------------------------------------- */

    skills: [
      "Accounting Fundamentals",
      "Financial Accounting",
      "Basic Bookkeeping",
      "Double-Entry Bookkeeping",
      "Debit and Credit Principles",
      "Accounting Equation",
      "Chart of Accounts",
      "Journal Entries",
      "General Ledger",
      "Subsidiary Ledgers",
      "Trial Balance Preparation",
      "Account Reconciliation",
      "Bank Reconciliation",
      "Cash Accounting",
      "Petty Cash Management",
      "Accounts Payable",
      "Accounts Receivable",
      "Supplier Invoice Processing",
      "Customer Invoice Processing",
      "Purchase Invoice Verification",
      "Sales Invoice Processing",
      "Payment Recording",
      "Receipt Recording",
      "Expense Recording",
      "Revenue Recognition Fundamentals",
      "Expense Classification",
      "Asset Classification",
      "Liability Classification",
      "Equity Accounting Fundamentals",
      "Fixed Asset Accounting",
      "Depreciation Calculation",
      "Prepaid Expenses",
      "Accrued Expenses",
      "Adjusting Journal Entries",
      "Month-End Closing Support",
      "Year-End Closing Support",
      "Financial Statement Preparation",
      "Income Statement Fundamentals",
      "Balance Sheet Fundamentals",
      "Cash Flow Statement Fundamentals",
      "Financial Reporting Support",
      "Accounts Aging Reports",
      "Customer Balance Monitoring",
      "Supplier Balance Monitoring",
      "Inventory Accounting Fundamentals",
      "Cost Accounting Fundamentals",
      "Payroll Accounting Support",
      "VAT Fundamentals",
      "Tax Invoice Verification",
      "Input VAT and Output VAT",
      "Tax Documentation",
      "Financial Document Verification",
      "Invoice Matching",
      "Purchase Order Matching",
      "Goods Receipt Matching",
      "Supporting Documents Management",
      "Audit Documentation",
      "Internal Controls Awareness",
      "Accounting Policies Compliance",
      "Financial Data Accuracy",
      "Accounting Error Detection",
      "Duplicate Transaction Detection",
      "Financial Data Entry",
      "Accounting Records Maintenance",
      "Accounting Filing and Archiving",
      "Microsoft Excel",
      "Excel Formulas",
      "SUM and SUMIF",
      "IF and Nested IF",
      "XLOOKUP and VLOOKUP",
      "Pivot Tables",
      "Data Validation",
      "Spreadsheet Formatting",
      "Microsoft Word",
      "Microsoft Outlook",
      "Microsoft PowerPoint",
      "Google Sheets",
      "Google Workspace",
      "QuickBooks",
      "Xero",
      "Sage Accounting",
      "Odoo Accounting",
      "SAP FI Fundamentals",
      "Oracle NetSuite Fundamentals",
      "Accounting Software Data Entry",
      "ERP Systems Fundamentals",
      "Financial Data Confidentiality",
      "Attention to Detail",
      "Numerical Accuracy",
      "Analytical Thinking",
      "Organizational Skills",
      "Time Management",
      "Task Prioritization",
      "Problem Solving",
      "Written Communication",
      "Professional Communication",
      "Team Collaboration",
      "Cross-Department Coordination",
      "Willingness to Learn",
      "Accountability",
      "Ethical Conduct",
      "Confidentiality",
      "Following Procedures",
      "Documentation Skills",
      "Basic Business Understanding",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Senior Accountant باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المحاسبة والمالية / المحاسبة العامة",
      level: "مستوى متقدم",
      title: "Senior Accountant",
      arabicTitle: "محاسب أول",
      intro:
        "تعرّف على دور المحاسب الأول في مراجعة العمليات المحاسبية المعقدة، والإشراف على الإقفالات والتسويات، وضمان دقة القوائم المالية والالتزام بالمعايير والضوابط المحاسبية.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "عن وظيفة المحاسب الأول",
      roleSummaryText:
        "المحاسب الأول مسؤول عن مراجعة جودة العمليات المحاسبية وضمان سلامة الأرصدة والتقارير المالية. يتولى مراجعة القيود والتسويات المعقدة، ومطابقات الحسابات الجوهرية، والإشراف على الإقفال الشهري والسنوي، ومراجعة المعالجات المتعلقة بالإيرادات والمخزون والأصول والمخصصات والضرائب. كما يراجع ميزان المراجعة والقوائم المالية، ويحلل الانحرافات والنتائج، ويتابع متطلبات المراجعة الداخلية والخارجية، ويساهم في تحسين الرقابة الداخلية والإجراءات المحاسبية. وقد يشرف على عمل المحاسبين الأقل خبرة ويوجههم فنيًا، مع التنسيق المستمر مع الإدارة المالية والإدارات التشغيلية.",
      focus: "المهام والمسؤوليات الأساسية",
      focusItems: [
        "مراجعة القيود اليومية والتسويات المحاسبية والتأكد من صحة المعالجات والمستندات.",
        "مراجعة أرصدة الأستاذ العام وميزان المراجعة ومطابقات الحسابات الجوهرية.",
        "الإشراف على الإقفال الشهري والسنوي ومتابعة جدول المهام والمواعيد.",
        "مراجعة الاعتراف بالإيرادات والمصروفات وتقييم المخزون والأصول والمخصصات.",
        "متابعة التسويات الضريبية والالتزامات القانونية والمستندات المؤيدة.",
        "إعداد ومراجعة القوائم المالية والتقارير والتحليلات المالية.",
        "تحليل الانحرافات ومؤشرات الأداء والربحية والسيولة ورأس المال العامل.",
        "التنسيق مع المراجعين الداخليين والخارجيين وتجهيز ملفات المراجعة.",
        "مراجعة الضوابط الداخلية وصلاحيات الأنظمة وتقليل الأخطاء المحاسبية.",
        "توجيه المحاسبين الأقل خبرة ومراجعة جودة أعمالهم وتحسين إجراءات الفريق.",
      ],
      organize: "حدود الدور والتخصصات القريبة",
      organizeText:
        "المحاسب الأول يتولى مسؤولية مراجعة الأعمال المحاسبية الأكثر تعقيدًا وضمان جودة الإقفال والتقارير، وقد يشرف فنيًا على المحاسبين الأقل خبرة. يختلف عن General Accountant الذي يتولى نطاقًا واسعًا من العمليات المحاسبية اليومية والتسويات والإقفالات، بينما يركز Senior Accountant بدرجة أكبر على المراجعة والتحليل ومعالجة المسائل المعقدة وتحسين الرقابة. أما Accounting Manager فيتحمل عادةً مسؤولية إدارية أوسع تشمل إدارة فريق المحاسبة وتوزيع الموارد والسياسات ومواعيد التقارير. ويختلف عن Financial Controller الذي يشرف على نطاق أوسع من الرقابة والتقارير والتخطيط المالي والالتزام المالي داخل المؤسسة. قد تتداخل المسؤوليات والمسميات حسب حجم الشركة وهيكل الإدارة المالية.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومجتمعات ومراجع مهنية لتطوير الخبرة في المعايير الدولية والتقارير المالية والمراجعة والرقابة والإدارة المحاسبية.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة المحاسب الأول",
      dayIntro:
        "استكشف المسؤوليات اليومية للمحاسب الأول، من مراجعة الحسابات والقيود المعقدة إلى قيادة الإقفال وتحليل النتائج والتنسيق مع فريق المحاسبة والإدارة المالية.",
      junior: "محاسب أول",
      senior: "محاسب أول خبير",
      noDaysJunior: "لا توجد مهام يومية مضافة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى المتقدم حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "المحاسب الأول مستوى مهني متقدم، لكن المسمى لا يعني تلقائيًا أنه مدير فريق أو صاحب صلاحية اعتماد نهائي لكل المعاملات. تختلف صلاحيات المراجعة والاعتماد والإشراف حسب هيكل الشركة. تتطلب الوظيفة خبرة عملية قوية في الإقفال والتسويات والقوائم المالية والمعايير المحاسبية والأنظمة المستخدمة، مع قدرة على مراجعة عمل الآخرين وتحليل المشكلات المعقدة.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك في تعلم هذا التخصص وفق آلية المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Accounting & Finance / General Accounting",
      level: "Advanced Level",
      title: "Senior Accountant",
      arabicTitle: "Senior Accountant",
      intro:
        "Explore the Senior Accountant role in reviewing complex accounting transactions, overseeing reconciliations and financial close activities, ensuring accurate financial statements, and maintaining compliance with accounting standards and internal controls.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the Senior Accountant Role",
      roleSummaryText:
        "A Senior Accountant reviews the quality of accounting operations and ensures the accuracy of financial balances and reports. The role includes reviewing complex journal entries and adjustments, reconciling significant accounts, overseeing month-end and year-end closing, and reviewing accounting treatments related to revenue, inventory, assets, provisions, and taxes. The Senior Accountant also reviews trial balances and financial statements, analyzes financial results and variances, coordinates internal and external audit requirements, and contributes to improving accounting controls and procedures. The role may include technically supervising and mentoring junior accounting staff while coordinating closely with finance management and operational departments.",
      focus: "Core Responsibilities",
      focusItems: [
        "Review journal entries and accounting adjustments for accuracy and supporting documentation.",
        "Review general ledger balances, trial balances, and significant account reconciliations.",
        "Oversee month-end and year-end closing activities and monitor deadlines.",
        "Review revenue and expense recognition, inventory valuation, assets, and provisions.",
        "Monitor tax reconciliations, statutory obligations, and supporting documentation.",
        "Prepare and review financial statements, reports, and financial analysis.",
        "Analyze variances, performance indicators, profitability, liquidity, and working capital.",
        "Coordinate with internal and external auditors and prepare audit supporting schedules.",
        "Review internal controls and system permissions to reduce accounting errors.",
        "Guide junior accountants, review their work, and improve team accounting procedures.",
      ],
      organize: "Role Boundaries and Related Positions",
      organizeText:
        "A Senior Accountant reviews more complex accounting work and ensures the quality of financial closing and reporting. A General Accountant handles a broad range of daily accounting operations, reconciliations, and closing activities, while the Senior Accountant places greater emphasis on review, analysis, complex accounting judgments, and control improvements. An Accounting Manager usually has broader management responsibilities, including team leadership, resource allocation, accounting policies, and reporting deadlines. A Financial Controller oversees an even wider area of financial control, reporting, planning, and compliance across the organization. Responsibilities and titles may overlap depending on company size and finance team structure.",
      sourceTitle: "Learning Sources",
      sourceHelp:
        "Professional channels, communities, and references for developing expertise in international standards, financial reporting, auditing, internal controls, and accounting management.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Senior Accountant",
      dayIntro:
        "Explore the daily responsibilities of a Senior Accountant, from reviewing complex accounts and journal entries to leading closing activities, analyzing financial results, and coordinating with the accounting team and finance management.",
      junior: "Senior Accountant",
      senior: "Experienced Senior Accountant",
      noDaysJunior: "No daily tasks have been added for this level yet.",
      noDaysSenior:
        "No daily tasks have been added for the advanced level yet.",
      dayNumber: "Task",
      profileNote:
        "Senior Accountant is an advanced professional role, but the title does not automatically imply team management authority or final approval rights over every transaction. Review, approval, and supervisory responsibilities depend on the company's organizational structure. The role requires strong practical experience in closing, reconciliations, financial statements, accounting standards, and financial systems, along with the ability to review others' work and resolve complex accounting issues.",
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
      "[Senior Accountant] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "07-senior-accountant",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Senior Accountant] Failed to register profile.");
    return;
  }

  console.info("[Senior Accountant] Profile registered successfully.");
})();
