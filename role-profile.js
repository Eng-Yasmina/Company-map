
(() => {
  'use strict';

  /* =========================================================
   * 1. DOM ELEMENTS
   * ======================================================= */

  const dialog = document.getElementById('roleProfileDialog');
  const content = document.getElementById('roleProfileContent');
  const closeButton = document.getElementById('roleProfileClose');

  /*
   * احفظ مسار ملف المحرك نفسه.
   * ملفات التخصصات ستُحمّل من مجلد roles المجاور له.
   */
  const engineScript = document.currentScript;
  const engineUrl = engineScript?.src || window.location.href;

  /* =========================================================
   * 2. SHARED CONFIGURATION
   * إعدادات مشتركة بين كل التخصصات
   * ======================================================= */

  const platforms = [
    {
      key: 'youtube',
      number: '1.1',
      name: 'YouTube',
      icon: '▶',
      descriptionAr: 'قنوات وفيديوهات طويلة وشروحات تطبيقية',
      descriptionEn: 'Channels, long-form videos, and practical walkthroughs'
    },
    {
      key: 'facebook',
      number: '1.2',
      name: 'Facebook',
      icon: 'f',
      descriptionAr: 'صفحات ومجتمعات متخصصة',
      descriptionEn: 'Specialist pages and communities'
    },
    {
      key: 'instagram',
      number: '1.3',
      name: 'Instagram',
      icon: '◎',
      descriptionAr: 'حسابات مختصين ومحتوى قصير',
      descriptionEn: 'Practitioner accounts and short-form content'
    },
    {
      key: 'tiktok',
      number: '1.4',
      name: 'TikTok',
      icon: '♪',
      descriptionAr: 'أفكار سريعة وتجارب من السوق',
      descriptionEn: 'Quick ideas and first-hand experiences'
    },
    {
      key: 'communities',
      number: '1.5',
      name: 'Communities & newsletters',
      icon: '✉',
      descriptionAr: 'نشرات ومواقع ومجتمعات متخصصة',
      descriptionEn: 'Specialist newsletters, sites, and communities'
    }
  ];

  /*
   * الأقسام التي لها مكتبات مستقلة.
   * يمكن تغيير العناوين العامة هنا دون تعديل ملفات التخصصات.
   */
  const libraries = [
    {
      key: 'knowledge',
      number: '2',
      icon: '⌘',
      titleAr: 'مكتبة المعرفة والاختصارات',
      titleEn: 'Knowledge & shortcuts',
      helperAr: 'اختصارات، شروحات، ملاحظات، Tips وحلول متكررة.',
      helperEn: 'Shortcuts, guides, notes, tips, and recurring fixes.'
    },
    {
      key: 'tools',
      number: '3',
      icon: '◈',
      titleAr: 'الأدوات والمواقع',
      titleEn: 'Tools & websites',
      helperAr: 'الأدوات والمنصات والمواقع المستخدمة في التخصص.',
      helperEn: 'Tools, platforms, and websites used in this role.'
    },
    {
      key: 'practice',
      number: '4',
      icon: '↗',
      titleAr: 'التطبيق العملي والمشاريع',
      titleEn: 'Practice & projects',
      helperAr: 'مشاريع تدريبية، دراسات حالة، تحديات وأمثلة عملية.',
      helperEn: 'Practice briefs, case studies, challenges, and practical examples.'
    }
  ];

  /*
   * أقسام التبويبات الستة.
   * troubleshooting موجود في البيانات، لكنه ليس تبويبًا مستقلًا حاليًا.
   */

const tabDefinitions = [
  { key: 'overview', number: '01', uiKey: 'overview' },
  { key: 'visual', number: '02', uiKey: 'visual' },
  { key: 'knowledge', number: '03', uiKey: 'knowledge' },
  { key: 'tools', number: '04', uiKey: 'tools' },
  { key: 'practice', number: '05', uiKey: 'practice' },
  { key: 'troubleshooting', number: '06', uiKey: 'troubleshooting' },
  { key: 'day', number: '07', uiKey: 'dayTab' }
];


  /* =========================================================
   * 3. SHARED TEXT
   * نصوص عامة لا تخص تخصصًا بعينه
   * ======================================================= */

  const sharedText = {
    ar: {
      openLink: 'فتح المصدر في تبويب جديد',
      noItems: 'لا توجد عناصر مدرجة حاليًا',
      noSource: 'لا توجد مصادر مدرجة حاليًا لهذا القسم.',
      source: 'مصدر',
      sources: 'مصادر',
      dayNumber: 'يوم',
      watchDay: 'شاهدي اليوم كاملًا',
      careerPath: 'مسار مهني قابل للتوسع',
      platforms: 'منصات',
      juniorTrack: 'مسار Junior',
      seniorTrack: 'مسار Senior',
      troubleshooting: 'المشاكل والحلول',
      troubleshootingHelper: 'المشاكل المتكررة وطرق حلها والمراجع المرتبطة بها.',
      savingNote: 'هذه البيانات ثابتة داخل ملفات JavaScript وليست محفوظة في المتصفح.',
      loading: 'جارٍ تحميل ملف التخصص...',
      loadError: 'تعذر تحميل ملف هذا التخصص.',
      missingProfile: 'لم يتم العثور على بيانات هذا التخصص.',
      retry: 'حاولي فتح الملف مرة أخرى.',
      close: 'إغلاق الملف',
      aiAssisted: 'العمل بمساعدة الذكاء الاصطناعي',
      aiAgent: 'تنفيذ العمل بواسطة AI Agents',
      junior: 'Junior',
      senior: 'Senior',
      noDays: 'لا توجد أيام عمل مضافة لهذا القسم حاليًا.',
      dayWorkflow: 'أيام العمل والـWorkflows',
      selectDaySection: 'اختاري طريقة تنفيذ العمل',
      singleAgent: 'Single AI Agent Workflow',
      multiAgent: 'Multi-Agent Team Workflow',
      researchAgent: 'Research Agent',
      analysisAgent: 'Analysis Agent',
      executionAgent: 'Execution Agent',
      supervisorAgent: 'Supervisor Agent',
      aiAssistedResearch: 'AI Research & Information Gathering',
      aiAssistedAnalysis: 'AI Analysis & Decision Support',
      aiAssistedProduction: 'AI Content & Work Production',
      aiAssistedAutomation: 'AI Workflow Automation & Integration',
      multiAgent: 'Multi-Agent Team Workflow',
      aiAssistedAppBuilder: 'AI App Builders & Rapid Application Development',
    },

    en: {
      openLink: 'Open source in a new tab',
      noItems: 'No items listed yet',
      noSource: 'No sources are listed in this section yet.',
      source: 'source',
      sources: 'sources',
      dayNumber: 'DAY',
      watchDay: 'View the full day',
      careerPath: 'GROWING CAREER PATH',
      platforms: 'PLATFORMS',
      juniorTrack: 'Junior track',
      seniorTrack: 'Senior track',
      troubleshooting: 'Troubleshooting',
      troubleshootingHelper: 'Recurring problems, solutions, and related references.',
      savingNote: 'This content is defined in JavaScript files, not saved in browser storage.',
      loading: 'Loading role profile...',
      loadError: 'Could not load this role profile.',
      missingProfile: 'No data was found for this role.',
      retry: 'Please try opening the profile again.',
      close: 'Close profile',
      aiAssisted: 'AI-Assisted Work',
      aiAgent: 'AI Agent Workflows',
      junior: 'Junior',
      senior: 'Senior',
      noDays: 'No workdays have been added to this section yet.',
      dayWorkflow: 'Workdays & Workflows',
      selectDaySection: 'Select a work execution approach',
      singleAgent: 'Single AI Agent Workflow',
      multiAgent: 'Multi-Agent Team Workflow',
      researchAgent: 'Research Agent',
      analysisAgent: 'Analysis Agent',
      executionAgent: 'Execution Agent',
      supervisorAgent: 'Supervisor Agent',
      aiAssistedResearch: 'AI Research & Information Gathering',
      aiAssistedAnalysis: 'AI Analysis & Decision Support',
      aiAssistedProduction: 'AI Content & Work Production',
      aiAssistedAutomation: 'AI Workflow Automation & Integration',
      multiAgent: 'Multi-Agent Team Workflow',
      aiAssistedAppBuilder: 'AI App Builders & Rapid Application Development',
    }
  };

  /* =========================================================
   * 4. STATE
   * ======================================================= */

  let language =
    document.documentElement.lang?.toLowerCase().startsWith('en')
      ? 'en'
      : 'ar';

  let activeTab = 'overview';
  let activeLevel = 'junior';
  let activeDaySection = 'junior';
  let activeProfile = null;

  /*
   * سجل ملفات التخصصات التي تم تسجيلها.
   *
   * مثال:
   * RoleProfiles.register({
   *   id: 'media-buyer',
   *   ui: {...},
   *   data: {...}
   * });
   */
  const registry = new Map();

  /*
   * يمنع تحميل الملف نفسه أكثر من مرة.
   */
  const loadingProfiles = new Map();

  /* =========================================================
   * 5. HELPERS
   * ======================================================= */

  function getText(key) {
    const roleText = activeProfile?.ui?.[language] || {};
    const fallbackText = activeProfile?.ui?.ar || {};

    return (
      roleText[key] ??
      fallbackText[key] ??
      sharedText[language][key] ??
      sharedText.ar[key] ??
      key
    );
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => {
      const entities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };

      return entities[character];
    });
  }

  /*
   * لا نسمح بروابط JavaScript أو data أو أي بروتوكول غير HTTP/HTTPS.
   */
  function safeUrl(value) {
    if (!value) return '';

    try {
      const url = new URL(value, window.location.href);

      if (!['http:', 'https:'].includes(url.protocol)) {
        return '';
      }

      return url.href;
    } catch (error) {
      return '';
    }
  }

  function renderLink(url, title, className = '') {
    const validUrl = safeUrl(url);

    if (!validUrl) return '';

    const classAttribute = className
      ? ` class="${escapeHTML(className)}"`
      : '';

    return `
      <a${classAttribute}
         href="${escapeHTML(validUrl)}"
         target="_blank"
         rel="noopener noreferrer">
        ${escapeHTML(title)}
      </a>
    `;
  }

  function getArray(value) {
    return Array.isArray(value) ? value : [];
  }

  function normalizeTools(value) {
  // دعم البيانات القديمة مؤقتًا:
  // القائمة القديمة تُعامل كأدوات ما قبل الذكاء الاصطناعي.
  if (Array.isArray(value)) {
    return {
      beforeSoftware: [],
      beforeAI: value,
      ai: []
    };
  }

  const tools = value || {};

  return {
    beforeSoftware: getArray(tools.beforeSoftware),
    beforeAI: getArray(tools.beforeAI),
    ai: getArray(tools.ai)
  };
}

  function getProfileId(value) {
    const id = String(value || '').trim();

    /*
     * نسمح بالحروف والأرقام والشرطة فقط.
     * هذا يمنع تمرير مسارات ملفات غير مقصودة.
     */
    if (!/^[a-zA-Z0-9_-]+$/.test(id)) {
      return '';
    }

    return id;
  }

  /* =========================================================
   * 6. NORMALIZE PROFILE DATA
   * تجهيز البيانات حتى لو بعض الأقسام غير موجودة
   * ======================================================= */

    function normalizeDaySection(section) {
    return {
      title: section?.title || '',
      description: section?.description || '',
      days: getArray(section?.days)
    };
  }

  function normalizeProfile(profile) {
    const source = profile.data || {};
    const sourceGroups = source.sources || {};
    const days = source.days || {};

    const aiAssisted = days.aiAssisted || {};
    const aiAgent = days.aiAgent || {};
    const multiAgent = aiAgent.multiAgent || {};
    const agents = multiAgent.agents || {};

    return {
      sources: {
        youtube: getArray(sourceGroups.youtube),
        facebook: getArray(sourceGroups.facebook),
        instagram: getArray(sourceGroups.instagram),
        tiktok: getArray(sourceGroups.tiktok),
        communities: getArray(sourceGroups.communities)
      },

      knowledge: getArray(source.knowledge),
      tools: normalizeTools(source.tools),
      practice: getArray(source.practice),
      troubleshooting: getArray(source.troubleshooting),

      days: {
        junior: getArray(days.junior),
        senior: getArray(days.senior),

        aiAssisted: {
  research: normalizeDaySection(aiAssisted.research),
  analysis: normalizeDaySection(aiAssisted.analysis),
  production: normalizeDaySection(aiAssisted.production),

  // AI App Builders & Rapid Application Development
  appBuilder: normalizeDaySection(aiAssisted.appBuilder),

  automation: normalizeDaySection(aiAssisted.automation)
},

        aiAgent: {
          singleAgent: normalizeDaySection(aiAgent.singleAgent),

          multiAgent: {
            title: multiAgent.title || 'Multi-Agent Team Workflow',
            description: multiAgent.description || '',

            agents: {
              researchAgent: normalizeDaySection(agents.researchAgent),
              analysisAgent: normalizeDaySection(agents.analysisAgent),
              executionAgent: normalizeDaySection(agents.executionAgent),
              supervisorAgent: normalizeDaySection(agents.supervisorAgent)
            }
          }
        }
      },

      skills: getArray(source.skills)
    };
  }

  function validateProfile(profile, expectedId) {
    if (!profile || typeof profile !== 'object') {
      throw new Error('Invalid profile object.');
    }

    if (profile.id !== expectedId) {
      throw new Error('Profile ID does not match the requested ID.');
    }

    if (!profile.ui || !profile.ui.ar || !profile.ui.en) {
      throw new Error('Profile must include Arabic and English UI content.');
    }

    if (!profile.data || typeof profile.data !== 'object') {
      throw new Error('Profile data is missing.');
    }

    return true;
  }

  /* =========================================================
   * 7. REGISTER ROLE PROFILE
   * تستدعيها ملفات التخصصات المنفصلة
   * ======================================================= */

  function registerProfile(profile) {
    const id = getProfileId(profile?.id);

    if (!id) {
      console.error('[RoleProfiles] Invalid profile ID.');
      return false;
    }

    try {
      validateProfile(profile, id);

      registry.set(id, {
        id,
        ui: profile.ui,
        data: normalizeProfile(profile)
      });

      return true;
    } catch (error) {
      console.error(`[RoleProfiles] Registration failed for "${id}":`, error);
      return false;
    }
  }

  /* =========================================================
   * 8. DYNAMIC ROLE FILE LOADER
   * تحميل roles/{id}.js عند الحاجة فقط
   * ======================================================= */

  function loadProfileScript(id) {
    if (registry.has(id)) {
      return Promise.resolve(registry.get(id));
    }

    if (loadingProfiles.has(id)) {
      return loadingProfiles.get(id);
    }

    const promise = new Promise((resolve, reject) => {

  const script = document.createElement('script');

  const profileUrl = new URL(
    `roles/${encodeURIComponent(id)}.js`,
    engineUrl
  ).href;

  console.log('[RoleProfiles] Engine URL:', engineUrl);
  console.log('[RoleProfiles] Requested Role ID:', id);
  console.log('[RoleProfiles] Loading Profile URL:', profileUrl);

  script.src = profileUrl;
  script.async = true;
  script.dataset.roleProfileScript = id;

  script.onload = () => {

    const profile = registry.get(id);

    if (!profile) {

      console.error(
        '[RoleProfiles] Script loaded but profile was not registered.',
        {
          requestedId: id,
          registeredIds: Array.from(registry.keys()),
          profileUrl: profileUrl
        }
      );

      loadingProfiles.delete(id);

      reject(
        new Error(`The script loaded but did not register "${id}".`)
      );

      return;
    }

    console.log(
      '[RoleProfiles] Profile loaded successfully:',
      id
    );

    resolve(profile);

  };

  script.onerror = () => {

    console.error(
      '[RoleProfiles] Failed to load profile script:',
      profileUrl
    );

    loadingProfiles.delete(id);

    reject(
      new Error(`Failed to load roles/${id}.js`)
    );

  };

  document.head.appendChild(script);

});

loadingProfiles.set(id, promise);

    return promise;
  }

  /* =========================================================
   * 9. OVERVIEW TAB
   * ======================================================= */

  function renderOverview() {
    const skills = activeProfile.data.skills;

    const skillMarkup = skills.length
      ? `
        <div class="rp-skill-pills">
          ${skills.map((skill) => `
            <span>${escapeHTML(skill)}</span>
          `).join('')}
        </div>
      `
      : '';

    const focusItems = getArray(
      activeProfile.ui[language].focusItems
    );

    const focusMarkup = focusItems.map((item, index) => `
      <li>
        <span>${String(index + 1).padStart(2, '0')}</span>
        ${escapeHTML(item)}
      </li>
    `).join('');

    return `
      <div class="rp-overview-grid">

        <article class="rp-info-card rp-summary-card">
          <span class="rp-overline">
            ${escapeHTML(getText('roleSummary'))}
          </span>

          <p>${escapeHTML(getText('roleSummaryText'))}</p>

          ${skillMarkup}
        </article>

        <article class="rp-info-card">
          <span class="rp-overline">
            ${escapeHTML(getText('focus'))}
          </span>

          <ul class="rp-focus-list">
            ${focusMarkup}
          </ul>
        </article>

        <article class="rp-info-card rp-scale-card">
          <span class="rp-scale-icon">⌘</span>

          <div>
            <span class="rp-overline">
              ${escapeHTML(getText('organize'))}
            </span>

            <p>${escapeHTML(getText('organizeText'))}</p>
          </div>
        </article>

        <article class="rp-info-card rp-profile-note">
          <span class="rp-note-icon">i</span>
          <p>${escapeHTML(getText('profileNote'))}</p>
        </article>

      </div>
    `;
  }

  /* =========================================================
   * 10. VISUAL SOURCES
   * ======================================================= */

  function renderSourceItem(item, platform, index) {
    const subNumber = `${platform.number}.${index + 1}`;

    const focus = item.specialty
      ? `<span class="rp-source-tag">${escapeHTML(item.specialty)}</span>`
      : '';

    const person = item.person
      ? `<span class="rp-source-person">${escapeHTML(item.person)}</span>`
      : '';

    const note = item.note
      ? `<p class="rp-source-note">${escapeHTML(item.note)}</p>`
      : '';

    const link = renderLink(
      item.url,
      `${item.title || ''} ↗`
    );

    return `
      <article class="rp-source-item">

        <span class="rp-source-number">
          ${escapeHTML(subNumber)}
        </span>

        <div class="rp-source-copy">

          <div class="rp-source-title-row">
            ${link}
            ${person}
          </div>

          <div class="rp-source-meta">
            ${focus}
          </div>

          ${note}

        </div>
      </article>
    `;
  }

  function renderSources() {
    const cards = platforms.map((platform) => {
      const items = activeProfile.data.sources[platform.key];
      const count = items.length;

      const countLabel = count === 1
        ? sharedText[language].source
        : sharedText[language].sources;

      const countText = `${count} ${countLabel}`;

      const itemList = count
        ? `
          <div class="rp-source-list">
            ${items.map((item, index) =>
              renderSourceItem(item, platform, index)
            ).join('')}
          </div>
        `
        : `
          <div class="rp-empty-state">
            <span class="rp-empty-icon">
              ${escapeHTML(platform.icon)}
            </span>

            <p>${escapeHTML(getText('emptySource'))}</p>
          </div>
        `;

      return `
        <details class="rp-platform-card"
          ${platform.key === 'youtube' ? 'open' : ''}>

          <summary>

            <span class="rp-platform-icon rp-platform-${platform.key}">
              ${escapeHTML(platform.icon)}
            </span>

            <span class="rp-platform-title">

              <span class="rp-platform-number">
                ${escapeHTML(platform.number)}
              </span>

              <strong>${escapeHTML(platform.name)}</strong>

              <small>
                ${escapeHTML(
                  language === 'ar'
                    ? platform.descriptionAr
                    : platform.descriptionEn
                )}
              </small>

            </span>

            <span class="rp-platform-count">
              ${escapeHTML(countText)}
            </span>

            <span class="rp-platform-chevron">⌄</span>

          </summary>

          <div class="rp-platform-body">
            ${itemList}
          </div>

        </details>
      `;
    }).join('');

    return `
      <section class="rp-tab-intro">

        <div>
          <span class="rp-overline">
            01 / ${escapeHTML(getText('visual'))}
          </span>

          <h3>${escapeHTML(getText('sourceTitle'))}</h3>

          <p>${escapeHTML(getText('sourceHelp'))}</p>
        </div>

        <span class="rp-count-orbit">
          ${platforms.length}
          <small>${escapeHTML(getText('platforms'))}</small>
        </span>

      </section>

      <div class="rp-platform-stack">
        ${cards}
      </div>

      ${renderLocalNote()}
    `;
  }

  /* =========================================================
   * 11. KNOWLEDGE / TOOLS / PRACTICE
   * ======================================================= */

  
