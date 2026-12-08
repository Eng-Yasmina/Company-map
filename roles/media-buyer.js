
(() => {
  'use strict';

  /*
   * =========================================================
   * MEDIA BUYER — ROLE PROFILE
   * =========================================================
   *
   * هذا الملف يحتوي على:
   * 1. بيانات تخصص Media Buyer.
   * 2. النصوص العربية والإنجليزية الخاصة بالتخصص.
   * 3. تسجيل التخصص داخل المحرك المركزي RoleProfiles.
   *
   * المحرك المركزي مسؤول عن:
   * - عرض الملف والتنقل بين الأقسام.
   * - تغيير اللغة.
   * - فتح وإغلاق المنصات.
   * - التبديل بين Junior وSenior.
   * - عرض الروابط والبطاقات.
   *
   * لا تضعي هنا أي دوال خاصة بعرض الواجهة.
   *
   * =========================================================
   * DATA STRUCTURE
   * =========================================================
   *
   * sources:
   *   title      اسم القناة أو المصدر
   *   url        رابط المصدر
   *   person     اسم الشخص أو الجهة (اختياري)
   *   specialty  التخصص (اختياري)
   *   note       ملاحظة (اختياري)
   *
   * knowledge / tools / practice / troubleshooting:
   *   title
   *   url
   *   note
   *
   * days.junior / days.senior:
   *   title
   *   url
   *   note
   *
   * يمكنك إضافة عدد غير محدود من العناصر داخل كل مصفوفة.
   *
   * =========================================================
   */


  /* =========================================================
   * 1. MEDIA BUYER DATA
   * ======================================================= */

  const data = {

    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {

      youtube: [
        // مثال:
        // {
        //   id: 'youtube-1',
        //   title: 'اسم القناة',
        //   url: 'https://www.youtube.com/@channel',
        //   person: 'اسم صاحب القناة',
        //   specialty: 'Meta Ads',
        //   note: 'شرح الحملات الإعلانية وتحليل النتائج.'
        // }
      ],

      facebook: [
        // مثال:
        // {
        //   id: 'facebook-1',
        //   title: 'اسم الصفحة أو المجتمع',
        //   url: 'https://www.facebook.com/example',
        //   person: 'اسم الشخص أو الجهة',
        //   specialty: 'Facebook Ads',
        //   note: 'مناقشات وتجارب عملية.'
        // }
      ],

      instagram: [
        // مثال:
        // {
        //   id: 'instagram-1',
        //   title: 'اسم الحساب',
        //   url: 'https://www.instagram.com/example',
        //   person: 'اسم صاحب الحساب',
        //   specialty: 'Paid Media',
        //   note: 'محتوى قصير عن الإعلانات المدفوعة.'
        // }
      ],

      tiktok: [
        // مثال:
        // {
        //   id: 'tiktok-1',
        //   title: 'اسم الحساب',
        //   url: 'https://www.tiktok.com/@example',
        //   person: 'اسم صاحب الحساب',
        //   specialty: 'Ad Strategy',
        //   note: 'أفكار وتجارب سريعة من السوق.'
        // }
      ],

      communities: [
        // مثال:
        // {
        //   id: 'community-1',
        //   title: 'اسم المجتمع أو النشرة',
        //   url: 'https://example.com',
        //   person: 'اسم الجهة',
        //   specialty: 'Marketing Community',
        //   note: 'مصدر للنقاشات والمراجع المتخصصة.'
        // }
      ]

    },


    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      // مثال:
      // {
      //   id: 'knowledge-1',
      //   title: 'Meta Ads Metrics',
      //   url: 'https://example.com',
      //   note: 'شرح مؤشرات قياس أداء الحملات الإعلانية.'
      // }
    ],


    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمواقع
     * ----------------------------------------------------- */

    tools: [
      // مثال:
      // {
      //   id: 'tool-1',
      //   title: 'Meta Ads Manager',
      //   url: 'https://www.facebook.com/adsmanager',
      //   note: 'إدارة الحملات الإعلانية على منصات Meta.'
      // }
    ],


    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      // مثال:
      {
        id: 'practice-1',
        title: 'Launch a Lead Generation Campaign',
        url: 'https://example.com',
        note: 'تطبيق عملي لإنشاء حملة لجمع بيانات العملاء المحتملين.'
      }
    ],


    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      // مثال:
      {
        id: 'troubleshooting-1',
        title: 'ارتفاع تكلفة الحصول على العميل',
        url: 'https://example.com',
        note: 'مراجعة الجمهور والإعلانات وصفحة الهبوط ومؤشرات التحويل.'
      }
    ],


    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {

      junior: [
        // مثال:
        // {
        //   id: 'junior-day-1',
        //   title: 'يوم إعداد أول حملة إعلانية',
        //   url: 'https://example.com',
        //   note: 'التعرف على Brief العميل وتجهيز الجمهور والإعلانات.'
        // }
      ],

      senior: [
        // مثال:
        // {
        //   id: 'senior-day-1',
        //   title: 'يوم مراجعة الأداء وتوزيع الميزانية',
        //   url: 'https://example.com',
        //   note: 'تحليل النتائج واتخاذ قرارات تحسين وتوسيع الحملات.'
        // }
      ]

    },


    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات التي تظهر في بطاقة النظرة العامة
     * ----------------------------------------------------- */

    skills: [
      'Meta Ads',
      'Google Ads',
      'Campaign Analytics',
      'Creative Testing'
    ]

  };


  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Media Buyer
   * ======================================================= */

  const ui = {

    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {

      library: 'مكتبة الأدوار',

      close: 'إغلاق الملف',

      crumb: 'التسويق والنمو / الإعلانات المدفوعة',

      level: 'الدور الوظيفي',

      title: 'Media Buyer',

      arabicTitle: 'متخصص شراء وإدارة الإعلانات المدفوعة',

      intro: 'ملف واحد يجمع مصادر التعلّم، الأدوات، والتجارب الواقعية — وكل رابط في مكانه، مهما زاد العدد.',


      /* Tabs */

      overview: 'نظرة عامة',

      visual: 'المصادر المرئية',

      knowledge: 'المعرفة',

      tools: 'الأدوات',

      practice: 'التطبيق العملي',

      dayTab: 'يوم في حياته',


      /* Overview */

      roleSummary: 'ماذا يفعل؟',

      roleSummaryText: 'يخطط الحملات الإعلانية المدفوعة وينفّذها ويتابعها، ثم يحلل النتائج ويجرب تحسينات تساعد على الوصول إلى أهداف العمل.',


      /* Focus */

      focus: 'محاور الدور',

      focusItems: [
        'إعداد الحملات والجمهور',
        'اختبار الإعلانات والرسائل',
        'متابعة الميزانية والنتائج',
        'استخلاص فرص التحسين'
      ],


      /* Organization */

      organize: 'كيف رتّبنا المكتبة؟',

      organizeText: 'كل منصة لها بطاقة مستقلة. تُدار القنوات والمراجع من بيانات الدور المكتوبة داخل ملف JavaScript.',


      /* Visual Sources */

      sourceTitle: 'المصادر المرئية والمراجع',

      sourceHelp: 'المصدر الرئيسي هو المنصة؛ والقنوات أو الأشخاص عناصر متفرعة تحته. هكذا تظل القائمة سهلة التصفح حتى مع عشرات الروابط.',

      emptySource: 'لا توجد مصادر مدرجة حاليًا لهذا القسم.',

      channelCount: 'مصدر',

      channelCountPlural: 'مصادر',

      openLink: 'فتح المصدر في تبويب جديد',


      /* A Day in the Role */

      dayTitle: 'يوم في حياة Media Buyer',

      dayIntro: 'شاهدي أمثلة واقعية مقسّمة حسب المستوى الوظيفي.',

      junior: 'Junior Media Buyer',

      senior: 'Senior Media Buyer',

      noDaysJunior: 'لا توجد أمثلة مدرجة لهذا المستوى حاليًا.',

      noDaysSenior: 'لا توجد أمثلة مدرجة لهذا المستوى حاليًا.',

      dayNumber: 'يوم',


      /* Profile Notes */

      profileNote: 'تُدار القنوات والمراجع والأدوات والأمثلة من البيانات الثابتة داخل ملف JavaScript.',

      tabList: 'أقسام ملف الدور',

      savingNote: 'هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.'

    },


    /* -------------------------------------------------------
     * ENGLISH
     * ----------------------------------------------------- */

    en: {

      library: 'Role library',

      close: 'Close profile',

      crumb: 'Marketing & Growth / Paid Media',

      level: 'ROLE PROFILE',

      title: 'Media Buyer',

      arabicTitle: 'Paid media planning & buying',

      intro: 'One home for learning sources, tools, and real-world experiences—organized by source, even as your library grows.',


      /* Tabs */

      overview: 'Overview',

      visual: 'Visual sources',

      knowledge: 'Knowledge',

      tools: 'Tools',

      practice: 'Practice',

      dayTab: 'A day in the role',


      /* Overview */

      roleSummary: 'What does this role do?',

      roleSummaryText: 'Plans, launches, and monitors paid campaigns, then studies performance and tests improvements tied to business goals.',


      /* Focus */

      focus: 'Areas of focus',

      focusItems: [
        'Campaign & audience setup',
        'Ad and messaging tests',
        'Budget and performance checks',
        'Finding optimization opportunities'
      ],


      /* Organization */

      organize: 'A library that scales',

      organizeText: 'Each platform has its own card. Channels and references are managed in the role data defined in this JavaScript file.',


      /* Visual Sources */

      sourceTitle: 'Visual resources & references',

      sourceHelp: 'The platform is the parent source; channels and creators live underneath. The structure stays easy to scan as the list grows.',

      emptySource: 'No sources are listed in this section yet.',

      channelCount: 'source',

      channelCountPlural: 'sources',

      openLink: 'Open source in a new tab',


      /* A Day in the Role */

      dayTitle: 'A day in the life of a Media Buyer',

      dayIntro: 'Explore practical examples organized by career level.',

      junior: 'Junior Media Buyer',

      senior: 'Senior Media Buyer',

      noDaysJunior: 'No examples are listed for this level yet.',

      noDaysSenior: 'No examples are listed for this level yet.',

      dayNumber: 'DAY',


      /* Profile Notes */

      profileNote: 'Channels, references, tools, and examples are managed in the static data inside this JavaScript file.',

      tabList: 'Role profile sections',

      savingNote: 'This content is defined in the JavaScript file, not saved in browser storage.'

    }

  };


  /* =========================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ======================================================= */

  if (!window.RoleProfiles || typeof window.RoleProfiles.register !== 'function') {

    console.error(
      '[Media Buyer] RoleProfiles engine is not loaded. ' +
      'Make sure role-profile.js loads before this file.'
    );

    return;

  }


  const registered = window.RoleProfiles.register({

    id: 'media-buyer',

    ui: ui,

    data: data

  });


  if (!registered) {

    console.error(
      '[Media Buyer] Failed to register Media Buyer profile.'
    );

    return;

  }


  console.info(
    '[Media Buyer] Profile registered successfully.'
  );


})();
