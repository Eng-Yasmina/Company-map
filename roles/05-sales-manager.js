(() => {
  "use strict";

  /* =========================================================
   * 1. Sales Manager DATA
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
          title: "HubSpot",
          url: "https://www.youtube.com/@HubSpot",
          note: "شروحات عملية لإدارة فرق المبيعات، بناء Sales Processes، متابعة الأداء، وإدارة العملاء والـCRM.",
        },
        {
          id: "youtube-2",
          title: "Salesforce",
          url: "https://www.youtube.com/@salesforce",
          note: "محتوى عن Sales Management وCRM وإدارة الحسابات والتوقعات البيعية وتحسين أداء فرق المبيعات.",
        },
        {
          id: "youtube-3",
          title: "Gong",
          url: "https://www.youtube.com/@Gong",
          note: "تحليل مكالمات البيع وسلوك فرق المبيعات، وتحسين Coaching وForecasting وDeal Management باستخدام البيانات.",
        },
        {
          id: "youtube-4",
          title: "Sales Gravy",
          url: "https://www.youtube.com/@SalesGravy",
          note: "تطوير مهارات قيادة المبيعات والتدريب والتوجيه وتحسين إنتاجية مندوبي المبيعات.",
        },
        {
          id: "youtube-5",
          title: "Victor Antonio",
          url: "https://www.youtube.com/@VictorAntonio",
          note: "استراتيجيات البيع والقيادة والتفاوض وإدارة الأداء وتحويل الأهداف التجارية إلى نتائج.",
        },
        {
          id: "youtube-6",
          title: "RAIN Group",
          url: "https://www.youtube.com/@RAINGrou",
          note: "محتوى متخصص في قيادة فرق البيع الاستشاري، تطوير مهارات الفريق، وتحسين نتائج المبيعات المعقدة.",
        },
        {
          id: "youtube-7",
          title: "The Futur",
          url: "https://www.youtube.com/@thefutur",
          note: "مفيد لفهم البيع القائم على القيمة والتسعير والتفاوض وإدارة العلاقات التجارية، خاصة في الخدمات.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "HubSpot",
          url: "https://www.facebook.com/hubspot/",
          note: "محتوى عن إدارة المبيعات وCRM واستراتيجيات النمو وتحسين العمليات التجارية.",
        },
        {
          id: "facebook-2",
          title: "Salesforce",
          url: "https://www.facebook.com/salesforce/",
          note: "تحديثات ومحتوى عن إدارة فرق المبيعات والتحول الرقمي وإدارة علاقات العملاء.",
        },
        {
          id: "facebook-3",
          title: "Sales Gravy",
          url: "https://www.facebook.com/SalesGravy/",
          note: "نصائح وتدريبات عن تطوير أداء مندوبي المبيعات والقيادة والتدريب البيعي.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "HubSpot",
          url: "https://www.instagram.com/hubspot/",
          note: "محتوى مختصر عن الأعمال والمبيعات وإدارة الفرق والنمو.",
        },
        {
          id: "instagram-2",
          title: "Salesforce",
          url: "https://www.instagram.com/salesforce/",
          note: "أفكار ومحتوى عن CRM وتجربة العملاء وإدارة الأعمال والمبيعات.",
        },
        {
          id: "instagram-3",
          title: "Gong",
          url: "https://www.instagram.com/gong.io/",
          note: "محتوى عن أداء فرق المبيعات وتحليل المحادثات وإدارة الصفقات.",
        },
        {
          id: "instagram-4",
          title: "The Futur",
          url: "https://www.instagram.com/thefuturishere/",
          note: "محتوى عن البيع القائم على القيمة والتفاوض والتعامل مع العملاء.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "HubSpot",
          url: "https://www.tiktok.com/@hubspot",
          note: "مقاطع قصيرة عن المبيعات والتسويق وإدارة الأعمال.",
        },
        {
          id: "tiktok-2",
          title: "Salesforce",
          url: "https://www.tiktok.com/@salesforce",
          note: "محتوى سريع عن CRM وتجربة العملاء واتجاهات المبيعات.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "RevGenius",
          url: "https://www.revgenius.com/",
          note: "مجتمع متخصص في Revenue Operations والمبيعات والتسويق والنمو، مع فرص للتعلم وتبادل الخبرات.",
        },
        {
          id: "community-2",
          title: "Modern Sales Pros",
          url: "https://modernsaleshq.com/",
          note: "مجتمع مهني للعاملين في قيادة المبيعات وSales Operations وتطوير استراتيجيات الفرق.",
        },
        {
          id: "community-3",
          title: "Pavilion",
          url: "https://www.joinpavilion.com/",
          note: "مجتمع للقيادات التنفيذية والمتخصصين في Revenue وSales وGo-to-Market.",
        },
        {
          id: "community-4",
          title: "Sales Hacker",
          url: "https://www.saleshacker.com/",
          note: "مقالات ومناقشات وممارسات متخصصة في تطوير عمليات البيع وقيادة فرق المبيعات.",
        },
        {
          id: "community-5",
          title: "Reddit r/sales",
          url: "https://www.reddit.com/r/sales/",
          note: "نقاشات وتجارب عملية حول إدارة المبيعات والتحديات اليومية والـSales Leadership.",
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
        title: "HubSpot Academy – Sales Management Training",
        url: "https://academy.hubspot.com/courses/sales-manager-training-program",
        note: "دورة متخصصة في قيادة فرق المبيعات، بناء Sales Process، التوظيف، تدريب الموظفين، Sales Coaching وOnboarding.",
      },
      {
        id: "knowledge-2",
        title: "Salesforce Trailhead – Drive Sales with Operational Excellence",
        url: "https://trailhead.salesforce.com/content/learn/trails/drive-sales-with-operational-excellence",
        note: "مسار تعليمي عن تحسين عمليات البيع وإدارة الفرص والـPipeline وتوزيع المناطق البيعية والتوقعات والتعاون داخل الفريق.",
      },
      {
        id: "knowledge-3",
        title: "RAIN Group – Sales Management Training",
        url: "https://www.rainsalestraining.com/sales-training-programs/sales-management-training",
        note: "مصدر متخصص في قيادة فرق المبيعات وإدارة الأداء والتدريب والتوجيه وSales Forecasting وPipeline Management.",
      },
      {
        id: "knowledge-4",
        title: "Sales Management Association",
        url: "https://salesmanagement.org/",
        note: "أبحاث وموارد مهنية حول Sales Leadership وSales Operations وقياس الأداء والتعويضات البيعية وإدارة فرق المبيعات.",
      },
      {
        id: "knowledge-5",
        title: "Harvard Business Review – Sales",
        url: "https://hbr.org/topic/sales",
        note: "مقالات وأبحاث عن استراتيجيات البيع والقيادة وإدارة العملاء والتفاوض وبناء فرق تجارية عالية الأداء.",
      },
      {
        id: "knowledge-6",
        title: "Gong – Sales Resources",
        url: "https://www.gong.io/resources/",
        note: "أبحاث ومحتوى مبني على بيانات محادثات البيع حول أداء الفرق وCoaching وتحليل الصفقات وتحسين معدلات الفوز.",
      },
      {
        id: "knowledge-7",
        title: "McKinsey – Marketing & Sales",
        url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
        note: "رؤى استراتيجية عن نمو الإيرادات وإدارة قنوات البيع وتجربة العملاء والتحول الرقمي ورفع كفاءة المؤسسات التجارية.",
      },
      {
        id: "knowledge-8",
        title: "Sandler – Sales Management",
        url: "https://www.sandler.com/",
        note: "منهجيات لتطوير أداء فرق المبيعات وإدارة المسؤوليات والتدريب وبناء ثقافة بيع قائمة على العمليات والانضباط.",
      },
      {
        id: "knowledge-9",
        title: "Salesforce – Sales Cloud Resources",
        url: "https://www.salesforce.com/sales/",
        note: "موارد عن إدارة دورة البيع والـCRM والفرص والحسابات والتوقعات البيعية وتحليل أداء الفريق.",
      },
      {
        id: "knowledge-10",
        title: "Pipedrive – Sales Management Blog",
        url: "https://www.pipedrive.com/en/blog",
        note: "مقالات تطبيقية عن إدارة فرق المبيعات وتطوير العمليات والـPipeline وتحقيق الأهداف وتحليل النتائج.",
      },
      {
        id: "knowledge-11",
        title: "LinkedIn Learning – Sales Management",
        url: "https://www.linkedin.com/learning/topics/sales-management",
        note: "دورات عن قيادة فرق المبيعات والتدريب والتفاوض وإدارة الحسابات والتوقعات وتحسين الإنتاجية.",
      },
      {
        id: "knowledge-12",
        title: "Coursera – Sales Management",
        url: "https://www.coursera.org/search?query=sales%20management",
        note: "دورات أكاديمية ومهنية في إدارة المبيعات واستراتيجيات البيع والقيادة التجارية وتحليل الأداء.",
      },
      {
        id: "knowledge-13",
        title: "RAIN Group – Sales Research",
        url: "https://www.rainsalestraining.com/resources",
        note: "تقارير وأبحاث عن سلوك المشترين وأداء فرق البيع والبيع الاستشاري والتدريب وقيادة المبيعات.",
      },
      {
        id: "knowledge-14",
        title: "The Sales Management Handbook – Sales Management Association",
        url: "https://salesmanagement.org/",
        note: "مرجع مهني للبحث عن أفضل الممارسات والأبحاث المتعلقة بالتخطيط البيعي والهيكل التنظيمي وإدارة الأداء.",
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
          title: "Sales Strategy & Planning",
          year: null,
          url: "",
          note: "تحويل أهداف الشركة التجارية إلى خطة مبيعات واضحة تشمل الإيرادات المستهدفة والأسواق والقطاعات والعملاء وقنوات البيع والأولويات التنفيذية.",
        },
        {
          id: "before-2",
          title: "Sales Target Setting",
          year: null,
          url: "",
          note: "تحديد الأهداف الشهرية والربع سنوية والسنوية لكل مندوب وفريق ومنطقة، بناءً على حجم السوق والنتائج السابقة والقدرة البيعية والموارد المتاحة.",
        },
        {
          id: "before-3",
          title: "Sales Territory Management",
          year: null,
          url: "",
          note: "تقسيم المناطق والحسابات والعملاء بين المندوبين بطريقة متوازنة، مع مراعاة إمكانات كل منطقة وحجم الفرص وتجنب تضارب المسؤوليات.",
        },
        {
          id: "before-4",
          title: "Sales Team Management",
          year: null,
          url: "",
          note: "توزيع المهام والأهداف ومتابعة تنفيذها، وتحديد مسؤوليات كل مندوب، والتعامل مع ضعف الأداء وتوفير الدعم اللازم لتحقيق النتائج.",
        },
        {
          id: "before-5",
          title: "Sales Pipeline Management",
          year: null,
          url: "",
          note: "مراجعة الفرص البيعية في جميع المراحل، والتأكد من تحديث قيم الصفقات واحتمالات الإغلاق والخطوات القادمة، واكتشاف الفرص المتوقفة أو المعرضة للخسارة.",
        },
        {
          id: "before-6",
          title: "Sales Forecasting",
          year: null,
          url: "",
          note: "توقع الإيرادات والصفقات المتوقع إغلاقها خلال الفترة القادمة بالاعتماد على بيانات الـPipeline ومراحل البيع والنتائج التاريخية وتقييم المندوبين.",
        },
        {
          id: "before-7",
          title: "Sales Performance Management",
          year: null,
          url: "",
          note: "متابعة أداء كل مندوب مقارنة بالـQuota والأنشطة ومعدلات التحويل، وتحليل الفجوات بين النتائج الفعلية والمستهدفة ووضع خطط تحسين.",
        },
        {
          id: "before-8",
          title: "Sales Coaching & Mentoring",
          year: null,
          url: "",
          note: "تدريب المندوبين على المكالمات والاجتماعات والعروض والتفاوض والتعامل مع الاعتراضات، من خلال مراجعة مواقف البيع الفعلية وتقديم Feedback قابل للتطبيق.",
        },
        {
          id: "before-9",
          title: "Sales Playbook Development",
          year: null,
          url: "",
          note: "إعداد دليل موحد لعملية البيع يشمل مراحل الـPipeline وأسئلة Discovery وسيناريوهات المكالمات والاعتراضات والرسائل البيعية وقواعد التأهيل والإغلاق.",
        },
        {
          id: "before-10",
          title: "Lead Distribution & Qualification",
          year: null,
          url: "",
          note: "توزيع العملاء المحتملين على المندوبين حسب المنطقة أو القطاع أو التخصص، ومراجعة جودة التأهيل وسرعة الاستجابة ومتابعة الفرص.",
        },
        {
          id: "before-11",
          title: "Sales Process Optimization",
          year: null,
          url: "",
          note: "مراجعة خطوات البيع واكتشاف التعقيدات والتأخير في انتقال الفرص بين المراحل، وتحسين الإجراءات لزيادة سرعة الإنجاز ومعدلات الإغلاق.",
        },
        {
          id: "before-12",
          title: "Performance Reviews & 1:1 Meetings",
          year: null,
          url: "",
          note: "عقد اجتماعات فردية دورية مع المندوبين لمراجعة الأهداف والصفقات والتحديات وخطة التطوير، بدل الاعتماد على تقارير الأرقام وحدها.",
        },
        {
          id: "before-13",
          title: "Sales Recruitment & Onboarding",
          year: null,
          url: "",
          note: "المشاركة في اختيار المندوبين الجدد وتحديد الكفاءات المطلوبة، ووضع خطة تعريف وتدريب تساعدهم على فهم المنتج والسوق وعملية البيع.",
        },
        {
          id: "before-14",
          title: "Sales Incentive & Commission Management",
          year: null,
          url: "",
          note: "متابعة العمولات والحوافز المرتبطة بتحقيق الأهداف، والتأكد من وضوح قواعد احتسابها وربطها بالنتائج التجارية وسياسات الشركة.",
        },
        {
          id: "before-15",
          title: "Deal Review & Escalation",
          year: null,
          url: "",
          note: "مراجعة الصفقات الكبيرة أو المعقدة مع المندوبين، وتقييم احتمالات الفوز والخصومات والمخاطر، والتدخل عند الحاجة لدعم التفاوض أو إزالة العقبات.",
        },
        {
          id: "before-16",
          title: "Customer Relationship Management",
          year: null,
          url: "",
          note: "الإشراف على جودة التعامل مع العملاء ومتابعة الحسابات المهمة والشكاوى وفرص التجديد والبيع الإضافي، والتنسيق مع خدمة العملاء عند الحاجة.",
        },
        {
          id: "before-17",
          title: "Cross-selling & Upselling Management",
          year: null,
          url: "",
          note: "تحديد فرص بيع منتجات إضافية أو ترقية الخدمات للعملاء الحاليين، وتوجيه الفريق لاستغلال فرص التوسع وزيادة قيمة الحسابات.",
        },
        {
          id: "before-18",
          title: "Sales & Marketing Alignment",
          year: null,
          url: "",
          note: "التنسيق مع التسويق على جودة الـLeads والـCampaigns ومواصفات العملاء المؤهلين، ومشاركة ملاحظات فريق المبيعات عن السوق والعملاء.",
        },
        {
          id: "before-19",
          title: "Revenue & Profitability Management",
          year: null,
          url: "",
          note: "متابعة الإيرادات وهوامش الربح والخصومات حسب المنتج والعميل والمنطقة، والتأكد من أن تحقيق المبيعات لا يأتي على حساب ربحية الشركة.",
        },
        {
          id: "before-20",
          title: "Sales Budget Management",
          year: null,
          url: "",
          note: "إدارة مصروفات فريق المبيعات مثل الرواتب والعمولات والسفر والفعاليات وأدوات العمل، ومراجعة الإنفاق مقارنة بالميزانية المعتمدة.",
        },
        {
          id: "before-21",
          title: "Win Rate",
          year: null,
          url: "",
          note: "قياس نسبة الصفقات الرابحة من إجمالي الصفقات المغلقة: (عدد الصفقات الرابحة ÷ إجمالي الصفقات الرابحة والخاسرة) × 100.",
        },
        {
          id: "before-22",
          title: "Quota Attainment",
          year: null,
          url: "",
          note: "قياس نسبة تحقيق الهدف البيعي: (قيمة المبيعات المحققة ÷ قيمة الهدف البيعي) × 100، ويمكن حسابها لكل مندوب أو فريق.",
        },
        {
          id: "before-23",
          title: "Pipeline Coverage Ratio",
          year: null,
          url: "",
          note: "قياس مدى كفاية الفرص البيعية مقارنة بالهدف: قيمة الـPipeline المؤهل ÷ هدف المبيعات للفترة. تُفسر النسبة حسب معدل الفوز وطول دورة البيع.",
        },
        {
          id: "before-24",
          title: "Forecast Accuracy",
          year: null,
          url: "",
          note: "قياس مدى دقة توقعات المبيعات بمقارنة الإيرادات المتوقعة بالنتائج الفعلية، وتحليل أسباب الفروق لتحسين التوقعات القادمة.",
        },
        {
          id: "before-25",
          title: "Lead Conversion Rate",
          year: null,
          url: "",
          note: "قياس نسبة العملاء المحتملين الذين تحولوا إلى عملاء فعليين: (عدد العملاء الجدد ÷ عدد العملاء المحتملين) × 100، مع تحديد مرحلة التحويل المستخدمة.",
        },
        {
          id: "before-26",
          title: "Average Deal Size",
          year: null,
          url: "",
          note: "حساب متوسط قيمة الصفقات المغلقة: إجمالي قيمة الصفقات المغلقة ÷ عدد الصفقات المغلقة خلال الفترة.",
        },
        {
          id: "before-27",
          title: "Sales Cycle Length",
          year: null,
          url: "",
          note: "قياس متوسط الوقت اللازم لتحويل الفرصة إلى صفقة مغلقة، لمقارنة سرعة البيع بين المندوبين والمنتجات والقطاعات.",
        },
        {
          id: "before-28",
          title: "Sales Activity & Productivity",
          year: null,
          url: "",
          note: "متابعة عدد المكالمات والرسائل والاجتماعات والعروض والمتابعات لكل مندوب، وربط حجم النشاط بجودة الفرص والنتائج بدل الاعتماد على عدد الأنشطة وحده.",
        },
        {
          id: "before-29",
          title: "Revenue Growth Rate",
          year: null,
          url: "",
          note: "قياس نمو الإيرادات مقارنة بفترة سابقة: ((إيرادات الفترة الحالية - إيرادات الفترة السابقة) ÷ إيرادات الفترة السابقة) × 100.",
        },
        {
          id: "before-30",
          title: "Customer Retention & Churn",
          year: null,
          url: "",
          note: "متابعة قدرة الشركة على الاحتفاظ بالعملاء ومعدل فقدانهم، وتحليل أسباب عدم التجديد أو توقف الشراء بالتعاون مع فرق خدمة العملاء.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/en-us/microsoft-365/excel",
          note: "تحليل بيانات المبيعات وإعداد Sales Forecasts ومقارنة النتائج بالأهداف وبناء جداول متابعة الأداء باستخدام المعادلات وPivot Tables.",
        },
        {
          id: "tool-2",
          title: "Salesforce Sales Cloud",
          year: 1999,
          url: "https://www.salesforce.com/sales/cloud/",
          note: "إدارة العملاء والفرص والصفقات والـSales Pipeline، ومتابعة أداء المندوبين وإعداد التقارير والتوقعات البيعية.",
        },
        {
          id: "tool-3",
          title: "Tableau",
          year: 2003,
          url: "https://www.tableau.com/",
          note: "تحليل بيانات المبيعات وإنشاء لوحات معلومات تفاعلية لمتابعة الإيرادات والاتجاهات وأداء المناطق والمندوبين.",
        },
        {
          id: "tool-4",
          title: "DocuSign",
          year: 2003,
          url: "https://www.docusign.com/",
          note: "إرسال العقود والمقترحات التجارية للتوقيع الإلكتروني ومتابعة حالة الموافقات والتوقيعات.",
        },
        {
          id: "tool-5",
          title: "Zoho CRM",
          year: 2005,
          url: "https://www.zoho.com/crm/",
          note: "إدارة العملاء والصفقات والمهام والأتمتة والتقارير ومراقبة أداء عمليات البيع.",
        },
        {
          id: "tool-6",
          title: "Google Sheets",
          year: 2006,
          url: "https://workspace.google.com/products/sheets/",
          note: "متابعة الأهداف والصفقات ومؤشرات الفريق ومشاركة تقارير الأداء والتحديثات بين أعضاء الفريق.",
        },
        {
          id: "tool-7",
          title: "Pipedrive",
          year: 2010,
          url: "https://www.pipedrive.com/",
          note: "إدارة مراحل الصفقات والـSales Pipeline وتوزيع الأنشطة ومتابعة تقدم الفريق نحو الأهداف.",
        },
        {
          id: "tool-8",
          title: "Zoom",
          year: 2011,
          url: "https://www.zoom.com/",
          note: "إدارة اجتماعات العملاء واجتماعات الفريق ومراجعات الصفقات وجلسات التدريب والتوجيه.",
        },
        {
          id: "tool-9",
          title: "Salesloft",
          year: 2011,
          url: "https://www.salesloft.com/",
          note: "إدارة تفاعل فريق المبيعات مع العملاء وتنظيم الاتصالات والمتابعات وقياس أداء أنشطة البيع.",
        },
        {
          id: "tool-10",
          title: "Clari",
          year: 2012,
          url: "https://www.clari.com/",
          note: "إدارة Revenue Operations وتحليل الـPipeline وتحسين دقة التوقعات ومتابعة مخاطر الصفقات والإيرادات.",
        },
        {
          id: "tool-11",
          title: "Calendly",
          year: 2013,
          url: "https://calendly.com/",
          note: "تنظيم الاجتماعات بين فريق المبيعات والعملاء وتسهيل جدولة المواعيد ومتابعة الاجتماعات.",
        },
        {
          id: "tool-12",
          title: "LinkedIn Sales Navigator",
          year: 2014,
          url: "https://business.linkedin.com/sales-solutions/sales-navigator",
          note: "البحث عن الحسابات المستهدفة وصناع القرار ومتابعة تغيرات الشركات وتحديد فرص البيع الجديدة.",
        },
        {
          id: "tool-13",
          title: "Outreach",
          year: 2014,
          url: "https://www.outreach.io/",
          note: "تنظيم أنشطة التواصل البيعي ومتابعة أداء الفريق وإدارة تسلسلات التواصل وتحليل الإنتاجية.",
        },
        {
          id: "tool-14",
          title: "Power BI",
          year: 2015,
          url: "https://www.microsoft.com/en-us/power-platform/products/power-bi",
          note: "إنشاء Dashboards وتقارير لمتابعة الإيرادات والـQuota Achievement ومعدلات التحويل وأداء المندوبين.",
        },
        {
          id: "tool-15",
          title: "Microsoft Dynamics 365 Sales",
          year: 2016,
          url: "https://www.microsoft.com/en-us/dynamics-365/products/sales",
          note: "إدارة الحسابات والعملاء والفرص والتوقعات البيعية ومتابعة أداء فريق المبيعات ضمن نظام CRM متكامل. سنة 2016 تخص ظهور علامة Dynamics 365، بينما تعود جذور Dynamics CRM إلى فترة أقدم.",
        },
        {
          id: "tool-16",
          title: "Notion",
          year: 2016,
          url: "https://www.notion.com/",
          note: "تنظيم Sales Playbooks وخطط العمل وأهداف الفريق وتوثيق الاجتماعات وإجراءات المبيعات.",
        },
        {
          id: "tool-17",
          title: "Loom",
          year: 2016,
          url: "https://www.loom.com/",
          note: "تسجيل شروحات وعروض قصيرة للعملاء وتوثيق ملاحظات التدريب ومشاركة التحديثات مع الفريق.",
        },
        {
          id: "tool-18",
          title: "HubSpot Sales Hub",
          year: 2018,
          url: "https://www.hubspot.com/products/sales",
          note: "إدارة أنشطة الفريق والـCRM والصفقات ومتابعة العملاء والتقارير وأتمتة عمليات البيع. ظهر Sales Hub كمنتج مستقل في 2018، بينما أُطلق HubSpot CRM في 2014.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Gong",
          year: 2015,
          url: "https://www.gong.io/",
          note: "تحليل مكالمات واجتماعات البيع باستخدام الذكاء الاصطناعي لاكتشاف فرص التدريب وتحسين أداء المندوبين وفهم أسباب الفوز والخسارة، واستخراج الاعتراضات ومؤشرات مخاطر الصفقات.",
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
        title: "Build a Sales Team Structure",
        note: "صمم هيكلًا لفريق مبيعات داخل شركة، وحدد الأدوار والمسؤوليات وخطوط التقارير، مثل Sales Representatives وSales Executives وAccount Managers، مع توضيح نطاق مسؤولية كل دور.",
      },
      {
        id: "practice-2",
        title: "Set Quarterly Sales Targets",
        note: "أنشئ خطة أهداف ربع سنوية للفريق بناءً على الإيرادات المطلوبة والنتائج السابقة وحجم السوق والموارد المتاحة، ثم وزع الأهداف على أعضاء الفريق بصورة واقعية.",
      },
      {
        id: "practice-3",
        title: "Build an Annual Sales Plan",
        note: "ضع خطة سنوية تتضمن أهداف الإيرادات والعملاء الجدد ونمو الحسابات ومناطق البيع والموارد والميزانية والمبادرات المطلوبة لتحقيق النمو.",
      },
      {
        id: "practice-4",
        title: "Design a Sales Territory Plan",
        note: "قسّم السوق إلى مناطق أو قطاعات أو مجموعات حسابات، ووزع المسؤوليات على المندوبين وفق حجم الفرص والإمكانات والعبء البيعي.",
      },
      {
        id: "practice-5",
        title: "Create a Sales Capacity Plan",
        note: "احسب عدد أفراد فريق المبيعات المطلوب لتحقيق الهدف، مع مراعاة متوسط إنتاجية المندوب ودورة البيع ومعدل التحويل والوقت المتاح للبيع.",
      },
      {
        id: "practice-6",
        title: "Define Sales KPIs",
        note: "حدد مؤشرات أداء للفريق تشمل Revenue Attainment وWin Rate وConversion Rate وAverage Deal Size وSales Cycle وPipeline Coverage، مع توضيح طريقة قياس كل مؤشر.",
      },
      {
        id: "practice-7",
        title: "Build a Sales Dashboard",
        note: "أنشئ Dashboard تعرض الإيرادات الفعلية مقارنة بالهدف، وأداء كل مندوب، والصفقات المفتوحة، ومعدلات التحويل، والتوقعات، والصفقات المتأخرة.",
      },
      {
        id: "practice-8",
        title: "Develop a Sales Forecast",
        note: "استخدم بيانات الصفقات ومراحلها واحتمالات الإغلاق وتواريخها المتوقعة لإعداد Forecast أسبوعي وشهري، ثم قارن التوقعات بالنتائج الفعلية.",
      },
      {
        id: "practice-9",
        title: "Evaluate Sales Pipeline Health",
        note: "حلل Pipeline لفريق كامل، وحدد توزيع الفرص بين المراحل وقيمتها وسرعة تقدمها والفرص المتوقفة، ثم اقترح إجراءات لتحسين جودة الـPipeline.",
      },
      {
        id: "practice-10",
        title: "Create a Sales Playbook",
        note: "أنشئ دليلًا موحدًا للفريق يشمل Ideal Customer Profile وSales Process ورسائل التواصل وأسئلة Discovery والاعتراضات الشائعة وإجراءات التفاوض والإغلاق.",
      },
      {
        id: "practice-11",
        title: "Design a Sales Onboarding Program",
        note: "صمم برنامج تأهيل لموظف مبيعات جديد يتضمن معرفة المنتج والسوق والعملاء والـCRM وSales Process ومراقبة المكالمات والتدريب العملي وتقييم الجاهزية.",
      },
      {
        id: "practice-12",
        title: "Create a Sales Training Plan",
        note: "حدد فجوات المهارات لدى الفريق، ثم أنشئ خطة تدريب شهرية تشمل Prospecting وDiscovery وPresentations وObjection Handling وNegotiation وClosing.",
      },
      {
        id: "practice-13",
        title: "Conduct a Sales Coaching Session",
        note: "نفذ جلسة Coaching مع مندوب مبيعات، وراجع أداءه ومحادثاته وصفقاته، وحدد نقطة تحسين واحدة أو اثنتين، واتفق معه على إجراءات ومؤشرات متابعة.",
      },
      {
        id: "practice-14",
        title: "Run a Sales Pipeline Review",
        note: "أدر اجتماع مراجعة للصفقات المفتوحة، واطلب من كل مندوب توضيح قيمة الفرصة ومرحلتها وصاحب القرار والعقبات والخطوة التالية وتاريخ الإغلاق المتوقع.",
      },
      {
        id: "practice-15",
        title: "Evaluate Sales Representative Performance",
        note: "حلل أداء أعضاء الفريق باستخدام النتائج والأنشطة وجودة الفرص ومعدلات التحويل والالتزام بالعمليات، مع مراعاة اختلاف المناطق والحسابات وظروف السوق.",
      },
      {
        id: "practice-16",
        title: "Build an Individual Performance Improvement Plan",
        note: "أنشئ خطة تطوير لمندوب لا يحقق أهدافه، وحدد فجوة الأداء وأسبابها والمهارات المطلوب تحسينها والدعم المقدم والمدة ومؤشرات قياس التقدم.",
      },
      {
        id: "practice-17",
        title: "Conduct a Sales Team Meeting",
        note: "خطط لاجتماع أسبوعي يراجع الأهداف والنتائج والصفقات المهمة والتحديات وأفضل الممارسات، وينتهي بقرارات ومسؤوليات ومواعيد واضحة.",
      },
      {
        id: "practice-18",
        title: "Design a Sales Compensation Plan",
        note: "صمم نموذجًا مبدئيًا للراتب المتغير والعمولات والحوافز، واربطه بالأهداف والسلوكيات المطلوبة مع مراعاة العدالة والربحية وسياسات الشركة.",
      },
      {
        id: "practice-19",
        title: "Create a Sales Recruitment Scorecard",
        note: "حدد معايير تقييم مرشحي المبيعات مثل مهارات التواصل والاستماع والتفاوض والانضباط والتحليل والقدرة على تحقيق الأهداف، ثم أنشئ نموذج مقابلة وتقييم موحدًا.",
      },
      {
        id: "practice-20",
        title: "Conduct a Sales Interview",
        note: "نفذ محاكاة مقابلة مع مرشح لوظيفة Sales Executive، واستخدم أسئلة سلوكية وتمرين Role-play لتقييم طريقة اكتشاف الاحتياجات والتعامل مع الاعتراضات وإغلاق الصفقات.",
      },
      {
        id: "practice-21",
        title: "Analyze Win-Loss Performance",
        note: "حلل الصفقات التي فاز بها الفريق وخسرها، وصنف أسباب النتائج مثل السعر والمنافسة والمنتج والتوقيت وجودة التأهيل، ثم حدد فرص تحسين قابلة للتنفيذ.",
      },
      {
        id: "practice-22",
        title: "Improve Sales Conversion Rates",
        note: "حلل التحويل بين مراحل Sales Funnel، وحدد المرحلة التي يفقد فيها الفريق أكبر عدد من الفرص، وصمم تجربة لتحسين الأداء وقياس أثرها.",
      },
      {
        id: "practice-23",
        title: "Build a Key Account Management Strategy",
        note: "ضع خطة لإدارة الحسابات الرئيسية تشمل تصنيف العملاء وقيمتهم ومخاطرهم وأصحاب المصلحة وفرص التوسع وخطة التواصل ومؤشرات نمو كل حساب.",
      },
      {
        id: "practice-24",
        title: "Coordinate Sales and Marketing Alignment",
        note: "أنشئ اتفاقًا تشغيليًا بين المبيعات والتسويق يحدد مواصفات Lead المؤهل وآلية التسليم وسرعة المتابعة وملاحظات جودة العملاء وقياس النتائج المشتركة.",
      },
      {
        id: "practice-25",
        title: "Manage a Strategic Sales Opportunity",
        note: "ضع خطة لإدارة صفقة كبيرة تشمل Stakeholder Mapping وDiscovery وBusiness Case والعرض التجاري والتفاوض والموافقات والمخاطر وخطة الإغلاق.",
      },
      {
        id: "practice-26",
        title: "Develop a Competitive Sales Strategy",
        note: "حلل المنافسين من حيث الأسعار والمنتجات ونقاط القوة والضعف، ثم جهز Sales Positioning ورسائل تميز الفريق دون الاعتماد على ادعاءات غير موثقة.",
      },
      {
        id: "practice-27",
        title: "Build a Revenue Recovery Plan",
        note: "تعامل مع سيناريو انخفاض الإيرادات عن الهدف، وحدد فجوة الأداء وأسبابها ومصادر الإيرادات البديلة والفرص القابلة للإغلاق والإجراءات المطلوبة خلال فترة محددة.",
      },
      {
        id: "practice-28",
        title: "Manage Sales Discount Approvals",
        note: "صمم آلية للموافقة على الخصومات تحدد حدود الصلاحيات والحد الأدنى للهامش والمبررات التجارية والتصعيد للإدارة، مع متابعة أثر الخصومات على الربحية.",
      },
      {
        id: "practice-29",
        title: "Improve CRM Adoption Across the Team",
        note: "ضع خطة لرفع التزام الفريق باستخدام CRM، وحدد الحقول الإلزامية وقواعد تحديث الفرص وآلية مراجعة جودة البيانات والتدريب على النظام.",
      },
      {
        id: "practice-30",
        title: "Manage Sales Team Conflict",
        note: "تعامل مع خلاف بين اثنين من أفراد الفريق حول ملكية عميل أو توزيع فرصة، وراجع قواعد توزيع الحسابات والبيانات، ثم اتخذ قرارًا واضحًا وموثقًا.",
      },
      {
        id: "practice-31",
        title: "Design a Sales Performance Review",
        note: "أعد مراجعة شهرية لأداء الفريق تشمل النتائج مقارنة بالأهداف ومؤشرات التحويل والـPipeline والتوقعات وفجوات المهارات وخطط التطوير.",
      },
      {
        id: "practice-32",
        title: "Build a Sales Department Improvement Plan",
        note: "راجع أداء إدارة المبيعات بالكامل، وحدد مشكلات العمليات والموارد والتدريب والتقارير والتنسيق مع الأقسام الأخرى، ثم أنشئ خطة تحسين بمسؤوليات ومواعيد ومؤشرات قياس.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Sales Team Consistently Misses Revenue Targets",
        note: "حلل الفجوة بين الهدف والنتيجة، وافحص حجم الفرص ومعدلات التحويل ومتوسط قيمة الصفقة ودورة البيع وإنتاجية الأفراد. حدد السبب الرئيسي قبل تعديل الأهداف أو زيادة الأنشطة.",
      },
      {
        id: "troubleshooting-2",
        title: "One Sales Representative Underperforms",
        note: "راجع أداء الموظف مقارنة بأهدافه وظروف منطقته وجودة العملاء المسندين إليه، ثم حدد هل المشكلة في المهارات أو النشاط أو إدارة الوقت أو جودة الفرص. ضع خطة Coaching ومؤشرات متابعة.",
      },
      {
        id: "troubleshooting-3",
        title: "Top Performers Are Losing Motivation",
        note: "ناقش أسباب انخفاض الحافز مع الموظفين المتميزين، وراجع عدالة الحوافز وفرص التطور والتقدير وعبء العمل. وفر مسارات نمو وتحديات مهنية دون الاعتماد على المكافآت المالية فقط.",
      },
      {
        id: "troubleshooting-4",
        title: "Sales Pipeline Is Too Small",
        note: "افحص مصادر الفرص ونشاط Prospecting والتعاون مع التسويق وتغطية الحسابات المستهدفة. ضع خطة لتوليد فرص جديدة مع قياس جودة العملاء وليس عددهم فقط.",
      },
      {
        id: "troubleshooting-5",
        title: "Pipeline Value Is High but Revenue Is Low",
        note: "راجع جودة الفرص ومراحلها واحتمالات الإغلاق وتواريخها. اكتشف الصفقات غير المؤهلة أو المتضخمة، وحدّث Forecast وفق أدلة فعلية بدلًا من الاعتماد على القيمة الاسمية للـPipeline.",
      },
      {
        id: "troubleshooting-6",
        title: "Sales Forecast Is Frequently Inaccurate",
        note: "قارن التوقعات بالنتائج السابقة، وافحص معايير تحديد احتمالية الإغلاق ودقة تحديث CRM. درّب الفريق على تقديم توقعات مدعومة بأدلة مثل موافقة صاحب القرار والميزانية وخطة الشراء.",
      },
      {
        id: "troubleshooting-7",
        title: "Low Lead-to-Customer Conversion",
        note: "حلل التحويل حسب مصدر العملاء والقطاع والمندوب ومرحلة البيع. افحص جودة Lead Qualification وسرعة الاستجابة وملاءمة العرض، ثم عالج المرحلة التي يحدث فيها أكبر تسرب.",
      },
      {
        id: "troubleshooting-8",
        title: "Sales Cycle Is Getting Longer",
        note: "حلل أسباب التأخير مثل تعدد أصحاب القرار أو ضعف التأهيل أو طول الموافقات أو غموض الخطوات التالية. اعمل مع الفريق على Mutual Action Plans وحدد نقاط التأخير المتكررة.",
      },
      {
        id: "troubleshooting-9",
        title: "Sales Representatives Focus on Activities Instead of Results",
        note: "لا تعتمد على عدد المكالمات والاجتماعات وحده. اربط النشاط بجودة الفرص ومعدلات التحويل والإيرادات، وراجع ما إذا كانت الأنشطة تقود فعلًا إلى تقدم في الصفقات.",
      },
      {
        id: "troubleshooting-10",
        title: "Sales Team Uses Inconsistent Selling Methods",
        note: "راجع أساليب التواصل والتأهيل والعروض والتفاوض بين الأفراد. أنشئ Sales Playbook موحدًا مع مساحة للتكيف حسب نوع العميل، ودرّب الفريق على تطبيقه.",
      },
      {
        id: "troubleshooting-11",
        title: "New Hires Take Too Long to Become Productive",
        note: "افحص برنامج Onboarding ومدى وضوح التدريب والمواد والأهداف المبكرة والدعم العملي. أنشئ مراحل تأهيل بمخرجات واضحة، مثل إتقان المنتج وتنفيذ Discovery وإدارة أول فرصة.",
      },
      {
        id: "troubleshooting-12",
        title: "Sales Training Does Not Improve Performance",
        note: "اربط التدريب بفجوة مهارة محددة، واستخدم Role-play ومراجعة المكالمات والتطبيق في الصفقات الفعلية. قس التغير في السلوك والنتائج بعد التدريب بدلًا من الاكتفاء بالحضور.",
      },
      {
        id: "troubleshooting-13",
        title: "Sales Coaching Sessions Are Ineffective",
        note: "اجعل الجلسات مبنية على بيانات ومواقف فعلية، وركز على مهارة أو سلوك محدد في كل مرة. اتفق مع الموظف على إجراء عملي وموعد لمراجعة التحسن.",
      },
      {
        id: "troubleshooting-14",
        title: "High Employee Turnover in the Sales Team",
        note: "راجع أسباب المغادرة من خلال مقابلات الخروج وملاحظات الفريق وتحليل الأهداف والحوافز والإدارة وعبء العمل. عالج الأسباب التنظيمية بدلًا من اعتبار المشكلة ضعف تحمل الموظفين فقط.",
      },
      {
        id: "troubleshooting-15",
        title: "Conflict Over Customer or Territory Ownership",
        note: "ارجع إلى قواعد توزيع الحسابات والفرص وسجل CRM، وحدد الملكية بناءً على سياسة معلنة. وثق القرار وعدّل آلية التوزيع لمنع تكرار النزاع.",
      },
      {
        id: "troubleshooting-16",
        title: "Sales Representatives Compete Unfairly",
        note: "راجع نظام الحوافز وتوزيع العملاء والفرص، وتأكد من أن قواعد احتساب العمولة واضحة. عالج السلوكيات التي تضر بتعاون الفريق مع الحفاظ على المساءلة الفردية.",
      },
      {
        id: "troubleshooting-17",
        title: "Excessive Discounting Reduces Profit Margins",
        note: "حلل الخصومات حسب المندوب والعميل والصفقة، وراجع أسباب طلبها وتأثيرها على الربحية. أنشئ Approval Matrix وحدودًا للصلاحيات، ودرّب الفريق على البيع بالقيمة.",
      },
      {
        id: "troubleshooting-18",
        title: "Customers Frequently Choose Competitors",
        note: "حلل أسباب خسارة الصفقات من خلال مقابلات العملاء وملاحظات المندوبين ومقارنة العروض. حدد هل المشكلة في السعر أو المنتج أو الخدمة أو طريقة البيع أو سرعة التنفيذ.",
      },
      {
        id: "troubleshooting-19",
        title: "Marketing Sends Low-Quality Leads",
        note: "راجع تعريف Lead المؤهل ومصادر العملاء ونسب التحويل بعد التسليم. اتفق مع التسويق على معايير مشتركة وآلية Feedback دورية وتحليل النتائج حسب كل حملة.",
      },
      {
        id: "troubleshooting-20",
        title: "Sales Team Does Not Update CRM",
        note: "حدد سبب ضعف الالتزام، سواء كان تعقيد النظام أو نقص التدريب أو غياب المتابعة. بسّط الحقول والإجراءات الضرورية، وحدد مسؤوليات تحديث البيانات ومراجعتها.",
      },
      {
        id: "troubleshooting-21",
        title: "CRM Reports Do Not Match Actual Sales Results",
        note: "راجع مصادر البيانات وتعريفات المؤشرات ومراحل الصفقات والتكرارات والتكاملات مع الأنظمة الأخرى. اتفق مع Sales Operations أو فريق البيانات على مصدر موحد للأرقام.",
      },
      {
        id: "troubleshooting-22",
        title: "Sales Territory Performance Is Uneven",
        note: "قارن المناطق من حيث حجم السوق وإمكانات العملاء والمنافسة وعدد الحسابات والموارد المتاحة. أعد توزيع التغطية أو الأهداف وفق الإمكانات الفعلية بدلًا من المقارنة المباشرة غير العادلة.",
      },
      {
        id: "troubleshooting-23",
        title: "Key Account Is at Risk of Leaving",
        note: "اجمع مؤشرات الاستخدام والرضا والشكاوى والتواصل، وحدد سبب الخطر. نسق مع Account Management أو Customer Success لوضع خطة احتفاظ ومتابعة تنفيذها.",
      },
      {
        id: "troubleshooting-24",
        title: "Sales Representatives Overpromise to Close Deals",
        note: "راجع الوعود المقدمة للعملاء وقارنها بقدرات المنتج والعقد وإمكانات التنفيذ. وضح حدود الصلاحيات، ونسق مع الفرق الفنية والتشغيلية قبل اعتماد أي التزام.",
      },
      {
        id: "troubleshooting-25",
        title: "Sales and Operations Disagree on Delivery Commitments",
        note: "راجع نطاق الصفقة والوعود التجارية والطاقة التشغيلية ومواعيد التنفيذ. نظم اجتماعًا لتحديد الالتزامات الممكنة، وأنشئ آلية تحقق قبل اعتماد الوعود في العروض.",
      },
      {
        id: "troubleshooting-26",
        title: "Sales Team Cannot Handle Complex Negotiations",
        note: "راجع المهارات والفجوات في إعداد الصفقات والتفاوض وإدارة أصحاب المصلحة. شارك في الصفقات المهمة كمدرب أو داعم، وطور Negotiation Framework يحدد حدود التنازلات.",
      },
      {
        id: "troubleshooting-27",
        title: "Customer Complaints Are Increasing",
        note: "صنف الشكاوى حسب السبب والمنتج والمندوب ومرحلة الرحلة، وابحث عن المشكلات المتكررة في التوقعات أو التسليم أو التواصل. نسق مع الأقسام المعنية لمعالجة الأسباب الجذرية.",
      },
      {
        id: "troubleshooting-28",
        title: "Team Is Overloaded with Low-Value Opportunities",
        note: "راجع الوقت المبذول في كل فرصة وقيمتها واحتمالية إغلاقها. حسّن معايير التأهيل، ووجه الموارد إلى الحسابات الأكثر ملاءمة، مع الحفاظ على آلية مناسبة للفرص الصغيرة.",
      },
      {
        id: "troubleshooting-29",
        title: "Sales Compensation Plan Creates Unwanted Behavior",
        note: "افحص ما إذا كانت الحوافز تشجع على خصومات زائدة أو صفقات غير مربحة أو تجاهل الاحتفاظ بالعملاء. أعد موازنة المؤشرات بين الإيرادات والربحية وجودة الحسابات والالتزام بالسياسات.",
      },
      {
        id: "troubleshooting-30",
        title: "Sales Department Growth Is Not Sustainable",
        note: "راجع تكلفة اكتساب العملاء وإنتاجية الفريق والربحية ودورة البيع ومعدلات الاحتفاظ والقدرة التشغيلية. ضع خطة نمو تربط التوسع في التوظيف والإنفاق بالنتائج الفعلية وقدرة الشركة على التنفيذ.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Sales Manager
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Team Sales Performance",
          url: "https://www.salesforce.com/resources/articles/sales-kpis/",
          note: "يبدأ اليوم بمراجعة نتائج الفريق مقارنة بالأهداف اليومية والأسبوعية والشهرية، ويتابع الإيرادات والصفقات المفتوحة ومؤشرات الأداء الأساسية.",
        },
        {
          id: "junior-day-2",
          title: "Review Sales Pipeline Updates",
          url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
          note: "يفحص تحديثات CRM ويتأكد من تسجيل الفرص ومراحلها وقيمتها والخطوة التالية وتاريخ الإغلاق المتوقع، ويراجع الصفقات التي لم تشهد تقدمًا.",
        },
        {
          id: "junior-day-3",
          title: "Conduct a Team Check-in",
          url: "https://www.atlassian.com/team-playbook/plays/standups",
          note: "يعقد اجتماعًا قصيرًا مع الفريق لمراجعة الأولويات والاجتماعات المهمة والعقبات والمهام المطلوبة خلال اليوم.",
        },
        {
          id: "junior-day-4",
          title: "Support Sales Representatives",
          url: "https://www.salesforce.com/resources/articles/sales-coaching/",
          note: "يساعد أفراد الفريق في التعامل مع اعتراضات العملاء وتجهيز العروض وتحديد الخطوات التالية للفرص التي تحتاج إلى دعم.",
        },
        {
          id: "junior-day-5",
          title: "Review Important Customer Opportunities",
          url: "https://www.salesforce.com/resources/articles/sales-qualification/",
          note: "يراجع بعض الصفقات المهمة مع المسؤولين عنها، ويتحقق من احتياجات العميل وصاحب القرار والمنافسين والمخاطر التي قد تؤخر الإغلاق.",
        },
        {
          id: "junior-day-6",
          title: "Monitor Sales Activities",
          url: "https://www.salesforce.com/resources/articles/sales-activity/",
          note: "يتابع أنشطة التواصل والاجتماعات والعروض والمتابعات، ويقارنها بمستوى النشاط المطلوب دون التركيز على العدد بمعزل عن جودة النتائج.",
        },
        {
          id: "junior-day-7",
          title: "Participate in Sales Coaching",
          url: "https://blog.hubspot.com/sales/sales-coaching",
          note: "يراجع مكالمة أو اجتماعًا بيعيًا مع أحد الموظفين، ويقدم ملاحظات عملية حول الاستماع وطرح الأسئلة وعرض القيمة والتعامل مع الاعتراضات.",
        },
        {
          id: "junior-day-8",
          title: "Coordinate with Marketing",
          url: "https://www.salesforce.com/resources/articles/sales-and-marketing-alignment/",
          note: "يتابع جودة العملاء المحتملين مع فريق التسويق، وينقل ملاحظات المندوبين حول مصادر العملاء ومدى توافقهم مع السوق المستهدف.",
        },
        {
          id: "junior-day-9",
          title: "Coordinate with Operations and Customer Success",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يتابع الصفقات المغلقة والعملاء الذين يحتاجون إلى تنسيق داخلي، ويتأكد من وضوح المعلومات والالتزامات التي تم تسليمها للفرق المعنية.",
        },
        {
          id: "junior-day-10",
          title: "Review Sales Proposals and Pricing",
          url: "https://www.salesforce.com/resources/articles/sales-pricing-strategy/",
          note: "يراجع عروض الأسعار والمقترحات التجارية التي يعدها الفريق، ويتأكد من توافقها مع سياسات التسعير ونطاق الخدمات وصلاحيات الموافقة.",
        },
        {
          id: "junior-day-11",
          title: "Track Team Targets and Gaps",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يقارن الأداء الفعلي بالأهداف، ويحدد الأفراد أو المناطق التي تحتاج إلى دعم، ويشارك في وضع إجراءات قصيرة لتحسين النتائج.",
        },
        {
          id: "junior-day-12",
          title: "Support Sales Onboarding",
          url: "https://www.salesforce.com/resources/articles/sales-onboarding/",
          note: "يتابع الموظفين الجدد أثناء التعرف على المنتج والـCRM وإجراءات البيع، ويجيب عن أسئلتهم ويراجع تقدمهم في برنامج التأهيل.",
        },
        {
          id: "junior-day-13",
          title: "Prepare Sales Reports",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يجمع بيانات الإيرادات والفرص ومعدلات التحويل وأنشطة الفريق، ويتأكد من دقتها قبل مشاركتها مع الإدارة.",
        },
        {
          id: "junior-day-14",
          title: "Plan the Next Sales Cycle",
          url: "https://www.atlassian.com/agile/project-management",
          note: "ينهي اليوم بمراجعة المهام غير المكتملة والصفقات التي تحتاج إلى تدخل، ويحدد أولويات الفريق والاجتماعات والمتابعات لليوم التالي.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Revenue Performance and Forecast",
          url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
          note: "يبدأ بمراجعة الإيرادات الفعلية مقارنة بالهدف والتوقعات، ويحلل الفجوات والمخاطر والصفقات المؤثرة على نتائج الشهر أو الربع.",
        },
        {
          id: "senior-day-2",
          title: "Set Strategic Sales Priorities",
          url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
          note: "يحدد أولويات الفريق وفق أهداف الشركة وفرص السوق وقيمة الحسابات واحتمالات الإغلاق، ويوجه الموارد نحو الفرص الأكثر تأثيرًا.",
        },
        {
          id: "senior-day-3",
          title: "Lead Strategic Pipeline Reviews",
          url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
          note: "يدير مراجعة تفصيلية للصفقات الكبيرة، ويتحقق من صحة مراحلها وأصحاب القرار والميزانية والمنافسين وخطة الإغلاق والعقبات.",
        },
        {
          id: "senior-day-4",
          title: "Review Individual and Team Performance",
          url: "https://www.salesforce.com/resources/articles/sales-performance-management/",
          note: "يحلل أداء كل مندوب والفريق ككل، ويربط النتائج بمؤشرات التحويل والأنشطة وجودة الفرص وإمكانات المناطق والحسابات.",
        },
        {
          id: "senior-day-5",
          title: "Conduct Executive Sales Coaching",
          url: "https://www.gong.io/blog/sales-coaching/",
          note: "يعقد جلسات Coaching متقدمة مع أصحاب الأداء المرتفع أو الموظفين الذين يواجهون تحديات، ويراجع صفقات فعلية ومهارات التأثير والتفاوض وإدارة الحسابات.",
        },
        {
          id: "senior-day-6",
          title: "Handle Critical Sales Escalations",
          url: "https://www.salesforce.com/resources/articles/sales-management/",
          note: "يتدخل في الصفقات المهددة بالخسارة أو الاعتراضات التجارية المعقدة، ويعمل مع المندوب والفرق المعنية للوصول إلى حل مناسب.",
        },
        {
          id: "senior-day-7",
          title: "Manage Key Customer Relationships",
          url: "https://www.gainsight.com/essential-guide/company-wide-customer-success/",
          note: "يشارك في اجتماعات الحسابات الاستراتيجية مع كبار العملاء، ويتابع مستوى العلاقة وفرص التوسع والمخاطر والالتزامات التجارية المهمة.",
        },
        {
          id: "senior-day-8",
          title: "Review Pricing and Discount Approvals",
          url: "https://www.corporatefinanceinstitute.com/resources/management/contribution-margin-overview/",
          note: "يراجع طلبات الخصم والاستثناءات التجارية، ويوازن بين فرصة إغلاق الصفقة والهامش والربحية وسياسات الشركة وصلاحيات الاعتماد.",
        },
        {
          id: "senior-day-9",
          title: "Coordinate with Marketing and Revenue Operations",
          url: "https://www.salesforce.com/resources/articles/sales-and-marketing-alignment/",
          note: "يجتمع مع فرق التسويق وRevenue Operations لمراجعة جودة الفرص ومصادر الإيرادات ودقة البيانات وكفاءة عمليات التسليم والمتابعة.",
        },
        {
          id: "senior-day-10",
          title: "Review Sales Capacity and Territory Coverage",
          url: "https://www.salesforce.com/resources/articles/sales-territory-management/",
          note: "يفحص توزيع الحسابات والمناطق وأعباء العمل وإنتاجية الأفراد، ويحدد الحاجة إلى إعادة توزيع الموارد أو زيادة التغطية البيعية.",
        },
        {
          id: "senior-day-11",
          title: "Interview and Evaluate Sales Candidates",
          url: "https://www.shrm.org/topics-tools/topics/talent-acquisition",
          note: "يشارك في مقابلات المرشحين ويقيّم الخبرة والمهارات والسلوك البيعي ومدى توافق المرشح مع احتياجات الفريق وثقافة الشركة.",
        },
        {
          id: "senior-day-12",
          title: "Review Sales Training and Development",
          url: "https://www.salesforce.com/resources/articles/sales-training/",
          note: "يتابع نتائج برامج التدريب والتأهيل، ويحدد المهارات التي تحتاج إلى تطوير بناءً على بيانات الأداء ومراجعات المكالمات والصفقات.",
        },
        {
          id: "senior-day-13",
          title: "Analyze Win-Loss and Market Trends",
          url: "https://www.salesforce.com/resources/articles/win-loss-analysis/",
          note: "يراجع أسباب الفوز والخسارة وتغيرات المنافسة واحتياجات العملاء، ويستخدم النتائج لتعديل رسائل البيع والأولويات والاستراتيجية.",
        },
        {
          id: "senior-day-14",
          title: "Review Sales Compensation and Incentives",
          url: "https://www.captivateiq.com/blog/sales-compensation",
          note: "يتابع أثر العمولات والحوافز على أداء الفريق وسلوك البيع والربحية، ويرفع توصيات لتطوير النظام بالتنسيق مع الإدارة والموارد البشرية.",
        },
        {
          id: "senior-day-15",
          title: "Present Sales Results to Leadership",
          url: "https://learn.microsoft.com/en-us/power-bi/",
          note: "يعرض نتائج المبيعات والتوقعات والمخاطر والفرص على الإدارة، ويوضح أسباب الانحرافات والقرارات والموارد المطلوبة لتحقيق الأهداف.",
        },
        {
          id: "senior-day-16",
          title: "Resolve Cross-Department Sales Issues",
          url: "https://www.atlassian.com/team-playbook/plays/roles-and-responsibilities",
          note: "يتعامل مع المشكلات التي تتطلب تنسيقًا بين المبيعات والمالية والمنتج والعمليات وخدمة العملاء، ويحدد المسؤوليات والقرارات المطلوبة.",
        },
        {
          id: "senior-day-17",
          title: "Approve Sales Processes and Team Priorities",
          url: "https://www.salesforce.com/resources/articles/sales-process/",
          note: "يراجع الالتزام بالعمليات والسياسات البيعية، ويعتمد الأولويات التشغيلية للفريق ويحدد التعديلات اللازمة لتحسين السرعة والجودة.",
        },
        {
          id: "senior-day-18",
          title: "Develop the Next Sales Growth Plan",
          url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
          note: "يختتم اليوم أو دورة العمل بمراجعة فرص النمو والتحديات والموارد، ويحدث خطة المبيعات وأهداف الفريق ومبادرات التطوير للفترة القادمة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Sales Intelligence & Research",
          description:
            "استخدام AI لفهم السوق والمنافسين والعملاء ومصادر الإيرادات، وتحويل المعلومات إلى رؤى تساعد Sales Manager في تحديد أولويات الفريق وفرص النمو.",
          days: [
            {
              id: "sales-manager-research-1",
              title: "Market & Industry Intelligence",
              url: "https://www.perplexity.ai/",
              note: "استخدمي AI لجمع معلومات عن السوق والقطاعات المستهدفة واتجاهات الطلب والتغيرات التنافسية. جهزي Market Intelligence Brief يوضح الفرص والتهديدات وتأثيرها المحتمل على أهداف المبيعات.",
            },
            {
              id: "sales-manager-research-2",
              title: "Competitor Sales Strategy Research",
              url: "https://chatgpt.com/",
              note: "حللي المنافسين من حيث المنتجات والتسعير والـ Positioning والـ Value Proposition وقنوات البيع. قارني نقاط القوة والضعف وتأثيرها على اعتراضات العملاء وأسباب خسارة الصفقات.",
            },
            {
              id: "sales-manager-research-3",
              title: "Customer Segment & Account Opportunity Research",
              url: "https://www.linkedin.com/sales/",
              note: "استخدمي AI لتحليل شرائح العملاء والحسابات الحالية والمحتملة، واكتشاف القطاعات التي تحقق أعلى قيمة أو معدلات تحويل أفضل. حددي الحسابات التي تستحق زيادة التغطية البيعية.",
            },
            {
              id: "sales-manager-research-4",
              title: "Sales Territory & Market Coverage Research",
              url: "https://www.salesforce.com/resources/articles/sales-territory-management/",
              note: "حللي توزيع المناطق والحسابات والقطاعات بين المندوبين. استخدمي AI لاكتشاف المناطق غير المغطاة والتداخل بين الحسابات وفرص إعادة توزيع الموارد، مع الاعتماد على بيانات السوق الفعلية.",
            },
            {
              id: "sales-manager-research-5",
              title: "Sales Compensation Benchmark Research",
              url: "https://www.captivateiq.com/blog/sales-compensation",
              note: "اجمعي معلومات عن نماذج العمولات والحوافز ومؤشرات الأداء المستخدمة في أدوار البيع المشابهة. قارني بين النماذج وتأثيرها المحتمل على سلوك الفريق والربحية، دون اعتماد أي تعديل قبل مراجعة Finance وHR.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Sales Management & Performance Analysis",
          description:
            "تحليل بيانات الفريق والصفقات والإيرادات والتوقعات ومؤشرات الأداء لاكتشاف الانحرافات والمخاطر واتخاذ قرارات إدارية مبنية على البيانات.",
          days: [
            {
              id: "sales-manager-analysis-1",
              title: "Sales KPI & Performance Analysis",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "حللي Revenue Attainment وWin Rate وConversion Rate وAverage Deal Size وSales Cycle وQuota Attainment. قارني الأداء الفعلي بالمستهدف وحددي المؤشرات التي تفسر الفجوة.",
            },
            {
              id: "sales-manager-analysis-2",
              title: "Sales Pipeline Health Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
              note: "استخدمي AI لتحليل عدد الفرص وقيمتها ومراحلها وأعمارها والخطوات التالية. اكتشفي Pipeline Gaps وStalled Deals وStage Bottlenecks والفرص التي لا تحتوي على خطة إغلاق واضحة.",
            },
            {
              id: "sales-manager-analysis-3",
              title: "Revenue Forecast & Scenario Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
              note: "حللي البيانات التاريخية والصفقات الحالية ومواعيد الإغلاق واحتمالات الفوز. أنشئي Best Case وBase Case وWorst Case Forecast، مع توضيح الافتراضات والعوامل التي قد تغير التوقعات.",
            },
            {
              id: "sales-manager-analysis-4",
              title: "Individual Sales Representative Performance",
              url: "https://www.salesforce.com/resources/articles/sales-performance-management/",
              note: "قارني أداء كل Sales Representative من حيث الإيرادات والتحويل وجودة الفرص ومتوسط دورة البيع والأنشطة. حددي هل المشكلة في Prospecting أم Qualification أم Negotiation أم Closing.",
            },
            {
              id: "sales-manager-analysis-5",
              title: "Win-Loss & Deal Conversion Analysis",
              url: "https://www.salesforce.com/resources/articles/win-loss-analysis/",
              note: "حللي الصفقات الرابحة والخاسرة حسب القطاع والمنتج والمندوب والمنافس وسبب القرار. استخرجي الأنماط المتكررة التي تؤثر على Win Rate واقترحي تغييرات قابلة للاختبار.",
            },
            {
              id: "sales-manager-analysis-6",
              title: "Sales Activity Effectiveness Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-activity/",
              note: "قارني عدد المكالمات والاجتماعات والرسائل والعروض بنتائجها الفعلية. اكتشفي الأنشطة التي تنتج Qualified Opportunities وصفقات مغلقة، وتجنبي تقييم الفريق بعدد الأنشطة فقط.",
            },
            {
              id: "sales-manager-analysis-7",
              title: "Deal Risk & Pipeline Leakage Detection",
              url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
              note: "استخدمي AI لاكتشاف الصفقات التي تتكرر فيها تأجيلات الإغلاق أو يقل فيها تفاعل أصحاب القرار أو تظل في مرحلة واحدة لفترة طويلة. صنفي المخاطر حسب Impact وUrgency وحددي التدخل المطلوب.",
            },
            {
              id: "sales-manager-analysis-8",
              title: "Sales Capacity & Quota Attainment Analysis",
              url: "https://www.salesforce.com/resources/articles/sales-territory-management/",
              note: "حللي الطاقة البيعية للفريق مقارنة بالأهداف وعدد الحسابات والفرص المتاحة ومعدل إنتاجية كل مندوب. حددي ما إذا كانت الأهداف واقعية بالنسبة إلى الموارد والفرص المتاحة.",
            },
            {
              id: "sales-manager-analysis-9",
              title: "Discount & Deal Profitability Analysis",
              url: "https://www.corporatefinanceinstitute.com/resources/management/contribution-margin-overview/",
              note: "حللي الخصومات ومتوسط قيمة الصفقة والـ Contribution Margin وتأثير شروط التعاقد على الربحية. قارني بين Revenue Growth وProfitability حتى لا يتحقق الهدف البيعي على حساب الهامش.",
            },
            {
              id: "sales-manager-analysis-10",
              title: "Sales Coaching Needs Analysis",
              url: "https://www.gong.io/blog/sales-coaching/",
              note: "استخدمي بيانات المكالمات والاجتماعات والصفقات لتحديد المهارات التي يحتاج كل مندوب إلى تطويرها. اربطي نتائج الأداء بسلوكيات قابلة للملاحظة مثل Discovery Questions وObjection Handling وNegotiation.",
            },
            {
              id: "sales-manager-analysis-11",
              title: "Sales Compensation & Incentive Analysis",
              url: "https://www.captivateiq.com/blog/sales-compensation",
              note: "حللي العلاقة بين العمولات والحوافز وتحقيق الأهداف والربحية وسلوك البيع. اكتشفي ما إذا كان نظام الحوافز يشجع على صفقات ذات قيمة حقيقية أم يدفع إلى خصومات أو سلوكيات قصيرة المدى.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Sales Management Reporting & Planning",
          description:
            "إنتاج التقارير والخطط والاجتماعات والوثائق الإدارية التي يحتاجها Sales Manager لإدارة الفريق والتواصل مع الإدارة والأقسام الأخرى.",
          days: [
            {
              id: "sales-manager-production-1",
              title: "Executive Sales Performance Report",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "استخدمي AI لتحويل بيانات المبيعات إلى تقرير تنفيذي يشمل Revenue vs Target وPipeline Coverage وWin Rate وForecast وKey Risks وRecommended Actions. يجب أن تتطابق الأرقام مع مصدر البيانات.",
            },
            {
              id: "sales-manager-production-2",
              title: "Weekly Sales Pipeline Review Report",
              url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
              note: "جهزي تقريرًا أسبوعيًا يعرض الصفقات المهمة والتغيرات في مراحل البيع والصفقات المتوقفة والفرص الجديدة والصفقات المتوقع إغلاقها. أضيفي Owner وNext Step وExpected Close Date لكل فرصة.",
            },
            {
              id: "sales-manager-production-3",
              title: "Sales Forecast Presentation",
              url: "https://www.microsoft.com/en-us/microsoft-365/powerpoint",
              note: "استخدمي AI لإعداد عرض يوضح التوقعات الشهرية والربع سنوية والسيناريوهات والفجوة عن الهدف والمخاطر. اربطي كل توقع بالصفقات والافتراضات التي تدعمه.",
            },
            {
              id: "sales-manager-production-4",
              title: "Individual Performance Review",
              url: "https://chatgpt.com/",
              note: "جهزي تقريرًا لكل مندوب يتضمن النتائج ومؤشرات الأداء ونقاط القوة ومجالات التحسين والـ Coaching Actions. افصلي بين النتائج الرقمية والتقييم السلوكي، ولا تستنتجي أداء الموظف من مؤشرات ناقصة.",
            },
            {
              id: "sales-manager-production-5",
              title: "Sales Coaching & Development Plan",
              url: "https://www.gong.io/blog/sales-coaching/",
              note: "استخدمي AI لإنشاء خطة تطوير فردية تشمل المهارة المستهدفة ومستوى الأداء الحالي والتمارين المطلوبة والموارد وموعد المراجعة ومقياس النجاح.",
            },
            {
              id: "sales-manager-production-6",
              title: "Sales Team Meeting Agenda & Action Log",
              url: "https://www.atlassian.com/team-playbook/plays/standups",
              note: "جهزي أجندة اجتماعات الفريق بناءً على النتائج والصفقات والمخاطر. بعد الاجتماع، حوّلي القرارات إلى Action Items محددة بمسؤول وموعد نهائي ونتيجة متوقعة.",
            },
            {
              id: "sales-manager-production-7",
              title: "Sales Territory & Quota Plan",
              url: "https://www.salesforce.com/resources/articles/sales-territory-management/",
              note: "استخدمي AI لإعداد مسودة خطة توزيع الحسابات والمناطق والأهداف والحصص البيعية. راجعي توازن الفرص والقدرات والموارد قبل اعتماد التوزيع.",
            },
            {
              id: "sales-manager-production-8",
              title: "Sales Hiring Scorecard & Interview Plan",
              url: "https://www.shrm.org/topics-tools/topics/talent-acquisition",
              note: "جهزي Interview Questions وCompetency Scorecard لتقييم المرشحين في Prospecting وDiscovery وNegotiation وClosing وCRM Discipline. استخدمي معايير موحدة وموضوعية لجميع المرشحين.",
            },
            {
              id: "sales-manager-production-9",
              title: "Sales Playbook & Process Documentation",
              url: "https://www.salesforce.com/resources/articles/sales-process/",
              note: "استخدمي AI لتوثيق Sales Stages وQualification Criteria وExit Criteria وFollow-up Rules وApproval Processes وHandover Requirements. راجعي الإجراءات مع أصحاب العمليات قبل نشرها.",
            },
            {
              id: "sales-manager-production-10",
              title: "Sales Growth & Improvement Plan",
              url: "https://www.mckinsey.com/capabilities/growth-marketing-and-sales/our-insights",
              note: "حوّلي نتائج الأداء وتحليل السوق والـ Win-Loss إلى خطة تحسين تشمل أهدافًا ومبادرات ومسؤوليات وموارد وKPIs ومواعيد تنفيذ ومراجعة.",
            },
          ],
        },

        automation: {
          title: "AI Workflow Automation for Sales Managers",
          description:
            "أتمتة متابعة أداء الفريق والصفقات والتقارير والاجتماعات والتدريب، لتقليل الأعمال التشغيلية المتكررة وتوفير وقت أكبر للقيادة واتخاذ القرارات.",
          days: [
            {
              id: "sales-manager-automation-1",
              title: "Automated Daily Sales Performance Summary",
              url: "https://n8n.io/",
              note: "أنشئي Workflow يسحب بيانات المبيعات اليومية من CRM، ويحسب النتائج مقابل الأهداف، ثم يجهز ملخصًا يعرض الإيرادات والصفقات الجديدة والصفقات المغلقة والمخاطر والمهام المتأخرة.",
            },
            {
              id: "sales-manager-automation-2",
              title: "Pipeline Stagnation Alerts",
              url: "https://n8n.io/",
              note: "اربطي بيانات CRM بقواعد تحدد الفرص التي لم تتحرك لفترة تتجاوز الحد المعتمد أو لا تحتوي على Next Step. أرسلي تنبيهات للمدير والمندوب المسؤول مع ملخص لحالة الصفقة.",
            },
            {
              id: "sales-manager-automation-3",
              title: "Forecast Update & Variance Reporting",
              url: "https://n8n.io/",
              note: "أنشئي Workflow يحدث تقارير التوقعات عند تغير قيمة الصفقة أو مرحلتها أو تاريخ إغلاقها. قارني التوقع السابق بالجديد وسجلي أسباب التغير حتى يمكن مراجعة دقة Forecast.",
            },
            {
              id: "sales-manager-automation-4",
              title: "Automated Sales Meeting Preparation",
              url: "https://fireflies.ai/",
              note: "استخدمي أدوات تلخيص الاجتماعات لجمع Action Items والقرارات والمخاطر من الاجتماعات السابقة. جهزي أجندة الاجتماع التالي مع حالة كل مهمة، بعد مراجعة الملخصات.",
            },
            {
              id: "sales-manager-automation-5",
              title: "Sales Coaching Trigger Workflow",
              url: "https://n8n.io/",
              note: "أنشئي Workflow يكتشف مؤشرات تستدعي Coaching مثل انخفاض Conversion Rate أو تكرار خسارة فرص في مرحلة معينة أو ضعف Qualification. يجهز قائمة مراجعة للمدير ولا يصدر حكمًا آليًا على الموظف.",
            },
            {
              id: "sales-manager-automation-6",
              title: "Lead Quality Feedback Loop",
              url: "https://n8n.io/",
              note: "اربطي نتائج العملاء المحتملين في CRM بمصدر Lead Generation، ثم جهزي تقريرًا لفريق Marketing يوضح Qualified Rate وConversion Rate وأسباب رفض العملاء حسب المصدر والحملة.",
            },
            {
              id: "sales-manager-automation-7",
              title: "Sales Proposal & Discount Approval Workflow",
              url: "https://n8n.io/",
              note: "أنشئي مسارًا لمراجعة عروض الأسعار والخصومات، يتحقق من اكتمال البيانات وحدود الصلاحيات ويرسل طلبات الموافقة للمسؤول المناسب. لا يتم اعتماد الخصم أو إرسال العرض تلقائيًا دون الصلاحية المطلوبة.",
            },
            {
              id: "sales-manager-automation-8",
              title: "Sales Onboarding Progress Tracking",
              url: "https://n8n.io/",
              note: "اربطي خطة تأهيل الموظفين الجدد بالمهام والتدريبات والاختبارات والاجتماعات. أرسلي تنبيهات عند تأخر مرحلة من مراحل Onboarding وجهزي تقريرًا يوضح مستوى التقدم.",
            },
            {
              id: "sales-manager-automation-9",
              title: "Win-Loss Analysis Workflow",
              url: "https://n8n.io/",
              note: "اجمعي بيانات الصفقات المغلقة أو المفقودة وأسباب القرار وملاحظات المندوبين، ثم استخدمي AI لتصنيف الأنماط المتكررة وتجهيز تقرير دوري عن أسباب الفوز والخسارة.",
            },
            {
              id: "sales-manager-automation-10",
              title: "Executive Reporting Distribution",
              url: "https://n8n.io/",
              note: "أنشئي Workflow يجهز تقارير المبيعات الدورية من مصدر بيانات موحد ويرسل النسخة المناسبة لكل مستوى إداري. راعي صلاحيات الوصول وخصوصية بيانات الموظفين والعملاء.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building for Sales Management",
          description:
            "بناء أدوات داخلية تساعد Sales Manager في متابعة الفريق والـ Pipeline والتوقعات والتدريب والتخطيط واتخاذ القرارات.",
          days: [
            {
              id: "sales-manager-app-1",
              title: "Sales Management Command Center",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا مركزيًا يعرض Revenue vs Target وPipeline Value وWin Rate وForecast وTeam Performance وAt-Risk Deals. اجعلي البيانات مرتبطة بمصدر CRM موثوق مع تحديد تاريخ آخر تحديث.",
            },
            {
              id: "sales-manager-app-2",
              title: "Sales Pipeline Health Analyzer",
              url: "https://bolt.new/",
              note: "ابني أداة لتحليل مراحل الصفقات وأعمارها وقيمتها والخطوات التالية، وتحديد Stalled Deals وPipeline Leakage وMissing Information. أضيفي إمكانية تصفية النتائج حسب المندوب والقطاع والفترة.",
            },
            {
              id: "sales-manager-app-3",
              title: "Revenue Forecast Simulator",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا يسمح بتغيير افتراضات الإغلاق وقيم الصفقات وتوقيتاتها، ويحسب Best Case وBase Case وWorst Case. اعرضي تأثير كل سيناريو على الإيرادات مقارنة بالهدف.",
            },
            {
              id: "sales-manager-app-4",
              title: "Sales Representative Performance Dashboard",
              url: "https://retool.com/",
              note: "ابني Dashboard يقارن أداء المندوبين من حيث Quota Attainment وWin Rate وAverage Deal Size وSales Cycle وPipeline Generation. أضيفي مقارنة بالفترات السابقة والأهداف المحددة.",
            },
            {
              id: "sales-manager-app-5",
              title: "Sales Coaching & Development Tracker",
              url: "https://lovable.dev/",
              note: "ابني تطبيقًا لتسجيل جلسات Coaching والمهارات المستهدفة وملاحظات المدير وخطط التحسين والنتائج. تابعي تطور كل مندوب عبر الزمن بدل الاكتفاء بتقييم واحد.",
            },
            {
              id: "sales-manager-app-6",
              title: "Sales Territory & Quota Planner",
              url: "https://bolt.new/",
              note: "ابني أداة لتوزيع الحسابات والمناطق والأهداف والحصص البيعية. اعرضي قيمة الفرص المتاحة وحجم السوق وعبء العمل لكل مندوب لمساعدة المدير على مراجعة عدالة التوزيع.",
            },
            {
              id: "sales-manager-app-7",
              title: "Discount & Deal Approval Calculator",
              url: "https://lovable.dev/",
              note: "ابني أداة تدخل فيها قيمة الصفقة والتكلفة والخصم والهامش وشروط الدفع، وتحسب تأثير التغييرات على الربحية وتوضح مستوى الموافقة المطلوب حسب سياسة الشركة.",
            },
            {
              id: "sales-manager-app-8",
              title: "Sales Hiring & Onboarding Tracker",
              url: "https://retool.com/",
              note: "ابني أداة لإدارة مراحل التوظيف والتقييم والتدريب والتأهيل، تعرض Candidate Scorecards وOnboarding Milestones وTraining Completion وReadiness Assessment.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Sales Manager Assistant",
          description:
            "مساعد إداري ذكي يعمل مع Sales Manager على تحليل أداء الفريق ومراجعة الصفقات والتوقعات وتجهيز التقارير وخطط التدريب، مع تقديم توصيات قابلة للمراجعة.",
          days: [
            {
              id: "sales-manager-agent-single-1",
              title: "Daily Sales Management Briefing",
              url: "https://platform.openai.com/docs/",
              note: "يحلل بيانات الفريق والصفقات والمهام اليومية، ويجهز ملخصًا يعرض النتائج مقابل الهدف والفرص المهمة والمخاطر والقرارات التي تحتاج إلى تدخل المدير.",
            },
            {
              id: "sales-manager-agent-single-2",
              title: "Pipeline & Deal Review Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يراجع سجل الفرص في CRM ويحدد الصفقات المتوقفة والبيانات الناقصة والـ Next Steps غير الواضحة. يجهز Deal Review Brief لكل صفقة مهمة.",
            },
            {
              id: "sales-manager-agent-single-3",
              title: "Revenue Forecasting Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يحلل بيانات المبيعات التاريخية والفرص المفتوحة وتوقعات المندوبين، ويجهز سيناريوهات الإيرادات والفجوة عن الهدف مع توضيح الافتراضات وعدم اليقين.",
            },
            {
              id: "sales-manager-agent-single-4",
              title: "Team Performance Analyst",
              url: "https://platform.openai.com/docs/",
              note: "يقارن مؤشرات أداء الفريق والأفراد، ويكشف التغيرات والانحرافات ويقترح مجالات للتحسين. يراعي اختلاف المناطق والحسابات وحجم الفرص قبل المقارنة.",
            },
            {
              id: "sales-manager-agent-single-5",
              title: "Sales Coaching Advisor",
              url: "https://platform.openai.com/docs/",
              note: "يحلل بيانات الأداء وملاحظات المكالمات التي يسمح النظام باستخدامها، ويقترح Coaching Plan لكل مندوب يتضمن المهارة المستهدفة والتمرين ومقياس التحسن.",
            },
            {
              id: "sales-manager-agent-single-6",
              title: "Sales Strategy & Decision Assistant",
              url: "https://platform.openai.com/docs/",
              note: "يساعد في تقييم بدائل القرارات المتعلقة بالأولويات والموارد والتسعير والتغطية البيعية. يعرض Expected Impact وRisks وTrade-offs والبيانات الناقصة قبل اتخاذ القرار.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Sales Management System",
          description:
            "منظومة من AI Agents متخصصة تعمل كفريق تحليلي وتشغيلي لدعم Sales Manager. يتعاون الوكلاء في مراقبة الأداء والـ Pipeline والتوقعات والربحية وتطوير الفريق، بينما يحتفظ المدير بالقرارات الإدارية النهائية.",
          agents: {
            performanceAgent: {
              title: "Sales Performance Intelligence Agent",
              description:
                "يراقب مؤشرات أداء الفريق والأفراد ويحدد الفجوات والانحرافات والاتجاهات.",
              days: [
                {
                  id: "sales-manager-agent-performance-1",
                  title: "Analyze Team Sales KPIs",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يحلل Revenue Attainment وWin Rate وConversion Rate وAverage Deal Size وSales Cycle وQuota Attainment، ويجهز Performance Summary يوضح نقاط القوة ومجالات التحسين.",
                },
              ],
            },

            pipelineAgent: {
              title: "Pipeline Intelligence Agent",
              description:
                "يراقب صحة الـ Sales Pipeline ويحدد الصفقات المتوقفة والفرص غير المؤهلة والمخاطر.",
              days: [
                {
                  id: "sales-manager-agent-pipeline-1",
                  title: "Detect Pipeline Risks & Bottlenecks",
                  url: "https://www.salesforce.com/resources/articles/sales-pipeline/",
                  note: "يفحص مراحل الفرص وأعمارها وقيمتها وآخر نشاط والـ Next Step، ويحدد Stalled Deals وStage Bottlenecks وPipeline Coverage Gaps.",
                },
              ],
            },

            forecastingAgent: {
              title: "Revenue Forecasting Agent",
              description:
                "يحلل البيانات التاريخية والصفقات الحالية لإعداد توقعات الإيرادات وسيناريوهات الأداء.",
              days: [
                {
                  id: "sales-manager-agent-forecast-1",
                  title: "Generate Revenue Forecast Scenarios",
                  url: "https://www.salesforce.com/resources/articles/sales-forecasting/",
                  note: "ينشئ Best Case وBase Case وWorst Case بناءً على البيانات المتاحة، ويقارن التوقعات بالهدف ويحدد الصفقات التي تؤثر على احتمالية تحقيق الإيرادات.",
                },
              ],
            },

            dealReviewAgent: {
              title: "Strategic Deal Review Agent",
              description:
                "يراجع الصفقات ذات القيمة المرتفعة أو المخاطر الكبيرة ويجهز المدير لاجتماعات Deal Review.",
              days: [
                {
                  id: "sales-manager-agent-deal-1",
                  title: "Prepare Strategic Deal Review Briefs",
                  url: "https://www.salesforce.com/resources/articles/sales-qualification/",
                  note: "يجمع بيانات العميل وأصحاب القرار والميزانية والمنافسين والاعتراضات والخطوات المتبقية، ويحدد نقاط الضعف والأسئلة التي يجب أن يناقشها المدير مع المندوب.",
                },
              ],
            },

            coachingAgent: {
              title: "Sales Coaching Intelligence Agent",
              description:
                "يحدد احتياجات التدريب والتطوير لكل مندوب بناءً على بيانات الأداء وسلوكيات البيع.",
              days: [
                {
                  id: "sales-manager-agent-coaching-1",
                  title: "Build Individual Coaching Plans",
                  url: "https://www.gong.io/blog/sales-coaching/",
                  note: "يربط نتائج المندوب بمهارات البيع التي تحتاج إلى تحسين، ويجهز خطة تدريب تحتوي على Skill Gap وPractice Exercise وCoaching Session وSuccess Metric.",
                },
              ],
            },

            hiringAgent: {
              title: "Sales Talent & Hiring Agent",
              description:
                "يساعد في إعداد معايير التوظيف وتحليل متطلبات الوظائف وتنظيم تقييم المرشحين.",
              days: [
                {
                  id: "sales-manager-agent-hiring-1",
                  title: "Prepare Sales Hiring Evaluation",
                  url: "https://www.shrm.org/topics-tools/topics/talent-acquisition",
                  note: "ينظم نتائج المقابلات والاختبارات العملية وفق Competency Scorecard موحد، ويقارن الأدلة المرتبطة بالمهارات المطلوبة. لا يتخذ قرار قبول أو رفض المرشح بشكل مستقل.",
                },
              ],
            },

            territoryAgent: {
              title: "Territory & Capacity Planning Agent",
              description:
                "يحلل توزيع الحسابات والمناطق والموارد والطاقة البيعية للفريق.",
              days: [
                {
                  id: "sales-manager-agent-territory-1",
                  title: "Optimize Sales Territory Coverage",
                  url: "https://www.salesforce.com/resources/articles/sales-territory-management/",
                  note: "يحلل توزيع الحسابات والفرص وحجم السوق وعبء العمل، ويقترح سيناريوهات لإعادة توزيع المناطق أو الحسابات بما يحقق تغطية أكثر توازنًا.",
                },
              ],
            },

            profitabilityAgent: {
              title: "Deal Profitability & Pricing Agent",
              description:
                "يحلل الخصومات وهوامش الربح وتأثير القرارات التجارية على نتائج المبيعات.",
              days: [
                {
                  id: "sales-manager-agent-profitability-1",
                  title: "Evaluate Deal Margin & Discount Impact",
                  url: "https://www.corporatefinanceinstitute.com/resources/management/contribution-margin-overview/",
                  note: "يحسب تأثير الخصم والتكلفة وشروط الصفقة على Contribution Margin وDeal Profitability، ويجهز توصيات للمراجعة وفق حدود الشركة المعتمدة.",
                },
              ],
            },

            marketingAlignmentAgent: {
              title: "Sales & Marketing Alignment Agent",
              description:
                "يربط أداء العملاء المحتملين بنتائج المبيعات لتقييم جودة مصادر الفرص وفعالية التعاون مع التسويق.",
              days: [
                {
                  id: "sales-manager-agent-marketing-1",
                  title: "Analyze Lead Source Quality",
                  url: "https://www.salesforce.com/resources/articles/sales-and-marketing-alignment/",
                  note: "يقارن مصادر العملاء المحتملين من حيث Qualified Rate وOpportunity Conversion وRevenue Contribution، ويحدد المصادر التي تحتاج إلى تحسين أو إعادة تخصيص الميزانية.",
                },
              ],
            },

            winLossAgent: {
              title: "Win-Loss Intelligence Agent",
              description:
                "يحلل الصفقات الرابحة والخاسرة لاستخراج أسباب الفوز والخسارة والتغيرات التنافسية.",
              days: [
                {
                  id: "sales-manager-agent-winloss-1",
                  title: "Identify Win-Loss Patterns",
                  url: "https://www.salesforce.com/resources/articles/win-loss-analysis/",
                  note: "يجمع أسباب الفوز والخسارة والاعتراضات والمنافسين والأسعار والمنتجات، ويكشف الأنماط المتكررة التي تؤثر على نجاح الفريق.",
                },
              ],
            },

            compensationAgent: {
              title: "Sales Compensation Intelligence Agent",
              description:
                "يحلل أثر العمولات والحوافز على تحقيق الأهداف والربحية وسلوك الفريق.",
              days: [
                {
                  id: "sales-manager-agent-compensation-1",
                  title: "Evaluate Incentive Plan Effectiveness",
                  url: "https://www.captivateiq.com/blog/sales-compensation",
                  note: "يراجع العلاقة بين الحوافز وQuota Attainment وRevenue وProfitability، ويحدد احتمالات وجود Incentive Misalignment أو سلوكيات غير مرغوبة تحتاج إلى مراجعة.",
                },
              ],
            },

            reportingAgent: {
              title: "Executive Sales Reporting Agent",
              description:
                "يجمع مخرجات التحليل ويحولها إلى تقارير إدارية واضحة للإدارة العليا.",
              days: [
                {
                  id: "sales-manager-agent-reporting-1",
                  title: "Generate Executive Sales Reports",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجمع نتائج الأداء والـ Pipeline والتوقعات والمخاطر والربحية، ويجهز Executive Summary يوضح النتائج والانحرافات والقرارات المطلوبة.",
                },
              ],
            },

            orchestrationAgent: {
              title: "Sales Management Orchestrator",
              description:
                "ينسق بين الوكلاء المتخصصين ويربط التحليلات والتوصيات بسياق أهداف الفريق وأولويات الإدارة.",
              days: [
                {
                  id: "sales-manager-agent-orchestrator-1",
                  title: "Coordinate Sales Management Intelligence",
                  url: "https://docs.n8n.io/",
                  note: "يبدأ بقراءة بيانات الأداء والـ CRM، ثم يوزع مهام التحليل على Performance وPipeline وForecasting وCoaching وProfitability Agents. يجمع النتائج في Management Brief، ويعرض التوصيات والبيانات الناقصة والقرارات التي تحتاج إلى موافقة المدير.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Sales Manager
     * ----------------------------------------------------- */

    skills: [
      "Sales Leadership",
      "Sales Team Management",
      "Sales Strategy Development",
      "Sales Planning",
      "Annual Sales Planning",
      "Quarterly Sales Planning",
      "Revenue Growth Strategy",
      "Sales Target Setting",
      "Quota Management",
      "Sales Forecasting",
      "Revenue Forecasting",
      "Sales Operations",
      "Sales Process Management",
      "Sales Pipeline Management",
      "Pipeline Coverage Analysis",
      "Sales Funnel Optimization",
      "Sales Performance Management",
      "Sales KPI Development",
      "Performance Monitoring",
      "Revenue Attainment Analysis",
      "Win Rate Analysis",
      "Conversion Rate Analysis",
      "Average Deal Size Analysis",
      "Sales Cycle Analysis",
      "Sales Productivity Management",
      "Sales Capacity Planning",
      "Territory Management",
      "Territory Planning",
      "Account Segmentation",
      "Strategic Account Management",
      "Key Account Management",
      "Enterprise Sales Management",
      "B2B Sales Management",
      "B2C Sales Management",
      "Inside Sales Management",
      "Field Sales Management",
      "Direct Sales Management",
      "Lead Generation Strategy",
      "Lead Qualification Management",
      "Ideal Customer Profile Development",
      "Target Market Analysis",
      "Competitor Analysis",
      "Market Opportunity Assessment",
      "Sales Coaching",
      "Sales Mentoring",
      "Sales Training",
      "Employee Onboarding",
      "Performance Evaluation",
      "Performance Improvement Planning",
      "Sales Recruitment",
      "Interviewing and Hiring",
      "Talent Development",
      "Team Motivation",
      "Conflict Resolution",
      "Team Communication",
      "Delegation",
      "Decision Making",
      "Change Management",
      "Sales Playbook Development",
      "Sales Process Standardization",
      "Consultative Selling",
      "Solution Selling",
      "Value-Based Selling",
      "Complex Deal Management",
      "Strategic Negotiation",
      "Pricing Strategy",
      "Discount Management",
      "Commercial Approval Management",
      "Deal Review",
      "Win-Loss Analysis",
      "Objection Handling Strategy",
      "Customer Retention Strategy",
      "Customer Relationship Management",
      "Upselling Strategy",
      "Cross-Selling Strategy",
      "Customer Escalation Management",
      "Sales and Marketing Alignment",
      "Revenue Operations Collaboration",
      "Cross-Functional Leadership",
      "Stakeholder Management",
      "Executive Communication",
      "Business Acumen",
      "Financial Acumen",
      "Budget Management",
      "Profitability Analysis",
      "Revenue Reporting",
      "Data-Driven Decision Making",
      "Business Intelligence",
      "Analytical Thinking",
      "Problem Solving",
      "Strategic Thinking",
      "Critical Thinking",
      "Time Management",
      "Prioritization",
      "Accountability",
      "Adaptability",
      "Microsoft Excel",
      "Power BI",
      "Tableau",
      "Salesforce Sales Cloud",
      "HubSpot Sales Hub",
      "Microsoft Dynamics 365",
      "Pipedrive",
      "Zoho CRM",
      "Gong",
      "Clari",
      "Outreach",
      "Salesloft",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Sales Manager باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "المبيعات والأعمال / إدارة المبيعات",
      level: "المستوى المهني",
      title: "Sales Manager",
      arabicTitle: "مدير مبيعات",
      intro:
        "مسؤول عن قيادة وإدارة فريق المبيعات وتحقيق أهداف الإيرادات والنمو، من خلال وضع الاستراتيجيات والخطط البيعية، وتوزيع الأهداف والموارد، ومتابعة الأداء والتوقعات، وتطوير مهارات الفريق وتحسين عمليات البيع.",
      overview: "نظرة عامة",
      visual: "مصادر مرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في الدور",
      roleSummary: "عن التخصص",
      roleSummaryText:
        "يقود Sales Manager إدارة المبيعات لتحقيق أهداف الشركة التجارية، بداية من إعداد خطط المبيعات وتحديد الأهداف والـKPIs، مرورًا بإدارة فريق المبيعات وتوزيع الحسابات والمناطق، وصولًا إلى متابعة الـSales Pipeline والتوقعات والإيرادات. يشمل دوره توظيف وتدريب وتوجيه الموظفين، ومراجعة أدائهم، وتحسين أساليب البيع، وإدارة الصفقات المهمة والتنسيق مع التسويق والعمليات والمالية والإدارة العليا. تختلف طبيعة المسؤولية حسب حجم الشركة؛ فقد يدير فريقًا صغيرًا أو عدة فرق ومناطق أو قطاعًا بيعيًا كاملًا.",
      focus: "محاور العمل الأساسية",
      focusItems: [
        "وضع استراتيجية المبيعات والخطط السنوية والربع سنوية.",
        "تحديد أهداف الإيرادات والـSales Quotas وتوزيعها على الفريق.",
        "قيادة فريق المبيعات وتوزيع الحسابات والمناطق والمسؤوليات.",
        "متابعة Sales Pipeline وتحليل الفرص والتوقعات البيعية.",
        "قياس أداء الفريق باستخدام KPIs ومؤشرات الإيرادات والتحويل.",
        "تدريب وتوجيه الموظفين وتطوير مهارات البيع والتفاوض والإغلاق.",
        "إدارة التوظيف والتأهيل وتقييم الأداء وخطط تحسين النتائج.",
        "تحليل المنافسين والسوق وفرص النمو وتطوير الحسابات الرئيسية.",
        "التنسيق مع التسويق والعمليات والمالية وCustomer Success.",
        "تحسين عمليات البيع والربحية وجودة تجربة العملاء.",
      ],
      organize: "طبيعة المسؤولية",
      organizeText:
        "Sales Manager مسؤول عن نتائج فريق المبيعات ككل، وليس فقط عن تنفيذ الصفقات الفردية. يضع الأهداف والخطط، ويوزع المسؤوليات، ويتابع الأداء، ويدرب الموظفين، ويتخذ قرارات تشغيلية لتحسين الإيرادات والإنتاجية. يختلف عن Sales Executive الذي يركز على إدارة فرصه وصفقاته وحساباته البيعية، وعن Sales Director الذي يشرف عادةً على نطاق أوسع من الاستراتيجية والميزانيات وعدة فرق أو إدارات مبيعات. وقد تختلف المسميات والصلاحيات من شركة لأخرى حسب حجم المؤسسة وهيكلها.",
      sourceTitle: "مصادر التعلم والمجتمعات",
      sourceHelp:
        "قنوات ومجتمعات لتطوير مهارات قيادة فرق المبيعات والتخطيط وإدارة الأداء والتوقعات والإيرادات.",
      emptySource: "لا توجد مصادر مضافة في هذا القسم حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",
      dayTitle: "يوم عمل Sales Manager",
      dayIntro:
        "يتوزع يوم مدير المبيعات بين مراجعة النتائج والتوقعات، وقيادة اجتماعات الفريق، ومتابعة الصفقات المهمة، وتوجيه الموظفين، والتنسيق مع الإدارات الأخرى، واتخاذ قرارات تساعد على تحقيق أهداف الإيرادات.",
      junior: "مستوى Junior",
      senior: "مستوى Senior",
      noDaysJunior: "لا توجد مهام يومية مضافة لمستوى Junior حاليًا.",
      noDaysSenior: "لا توجد مهام يومية مضافة لمستوى Senior حاليًا.",
      dayNumber: "المهمة",
      profileNote:
        "يعرض الملف المهارات والمصادر والأدوات والتطبيقات العملية المرتبطة بإدارة وقيادة فرق المبيعات.",
      tabList: "أقسام ملف التخصص",
      savingNote: "يتم تنظيم بيانات التخصص داخل مكتبة الأدوار.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Sales & Business / Sales Management",
      level: "Professional Level",
      title: "Sales Manager",
      arabicTitle: "Sales Manager",
      intro:
        "Responsible for leading and managing the sales team to achieve revenue and growth targets through sales strategy, planning, target allocation, performance monitoring, forecasting, team development, and sales process improvement.",
      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",
      roleSummary: "Role Overview",
      roleSummaryText:
        "A Sales Manager leads the sales function to achieve the organization's commercial goals. Responsibilities include developing sales strategies and plans, setting targets and KPIs, managing sales teams, allocating accounts and territories, and monitoring the sales pipeline, forecasts, and revenue performance. The role also involves recruiting, onboarding, coaching, and evaluating sales representatives, improving selling methods, supporting strategic deals, and coordinating with marketing, operations, finance, and senior leadership. The scope varies by organization and may cover a small team, multiple teams and territories, or an entire sales segment.",
      focus: "Core Areas of Work",
      focusItems: [
        "Developing sales strategies and annual and quarterly sales plans.",
        "Setting revenue targets and sales quotas and allocating them across the team.",
        "Leading the sales team and assigning accounts, territories, and responsibilities.",
        "Monitoring the sales pipeline, opportunities, and sales forecasts.",
        "Measuring team performance through KPIs, revenue, and conversion metrics.",
        "Coaching and developing employees in selling, negotiation, and closing skills.",
        "Managing recruitment, onboarding, performance reviews, and improvement plans.",
        "Analyzing competitors, markets, growth opportunities, and key accounts.",
        "Coordinating with marketing, operations, finance, and customer success.",
        "Improving sales processes, profitability, and customer experience.",
      ],
      organize: "Role Responsibilities",
      organizeText:
        "A Sales Manager is accountable for the performance of the sales team as a whole, not just for closing individual deals. The role involves setting targets and plans, allocating responsibilities, monitoring results, coaching employees, and making operational decisions to improve revenue and productivity. It differs from a Sales Executive, who focuses on managing individual sales opportunities, deals, and accounts, and from a Sales Director, who typically oversees a broader strategic scope, budgets, and multiple sales teams or departments. Titles and authority vary depending on the organization's size and structure.",
      sourceTitle: "Learning Sources & Communities",
      sourceHelp:
        "Channels and communities for developing sales leadership, planning, performance management, forecasting, and revenue management skills.",
      emptySource: "No sources have been added to this section yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",
      dayTitle: "A Day as a Sales Manager",
      dayIntro:
        "A Sales Manager's day combines reviewing results and forecasts, leading team meetings, monitoring key deals, coaching employees, coordinating with other departments, and making decisions that support revenue targets.",
      junior: "Junior Level",
      senior: "Senior Level",
      noDaysJunior: "No daily tasks have been added for the Junior level yet.",
      noDaysSenior: "No daily tasks have been added for the Senior level yet.",
      dayNumber: "Task",
      profileNote:
        "This profile covers the skills, sources, tools, and practical activities associated with managing and leading sales teams.",
      tabList: "Role Profile Sections",
      savingNote: "Role data is organized within the Role Library.",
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
      "[Sales Manager] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "05-sales-manager",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Sales Manager] Failed to register profile.");
    return;
  }

  console.info("[Sales Manager] Profile registered successfully.");
})();