function renderTools() {
  const tools = activeProfile.data.tools;

  const sections = [
    {
      key: 'beforeSoftware',
      number: '3.1',
      titleAr: 'ما قبل البرامج',
      titleEn: 'Before Software',
      descriptionAr: 'الأساليب والأدوات التقليدية التي سبقت ظهور البرامج الرقمية.',
      descriptionEn: 'Traditional methods and tools used before digital software.'
    },
    {
      key: 'beforeAI',
      number: '3.2',
      titleAr: 'ما قبل الذكاء الاصطناعي',
      titleEn: 'Before Artificial Intelligence',
      descriptionAr: 'البرامج والأدوات الرقمية التي ظهرت قبل أدوات الذكاء الاصطناعي.',
      descriptionEn: 'Digital software and tools created before modern AI tools.'
    },
    {
      key: 'ai',
      number: '3.3',
      titleAr: 'الذكاء الاصطناعي',
      titleEn: 'Artificial Intelligence',
      descriptionAr: 'أدوات الذكاء الاصطناعي المستخدمة في هذا التخصص.',
      descriptionEn: 'Artificial intelligence tools used in this role.'
    }
  ];

  const sortByYear = (items) => {
    return [...items].sort((a, b) => {
      const yearA = Number(a.year) || Infinity;
      const yearB = Number(b.year) || Infinity;

      return yearA - yearB;
    });
  };

  const sectionMarkup = sections.map((section) => {
    const items = sortByYear(tools[section.key]);

    const title = language === 'ar'
      ? section.titleAr
      : section.titleEn;

    const description = language === 'ar'
      ? section.descriptionAr
      : section.descriptionEn;

    const cards = items.length
      ? `
        <div class="rp-resource-grid">
          ${items.map((item, index) => {
            const link = renderLink(
              item.url,
              `${getText('openLink')} ↗`
            );

            const yearLabel = language === 'ar'
              ? 'سنة الإنشاء'
              : 'Year created';

            const dateValue = item.year
              ? `${yearLabel}: ${item.year}`
              : (item.period || '');

            return `
              <article class="rp-resource-card">

                <span class="rp-resource-number">
                  ${section.number}.${index + 1}
                </span>

                ${dateValue
                  ? `<span class="rp-tool-year">${escapeHTML(dateValue)}</span>`
                  : ''
                }

                <h4>${escapeHTML(item.title)}</h4>

                ${item.note
                  ? `<p class="rp-resource-note">${escapeHTML(item.note)}</p>`
                  : ''
                }

                ${link}

              </article>
            `;
          }).join('')}
        </div>
      `
      : `
        <div class="rp-library-empty">
          <h4>${escapeHTML(getText('noItems'))}</h4>
        </div>
      `;

    return `
      <section class="rp-tools-section">

        <div class="rp-tab-intro">
          <div>
            <span class="rp-overline">
              ${section.number} / ${escapeHTML(title)}
            </span>

            <h3>${escapeHTML(title)}</h3>

            <p>${escapeHTML(description)}</p>
          </div>
        </div>

        ${cards}

      </section>
    `;
  }).join('');

  return `
    <div class="rp-tools-timeline">
      ${sectionMarkup}
    </div>

    ${renderLocalNote()}
  `;
}

  
function renderTools() {
  const tools = activeProfile.data.tools;

  const sections = [
    {
      key: 'beforeSoftware',
      number: '3.1',
      titleAr: 'ما قبل البرامج',
      titleEn: 'Before Software',
      descriptionAr: 'الأساليب والأدوات التقليدية التي سبقت ظهور البرامج الرقمية.',
      descriptionEn: 'Traditional methods and tools used before digital software.'
    },
    {
      key: 'beforeAI',
      number: '3.2',
      titleAr: 'ما قبل الذكاء الاصطناعي',
      titleEn: 'Before Artificial Intelligence',
      descriptionAr: 'البرامج والأدوات الرقمية التي ظهرت قبل أدوات الذكاء الاصطناعي.',
      descriptionEn: 'Digital software and tools created before modern AI tools.'
    },
    {
      key: 'ai',
      number: '3.3',
      titleAr: 'الذكاء الاصطناعي',
      titleEn: 'Artificial Intelligence',
      descriptionAr: 'أدوات الذكاء الاصطناعي المستخدمة في هذا التخصص.',
      descriptionEn: 'Artificial intelligence tools used in this role.'
    }
  ];

  const sortByYear = (items) => {
    return [...items].sort((a, b) => {
      const yearA = Number(a.year) || Infinity;
      const yearB = Number(b.year) || Infinity;

      return yearA - yearB;
    });
  };

  const sectionMarkup = sections.map((section) => {
    const items = sortByYear(tools[section.key]);

    const title = language === 'ar'
      ? section.titleAr
      : section.titleEn;

    const description = language === 'ar'
      ? section.descriptionAr
      : section.descriptionEn;

    const cards = items.length
      ? `
        <div class="rp-resource-grid">
          ${items.map((item, index) => {
            const link = renderLink(
              item.url,
              `${getText('openLink')} ↗`
            );

            const yearLabel = language === 'ar'
              ? 'سنة الإنشاء'
              : 'Year created';

            const dateValue = item.year
              ? `${yearLabel}: ${item.year}`
              : (item.period || '');

            return `
              <article class="rp-resource-card">

                <span class="rp-resource-number">
                  ${section.number}.${index + 1}
                </span>

                ${dateValue
                  ? `<span class="rp-tool-year">${escapeHTML(dateValue)}</span>`
                  : ''
                }

                <h4>${escapeHTML(item.title)}</h4>

                ${item.note
                  ? `<p class="rp-resource-note">${escapeHTML(item.note)}</p>`
                  : ''
                }

                ${link}

              </article>
            `;
          }).join('')}
        </div>
      `
      : `
        <div class="rp-library-empty">
          <h4>${escapeHTML(getText('noItems'))}</h4>
        </div>
      `;

    return `
      <section class="rp-tools-section">

        <div class="rp-tab-intro">
          <div>
            <span class="rp-overline">
              ${section.number} / ${escapeHTML(title)}
            </span>

            <h3>${escapeHTML(title)}</h3>

            <p>${escapeHTML(description)}</p>
          </div>
        </div>

        ${cards}

      </section>
    `;
  }).join('');

  return `
    <div class="rp-tools-timeline">
      ${sectionMarkup}
    </div>

    ${renderLocalNote()}
  `;
}

  
  function renderLibrary(section) {
    const config = libraries.find((item) => item.key === section);

    if (!config) return '';

    if (section === 'tools') {
  return renderTools();
}

    const items = activeProfile.data[section];

    const title = language === 'ar'
      ? config.titleAr
      : config.titleEn;

    const helper = language === 'ar'
      ? config.helperAr
      : config.helperEn;

    const listing = items.length
      ? `
        <div class="rp-resource-grid">

          ${items.map((item, index) => {
            const link = renderLink(
              item.url,
              `${getText('openLink')} ↗`
            );

            return `
              <article class="rp-resource-card">

                <span class="rp-resource-number">
                  ${config.number}.${index + 1}
                </span>

                <h4>${escapeHTML(item.title)}</h4>

                ${item.note
                  ? `<p class="rp-resource-note">${escapeHTML(item.note)}</p>`
                  : ''
                }

                ${link}

              </article>
            `;
          }).join('')}

        </div>
      `
      : `
        <div class="rp-library-empty">

          <span>${escapeHTML(config.icon)}</span>

          <h4>${escapeHTML(getText('noItems'))}</h4>

          <p>${escapeHTML(helper)}</p>

        </div>
      `;

    return `
      <section class="rp-tab-intro">

        <div>
          <span class="rp-overline">
            ${escapeHTML(config.number)} / ${escapeHTML(title)}
          </span>

          <h3>${escapeHTML(title)}</h3>

          <p>${escapeHTML(helper)}</p>
        </div>

      </section>

      ${listing}

      ${renderLocalNote()}
    `;
  }

  /* =========================================================
   * 12. TROUBLESHOOTING
   * القسم موجود في البيانات، ويمكن استخدامه لاحقًا
   * ======================================================= */

  function renderTroubleshooting() {
    const items = activeProfile.data.troubleshooting;

    const listing = items.length
      ? `
        <div class="rp-resource-grid">
          ${items.map((item, index) => `
            <article class="rp-resource-card">

              <span class="rp-resource-number">
                05.${index + 1}
              </span>

              <h4>${escapeHTML(item.title)}</h4>

              ${item.note
                ? `<p class="rp-resource-note">${escapeHTML(item.note)}</p>`
                : ''
              }

              ${renderLink(
                item.url,
                `${getText('openLink')} ↗`
              )}

            </article>
          `).join('')}
        </div>
      `
      : `
        <div class="rp-library-empty">
          <span>⌕</span>
          <h4>${escapeHTML(getText('noItems'))}</h4>
          <p>${escapeHTML(getText('troubleshootingHelper'))}</p>
        </div>
      `;

    return `
      <section class="rp-tab-intro">
        <div>
          <span class="rp-overline">06 / ${escapeHTML(getText('troubleshooting'))}</span>
          <h3>${escapeHTML(getText('troubleshooting'))}</h3>
          <p>${escapeHTML(getText('troubleshootingHelper'))}</p>
        </div>
      </section>

      ${listing}

      ${renderLocalNote()}
    `;
  }

    /* =========================================================
   * 13. A DAY IN THE ROLE
   * Junior / Senior / AI-Assisted / AI Agent
   * ======================================================= */

  function getDayViews() {
    const days = activeProfile.data.days;

    const views = [
      {
        id: 'junior',
        group: 'human',
        title: getText('junior'),
        description: getText('juniorTrack'),
        days: days.junior
      },
      {
        id: 'senior',
        group: 'human',
        title: getText('senior'),
        description: getText('seniorTrack'),
        days: days.senior
      }
    ];

    const assistedSections = [
  {
    id: 'aiAssisted.research',
    key: 'research',
    titleKey: 'aiAssistedResearch'
  },
  {
    id: 'aiAssisted.analysis',
    key: 'analysis',
    titleKey: 'aiAssistedAnalysis'
  },
  {
    id: 'aiAssisted.production',
    key: 'production',
    titleKey: 'aiAssistedProduction'
  },
  {
    id: 'aiAssisted.automation',
    key: 'automation',
    titleKey: 'aiAssistedAutomation'
      },
  {
    id: 'aiAssisted.appBuilder',
    key: 'appBuilder',
    titleKey: 'aiAssistedAppBuilder'
  },
];

    assistedSections.forEach((item) => {
      const section = days.aiAssisted[item.key];

      views.push({
        id: item.id,
        group: 'aiAssisted',
        title: section.title || getText(item.titleKey),
        description: section.description,
        days: section.days
      });
    });

    const singleAgent = days.aiAgent.singleAgent;

    views.push({
      id: 'aiAgent.singleAgent',
      group: 'aiAgent',
      title: singleAgent.title || getText('singleAgent'),
      description: singleAgent.description,
      days: singleAgent.days
    });

    const multiAgent = days.aiAgent.multiAgent;
    const agents = multiAgent.agents;

    const agentSections = [
      {
        id: 'aiAgent.multiAgent.researchAgent',
        key: 'researchAgent',
        titleKey: 'researchAgent'
      },
      {
        id: 'aiAgent.multiAgent.analysisAgent',
        key: 'analysisAgent',
        titleKey: 'analysisAgent'
      },
      {
        id: 'aiAgent.multiAgent.executionAgent',
        key: 'executionAgent',
        titleKey: 'executionAgent'
      },
      {
        id: 'aiAgent.multiAgent.supervisorAgent',
        key: 'supervisorAgent',
        titleKey: 'supervisorAgent'
      }
    ];

    agentSections.forEach((item) => {
      const section = agents[item.key];

      views.push({
        id: item.id,
        group: 'multiAgent',
        title: section.title || getText(item.titleKey),
        description: section.description,
        days: section.days
      });
    });

    return views;
  }

  function renderDayItem(item, index, sectionTitle) {
    const link = renderLink(
      item.url,
      `${getText('watchDay')} ↗`,
      'rp-watch-link'
    );

    return `
      <article class="rp-day-card">

        <div class="rp-day-index">
          <span>${escapeHTML(getText('dayNumber'))}</span>
          <strong>${String(index + 1).padStart(2, '0')}</strong>
        </div>

        <div class="rp-day-copy">

          <span class="rp-day-level-tag">
            ${escapeHTML(sectionTitle)}
          </span>

          <h4>${escapeHTML(item.title)}</h4>

          ${item.note
            ? `<p class="rp-resource-note">${escapeHTML(item.note)}</p>`
            : ''
          }

          ${link}

        </div>

      </article>
    `;
  }

  
