(() => {
  "use strict";

  /* =========================================================
   * 1. Junior Accountant DATA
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
          note: "شرح مبسط لأساسيات المحاسبة، Debit and Credit، Journal Entries، Ledger، Trial Balance والقوائم المالية.",
        },
        {
          id: "youtube-2",
          title: "Edspira",
          url: "https://www.youtube.com/@Edspira",
          note: "دروس تطبيقية في Financial Accounting وManagerial Accounting والتسويات والإقفال المحاسبي وتحليل المعاملات.",
        },
        {
          id: "youtube-3",
          title: "Farhat Lectures",
          url: "https://www.youtube.com/@FarhatLectures",
          note: "شرح تفصيلي لموضوعات المحاسبة المالية والتكاليف والتدقيق والمحاسبة المتوسطة.",
        },
        {
          id: "youtube-4",
          title: "Tony Bell",
          url: "https://www.youtube.com/@TonyBell",
          note: "شرح مفاهيم المحاسبة المالية وإعداد القوائم وتحليل الحسابات والتعامل مع المسائل المحاسبية.",
        },
        {
          id: "youtube-5",
          title: "OpenTuition",
          url: "https://www.youtube.com/@OpenTuition",
          note: "محاضرات تعليمية في المحاسبة والمالية ومحتوى يساعد في دراسة ACCA ومفاهيم التقارير المالية.",
        },
        {
          id: "youtube-6",
          title: "The Finance Storyteller",
          url: "https://www.youtube.com/@TheFinanceStoryteller",
          note: "محتوى عن فهم القوائم المالية والمفاهيم المحاسبية والمالية وربط الأرقام بواقع الأعمال.",
        },
        {
          id: "youtube-7",
          title: "Zoho Books",
          url: "https://www.youtube.com/@ZohoBooks",
          note: "شروحات عملية لإدارة الفواتير والمصروفات والعملاء والموردين والتقارير باستخدام برامج المحاسبة.",
        },
        {
          id: "youtube-8",
          title: "QuickBooks",
          url: "https://www.youtube.com/@QuickBooks",
          note: "تعلم أساسيات تسجيل المعاملات وإدارة الحسابات والفواتير والمصروفات والتقارير المحاسبية.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "ACCA",
          url: "https://www.facebook.com/ACCA.Global",
          note: "محتوى مهني عن المحاسبة والتقارير المالية والتطوير الوظيفي وشهادات المحاسبين.",
        },
        {
          id: "facebook-2",
          title: "AICPA & CIMA",
          url: "https://www.facebook.com/AICPACIMA",
          note: "موضوعات عن المحاسبة والإدارة المالية والمعايير المهنية ومهارات المحاسبين.",
        },
        {
          id: "facebook-3",
          title: "IFRS Foundation",
          url: "https://www.facebook.com/IFRSFoundation",
          note: "تحديثات ومعلومات عن معايير التقارير المالية الدولية IFRS.",
        },
        {
          id: "facebook-4",
          title: "QuickBooks",
          url: "https://www.facebook.com/QuickBooks",
          note: "نصائح وشروحات لإدارة الحسابات والفواتير والمصروفات باستخدام برامج المحاسبة.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "ACCA",
          url: "https://www.instagram.com/acca/",
          note: "محتوى عن الحياة المهنية للمحاسبين والتعلم والشهادات والتطور الوظيفي.",
        },
        {
          id: "instagram-2",
          title: "AICPA & CIMA",
          url: "https://www.instagram.com/aicpa_cima/",
          note: "محتوى عن المحاسبة والمالية ومهارات العمل في المجال المالي.",
        },
        {
          id: "instagram-3",
          title: "Accounting Stuff",
          url: "https://www.instagram.com/accountingstuff/",
          note: "مفاهيم محاسبية مبسطة ورسوم توضيحية تساعد على فهم أساسيات المحاسبة.",
        },
        {
          id: "instagram-4",
          title: "QuickBooks",
          url: "https://www.instagram.com/quickbooks/",
          note: "محتوى عن مسك الدفاتر وإدارة الحسابات والأعمال الصغيرة.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "Accounting Stuff",
          url: "https://www.tiktok.com/@accountingstuff",
          note: "مقاطع قصيرة لتوضيح Debit and Credit والقيود المحاسبية والمفاهيم الأساسية.",
        },
        {
          id: "tiktok-2",
          title: "ACCA",
          url: "https://www.tiktok.com/@acca",
          note: "محتوى مهني وتعليمي عن المحاسبة والشهادات والمسارات الوظيفية.",
        },
        {
          id: "tiktok-3",
          title: "QuickBooks",
          url: "https://www.tiktok.com/@quickbooks",
          note: "نصائح قصيرة عن إدارة الحسابات والفواتير والمصروفات والعمليات المالية.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "AccountingWEB",
          url: "https://www.accountingweb.co.uk/",
          note: "مجتمع مهني ومقالات ومناقشات حول الممارسات المحاسبية والضرائب والتقارير المالية.",
        },
        {
          id: "community-2",
          title: "ACCA Community",
          url: "https://www.accaglobal.com/",
          note: "مصادر ومجتمع مهني للتعلم ومناقشة موضوعات المحاسبة والمالية والاستعداد للشهادات.",
        },
        {
          id: "community-3",
          title: "AICPA & CIMA",
          url: "https://www.aicpa-cima.com/",
          note: "موارد مهنية ومجتمعات للتواصل والتعلم في المحاسبة والمالية والإدارة.",
        },
        {
          id: "community-4",
          title: "Accounting Stack Exchange",
          url: "https://accounting.stackexchange.com/",
          note: "منصة أسئلة وإجابات لمناقشة المسائل المحاسبية والقيود والتقارير والمعالجات.",
        },
        {
          id: "community-5",
          title: "Reddit — r/Accounting",
          url: "https://www.reddit.com/r/Accounting/",
          note: "مناقشات وتجارب مهنية حول العمل المحاسبي اليومي والبرامج والإقفال والوظائف.",
        },
        {
          id: "community-6",
          title: "Reddit — r/Bookkeeping",
          url: "https://www.reddit.com/r/Bookkeeping/",
          note: "مناقشات عملية حول مسك الدفاتر وتسجيل المعاملات والتسويات وإدارة حسابات العملاء.",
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
        title: "ACCA-X — Introduction to Bookkeeping",
        url: "https://www.acca-x.com/global/en.html",
        note: "دورة مناسبة للمبتدئين لتعلم تسجيل المعاملات المالية وDouble-Entry Bookkeeping وPayroll وLedger Accounts وBank Reconciliation وTrial Balance.",
      },
      {
        id: "knowledge-2",
        title: "OpenLearn — Introduction to Bookkeeping and Accounting",
        url: "https://www.open.edu/openlearn/money-business/introduction-bookkeeping-and-accounting",
        note: "دورة مجانية لأساسيات مسك الدفاتر والمعادلة المحاسبية والقيود المزدوجة وترحيل الحسابات وإعداد القوائم الأساسية.",
      },
      {
        id: "knowledge-3",
        title: "OpenLearn — Fundamentals of Accounting",
        url: "https://www.open.edu/openlearn/money-business/fundamentals-accounting",
        note: "تعلم أساسيات المحاسبة المالية والإدارية والتعامل مع المعاملات وإعداد Trial Balance وBalance Sheet.",
      },
      {
        id: "knowledge-4",
        title: "OpenStax — Principles of Accounting",
        url: "https://openstax.org/details/books/principles-financial-accounting",
        note: "كتاب تعليمي شامل للمحاسبة المالية، يشمل تسجيل العمليات وإعداد القوائم والتسويات والإقفال وتحليل الحسابات.",
      },
      {
        id: "knowledge-5",
        title: "ACCA — Financial Accounting (FA/FFA)",
        url: "https://www.accaglobal.com/gb/en/student/exam-support-resources/fundamentals-exams-study-resources/f3.html",
        note: "مرجع لتعلم إعداد الحسابات المالية ومبادئ التقارير المالية وDouble-Entry Accounting من تسجيل المعاملات حتى القوائم المالية.",
      },
      {
        id: "knowledge-6",
        title: "IFRS Foundation — Educational Resources",
        url: "https://www.ifrs.org/",
        note: "التعرف على معايير التقارير المالية الدولية IFRS والمفاهيم المحاسبية والإصدارات والتحديثات المرتبطة بالتقارير المالية.",
      },
      {
        id: "knowledge-7",
        title: "IAS Plus — Deloitte",
        url: "https://www.iasplus.com/",
        note: "شرح ومتابعة معايير IFRS وIAS والتغييرات المحاسبية ومتطلبات إعداد وعرض القوائم المالية.",
      },
      {
        id: "knowledge-8",
        title: "AccountingCoach",
        url: "https://www.accountingcoach.com/",
        note: "شروحات مبسطة وتمارين في Debit and Credit وJournal Entries وAdjusting Entries وBank Reconciliation وFinancial Statements.",
      },
      {
        id: "knowledge-9",
        title: "Corporate Finance Institute — Accounting",
        url: "https://corporatefinanceinstitute.com/resources/accounting/",
        note: "دروس في المحاسبة المالية والتكاليف والإيرادات والمصروفات والأصول والالتزامات وتحليل القوائم المالية.",
      },
      {
        id: "knowledge-10",
        title: "ACCA — Recording Financial Transactions (FA1)",
        url: "https://www.accaglobal.com/",
        note: "موضوعات عملية عن المستندات المالية والمشتريات والمبيعات والأصول والالتزامات ورأس المال والقيود المزدوجة والدفاتر.",
      },
      {
        id: "knowledge-11",
        title: "Microsoft Excel Training",
        url: "https://support.microsoft.com/en-us/excel",
        note: "تعلم استخدام Excel في تنظيم البيانات المحاسبية والمعادلات والجداول المحورية PivotTables وعمليات المطابقة وإعداد التقارير.",
      },
      {
        id: "knowledge-12",
        title: "QuickBooks Tutorials",
        url: "https://quickbooks.intuit.com/tutorials/",
        note: "تعلم تسجيل الفواتير والمصروفات والمدفوعات والمقبوضات وإدارة العملاء والموردين وإجراء التسويات البنكية.",
      },
      {
        id: "knowledge-13",
        title: "Xero Learning",
        url: "https://learning.central.xero.com/",
        note: "تدريب على العمليات المحاسبية اليومية وإدارة الفواتير والبنوك والمصروفات والتقارير داخل نظام Xero.",
      },
      {
        id: "knowledge-14",
        title: "Zoho Books Resources",
        url: "https://www.zoho.com/books/help/",
        note: "دليل استخدام برنامج المحاسبة في إدارة Chart of Accounts والفواتير والمشتريات والمصروفات والضرائب والتقارير.",
      },
      {
        id: "knowledge-15",
        title: "Sage Accounting Help",
        url: "https://help.accounting.sage.com/",
        note: "تعلم العمليات الأساسية في أنظمة Sage، مثل تسجيل المعاملات وإدارة الحسابات والموردين والعملاء والتسويات والتقارير.",
      },
      {
        id: "knowledge-16",
        title: "Odoo Accounting Documentation",
        url: "https://www.odoo.com/documentation/18.0/applications/finance/accounting.html",
        note: "دليل محاسبة Odoo، ويغطي الفواتير والقيود والحسابات البنكية والمطابقة والضرائب والتقارير المالية.",
      },
      {
        id: "knowledge-17",
        title: "AICPA & CIMA — Accounting Resources",
        url: "https://www.aicpa-cima.com/",
        note: "موارد مهنية عن المحاسبة والأخلاقيات المالية والتقارير والإدارة المالية وتطوير المهارات المهنية.",
      },
      {
        id: "knowledge-18",
        title: "IRS — Small Business and Self-Employed Tax Center",
        url: "https://www.irs.gov/businesses/small-businesses-self-employed",
        note: "مرجع لفهم المستندات والسجلات والالتزامات الضريبية الأمريكية. يستخدم عند العمل وفق النظام الضريبي الأمريكي فقط.",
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
          note: "فهم نظام القيد المزدوج الذي يقوم على تسجيل كل معاملة في طرف مدين وطرف دائن، وهو الأساس الذي يعتمد عليه المحاسب في تسجيل العمليات.",
        },
        {
          id: "before-2",
          title: "Chart of Accounts (COA)",
          year: null,
          url: "",
          note: "التعرف على دليل الحسابات وتصنيف الأصول والالتزامات وحقوق الملكية والإيرادات والمصروفات، واختيار الحساب الصحيح عند تسجيل كل معاملة.",
        },
        {
          id: "before-3",
          title: "Journal Entries",
          year: null,
          url: "",
          note: "إعداد قيود اليومية للمعاملات مثل فواتير المشتريات والمبيعات والمصروفات والمقبوضات والمدفوعات والرواتب.",
        },
        {
          id: "before-4",
          title: "General Ledger",
          year: null,
          url: "",
          note: "فهم دفتر الأستاذ العام ومتابعة حركة الحسابات وأرصدتها بعد ترحيل قيود اليومية.",
        },
        {
          id: "before-5",
          title: "Accounts Payable (AP)",
          year: null,
          url: "",
          note: "مراجعة فواتير الموردين وتسجيل الالتزامات ومتابعة تواريخ الاستحقاق والمدفوعات والمستندات المؤيدة.",
        },
        {
          id: "before-6",
          title: "Accounts Receivable (AR)",
          year: null,
          url: "",
          note: "تسجيل فواتير العملاء والمقبوضات ومتابعة الأرصدة المستحقة والمساعدة في متابعة التحصيل.",
        },
        {
          id: "before-7",
          title: "Petty Cash Management",
          year: null,
          url: "",
          note: "تسجيل مصروفات العهدة النقدية ومراجعة الإيصالات والمستندات وتسوية الرصيد وفق تعليمات المسؤول المالي.",
        },
        {
          id: "before-8",
          title: "Invoice Processing",
          year: null,
          url: "",
          note: "مراجعة بيانات الفواتير مثل اسم المورد والرقم الضريبي والتاريخ والقيمة والضريبة، والتأكد من وجود الموافقات والمستندات المطلوبة قبل التسجيل.",
        },
        {
          id: "before-9",
          title: "Bank Reconciliation",
          year: null,
          url: "",
          note: "مقارنة كشف حساب البنك بالسجلات المحاسبية وتحديد الفروق مثل الرسوم البنكية والتحويلات والشيكات المعلقة.",
        },
        {
          id: "before-10",
          title: "Customer & Supplier Reconciliation",
          year: null,
          url: "",
          note: "مطابقة كشوف حسابات العملاء والموردين مع دفاتر الشركة والتحقق من الفواتير والمدفوعات والأرصدة غير المتطابقة.",
        },
        {
          id: "before-11",
          title: "Accounts Receivable & Payable Aging",
          year: null,
          url: "",
          note: "تصنيف أرصدة العملاء والموردين حسب فترات الاستحقاق والتأخير، وتجهيز القوائم التي تساعد في متابعة التحصيل والمدفوعات.",
        },
        {
          id: "before-12",
          title: "Trial Balance",
          year: null,
          url: "",
          note: "تجهيز ومراجعة ميزان المراجعة والتأكد من تساوي إجمالي الأرصدة المدينة والدائنة، ورفع أي فروق أو أرصدة غير طبيعية للمراجع.",
        },
        {
          id: "before-13",
          title: "Expense Classification",
          year: null,
          url: "",
          note: "تصنيف المصروفات حسب طبيعتها ومراكز التكلفة والإدارة والفترة المالية، والتأكد من تحميل المصروف على الحساب المناسب.",
        },
        {
          id: "before-14",
          title: "Accruals & Prepayments",
          year: null,
          url: "",
          note: "التعرف على المصروفات والإيرادات المستحقة والمقدمة، وتجهيز بيانات التسويات اللازمة حتى تُسجل المعاملات في الفترة المحاسبية الصحيحة.",
        },
        {
          id: "before-15",
          title: "Inventory & Stock Reconciliation",
          year: null,
          url: "",
          note: "مراجعة أرصدة المخزون وحركة الوارد والمنصرف ومقارنة السجلات بالجرد الفعلي بالتنسيق مع مسؤول المخازن.",
        },
        {
          id: "before-16",
          title: "Fixed Asset Register",
          year: null,
          url: "",
          note: "تحديث سجل الأصول الثابتة ببيانات الشراء والتاريخ والتكلفة والموقع والعمر الإنتاجي والإهلاك بالتنسيق مع المحاسب المسؤول.",
        },
        {
          id: "before-17",
          title: "Depreciation Calculation",
          year: null,
          url: "",
          note: "التعرف على طرق حساب الإهلاك مثل Straight-Line Method وتجهيز جداول الإهلاك الدورية وفق السياسة المحاسبية المعتمدة.",
        },
        {
          id: "before-18",
          title: "Month-End Closing Support",
          year: null,
          url: "",
          note: "المساعدة في الإقفال الشهري من خلال استكمال القيود والمطابقات ومراجعة الفواتير والمستندات وتجهيز كشوف الحسابات المطلوبة.",
        },
        {
          id: "before-19",
          title: "Financial Statements Basics",
          year: null,
          url: "",
          note: "فهم مكونات قائمة الدخل وقائمة المركز المالي وقائمة التدفقات النقدية، وكيف تؤثر القيود المحاسبية على كل قائمة.",
        },
        {
          id: "before-20",
          title: "Tax Documentation & Compliance",
          year: null,
          url: "",
          note: "تجهيز المستندات والبيانات الضريبية ومراجعة الفواتير والضرائب المسجلة وفق القوانين المحلية، بما يشمل ضريبة القيمة المضافة في مصر حسب طبيعة المنشأة.",
        },
        {
          id: "before-21",
          title: "Egyptian E-Invoicing & E-Receipt",
          year: null,
          url: "",
          note: "التعرف على متطلبات الفاتورة والإيصال الإلكتروني في مصر، ومراجعة بيانات المستندات وحالات الإرسال والقبول وفق إجراءات الشركة.",
        },
        {
          id: "before-22",
          title: "Accounting Documentation & Filing",
          year: null,
          url: "",
          note: "حفظ وتنظيم الفواتير والإيصالات وكشوف الحسابات والموافقات والمستندات الداعمة للقيود بطريقة تسهل المراجعة والاسترجاع.",
        },
        {
          id: "before-23",
          title: "Accounting Internal Controls",
          year: null,
          url: "",
          note: "الالتزام بإجراءات الموافقات وفصل المهام ومراجعة المستندات وعدم تنفيذ المدفوعات أو تعديل البيانات خارج حدود الصلاحيات.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/en-us/microsoft-365/word",
          note: "إعداد المذكرات المحاسبية وخطابات المطابقة والمراسلات والتوثيق الداخلي والمستندات المالية.",
        },
        {
          id: "tool-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "أداة أساسية لتسجيل وتنظيم المعاملات وإعداد جداول المصروفات والإيرادات والتسويات البنكية وTrial Balance والتقارير باستخدام Formulas وPivotTables.",
        },
        {
          id: "tool-3",
          title: "Adobe Acrobat",
          year: 1993,
          url: "https://www.adobe.com/acrobat.html",
          note: "عرض ومراجعة وتنظيم ملفات PDF الخاصة بالفواتير والعقود والإيصالات والمستندات الداعمة للقيود.",
        },
        {
          id: "tool-4",
          title: "Microsoft Outlook",
          year: 1997,
          url: "https://www.microsoft.com/en-us/microsoft-365/outlook/email-and-calendar-software-microsoft-outlook",
          note: "التواصل مع العملاء والموردين والإدارات الداخلية ومتابعة طلبات الفواتير والمستندات والموافقات المالية.",
        },
        {
          id: "tool-5",
          title: "QuickBooks Online",
          year: 2001,
          url: "https://quickbooks.intuit.com/",
          note: "تسجيل المعاملات اليومية وإصدار الفواتير وإدارة العملاء والموردين والمصروفات والمدفوعات والتسويات البنكية. بدأ QuickBooks كمنتج مكتبي في 1983، بينما إصدار Online جاء لاحقًا.",
        },
        {
          id: "tool-6",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال المستندات المالية والإدارية للتوقيع الإلكتروني ومتابعة الموافقات، وفق سياسات الشركة والقوانين المحلية.",
        },
        {
          id: "tool-7",
          title: "Sage Accounting",
          year: null,
          url: "https://www.sage.com/en-us/products/sage-accounting/",
          note: "إدارة السجلات المحاسبية والفواتير والمشتريات والمبيعات والتسويات والتقارير المالية. تاريخ إطلاق المنتج المحدد غير مؤكد، لذلك لم أستخدم تاريخ تأسيس شركة Sage بدلًا منه.",
        },
        {
          id: "tool-8",
          title: "Odoo Accounting",
          year: 2005,
          url: "https://www.odoo.com/app/accounting",
          note: "نظام محاسبي متكامل لتسجيل القيود والفواتير والمصروفات وإدارة الحسابات البنكية والتسويات والتقارير. بدأ المشروع باسم TinyERP قبل اعتماد اسم Odoo.",
        },
        {
          id: "tool-9",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "إعداد ومشاركة الجداول المحاسبية ومتابعة الفواتير والمدفوعات والمصروفات والتعاون مع فريق الحسابات.",
        },
        {
          id: "tool-10",
          title: "Xero",
          year: 2006,
          url: "https://www.xero.com/",
          note: "برنامج محاسبي لإدارة المعاملات والفواتير والمصروفات والبنوك والمطابقات والتقارير المالية.",
        },
        {
          id: "tool-11",
          title: "Hubdoc",
          year: 2011,
          url: "https://www.hubdoc.com/",
          note: "جمع وتنظيم المستندات المالية والفواتير والإيصالات وتحويلها إلى بيانات تساعد في مسك الدفاتر. أصبح ضمن منظومة Xero بعد الاستحواذ عليه.",
        },
        {
          id: "tool-12",
          title: "Zoho Books",
          year: 2011,
          url: "https://www.zoho.com/books/",
          note: "إدارة الحسابات والفواتير والمشتريات والمصروفات والعملاء والموردين والضرائب والتقارير المحاسبية.",
        },
        {
          id: "tool-13",
          title: "Microsoft Power Query",
          year: 2010,
          url: "https://learn.microsoft.com/en-us/power-query/",
          note: "تنظيف وتجميع وتحويل البيانات المحاسبية من ملفات متعددة، مثل كشوف البنوك والفواتير وتقارير المبيعات، لتقليل الإدخال اليدوي.",
        },
        {
          id: "tool-14",
          title: "Microsoft OneDrive",
          year: 2007,
          url: "https://www.microsoft.com/en-us/microsoft-365/onedrive/online-cloud-storage",
          note: "تخزين ملفات الحسابات ومشاركتها مع الفريق والتحكم في الوصول والاحتفاظ بنسخ من المستندات.",
        },
        {
          id: "tool-15",
          title: "Google Drive",
          year: 2012,
          url: "https://drive.google.com/",
          note: "حفظ وتنظيم ومشاركة المستندات والفواتير والإيصالات وكشوف الحسابات وملفات العمل وفق صلاحيات الوصول.",
        },
        {
          id: "tool-16",
          title: "Microsoft Dynamics 365 Business Central",
          year: 2018,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/business-central",
          note: "نظام ERP لإدارة الحسابات والمالية والمشتريات والمبيعات والمخزون وإعداد التقارير وربط العمليات. أُطلق Business Central باسمه الحالي في 2018، وله جذور في Dynamics NAV الأقدم.",
        },
        {
          id: "tool-17",
          title: "SAP S/4HANA",
          year: 2015,
          url: "https://www.sap.com/products/erp/s4hana.html",
          note: "نظام ERP مؤسسي للتعامل مع General Ledger وAccounts Payable وAccounts Receivable والأصول والتقارير المالية.",
        },
        {
          id: "tool-18",
          title: "Microsoft Power BI",
          year: 2015,
          url: "https://powerbi.microsoft.com/",
          note: "إنشاء تقارير ولوحات معلومات مالية لمتابعة الإيرادات والمصروفات والمدفوعات والمستحقات، خصوصًا بعد اكتساب أساسيات المحاسبة والبيانات.",
        },
        {
          id: "tool-19",
          title: "Microsoft Power Pivot",
          year: 2010,
          url: "https://support.microsoft.com/en-us/excel",
          note: "إنشاء نماذج بيانات مترابطة وتحليل مجموعات من السجلات المالية باستخدام العلاقات ومقاييس DAX داخل Excel.",
        },
        {
          id: "tool-20",
          title: "TallyPrime",
          year: 2020,
          url: "https://tallysolutions.com/",
          note: "برنامج لإدارة الحسابات والقيود اليومية والمبيعات والمشتريات والمخزون والضرائب والتقارير. اسم TallyPrime أُطلق في 2020، بينما تعود جذور برنامج Tally إلى فترة أقدم.",
        },
        {
          id: "tool-21",
          title: "Dext",
          year: 2010,
          url: "https://dext.com/",
          note: "استخراج بيانات الفواتير والإيصالات والمستندات المالية رقميًا وتنظيمها وتجهيزها للمراجعة والتسجيل المحاسبي. بدأ المنتج باسم Receipt Bank.",
        },
        {
          id: "tool-22",
          title: "Bank Reconciliation Templates",
          year: null,
          url: "https://templates.office.com/",
          note: "استخدام قوالب Excel لتنظيم كشوف الحسابات البنكية ومقارنة حركات البنك بالسجلات المحاسبية وتحديد الفروقات.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في فهم القيود والمعالجات المحاسبية وشرح المعادلات وتلخيص المستندات وتجهيز مسودات التقارير. يجب مراجعة النتائج وعدم مشاركة بيانات الشركة السرية دون تصريح.",
        },
        {
          id: "ai-2",
          title: "Microsoft 365 Copilot",
          year: 2023,
          url: "https://www.microsoft.com/en-us/microsoft-365/copilot",
          note: "المساعدة داخل Excel وWord وOutlook في تلخيص البيانات والمراسلات وتجهيز التقارير وتحليل الجداول، حسب الترخيص والصلاحيات المتاحة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "المساعدة في فهم المستندات المحاسبية والسياسات والإجراءات وتلخيص الفواتير والعقود وتجهيز مسودات المذكرات والتقارير.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "المساعدة في تلخيص المستندات والمراسلات وشرح المفاهيم المحاسبية وتجهيز مسودات التقارير، خصوصًا عند استخدام Google Workspace.",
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
        title: "Organize Financial Documents",
        note: "استلم مجموعة من الفواتير والإيصالات والمستندات المالية، وصنّفها حسب التاريخ ونوع المعاملة والحساب المرتبط بها، مع التأكد من اكتمال البيانات قبل تسجيلها.",
      },
      {
        id: "practice-2",
        title: "Create a Chart of Accounts",
        note: "أنشئ دليل حسابات مبسطًا يتضمن الأصول والالتزامات وحقوق الملكية والإيرادات والمصروفات، وحدد كودًا واسمًا مناسبًا لكل حساب.",
      },
      {
        id: "practice-3",
        title: "Record Journal Entries",
        note: "سجّل مجموعة من المعاملات اليومية في دفتر اليومية، وحدد الحساب المدين والحساب الدائن مع كتابة وصف واضح لكل قيد.",
      },
      {
        id: "practice-4",
        title: "Post Entries to General Ledger",
        note: "انقل القيود من دفتر اليومية إلى حساباتها في دفتر الأستاذ العام، واحسب رصيد كل حساب بعد الترحيل.",
      },
      {
        id: "practice-5",
        title: "Prepare a Trial Balance",
        note: "استخرج أرصدة الحسابات من دفتر الأستاذ، وأعد ميزان مراجعة للتأكد من تساوي إجمالي الأرصدة المدينة والدائنة.",
      },
      {
        id: "practice-6",
        title: "Process Supplier Invoices",
        note: "راجع فواتير الموردين، وتحقق من اسم المورد ورقم الفاتورة والتاريخ والقيمة والضريبة وشروط السداد قبل تسجيلها.",
      },
      {
        id: "practice-7",
        title: "Process Customer Invoices",
        note: "أنشئ فواتير مبيعات للعملاء، وسجّل الإيراد والضريبة المستحقة وحساب العميل وفقًا لطبيعة المعاملة.",
      },
      {
        id: "practice-8",
        title: "Record Cash Transactions",
        note: "سجّل المقبوضات والمدفوعات النقدية، وميّز بين المعاملات النقدية والمعاملات الآجلة، واحتفظ بالمستند المؤيد لكل حركة.",
      },
      {
        id: "practice-9",
        title: "Perform Bank Reconciliation",
        note: "قارن كشف حساب البنك بسجل البنك في الدفاتر، وحدد الشيكات المعلقة والرسوم البنكية والإيداعات غير المسجلة والفروقات.",
      },
      {
        id: "practice-10",
        title: "Manage Accounts Payable",
        note: "أنشئ سجلًا للمبالغ المستحقة للموردين، وتابع تواريخ الاستحقاق والمدفوعات والرصيد المتبقي لكل مورد.",
      },
      {
        id: "practice-11",
        title: "Manage Accounts Receivable",
        note: "أنشئ كشفًا بأرصدة العملاء، وتابع الفواتير غير المسددة ومواعيد التحصيل والمبالغ المتأخرة.",
      },
      {
        id: "practice-12",
        title: "Prepare an Accounts Aging Report",
        note: "قسّم أرصدة العملاء أو الموردين حسب فترات التأخير، مثل Current و1–30 و31–60 و61–90 وأكثر من 90 يومًا، وحدد الحسابات التي تحتاج متابعة.",
      },
      {
        id: "practice-13",
        title: "Calculate VAT on Transactions",
        note: "طبّق المعالجة الضريبية المناسبة على مجموعة من فواتير المبيعات والمشتريات، وميّز بين ضريبة المدخلات وضريبة المخرجات وفق القواعد المحلية.",
      },
      {
        id: "practice-14",
        title: "Review Expense Claims",
        note: "راجع مطالبات مصروفات الموظفين، وتحقق من الإيصالات والغرض من المصروف والموافقات والسياسة الداخلية قبل التسجيل.",
      },
      {
        id: "practice-15",
        title: "Record Petty Cash",
        note: "أنشئ سجلًا للعهدة النقدية الصغيرة، وسجّل المصروفات اليومية مع المستندات، ثم طابق الرصيد الفعلي مع الرصيد الدفتري.",
      },
      {
        id: "practice-16",
        title: "Calculate Employee Payroll",
        note: "تدرّب على إعداد كشف رواتب مبسط يتضمن الراتب الأساسي والبدلات والاستقطاعات وصافي الراتب، مع الالتزام ببيانات الموظفين المعتمدة.",
      },
      {
        id: "practice-17",
        title: "Record Fixed Asset Purchases",
        note: "راجع مستند شراء أصل ثابت، وحدد تكلفته وتاريخ جاهزيته للاستخدام والتصنيف المحاسبي المناسب بدلًا من تسجيله كمصروف تشغيلي دون مراجعة.",
      },
      {
        id: "practice-18",
        title: "Calculate Depreciation",
        note: "احسب إهلاك الأصول باستخدام طريقة القسط الثابت، مع تحديد التكلفة والعمر الإنتاجي والقيمة التخريدية وتاريخ بدء الإهلاك.",
      },
      {
        id: "practice-19",
        title: "Record Prepaid Expenses",
        note: "حلّل مصروفًا مدفوعًا مقدمًا مثل التأمين أو الإيجار، وحدد الجزء الذي يخص الفترة الحالية والجزء الذي يظل أصلًا للفترات القادمة.",
      },
      {
        id: "practice-20",
        title: "Record Accrued Expenses",
        note: "سجّل المصروفات المستحقة التي تخص الفترة المالية ولم يتم دفعها أو استلام فاتورتها بعد، مثل الرواتب أو الخدمات المستحقة.",
      },
      {
        id: "practice-21",
        title: "Prepare Adjusting Entries",
        note: "أعد قيود التسوية في نهاية الفترة للمصروفات المستحقة والمقدمة والإيرادات المستحقة والإهلاك، مع توثيق أساس كل تسوية.",
      },
      {
        id: "practice-22",
        title: "Review General Ledger Balances",
        note: "راجع حركة الحسابات وأرصدتها، وابحث عن القيود غير المعتادة أو الأرصدة التي لا تتفق مع طبيعة الحساب.",
      },
      {
        id: "practice-23",
        title: "Prepare a Monthly Expense Report",
        note: "اجمع المصروفات حسب الفئات والإدارات، واحسب إجمالي كل فئة وقارنها بالفترة السابقة أو بالميزانية المعتمدة.",
      },
      {
        id: "practice-24",
        title: "Assist in Month-End Closing",
        note: "نفّذ قائمة مهام إقفال الشهر، بما يشمل مراجعة القيود والمستندات والتسويات والأرصدة غير المكتملة، وجهّز الملفات للمراجع المسؤول.",
      },
      {
        id: "practice-25",
        title: "Prepare a Simple Income Statement",
        note: "استخرج الإيرادات والمصروفات من ميزان المراجعة، وصنّفها لإعداد قائمة دخل مبسطة وحساب صافي الربح أو الخسارة.",
      },
      {
        id: "practice-26",
        title: "Prepare a Simple Balance Sheet",
        note: "صنّف الحسابات إلى أصول والتزامات وحقوق ملكية، وأعد ميزانية عمومية مبسطة وتحقق من معادلة المحاسبة.",
      },
      {
        id: "practice-27",
        title: "Use Excel for Accounting",
        note: "أنشئ ملفًا محاسبيًا باستخدام Excel يتضمن جداول للقيود والفواتير والأرصدة، واستخدم SUM وSUMIF وIF وXLOOKUP والجداول المحورية.",
      },
      {
        id: "practice-28",
        title: "Enter Transactions into Accounting Software",
        note: "أدخل معاملات تدريبية على برنامج محاسبي مثل QuickBooks أو Xero أو Odoo، وتابع أثر كل معاملة على الحسابات والتقارير.",
      },
      {
        id: "practice-29",
        title: "Perform Document Matching",
        note: "طابق أمر الشراء مع مستند استلام البضاعة وفاتورة المورد، وتحقق من الكميات والأسعار والضرائب قبل اعتماد الفاتورة.",
      },
      {
        id: "practice-30",
        title: "Prepare an Audit Support File",
        note: "اجمع المستندات المؤيدة لعينة من القيود، واربط كل قيد بالفاتورة أو الإيصال أو الموافقة المناسبة، ورتّبها لتسهيل المراجعة.",
      },
      {
        id: "practice-31",
        title: "Investigate Unusual Account Balances",
        note: "اختر حسابًا يحتوي على رصيد غير معتاد، وافحص تفاصيل الحركة والمستندات والقيود السابقة لتحديد سبب الرصيد ورفعه للمحاسب المسؤول.",
      },
      {
        id: "practice-32",
        title: "Complete an End-to-End Accounting Cycle",
        note: "نفّذ دورة محاسبية تدريبية تبدأ من المستندات والقيود والترحيل وميزان المراجعة والتسويات، وتنتهي بإعداد القوائم المالية الأساسية.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Debit and Credit Totals Do Not Match",
        note: "راجع القيد الأصلي وتأكد من عدم نسيان أحد الأطراف أو إدخال مبلغ غير صحيح أو ترحيل القيد مرتين. لا تستخدم حسابًا عشوائيًا لتصفير الفرق.",
      },
      {
        id: "troubleshooting-2",
        title: "Duplicate Supplier Invoice",
        note: "تحقق من رقم الفاتورة واسم المورد والتاريخ والقيمة، وابحث عن نسخة سابقة في النظام قبل تسجيلها. أوقف المعاملة واطلب مراجعة المسؤول إذا ثبت التكرار.",
      },
      {
        id: "troubleshooting-3",
        title: "Missing Supporting Documents",
        note: "لا تعتمد على وصف شفهي وحده. اطلب الفاتورة أو الإيصال أو الموافقة المطلوبة، وسجّل المعاملة ضمن الحالات المعلقة وفق سياسة الشركة.",
      },
      {
        id: "troubleshooting-4",
        title: "Incorrect Account Classification",
        note: "راجع طبيعة المعاملة ودليل الحسابات والسياسة المحاسبية، وحدد هل المبلغ أصل أم مصروف أم التزام أم إيراد، ثم ارفع التصنيف للمراجعة قبل التعديل.",
      },
      {
        id: "troubleshooting-5",
        title: "Bank Reconciliation Difference",
        note: "افحص توقيت تسجيل العمليات والرسوم البنكية والشيكات والإيداعات والتحويلات غير المسجلة، وحدد سبب كل فرق بدلًا من تعديل الرصيد مباشرة.",
      },
      {
        id: "troubleshooting-6",
        title: "Supplier Balance Does Not Match",
        note: "قارن كشف حساب المورد بسجل حسابه في الشركة، وراجع الفواتير والإشعارات الدائنة والمدفوعات والمرتجعات والفترات الزمنية.",
      },
      {
        id: "troubleshooting-7",
        title: "Customer Payment Not Reflected",
        note: "تحقق من تاريخ التحصيل ورقم الحساب البنكي والعميل الذي تم تخصيص الدفعة له، وافحص المدفوعات غير الموزعة قبل تسجيل تحصيل جديد.",
      },
      {
        id: "troubleshooting-8",
        title: "Invoice Amount Does Not Match Purchase Order",
        note: "قارن الكميات والأسعار والخصومات والضرائب وشروط التوريد بين أمر الشراء والفاتورة ومستند الاستلام، وصعّد أي فرق غير مبرر.",
      },
      {
        id: "troubleshooting-9",
        title: "Incorrect VAT Calculation",
        note: "راجع المعاملة الضريبية ونسبة الضريبة وأساس الاحتساب وما إذا كانت العملية خاضعة أو معفاة أو خارج النطاق وفق التشريعات المحلية.",
      },
      {
        id: "troubleshooting-10",
        title: "Invoice Recorded in the Wrong Period",
        note: "تحقق من تاريخ المعاملة وتاريخ تقديم الخدمة أو استلام البضاعة والفترة المحاسبية، ثم اطلب توجيه المحاسب المسؤول بشأن التصحيح أو قيد التسوية.",
      },
      {
        id: "troubleshooting-11",
        title: "Unusual Negative Account Balance",
        note: "راجع طبيعة الحساب والقيود المترحلة والمدفوعات والمقبوضات، وتأكد من عدم عكس طرف القيد أو تكرار معاملة أو ترحيلها إلى حساب خاطئ.",
      },
      {
        id: "troubleshooting-12",
        title: "Petty Cash Does Not Match the Ledger",
        note: "أعد عدّ النقدية الفعلية، وطابق الإيصالات والمصروفات والسلف والمبالغ المستردة، وحدد الفرق ووثّقه قبل أي تسوية.",
      },
      {
        id: "troubleshooting-13",
        title: "Missing Expense Receipt",
        note: "اطلب نسخة بديلة أو إثبات دفع معتمدًا، وتحقق من سياسة المصروفات. لا تنشئ إيصالًا بديلًا من عندك أو تعتمد مستندًا غير حقيقي.",
      },
      {
        id: "troubleshooting-14",
        title: "Payroll Total Does Not Match",
        note: "راجع عدد الموظفين والرواتب والبدلات والاستقطاعات والتغييرات المعتمدة، وقارن كشف الرواتب بملف الموارد البشرية قبل تسجيل القيد.",
      },
      {
        id: "troubleshooting-15",
        title: "Depreciation Calculation Is Incorrect",
        note: "تحقق من تكلفة الأصل وقيمته التخريدية وعمره الإنتاجي وتاريخ بدء الاستخدام وطريقة الإهلاك، ثم أعد الحساب وفق السياسة المعتمدة.",
      },
      {
        id: "troubleshooting-16",
        title: "Fixed Asset Recorded as an Expense",
        note: "راجع طبيعة المشتريات وسياسة الرسملة والحد الأدنى المعتمد للأصول، وحدد ما إذا كان التصنيف يحتاج إعادة تقييم بواسطة المحاسب المسؤول.",
      },
      {
        id: "troubleshooting-17",
        title: "Prepaid Expense Not Allocated Correctly",
        note: "راجع مدة التغطية وتاريخ بداية الخدمة ونهايتها، واحسب الجزء المستهلك والجزء المتبقي، ثم تحقق من جدول التسوية.",
      },
      {
        id: "troubleshooting-18",
        title: "Accrued Expense Was Not Recorded",
        note: "افحص الخدمات المستلمة والفواتير المتأخرة والعقود والالتزامات المعروفة، وحدد المصروف الذي يخص الفترة ولم يسجل بعد.",
      },
      {
        id: "troubleshooting-19",
        title: "Trial Balance Has an Unexpected Difference",
        note: "راجع أرصدة الأستاذ العام والقيود غير المرحلة والقيود غير المتوازنة والحسابات المستبعدة من التقرير، وحدد مصدر الفرق قبل الإقفال.",
      },
      {
        id: "troubleshooting-20",
        title: "Journal Entry Posted to the Wrong Account",
        note: "حدد القيد المتأثر والمستند الأصلي، واطلب اعتماد قيد تصحيح أو إعادة تصنيف وفق صلاحيات الشركة، مع الحفاظ على أثر المراجعة.",
      },
      {
        id: "troubleshooting-21",
        title: "Accounting Software Rejects an Entry",
        note: "راجع الحقول الإلزامية وتاريخ القيد والفترة المفتوحة والعملات والأبعاد المحاسبية وصلاحيات المستخدم، ثم أعد المحاولة بعد معالجة السبب.",
      },
      {
        id: "troubleshooting-22",
        title: "Excel Formula Returns the Wrong Result",
        note: "افحص نطاق المعادلة والمراجع النسبية والمطلقة وتنسيق الأرقام والخلايا المخفية، وقارن النتيجة بحساب يدوي على عينة صغيرة.",
      },
      {
        id: "troubleshooting-23",
        title: "Duplicate Transactions in Excel",
        note: "استخدم رقم المستند والتاريخ والمبلغ ومعرّف المورد أو العميل لاكتشاف التكرار، ثم تحقق من كل حالة قبل حذف أي صف.",
      },
      {
        id: "troubleshooting-24",
        title: "Unallocated Customer Receipt",
        note: "راجع بيانات التحويل وإشعار التحصيل ومراسلات العميل والفواتير المفتوحة، ثم خصص المبلغ للفاتورة الصحيحة بعد التأكد.",
      },
      {
        id: "troubleshooting-25",
        title: "Supplier Payment Exceeds Outstanding Balance",
        note: "راجع الدفعات السابقة والإشعارات الدائنة والخصومات والفواتير المفتوحة، وتأكد مما إذا كان هناك دفع زائد أو دفعة غير مخصصة.",
      },
      {
        id: "troubleshooting-26",
        title: "Month-End Closing Tasks Are Incomplete",
        note: "استخدم قائمة إقفال واضحة، وحدد الحسابات والتسويات والمستندات المعلقة والمسؤول عن كل مهمة، وأبلغ المشرف بالمخاطر التي قد تؤخر الإقفال.",
      },
      {
        id: "troubleshooting-27",
        title: "Unexpected Difference Between Reports",
        note: "تحقق من تاريخ استخراج التقارير والفلاتر والفترة المحاسبية ومصدر البيانات وطريقة التجميع، وتأكد من أن التقارير تستخدم نفس الأساس.",
      },
      {
        id: "troubleshooting-28",
        title: "Unusual Transaction Without Approval",
        note: "راجع مصفوفة الصلاحيات والسياسات الداخلية، ولا تعتمد أو تنفذ معاملة تتطلب موافقة غير موجودة، ووجّهها للمسؤول المختص.",
      },
      {
        id: "troubleshooting-29",
        title: "Confidential Financial Data Shared Incorrectly",
        note: "أوقف المشاركة غير المصرح بها إن أمكن، وأبلغ المسؤول وفق سياسة أمن المعلومات، وتحقق من صلاحيات الملفات والمستلمين دون محاولة إخفاء الواقعة.",
      },
      {
        id: "troubleshooting-30",
        title: "Unexplained Ledger Balance at Period End",
        note: "استخرج تفاصيل الحركة وافحص المستندات والقيود الافتتاحية والتسويات السابقة، ثم أعد مذكرة توضح الرصيد والاحتمالات والأدلة التي تحتاج مراجعة.",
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
          title: "Review Daily Accounting Tasks",
          url: "https://www.accountingcoach.com/accounting-basics/explanation",
          note: "يبدأ اليوم بمراجعة رسائل البريد وقائمة المهام والمستندات الواردة، وتحديد الفواتير والمدفوعات والتسويات المطلوب تسجيلها أو متابعتها.",
        },
        {
          id: "junior-day-2",
          title: "Collect and Verify Financial Documents",
          url: "https://www.accountingcoach.com/accounting-basics/explanation",
          note: "يجمع فواتير الموردين والعملاء والإيصالات وأوامر الشراء ومستندات الاستلام، ويتحقق من اكتمال البيانات والموافقات قبل إدخالها.",
        },
        {
          id: "junior-day-3",
          title: "Record Daily Transactions",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يسجل المعاملات اليومية في النظام المحاسبي، ويختار الحسابات المناسبة ويحدد الأطراف المدينة والدائنة ويضيف وصفًا واضحًا لكل قيد.",
        },
        {
          id: "junior-day-4",
          title: "Process Accounts Payable",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable",
          note: "يراجع فواتير الموردين والمستندات المؤيدة، ويسجل الالتزامات المستحقة ويتابع تواريخ الدفع والفواتير التي تحتاج موافقة.",
        },
        {
          id: "junior-day-5",
          title: "Process Accounts Receivable",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/accounts-receivable",
          note: "يراجع فواتير العملاء والتحصيلات الواردة، ويحدّث أرصدة العملاء ويتابع المبالغ غير المخصصة والفواتير المتأخرة.",
        },
        {
          id: "junior-day-6",
          title: "Update Cash and Bank Records",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/",
          note: "يسجل المقبوضات والمدفوعات والتحويلات البنكية، ويتأكد من وجود مستند لكل حركة ويراجع الحركات التي لم يتم تصنيفها.",
        },
        {
          id: "junior-day-7",
          title: "Assist with Bank Reconciliation",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
          note: "يقارن كشف البنك بالسجلات المحاسبية، ويحدد الفروقات الأولية مثل الرسوم البنكية والشيكات المعلقة، ويرفع الحالات غير الواضحة للمشرف.",
        },
        {
          id: "junior-day-8",
          title: "Manage Expense Documentation",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/",
          note: "يراجع مصروفات الموظفين والمصروفات التشغيلية، ويتأكد من الإيصالات والموافقات والتصنيف الصحيح قبل تجهيزها للتسجيل.",
        },
        {
          id: "junior-day-9",
          title: "Maintain Accounting Spreadsheets",
          url: "https://support.microsoft.com/en-us/excel",
          note: "يحدّث ملفات Excel الخاصة بالفواتير والمدفوعات والأرصدة، ويراجع المعادلات والتنسيقات ويتأكد من عدم وجود سجلات مكررة.",
        },
        {
          id: "junior-day-10",
          title: "Review Supplier and Customer Statements",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
          note: "يقارن كشوف حسابات الموردين والعملاء بسجلات الشركة، ويحدد الفواتير أو المدفوعات أو الإشعارات غير المتطابقة.",
        },
        {
          id: "junior-day-11",
          title: "Support Tax Documentation",
          url: "https://eta.gov.eg/",
          note: "يراجع بيانات الفواتير الضريبية ويصنّف المعاملات بحسب المعالجة الضريبية المعتمدة، ويجهّز المستندات المطلوبة للمراجعة.",
        },
        {
          id: "junior-day-12",
          title: "Assist with Payroll Accounting",
          url: "https://www.accountingcoach.com/payroll-accounting/explanation",
          note: "يستلم بيانات الرواتب المعتمدة، ويراجع إجماليات الرواتب والبدلات والاستقطاعات، ويساعد في تجهيز القيد المحاسبي دون تغيير بيانات الموظفين من تلقاء نفسه.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Month-End Closing Support",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يساعد في مراجعة الحسابات وتجهيز التسويات والمستندات الناقصة ومطابقة الأرصدة، ويتابع قائمة مهام الإقفال مع المحاسب المسؤول.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Reports and Handover",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يحدّث التقارير والجداول المطلوبة، ويوثق المعاملات المعلقة والفروقات التي تم اكتشافها، ويسلّم ملخصًا واضحًا للمشرف قبل نهاية اليوم.",
        },
      ],
      senior: [
        {
          id: "senior-day-1",
          title: "Review Junior Accounting Work",
          url: "https://www.accaglobal.com/",
          note: "يراجع القيود والفواتير التي أعدها أعضاء الفريق الأقل خبرة، ويتحقق من الحسابات والمستندات والالتزام بالإجراءات قبل اعتمادها حسب صلاحياته.",
        },
        {
          id: "senior-day-2",
          title: "Oversee Daily Transaction Processing",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يتابع سير تسجيل المبيعات والمشتريات والمقبوضات والمدفوعات، ويتأكد من معالجة المعاملات في الفترة والحساب الصحيحين.",
        },
        {
          id: "senior-day-3",
          title: "Review Bank Reconciliations",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
          note: "يفحص تسويات البنوك، ويتابع الفروقات القديمة والحركات غير المعروفة، ويحدد ما يحتاج إلى تصحيح أو تصعيد.",
        },
        {
          id: "senior-day-4",
          title: "Monitor Accounts Payable and Receivable",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
          note: "يراجع أعمار الديون وأرصدة الموردين والعملاء، ويتابع الالتزامات القريبة ومخاطر تأخر التحصيل أو السداد.",
        },
        {
          id: "senior-day-5",
          title: "Review Journal Entries and Adjustments",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يتحقق من القيود اليدوية والتسويات والمخصصات والتصنيفات المحاسبية، ويتأكد من وجود أساس ومستندات داعمة لكل معالجة.",
        },
        {
          id: "senior-day-6",
          title: "Supervise Fixed Asset Accounting",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
          note: "يراجع سجل الأصول والإضافات والاستبعادات وحسابات الإهلاك، ويتأكد من توافق المعالجة مع السياسة المحاسبية المعتمدة.",
        },
        {
          id: "senior-day-7",
          title: "Review Tax Reconciliations",
          url: "https://eta.gov.eg/",
          note: "يراجع مطابقة حسابات الضرائب مع سجلات المبيعات والمشتريات، ويتحقق من اكتمال المستندات واتساق البيانات قبل إعداد الإقرارات بواسطة المسؤول المختص.",
        },
        {
          id: "senior-day-8",
          title: "Coordinate Month-End Closing",
          url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
          note: "يوزع مهام الإقفال ويتابع المواعيد، ويراجع التسويات والأرصدة ويحل المشكلات التي قد تؤثر على إصدار التقارير في موعدها.",
        },
        {
          id: "senior-day-9",
          title: "Analyze Unusual Account Movements",
          url: "https://www.accountingcoach.com/financial-statement-analysis/explanation",
          note: "يفحص التغيرات الكبيرة أو غير المعتادة في الحسابات، ويقارنها بالفترات السابقة والمستندات والأنشطة التشغيلية لتحديد أسبابها.",
        },
        {
          id: "senior-day-10",
          title: "Prepare Financial Reporting Schedules",
          url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
          note: "يجهّز أو يراجع الجداول الداعمة للقوائم المالية، مثل تفاصيل الأصول والالتزامات والمصروفات المستحقة والمقدمة.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate with Other Departments",
          url: "https://www.accountingcoach.com/accounting-basics/explanation",
          note: "يتواصل مع المشتريات والمبيعات والموارد البشرية والخزينة للحصول على المستندات والتوضيحات اللازمة لإغلاق المعاملات.",
        },
        {
          id: "senior-day-12",
          title: "Support External and Internal Audits",
          url: "https://www.ifac.org/knowledge-gateway",
          note: "يجهّز المستندات المطلوبة للمراجعة، ويربط الأرصدة بالدفاتر والمستندات المؤيدة، ويتابع طلبات المراجعين مع الفريق.",
        },
        {
          id: "senior-day-13",
          title: "Monitor Accounting Controls",
          url: "https://www.coso.org/",
          note: "يتحقق من تطبيق إجراءات الموافقات وفصل المهام وصلاحيات النظام، ويرفع أي ضعف في الرقابة أو تكرار في الأخطاء للإدارة.",
        },
        {
          id: "senior-day-14",
          title: "Review Accounting Team Performance",
          url: "https://www.accaglobal.com/",
          note: "يتابع حجم المعاملات المتأخرة ومعدلات الأخطاء والالتزام بمواعيد الإقفال، ويحدد احتياجات التدريب وتحسين توزيع العمل.",
        },
        {
          id: "senior-day-15",
          title: "Investigate Reconciliation Issues",
          url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
          note: "يقود تحليل الفروقات المعقدة بين الأستاذ العام والدفاتر المساعدة وكشوف البنوك، ويحدد التصحيح المناسب بعد مراجعة الأدلة.",
        },
        {
          id: "senior-day-16",
          title: "Review Financial Data Accuracy",
          url: "https://learn.microsoft.com/en-us/power-bi/guidance/",
          note: "يتأكد من اتساق الأرقام بين التقارير ومصادر البيانات، ويراجع الفلاتر والتصنيفات والتسويات التي تؤثر على النتائج.",
        },
        {
          id: "senior-day-17",
          title: "Improve Accounting Procedures",
          url: "https://www.coso.org/",
          note: "يحدد خطوات العمل المتكررة أو المعرضة للأخطاء، ويقترح نماذج موحدة أو ضوابط أو أتمتة تقلل العمل اليدوي دون إضعاف الرقابة.",
        },
        {
          id: "senior-day-18",
          title: "Report Closing Status to Management",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يقدم ملخصًا عن حالة الإقفال والأرصدة المعلقة والفروقات الجوهرية والمخاطر والتأخيرات، ويحدد القرارات أو الموافقات المطلوبة.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Accounting Research",
          description:
            "استخدام AI للبحث عن المعالجات المحاسبية والإجراءات واللوائح وفهم المستندات قبل تنفيذ العمل.",
          days: [
            {
              id: "junior-accountant-research-1",
              title: "Accounting Standards Research",
              url: "https://www.ifrs.org/issued-standards/",
              note: "يستخدم AI لفهم المعالجة المحاسبية لمعاملة معينة، ثم يرجع إلى معيار IFRS أو السياسة المحاسبية المعتمدة للتأكد من صحة الإجابة.",
            },
            {
              id: "junior-accountant-research-2",
              title: "Egyptian Tax Research",
              url: "https://eta.gov.eg/",
              note: "يبحث عن متطلبات الفواتير الإلكترونية والضرائب المصرية، ويستخدم AI لتلخيص التعليمات وتجهيز قائمة بالمستندات المطلوبة، مع الرجوع للمصدر الرسمي.",
            },
            {
              id: "junior-accountant-research-3",
              title: "ERP Accounting Procedures",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "يستخدم AI لفهم خطوات تسجيل فاتورة مورد أو دفعة عميل داخل ERP، ويحوّل الإجراءات إلى خطوات عمل واضحة.",
            },
            {
              id: "junior-accountant-research-4",
              title: "Accounting Error Investigation",
              url: "https://www.accountingcoach.com/",
              note: "يعرض على AI مشكلة مثل اختلاف ميزان المراجعة أو ظهور رصيد غير طبيعي، ويطلب احتمالات الأسباب وخطوات الفحص.",
            },
            {
              id: "junior-accountant-research-5",
              title: "Internal Controls Learning",
              url: "https://www.coso.org/",
              note: "يستخدم AI لفهم ضوابط الموافقات وفصل المهام ومراجعة المستندات، ويقارنها بالإجراءات التي تطبقها الشركة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Accounting Analysis",
          description:
            "استخدام AI وExcel لتحليل السجلات واكتشاف الأخطاء والفروقات وتجهيز نتائج أولية للمراجعة.",
          days: [
            {
              id: "junior-accountant-analysis-1",
              title: "Invoice Data Validation",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يستخدم Excel وAI لمراجعة بيانات الفواتير مثل رقم الفاتورة والتاريخ والضريبة والإجمالي، واكتشاف الحقول الناقصة أو القيم غير المنطقية.",
            },
            {
              id: "junior-accountant-analysis-2",
              title: "Duplicate Invoice Detection",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يحلل سجل فواتير الموردين لاكتشاف الفواتير المحتمل تكرارها باستخدام رقم الفاتورة والمورد والقيمة والتاريخ، ثم يراجع المستند الأصلي.",
            },
            {
              id: "junior-accountant-analysis-3",
              title: "Accounts Payable Aging Analysis",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/",
              note: "يحلل أعمار أرصدة الموردين ويصنف المستحقات حسب مدة التأخير، ويجهز قائمة بالفواتير التي تحتاج متابعة.",
            },
            {
              id: "junior-accountant-analysis-4",
              title: "Accounts Receivable Aging Analysis",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/",
              note: "يحلل أرصدة العملاء والفواتير المتأخرة ويحدد الحسابات التي تحتاج متابعة التحصيل، دون افتراض أن كل تأخير يمثل تعثرًا.",
            },
            {
              id: "junior-accountant-analysis-5",
              title: "Bank Reconciliation Difference Analysis",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
              note: "يقارن كشف البنك بسجل الشركة ويصنف الفروقات المحتملة إلى رسوم بنكية أو تحويلات غير مسجلة أو توقيت مختلف أو حركات غير معروفة.",
            },
            {
              id: "junior-accountant-analysis-6",
              title: "Expense Classification Review",
              url: "https://www.accountingcoach.com/",
              note: "يحلل وصف المصروف ويقترح الحساب المحاسبي المناسب وفق دليل الحسابات، ثم يتحقق المحاسب من التصنيف قبل التسجيل.",
            },
            {
              id: "junior-accountant-analysis-7",
              title: "Trial Balance Anomaly Detection",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/",
              note: "يستخدم AI لتحليل ميزان المراجعة واكتشاف الأرصدة غير المعتادة أو الحسابات التي تغيرت بصورة كبيرة، ثم يحدد الحسابات المطلوب فحصها.",
            },
            {
              id: "junior-accountant-analysis-8",
              title: "Payroll Data Cross-Checking",
              url: "https://www.accountingcoach.com/payroll-accounting/explanation",
              note: "يساعد في مقارنة إجماليات الرواتب والبدلات والاستقطاعات مع البيانات المعتمدة، ويشير إلى الاختلافات التي تحتاج مراجعة.",
            },
            {
              id: "junior-accountant-analysis-9",
              title: "Tax Invoice Data Review",
              url: "https://eta.gov.eg/",
              note: "يراجع اتساق بيانات الفواتير مع السجلات المحاسبية ويحدد المعاملات التي تحتاج مستندات أو تصنيفًا ضريبيًا إضافيًا.",
            },
            {
              id: "junior-accountant-analysis-10",
              title: "Month-End Reconciliation Review",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/account-reconciliation",
              note: "يحلل جداول التسويات ويحدد الحسابات التي لا تتطابق أرصدتها مع المستندات أو الدفاتر المساعدة، ويجهز قائمة بالفروقات المفتوحة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Accounting Production",
          description:
            "استخدام AI لإعداد ملفات العمل والجداول والتقارير والمستندات المحاسبية التي يحتاجها الفريق.",
          days: [
            {
              id: "junior-accountant-production-1",
              title: "Prepare Journal Entry Support",
              url: "https://learn.microsoft.com/en-us/training/paths/configure-use-general-ledger-dyn365-finance/",
              note: "يجهز مسودة قيد محاسبي من المستندات المتاحة، تشمل الحسابات المدينة والدائنة والوصف والمبلغ والمرفقات، ويترك المراجعة والاعتماد للمحاسب المسؤول.",
            },
            {
              id: "junior-accountant-production-2",
              title: "Create Accounts Payable Register",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يستخدم AI وExcel لتجهيز سجل فواتير الموردين متضمنًا رقم الفاتورة وتاريخها وقيمتها وتاريخ الاستحقاق وحالة الموافقة والدفع.",
            },
            {
              id: "junior-accountant-production-3",
              title: "Create Accounts Receivable Register",
              url: "https://support.microsoft.com/en-us/excel",
              note: "ينشئ جدول متابعة العملاء والفواتير والتحصيلات والأرصدة المتبقية، مع تحديد الفواتير المستحقة والمتأخرة.",
            },
            {
              id: "junior-accountant-production-4",
              title: "Prepare Bank Reconciliation Workbook",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يجهز ملف تسوية البنك الذي يحتوي على رصيد الدفاتر ورصيد كشف البنك والحركات المتطابقة والفروقات والحركات المعلقة.",
            },
            {
              id: "junior-accountant-production-5",
              title: "Generate Expense Summary",
              url: "https://support.microsoft.com/en-us/excel",
              note: "يحول بيانات المصروفات إلى تقرير مصنف حسب نوع المصروف والإدارة والفترة، ويجهز ملخصًا واضحًا للمراجعة.",
            },
            {
              id: "junior-accountant-production-6",
              title: "Prepare Fixed Asset Schedule",
              url: "https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/",
              note: "يساعد في تجهيز جدول الأصول الذي يتضمن التكلفة وتاريخ الإضافة والعمر الإنتاجي والإهلاك المتراكم وصافي القيمة الدفترية وفق البيانات المعتمدة.",
            },
            {
              id: "junior-accountant-production-7",
              title: "Prepare Month-End Closing Checklist",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/",
              note: "يستخدم AI لتحويل مهام الإقفال إلى Checklist تشمل الحسابات المطلوب مراجعتها والتسويات والمستندات الناقصة والمسؤول عن كل مهمة.",
            },
            {
              id: "junior-accountant-production-8",
              title: "Create Accounting Documentation",
              url: "https://www.microsoft.com/en-us/microsoft-365/word",
              note: "يجهز مستندات توضيحية لطريقة تسجيل معاملة أو إجراء تسوية أو مراجعة فاتورة، بحيث يستطيع باقي الفريق اتباع نفس الخطوات.",
            },
            {
              id: "junior-accountant-production-9",
              title: "Prepare Accounting Handover Report",
              url: "https://www.microsoft.com/en-us/microsoft-365/excel",
              note: "ينشئ تقرير تسليم يتضمن العمليات التي تم تسجيلها والفواتير المعلقة والفروقات المكتشفة والمستندات الناقصة والمهام التي تحتاج متابعة.",
            },
            {
              id: "junior-accountant-production-10",
              title: "Build Accounting Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يستخدم Power BI لعرض مؤشرات مثل عدد الفواتير غير المعالجة والمبالغ المستحقة والفواتير المتأخرة وحالة التسويات.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Accounting Automation",
          description:
            "تقليل إدخال البيانات والمتابعة اليدوية مع الحفاظ على المراجعة والموافقات المحاسبية.",
          days: [
            {
              id: "junior-accountant-automation-1",
              title: "Automate Invoice Data Extraction",
              url: "https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/",
              note: "يستخدم OCR لاستخراج رقم الفاتورة والتاريخ واسم المورد والإجمالي والضريبة من المستندات، ثم يراجع البيانات المستخرجة قبل إدخالها إلى النظام.",
            },
            {
              id: "junior-accountant-automation-2",
              title: "Automate Invoice Filing",
              url: "https://www.make.com/en",
              note: "ينشئ Workflow يحفظ الفواتير الواردة في مجلدات منظمة حسب المورد أو الشهر، ويسمي الملفات بطريقة موحدة ويربطها بسجل الفواتير.",
            },
            {
              id: "junior-accountant-automation-3",
              title: "Automate Invoice Approval Notifications",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "ينشئ تنبيهات عند وصول فاتورة جديدة أو تأخر اعتمادها، ويرسلها للمسؤول المحدد دون تجاوز دورة الموافقات.",
            },
            {
              id: "junior-accountant-automation-4",
              title: "Automate Payment Due-Date Reminders",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "يراقب تواريخ استحقاق فواتير الموردين ويرسل تذكيرات قبل موعد الدفع، مع إظهار الفواتير التي لم تحصل على موافقة.",
            },
            {
              id: "junior-accountant-automation-5",
              title: "Automate Customer Collection Alerts",
              url: "https://www.make.com/en",
              note: "يراقب الفواتير المستحقة للعملاء ويجهز تنبيهات لفريق التحصيل حسب مدة التأخير وقيمة الرصيد.",
            },
            {
              id: "junior-accountant-automation-6",
              title: "Automate Bank Statement Processing",
              url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
              note: "يساعد في استيراد كشوف البنك وتصنيف الحركات وتجهيز المطابقة الأولية مع السجلات، ويحول الحركات غير المتطابقة إلى قائمة مراجعة.",
            },
            {
              id: "junior-accountant-automation-7",
              title: "Automate Spreadsheet Validation",
              url: "https://support.microsoft.com/en-us/excel",
              note: "ينشئ قواعد تحقق تكشف الخلايا الفارغة والأرقام السالبة غير المتوقعة والتواريخ الخاطئة والسجلات المكررة قبل تسليم ملف Excel.",
            },
            {
              id: "junior-accountant-automation-8",
              title: "Automate Month-End Reminders",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "ينشئ تذكيرات بمهام الإقفال ومواعيد تسليم التسويات والمستندات، ويحدث حالة المهام في لوحة متابعة مشتركة.",
            },
            {
              id: "junior-accountant-automation-9",
              title: "Automate Accounting Report Refresh",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يربط تقارير المتابعة بمصادر البيانات المعتمدة لتحديث المؤشرات والجداول بصورة دورية بدل إعادة تجهيزها يدويًا.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Accounting App Building",
          description:
            "بناء تطبيقات داخلية بسيطة تساعد المحاسب على تنظيم البيانات ومتابعة العمليات والاستثناءات.",
          days: [
            {
              id: "junior-accountant-app-1",
              title: "Build Invoice Tracking App",
              url: "https://www.glideapps.com/",
              note: "يبني تطبيقًا لتسجيل الفواتير ومتابعة المورد والمبلغ وتاريخ الاستحقاق وحالة المراجعة والاعتماد والدفع.",
            },
            {
              id: "junior-accountant-app-2",
              title: "Build Expense Submission App",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني نموذجًا داخليًا لاستقبال طلبات المصروفات وإرفاق الإيصالات وتحديد الإدارة ونوع المصروف وحالة الموافقة.",
            },
            {
              id: "junior-accountant-app-3",
              title: "Build Bank Reconciliation Tracker",
              url: "https://www.glideapps.com/",
              note: "ينشئ تطبيقًا لمتابعة الحركات البنكية التي تمت مطابقتها والفروقات التي ما زالت معلقة والمسؤول عن حل كل فرق.",
            },
            {
              id: "junior-accountant-app-4",
              title: "Build Accounts Receivable Tracker",
              url: "https://www.softr.io/",
              note: "يبني لوحة لمتابعة فواتير العملاء والمبالغ المحصلة والمتبقية ومواعيد الاستحقاق وحالة التحصيل.",
            },
            {
              id: "junior-accountant-app-5",
              title: "Build Accounts Payable Tracker",
              url: "https://www.softr.io/",
              note: "ينشئ تطبيقًا لمتابعة فواتير الموردين ومواعيد الدفع والموافقات والمستندات الناقصة.",
            },
            {
              id: "junior-accountant-app-6",
              title: "Build Month-End Closing Tracker",
              url: "https://www.glideapps.com/",
              note: "يبني لوحة إقفال شهري تعرض المهام المكتملة والمتأخرة والحسابات التي لم تتم تسويتها والمستندات المطلوبة.",
            },
            {
              id: "junior-accountant-app-7",
              title: "Build Accounting Document Search",
              url: "https://www.notion.com/",
              note: "ينظم السياسات المحاسبية وإجراءات التسجيل وأدلة الحسابات في قاعدة معرفة قابلة للبحث تساعد المحاسب في الوصول إلى الإجراء الصحيح.",
            },
            {
              id: "junior-accountant-app-8",
              title: "Build Accounting Exception Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يعرض الاستثناءات مثل الفواتير المكررة والحركات غير المصنفة والفروقات البنكية والعمليات التي تنتظر اعتمادًا.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Junior Accountant AI Copilot",
          description:
            "مساعد ذكي للمحاسب المبتدئ يساعده في فهم المستندات وتجهيز القيود والجداول ومراجعة البيانات وتجهيز تقارير العمل اليومية.",
          days: [
            {
              id: "junior-accountant-agent-single-1",
              title: "Accounting Document Assistant",
              url: "https://www.openai.com/",
              note: "يرفع المحاسب مستندًا مصرحًا باستخدامه، فيستخرج المساعد البيانات الأساسية ويحدد الحقول الناقصة ويجهز ملخصًا للمستند.",
            },
            {
              id: "junior-accountant-agent-single-2",
              title: "Journal Entry Preparation Assistant",
              url: "https://www.openai.com/",
              note: "يشرح المساعد طبيعة المعاملة ويقترح قيدًا مبدئيًا وفق دليل الحسابات وسياسة الشركة، مع توضيح الافتراضات التي تحتاج مراجعة.",
            },
            {
              id: "junior-accountant-agent-single-3",
              title: "Invoice Verification Assistant",
              url: "https://www.openai.com/",
              note: "يقارن بيانات الفاتورة بأمر الشراء ومستند الاستلام ويحدد الاختلافات في الكمية أو السعر أو المورد أو الضريبة.",
            },
            {
              id: "junior-accountant-agent-single-4",
              title: "Bank Reconciliation Assistant",
              url: "https://www.openai.com/",
              note: "يحلل الحركات البنكية والسجلات المحاسبية ويقترح المطابقات المحتملة ويجهز قائمة بالحركات التي تحتاج تدخلًا بشريًا.",
            },
            {
              id: "junior-accountant-agent-single-5",
              title: "Daily Accounting Report Assistant",
              url: "https://www.openai.com/",
              note: "يجمع ملخصًا بالمعاملات المسجلة والفواتير المعلقة والفروقات والمستندات الناقصة والمهام المطلوب متابعتها.",
            },
          ],
        },

        multiAgent: {
          title: "Junior Accountant Multi-Agent System",
          description:
            "فريق من الوكلاء المتخصصين، كل وكيل مسؤول عن جزء من دورة العمل المحاسبية، ويجمع المنسق نتائجهم في تقرير موحد للمحاسب.",
          agents: {
            invoiceAgent: {
              title: "Invoice Processing Agent",
              description:
                "متخصص في قراءة الفواتير والتحقق من بياناتها ومقارنتها بالمستندات المؤيدة.",
              days: [
                {
                  id: "junior-accountant-multi-invoice-1",
                  title: "Extract Invoice Data",
                  url: "https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/",
                  note: "يستخرج بيانات الفاتورة ويحولها إلى حقول منظمة تشمل المورد والتاريخ والرقم والقيمة والضريبة.",
                },
                {
                  id: "junior-accountant-multi-invoice-2",
                  title: "Verify Invoice Documents",
                  url: "https://www.make.com/en",
                  note: "يقارن الفاتورة بأمر الشراء وإذن الاستلام ويحدد الاختلافات والمستندات الناقصة.",
                },
              ],
            },

            accountsPayableAgent: {
              title: "Accounts Payable Agent",
              description:
                "متخصص في متابعة فواتير الموردين والالتزامات ومواعيد الاستحقاق.",
              days: [
                {
                  id: "junior-accountant-multi-ap-1",
                  title: "Monitor Supplier Invoices",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/",
                  note: "يتابع الفواتير المسجلة والمعلقة والمرفوضة ويجهز تقريرًا بالالتزامات المستحقة.",
                },
                {
                  id: "junior-accountant-multi-ap-2",
                  title: "Detect Duplicate Supplier Invoices",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "يحلل سجل الموردين لاكتشاف الفواتير المتكررة المحتملة ويرسلها للمراجعة.",
                },
              ],
            },

            accountsReceivableAgent: {
              title: "Accounts Receivable Agent",
              description:
                "متخصص في متابعة فواتير العملاء والتحصيل والأرصدة المتأخرة.",
              days: [
                {
                  id: "junior-accountant-multi-ar-1",
                  title: "Monitor Customer Balances",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/",
                  note: "يتابع أرصدة العملاء والفواتير المفتوحة ويحدد المبالغ التي تحتاج متابعة.",
                },
                {
                  id: "junior-accountant-multi-ar-2",
                  title: "Prepare Collection Follow-Up",
                  url: "https://www.microsoft.com/en-us/microsoft-365/outlook",
                  note: "يجهز مسودات رسائل متابعة التحصيل بناءً على بيانات الفواتير، ويترك إرسالها للمحاسب أو المسؤول.",
                },
              ],
            },

            bankReconciliationAgent: {
              title: "Bank Reconciliation Agent",
              description:
                "متخصص في تحليل كشوف البنوك ومطابقة الحركات واكتشاف الفروقات.",
              days: [
                {
                  id: "junior-accountant-multi-bank-1",
                  title: "Match Bank Transactions",
                  url: "https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/advanced-bank-reconciliation",
                  note: "يقترح مطابقة الحركات حسب التاريخ والقيمة والمرجع والوصف، ويعرض درجة الثقة لكل مطابقة.",
                },
                {
                  id: "junior-accountant-multi-bank-2",
                  title: "Classify Unmatched Transactions",
                  url: "https://www.openai.com/",
                  note: "يصنف الحركات غير المتطابقة إلى رسوم أو تحويلات أو إيداعات أو حركات تحتاج استفسارًا.",
                },
              ],
            },

            expenseAgent: {
              title: "Expense Review Agent",
              description:
                "متخصص في مراجعة مستندات المصروفات وتصنيفها واكتشاف البيانات غير المكتملة.",
              days: [
                {
                  id: "junior-accountant-multi-expense-1",
                  title: "Review Expense Receipts",
                  url: "https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/",
                  note: "يستخرج بيانات الإيصالات ويراجع وجود التاريخ والقيمة واسم الجهة والغرض من المصروف.",
                },
                {
                  id: "junior-accountant-multi-expense-2",
                  title: "Suggest Expense Classification",
                  url: "https://www.openai.com/",
                  note: "يقترح حساب المصروف المناسب وفق دليل الحسابات ويعرض سبب التصنيف للمحاسب.",
                },
              ],
            },

            payrollAgent: {
              title: "Payroll Review Agent",
              description:
                "متخصص في مراجعة إجماليات بيانات الرواتب المعتمدة وتجهيز ملخصات القيود.",
              days: [
                {
                  id: "junior-accountant-multi-payroll-1",
                  title: "Validate Payroll Totals",
                  url: "https://www.accountingcoach.com/payroll-accounting/explanation",
                  note: "يراجع الإجماليات والبدلات والاستقطاعات ويشير إلى الاختلافات مقارنة بالفترة السابقة.",
                },
                {
                  id: "junior-accountant-multi-payroll-2",
                  title: "Prepare Payroll Journal Support",
                  url: "https://www.openai.com/",
                  note: "يجهز جدولًا داعمًا لقيد الرواتب من البيانات المعتمدة، دون تعديل بيانات الموظفين أو اعتماد القيد.",
                },
              ],
            },

            taxDocumentationAgent: {
              title: "Tax Documentation Agent",
              description:
                "متخصص في تنظيم المستندات الضريبية ومراجعة اكتمال البيانات.",
              days: [
                {
                  id: "junior-accountant-multi-tax-1",
                  title: "Review Tax Invoice Fields",
                  url: "https://eta.gov.eg/",
                  note: "يفحص الحقول الأساسية بالفواتير الضريبية ويحدد البيانات الناقصة أو غير المتسقة.",
                },
                {
                  id: "junior-accountant-multi-tax-2",
                  title: "Organize Tax Supporting Documents",
                  url: "https://www.make.com/en",
                  note: "ينظم المستندات حسب الفترة ونوع المعاملة ويجهز قائمة بالمرفقات الناقصة للمراجعة.",
                },
              ],
            },

            closingAgent: {
              title: "Month-End Closing Agent",
              description:
                "متخصص في متابعة مهام الإقفال الشهري والتسويات والمستندات المطلوبة.",
              days: [
                {
                  id: "junior-accountant-multi-closing-1",
                  title: "Track Closing Tasks",
                  url: "https://www.notion.com/",
                  note: "يتابع حالة كل مهمة إقفال والمسؤول عنها والموعد النهائي، ويحدد المهام المتأخرة.",
                },
                {
                  id: "junior-accountant-multi-closing-2",
                  title: "Prepare Closing Exceptions Report",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع الفروقات والحسابات غير المسواة والمستندات الناقصة في تقرير واحد للمحاسب المسؤول.",
                },
              ],
            },

            reportingAgent: {
              title: "Accounting Reporting Agent",
              description:
                "متخصص في تجميع بيانات العمل وإعداد التقارير الدورية.",
              days: [
                {
                  id: "junior-accountant-multi-reporting-1",
                  title: "Generate Daily Accounting Summary",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع عدد المعاملات والفواتير والمدفوعات والتحصيلات والاستثناءات في ملخص يومي.",
                },
                {
                  id: "junior-accountant-multi-reporting-2",
                  title: "Prepare Outstanding Items Report",
                  url: "https://support.microsoft.com/en-us/excel",
                  note: "ينشئ تقريرًا بالمعاملات التي تحتاج مستندات أو موافقات أو تسويات أو متابعة.",
                },
              ],
            },

            orchestratorAgent: {
              title: "Accounting Workflow Orchestrator",
              description:
                "الوكيل المنسق الذي يستقبل المهام ويوزعها على الوكلاء المتخصصين ويجمع النتائج.",
              days: [
                {
                  id: "junior-accountant-multi-orchestrator-1",
                  title: "Route Accounting Tasks",
                  url: "https://n8n.io/",
                  note: "يستقبل مستندًا أو مهمة جديدة ويحدد الوكيل المختص بها، مثل الفواتير أو البنوك أو الموردين أو العملاء.",
                },
                {
                  id: "junior-accountant-multi-orchestrator-2",
                  title: "Consolidate Accounting Exceptions",
                  url: "https://n8n.io/",
                  note: "يجمع نتائج الوكلاء في قائمة موحدة بالفروقات والأخطاء المحتملة والمستندات الناقصة والقرارات المطلوبة من المحاسب.",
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
   * النصوص الخاصة بتخصص Junior Accountant باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المحاسبة والمالية / المحاسبة العامة",
      level: "مستوى مبتدئ",
      title: "Junior Accountant",
      arabicTitle: "محاسب مبتدئ",
      intro:
        "تعرّف على مهام المحاسب المبتدئ والمهارات المحاسبية والأدوات التي يحتاجها لتسجيل المعاملات المالية ومراجعة المستندات ودعم إعداد التقارير والقوائم المالية.",
      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",
      roleSummary: "عن وظيفة المحاسب المبتدئ",
      roleSummaryText:
        "المحاسب المبتدئ مسؤول عن تنفيذ المهام المحاسبية اليومية تحت إشراف محاسب أكثر خبرة أو محاسب أول. تشمل مسؤولياته تسجيل القيود والمعاملات المالية، ومراجعة الفواتير والمستندات، ومتابعة حسابات العملاء والموردين، وتحديث السجلات، والمساعدة في التسويات البنكية والإقفالات الشهرية وإعداد التقارير المالية. يعتمد نجاحه على دقة إدخال البيانات وفهم أساسيات المحاسبة والالتزام بالإجراءات والسياسات المالية للشركة.",
      focus: "المهام والمسؤوليات الأساسية",
      focusItems: [
        "تسجيل القيود اليومية وترحيل المعاملات إلى الحسابات المناسبة.",
        "مراجعة فواتير المبيعات والمشتريات والإيصالات والمستندات المؤيدة.",
        "متابعة حسابات العملاء والموردين والمدفوعات والتحصيلات.",
        "المساعدة في إعداد التسويات البنكية ومراجعة الأرصدة.",
        "تحديث ملفات Excel والسجلات والتقارير المحاسبية.",
        "المساعدة في إقفال الشهر وتجهيز المستندات للمراجعة والتدقيق.",
        "الالتزام بالسياسات المحاسبية والضوابط الداخلية وسرية البيانات.",
      ],
      organize: "حدود الدور والتخصصات القريبة",
      organizeText:
        "المحاسب المبتدئ ينفذ الأعمال المحاسبية اليومية ويتعلم تطبيق الدورة المحاسبية تحت الإشراف. يختلف عن Accounts Payable Accountant الذي يركز على مستحقات الموردين، وAccounts Receivable Accountant الذي يركز على مستحقات العملاء والتحصيل، وGeneral Accountant الذي يتولى نطاقًا أوسع من الحسابات والتسويات والتقارير. أما Senior Accountant فيراجع الأعمال الأكثر تعقيدًا ويشرف على جودة المعالجة المحاسبية والإقفالات. تختلف حدود المسؤوليات حسب حجم الشركة وهيكل الإدارة المالية.",
      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومجتمعات ومصادر تساعدك على فهم أساسيات المحاسبة وتطبيقها في بيئة العمل.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم في حياة المحاسب المبتدئ",
      dayIntro:
        "تعرّف على المهام اليومية للمحاسب المبتدئ، من مراجعة المستندات وتسجيل المعاملات إلى متابعة الأرصدة والمساعدة في الإقفال الشهري.",
      junior: "محاسب مبتدئ",
      senior: "محاسب أول",
      noDaysJunior: "لا توجد مهام يومية مضافة للمستوى المبتدئ حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى المتقدم حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "هذا التخصص مناسب لبداية المسار المهني في المحاسبة. لا يُشترط أن يتولى المحاسب المبتدئ إعداد القوائم المالية أو اعتماد القيود بصورة مستقلة؛ إذ تختلف صلاحياته حسب الشركة ويعمل عادةً تحت إشراف محاسب أقدم.",
      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك في تعلم هذا التخصص وفق آلية المحرك المركزي.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Accounting & Finance / General Accounting",
      level: "Entry Level",
      title: "Junior Accountant",
      arabicTitle: "Junior Accountant",
      intro:
        "Explore the responsibilities, accounting skills, and tools required to record financial transactions, review supporting documents, and assist with financial reporting and statements.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "About the Junior Accountant Role",
      roleSummaryText:
        "A Junior Accountant performs day-to-day accounting tasks under the supervision of a more experienced accountant or senior accountant. Responsibilities include recording journal entries and financial transactions, reviewing invoices and supporting documents, monitoring customer and supplier accounts, maintaining accounting records, and assisting with bank reconciliations, month-end closing, and financial reporting. Success in this role depends on accurate data entry, a sound understanding of accounting fundamentals, and compliance with company financial procedures and policies.",
      focus: "Core Responsibilities",
      focusItems: [
        "Record daily journal entries and post transactions to the appropriate accounts.",
        "Review sales invoices, purchase invoices, receipts, and supporting documents.",
        "Monitor customer and supplier accounts, payments, and collections.",
        "Assist with bank reconciliations and account balance reviews.",
        "Maintain Excel files, accounting records, and financial reports.",
        "Support month-end closing and prepare documentation for reviews and audits.",
        "Follow accounting policies, internal controls, and financial data confidentiality requirements.",
      ],
      organize: "Role Boundaries and Related Specializations",
      organizeText:
        "A Junior Accountant performs routine accounting activities and learns to apply the accounting cycle under supervision. An Accounts Payable Accountant focuses on supplier liabilities, while an Accounts Receivable Accountant focuses on customer balances and collections. A General Accountant handles a broader range of accounts, reconciliations, and reports. A Senior Accountant reviews more complex accounting work and oversees the quality of accounting treatments and closing activities. Responsibilities vary depending on company size and finance team structure.",
      sourceTitle: "Learning Sources",
      sourceHelp:
        "Channels, communities, and educational resources that help you understand accounting fundamentals and apply them in the workplace.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day in the Life of a Junior Accountant",
      dayIntro:
        "Explore the daily responsibilities of a Junior Accountant, from reviewing documents and recording transactions to monitoring balances and supporting month-end closing.",
      junior: "Junior Accountant",
      senior: "Senior Accountant",
      noDaysJunior: "No daily tasks have been added for the junior level yet.",
      noDaysSenior: "No daily tasks have been added for the senior level yet.",
      dayNumber: "Task",
      profileNote:
        "This role is a common entry point into an accounting career. A Junior Accountant is not necessarily expected to independently prepare or approve financial statements and journal entries. Responsibilities and authorization levels vary by company, and the role is generally performed under the supervision of a more experienced accountant.",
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
      "[Junior Accountant] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "07-junior-accountant",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Junior Accountant] Failed to register profile.");
    return;
  }

  console.info("[Junior Accountant] Profile registered successfully.");
})();