function renderDay() {
  const views = getDayViews();

  const mainGroups = [
    {
      id: 'human',
      title: language === 'ar' ? 'المسار البشري' : 'Human Work',
      description: language === 'ar'
        ? 'المهام اليومية حسب مستوى الخبرة.'
        : 'Daily responsibilities by experience level.'
    },
    {
      id: 'aiAssisted',
      title: getText('aiAssisted'),
      description: language === 'ar'
        ? 'المختص يستخدم أدوات AI لمساعدته في تنفيذ مهامه.'
        : 'The professional uses AI tools to assist with their work.'
    },
    {
      id: 'aiAgent',
      title: getText('aiAgent'),
      description: language === 'ar'
        ? 'تنفيذ المهام بواسطة Agent واحد.'
        : 'Tasks performed by a single AI Agent.'
    },
    {
      id: 'multiAgent',
      title: getText('multiAgent'),
      description: language === 'ar'
        ? 'توزيع المهام بين Agents متخصصين يعملون كفريق.'
        : 'Tasks distributed among specialized agents working as a team.'
    }
  ];

  let selectedView = views.find(
    (view) => view.id === activeDaySection
  );

  if (!selectedView) {
    selectedView = views[0];
    activeDaySection = selectedView.id;
  }

  const activeGroup = selectedView.group;

  const visibleViews = views.filter(
    (view) => view.group === activeGroup
  );

  function renderMainToggle(group) {
    const isActive = activeGroup === group.id;

    return `
      <button
        type="button"
        class="rp-day-main-toggle-button ${isActive ? 'is-active' : ''}"
        data-day-group="${escapeHTML(group.id)}"
        aria-pressed="${isActive}">

        ${escapeHTML(group.title)}

      </button>
    `;
  }

  function renderDayViewButton(view) {
    const isActive = activeDaySection === view.id;

    return `
      <button
        type="button"
        class="rp-day-section-button ${isActive ? 'is-active' : ''}"
        data-day-view="${escapeHTML(view.id)}"
        aria-pressed="${isActive}">

        <span>${escapeHTML(view.title)}</span>

        <small>${view.days.length}</small>

      </button>
    `;
  }

  const activeGroupInfo = mainGroups.find(
    (group) => group.id === activeGroup
  );

  const list = selectedView.days.length
    ? `
      <div class="rp-days-list">
        ${selectedView.days.map((item, index) =>
          renderDayItem(item, index, selectedView.title)
        ).join('')}
      </div>
    `
    : `
      <div class="rp-days-empty">
        <span class="rp-day-empty-graphic">◷</span>
        <p>${escapeHTML(getText('noDays'))}</p>
      </div>
    `;

  return `
    <section class="rp-day-hero">

      <div class="rp-day-sun" aria-hidden="true">◷</div>

      <span class="rp-overline">
        07 / REAL WORK, REAL ROUTINES
      </span>

      <h3>${escapeHTML(getText('dayTitle'))}</h3>

      <p>${escapeHTML(getText('dayIntro'))}</p>

    </section>

    <div class="rp-day-main-toggle" role="group">

      ${mainGroups.map(renderMainToggle).join('')}

    </div>

    <section class="rp-day-navigation">

      <div class="rp-day-group-heading">

        <h4>${escapeHTML(activeGroupInfo.title)}</h4>

        <p>${escapeHTML(activeGroupInfo.description)}</p>

      </div>

      <div class="rp-day-section-list">

        ${visibleViews.map(renderDayViewButton).join('')}

      </div>

    </section>

    <section class="rp-selected-day-section">

      <div class="rp-day-list-head">

        <div>
          <span class="rp-overline">
            ${escapeHTML(getText('dayWorkflow'))}
          </span>

          <h4>${escapeHTML(selectedView.title)}</h4>

          ${selectedView.description
            ? `<p>${escapeHTML(selectedView.description)}</p>`
            : ''
          }
        </div>

        <span class="rp-day-count">
          ${selectedView.days.length}
        </span>

      </div>

      ${list}

    </section>

    ${renderLocalNote()}
  `;
}


  /* =========================================================
   * 14. LOCAL NOTE
   * ======================================================= */

  function renderLocalNote() {
    return `
      <p class="rp-local-note">
        ◉ ${escapeHTML(getText('savingNote'))}
      </p>
    `;
  }

  /* =========================================================
   * 15. TAB CONTENT ROUTER
   * ======================================================= */

  function renderTabContent() {
    switch (activeTab) {
      case 'overview':
        return renderOverview();

      case 'visual':
        return renderSources();

      case 'knowledge':
      case 'tools':
      case 'practice':
        return renderLibrary(activeTab);

      case 'day':
        return renderDay();

      case 'troubleshooting':
        return renderTroubleshooting();

      default:
        return renderOverview();
    }
  }

  /* =========================================================
   * 16. MAIN RENDER
   * ======================================================= */

  function render() {
    if (!content || !activeProfile) return;

    const tabs = tabDefinitions.map((tab) => `
      <button
        type="button"
        role="tab"
        data-profile-tab="${tab.key}"
        aria-selected="${activeTab === tab.key}"
        class="${activeTab === tab.key ? 'is-active' : ''}">

        <span>${tab.number}</span>

        ${escapeHTML(getText(tab.uiKey))}

      </button>
    `).join('');

    const roleTitle = getText('title');
    const arabicTitle = getText('arabicTitle');

    content.innerHTML = `

      <div class="rp-profile-heading">

        <div class="rp-breadcrumb">

          <span>${escapeHTML(getText('crumb'))}</span>

          <span class="rp-breadcrumb-arrow">/</span>

          <span>${escapeHTML(getText('level'))}</span>

        </div>

        <div class="rp-title-row">

          <div>

            <span class="rp-role-icon" aria-hidden="true">↗</span>

            <h1 id="roleProfileTitle">
              ${escapeHTML(roleTitle)}
            </h1>

            <p class="rp-arabic-title">
              ${escapeHTML(arabicTitle)}
            </p>

          </div>

          <div class="rp-level-badge">
            <span></span>
            ${escapeHTML(sharedText[language].careerPath)}
          </div>

        </div>

        <p class="rp-profile-intro">
          ${escapeHTML(getText('intro'))}
        </p>

      </div>

      <nav
        class="rp-tabs"
        role="tablist"
        aria-label="${escapeHTML(getText('tabList'))}">

        ${tabs}

      </nav>

      <div class="rp-tab-content" role="tabpanel">
        ${renderTabContent()}
      </div>

    `;

    /*
     * تحديث اتجاه المحتوى مع اللغة.
     */
    content.dir = language === 'ar' ? 'rtl' : 'ltr';
    content.lang = language;
  }

  /* =========================================================
   * 17. LOADING / ERROR STATES
   * ======================================================= */

  function renderMessage(message, isError = false) {
    if (!content) return;

    content.innerHTML = `
      <div class="rp-library-empty ${isError ? 'rp-load-error' : ''}">
        <span>${isError ? '!' : '◷'}</span>
        <h4>${escapeHTML(message)}</h4>
        ${isError
          ? `<p>${escapeHTML(sharedText[language].retry)}</p>`
          : ''
        }
      </div>
    `;

    content.dir = language === 'ar' ? 'rtl' : 'ltr';
  }

  /* =========================================================
   * 18. OPEN PROFILE
   * ======================================================= */

  async function openProfile(profileId) {
    if (!dialog || !content) {
      console.error(
        '[RoleProfiles] Missing #roleProfileDialog or #roleProfileContent.'
      );
      return;
    }

    const id = getProfileId(profileId);

    if (!id) {
      console.error('[RoleProfiles] Invalid role ID:', profileId);
      return;
    }

    activeProfile = null;
    activeTab = 'overview';
    activeLevel = 'junior';
    activeDaySection = 'junior';

    if (!dialog.open) {
      dialog.showModal();
    }

    renderMessage(sharedText[language].loading);

    try {
      const profile = await loadProfileScript(id);

      activeProfile = profile;

      render();

      window.dispatchEvent(
        new CustomEvent('role-profile-opened', {
          detail: { role: id }
        })
      );

    } catch (error) {
      console.error('[RoleProfiles] Could not open profile:', error);

      renderMessage(
        sharedText[language].loadError,
        true
      );
    }
  }

  /* =========================================================
   * 19. CLOSE PROFILE
   * ======================================================= */

  function closeProfile() {
    if (!dialog) return;

    if (dialog.open) {
      dialog.close();
    }
  }

  /* =========================================================
   * 20. PLATFORM ACCORDION STATE
   * ======================================================= */

  function getOpenPlatforms() {
    if (!content) return [];

    return Array.from(
      content.querySelectorAll('.rp-platform-card[open]')
    ).map((element) => {
      const summary = element.querySelector('summary');
      const title = summary?.querySelector('.rp-platform-title strong');

      return title?.textContent?.trim();
    }).filter(Boolean);
  }

  function restoreOpenPlatforms(openNames) {
    if (!content || !openNames.length) return;

    content.querySelectorAll('.rp-platform-card').forEach((card) => {
      const title = card.querySelector(
        '.rp-platform-title strong'
      )?.textContent?.trim();

      if (openNames.includes(title)) {
        card.open = true;
      }
    });
  }

  /* =========================================================
   * 21. EVENT LISTENERS
   * ======================================================= */

  /*
   * الحدث الذي ترسله صفحة الأقسام عند الضغط على دور وظيفي.
   *
   * مثال:
   * window.dispatchEvent(new CustomEvent('open-role-profile', {
   *   detail: { role: 'media-buyer' }
   * }));
   */
  window.addEventListener('open-role-profile', (event) => {
    openProfile(event.detail?.role);
  });

  /*
   * استقبال تغيير اللغة من الصفحة الرئيسية.
   *
   * مثال:
   * window.dispatchEvent(new CustomEvent('role-profile-language-change', {
   *   detail: { language: 'en' }
   * }));
   */
  window.addEventListener('role-profile-language-change', (event) => {
    const nextLanguage =
      event.detail?.language === 'en' ? 'en' : 'ar';

    if (nextLanguage === language) return;

    language = nextLanguage;

    if (!dialog?.open || !activeProfile) return;

    const openPlatforms = getOpenPlatforms();

    render();

    restoreOpenPlatforms(openPlatforms);
  });

  /*
   * زر إغلاق الملف.
   */
  closeButton?.addEventListener('click', closeProfile);

  /*
   * النقر على خلفية Dialog يغلق النافذة.
   */
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeProfile();
    }
  });

  /*
   * التنقل بين التبويبات والتبديل بين المستويات.
   * Event Delegation لأن المحتوى يعاد رسمه ديناميكيًا.
   */
  content?.addEventListener('click', (event) => {
    const tabButton = event.target.closest('[data-profile-tab]');

    if (tabButton) {
      const nextTab = tabButton.dataset.profileTab;

      if (!tabDefinitions.some((tab) => tab.key === nextTab)) {
        return;
      }

      activeTab = nextTab;
      render();

      content.querySelector(
        `[data-profile-tab="${activeTab}"]`
      )?.focus();

      return;
    }

    const levelButton = event.target.closest('[data-level]');

    if (levelButton) {
      const nextLevel = levelButton.dataset.level;

      if (!['junior', 'senior'].includes(nextLevel)) {
        return;
      }

      activeLevel = nextLevel;
      render();

      content.querySelector(
        `[data-level="${activeLevel}"]`
      )?.focus();
    }


const dayGroupButton = event.target.closest('[data-day-group]');

if (dayGroupButton) {
  const nextGroup = dayGroupButton.dataset.dayGroup;

  const availableViews = getDayViews().filter(
    (view) => view.group === nextGroup
  );

  if (!availableViews.length) return;

  activeDaySection = availableViews[0].id;

  render();
  return;
}


    const dayViewButton = event.target.closest('[data-day-view]');

    if (dayViewButton) {
      const nextView = dayViewButton.dataset.dayView;

      const availableViews = getDayViews();

      if (!availableViews.some((view) => view.id === nextView)) {
        return;
      }

      activeDaySection = nextView;

      render();

      content.querySelector(
        `[data-day-view="${activeDaySection}"]`
      )?.focus();
    }
  });

  /*
   * إعلان إغلاق الملف.
   */
  dialog?.addEventListener('close', () => {
    const closedRole = activeProfile?.id || null;

    activeProfile = null;

    window.dispatchEvent(
      new CustomEvent('role-profile-closed', {
        detail: { role: closedRole }
      })
    );
  });

  /* =========================================================
   * 22. PUBLIC API
   * واجهة المحرك التي تستخدمها ملفات التخصصات والصفحة الرئيسية
   * ======================================================= */

  window.RoleProfiles = {
    register: registerProfile,

    open: openProfile,

    close: closeProfile,

    get: (id) => registry.get(getProfileId(id)) || null,

    has: (id) => registry.has(getProfileId(id)),

    getRegisteredIds: () => Array.from(registry.keys()),

    setLanguage: (nextLanguage) => {
      language = nextLanguage === 'en' ? 'en' : 'ar';

      if (dialog?.open && activeProfile) {
        const openPlatforms = getOpenPlatforms();

        render();

        restoreOpenPlatforms(openPlatforms);
      }
    }
  };

})();
