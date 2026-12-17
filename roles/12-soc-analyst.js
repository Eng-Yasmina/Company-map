(() => {
  "use strict";

  /* =========================================================
   * 1. SOC Analyst DATA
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
          title: "John Hammond",
          url: "https://www.youtube.com/@_JohnHammond",
          note: "شرح عملي للتحقيقات الأمنية وتحليل البرمجيات الخبيثة وCTF وBlue Team ومفاهيم اكتشاف التهديدات.",
        },
        {
          id: "youtube-2",
          title: "13Cubed",
          url: "https://www.youtube.com/@13Cubed",
          note: "متخصص في Windows Forensics وتحليل السجلات وThreat Hunting والتحقيق في الأنشطة المشبوهة.",
        },
        {
          id: "youtube-3",
          title: "Splunk",
          url: "https://www.youtube.com/@splunk",
          note: "شروحات استخدام Splunk في جمع السجلات والبحث والتحليل الأمني ومراقبة الأحداث وبناء التنبيهات.",
        },
        {
          id: "youtube-4",
          title: "Microsoft Security",
          url: "https://www.youtube.com/@MicrosoftSecurity",
          note: "محتوى عن Microsoft Sentinel وDefender وSecurity Operations وتحليل التهديدات.",
        },
        {
          id: "youtube-5",
          title: "Security Onion",
          url: "https://www.youtube.com/@SecurityOnion",
          note: "شرح أدوات Network Security Monitoring وتحليل حركة الشبكة والتنبيهات الأمنية.",
        },
        {
          id: "youtube-6",
          title: "SANS Institute",
          url: "https://www.youtube.com/@SANSInstitute",
          note: "محاضرات ومناقشات متخصصة في SOC Operations وIncident Response وThreat Hunting.",
        },
        {
          id: "youtube-7",
          title: "HackerSploit",
          url: "https://www.youtube.com/@HackerSploit",
          note: "شروحات تقنية في الأمن السيبراني وتحليل الشبكات وأساسيات الاختبار الأمني والدفاع.",
        },
        {
          id: "youtube-8",
          title: "David Bombal",
          url: "https://www.youtube.com/@davidbombal",
          note: "شرح الشبكات والبروتوكولات وتحليل حركة البيانات وأساسيات البنية التحتية التي يحتاجها محلل SOC.",
        },
        {
          id: "youtube-9",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شرح مفاهيم SIEM وXDR وThreat Intelligence وIncident Response وأساسيات تقنيات الأمن المؤسسي.",
        },
        {
          id: "youtube-10",
          title: "CyberDefenders",
          url: "https://www.youtube.com/@CyberDefenders",
          note: "محتوى تدريبي يركز على Blue Team والتحقيق في الحوادث وتحليل الأدلة والسجلات الأمنية.",
        },
      ],
      facebook: [
        {
          id: "facebook-1",
          title: "Splunk",
          url: "https://www.facebook.com/splunk/",
          note: "متابعة تحديثات منصة Splunk ومحتوى Security Analytics وعمليات المراقبة الأمنية.",
        },
        {
          id: "facebook-2",
          title: "Microsoft Security",
          url: "https://www.facebook.com/MicrosoftSecurity/",
          note: "متابعة أخبار وحلول Microsoft الأمنية ومنتجات الحماية والمراقبة.",
        },
        {
          id: "facebook-3",
          title: "SANS Institute",
          url: "https://www.facebook.com/SANSInstitute/",
          note: "متابعة المحتوى التعليمي والفعاليات المتعلقة بالدفاع السيبراني والاستجابة للحوادث.",
        },
        {
          id: "facebook-4",
          title: "Cisco",
          url: "https://www.facebook.com/Cisco/",
          note: "متابعة موضوعات الشبكات والبنية التحتية وأمن المؤسسات.",
        },
      ],
      instagram: [
        {
          id: "instagram-1",
          title: "SANS Institute",
          url: "https://www.instagram.com/sansorg/",
          note: "محتوى وفعاليات ومعلومات تعليمية في الأمن السيبراني والدفاع والتحقيقات.",
        },
        {
          id: "instagram-2",
          title: "Splunk",
          url: "https://www.instagram.com/splunk/",
          note: "متابعة أخبار المنصة ومجتمع المستخدمين وموضوعات تحليل البيانات الأمنية.",
        },
        {
          id: "instagram-3",
          title: "Microsoft Security",
          url: "https://www.instagram.com/microsoftsecurity/",
          note: "متابعة مستجدات الأمن المؤسسي وحلول Microsoft للحماية والكشف عن التهديدات.",
        },
        {
          id: "instagram-4",
          title: "Cisco",
          url: "https://www.instagram.com/cisco/",
          note: "محتوى عن الشبكات والأمن والبنية التقنية للمؤسسات.",
        },
      ],
      tiktok: [
        {
          id: "tiktok-1",
          title: "John Hammond",
          url: "https://www.tiktok.com/@_johnhammond",
          note: "مقاطع تقنية مختصرة عن الأمن السيبراني والتحقيقات والتهديدات الرقمية.",
        },
        {
          id: "tiktok-2",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "محتوى تقني عام يساعد على متابعة مستجدات منتجات Microsoft، وليس بديلًا عن مصادر Security Operations المتخصصة.",
        },
        {
          id: "tiktok-3",
          title: "Cisco",
          url: "https://www.tiktok.com/@cisco",
          note: "محتوى مختصر عن الشبكات والتقنيات والأمن الرقمي.",
        },
      ],
      communities: [
        {
          id: "community-1",
          title: "CyberDefenders",
          url: "https://cyberdefenders.org/",
          note: "منصة تدريب عملية لمحللي Blue Team وSOC، تحتوي على سيناريوهات تحقيق وتحليل سجلات وحركة شبكات وأدلة رقمية.",
        },
        {
          id: "community-2",
          title: "TryHackMe",
          url: "https://tryhackme.com/",
          note: "مجتمع ومنصة تدريبية تقدم مسارات SOC Level 1 وتدريبات على SIEM وEDR وتحليل التنبيهات والاستجابة للحوادث.",
        },
        {
          id: "community-3",
          title: "Blue Team Labs Online",
          url: "https://blueteamlabs.online/",
          note: "تدريبات وتحديات دفاعية تحاكي مهام SOC Analyst في تحليل الأدلة الرقمية والتحقيق في الحوادث.",
        },
        {
          id: "community-4",
          title: "SANS Internet Storm Center",
          url: "https://isc.sans.edu/",
          note: "متابعة التهديدات والنشاطات المشبوهة على الإنترنت وتحليلات الحوادث ومؤشرات الهجمات.",
        },
        {
          id: "community-5",
          title: "MITRE ATT&CK",
          url: "https://attack.mitre.org/",
          note: "قاعدة معرفة تساعد المحللين على فهم تكتيكات وتقنيات المهاجمين وربطها بالأحداث ومؤشرات الكشف.",
        },
        {
          id: "community-6",
          title: "Splunk Community",
          url: "https://community.splunk.com/",
          note: "مجتمع لمناقشة استفسارات Splunk وكتابة SPL Queries وتحليل البيانات وبناء لوحات المراقبة.",
        },
        {
          id: "community-7",
          title: "Microsoft Tech Community - Security",
          url: "https://techcommunity.microsoft.com/category/microsoft-security",
          note: "مناقشات ومقالات متخصصة حول Microsoft Sentinel وDefender وحلول الأمن المؤسسي.",
        },
        {
          id: "community-8",
          title: "Reddit - r/SecurityOnion",
          url: "https://www.reddit.com/r/securityonion/",
          note: "مناقشات حول Security Onion ومراقبة الشبكات وتحليل التنبيهات وأدوات Blue Team.",
        },
        {
          id: "community-9",
          title: "Reddit - r/cybersecurity",
          url: "https://www.reddit.com/r/cybersecurity/",
          note: "مجتمع عام لمناقشة الأخبار والوظائف والتحديات والمسارات المهنية في الأمن السيبراني.",
        },
        {
          id: "community-10",
          title: "Reddit - r/blueteamsec",
          url: "https://www.reddit.com/r/blueteamsec/",
          note: "مجتمع متخصص في الدفاع السيبراني ومشاركة أدوات وتقنيات Detection وThreat Hunting.",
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
        title: "NIST Cybersecurity Framework 2.0",
        url: "https://www.nist.gov/cyberframework",
        note: "إطار لفهم وإدارة مخاطر الأمن السيبراني، ويساعد محلل SOC على ربط المراقبة والكشف والاستجابة والتعافي بأهداف الحماية المؤسسية.",
      },
      {
        id: "knowledge-2",
        title: "NIST Incident Response Guidance",
        url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
        note: "مرجع للاستجابة للحوادث الأمنية، وفهم الاستعداد والكشف والتحليل والاحتواء والتعافي وتحسين إجراءات التعامل مع الحوادث.",
      },
      {
        id: "knowledge-3",
        title: "MITRE ATT&CK Framework",
        url: "https://attack.mitre.org/",
        note: "قاعدة معرفة لتكتيكات وتقنيات المهاجمين، تُستخدم في تحليل سلوك التهديدات وتصنيف التنبيهات وتطوير قواعد الكشف.",
      },
      {
        id: "knowledge-4",
        title: "MITRE D3FEND",
        url: "https://d3fend.mitre.org/",
        note: "قاعدة معرفة للضوابط والتقنيات الدفاعية التي تساعد على فهم كيفية مواجهة تقنيات الهجوم.",
      },
      {
        id: "knowledge-5",
        title: "NIST NICE Workforce Framework",
        url: "https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center",
        note: "مرجع لفهم مهام ومهارات ومسؤوليات وظائف الأمن السيبراني، بما فيها مهام Security Operations والتحليل والمراقبة.",
      },
      {
        id: "knowledge-6",
        title: "TryHackMe SOC Level 1 Path",
        url: "https://tryhackme.com/path/outline/blueteam",
        note: "مسار تدريبي عملي يغطي عمليات SOC وفرز التنبيهات ومراقبة الأنظمة واستخدام SIEM وEDR والتحقيق الأولي في الحوادث.",
      },
      {
        id: "knowledge-7",
        title: "CyberDefenders SOC Analyst Tier 1",
        url: "https://cyberdefenders.org/tracks/soc-analyst-tier-1/",
        note: "تدريبات عملية للمستوى الأول في SOC تشمل تحليل السجلات وحركة الشبكات والتحقيق في التنبيهات والحوادث الأمنية.",
      },
      {
        id: "knowledge-8",
        title: "Blue Team Labs Online",
        url: "https://blueteamlabs.online/",
        note: "مختبرات دفاعية عملية للتدرب على التحقيقات الأمنية وتحليل الأدلة الرقمية وملفات الشبكات وسجلات الأنظمة.",
      },
      {
        id: "knowledge-9",
        title: "Microsoft Sentinel Skill-Up Training",
        url: "https://learn.microsoft.com/en-us/azure/sentinel/skill-up-resources",
        note: "مسار تعليمي شامل يغطي دورة عمل SOC باستخدام Sentinel، من جمع السجلات وتطبيعها إلى بناء Analytics Rules والتحقيق والاستجابة وThreat Hunting.",
      },
      {
        id: "knowledge-10",
        title: "Microsoft Learn - Sentinel Documentation",
        url: "https://learn.microsoft.com/en-us/azure/sentinel/",
        note: "التوثيق الرسمي لمنصة Microsoft Sentinel، ويشرح Data Connectors وAnalytics Rules وIncidents وWorkbooks وAutomation.",
      },
      {
        id: "knowledge-11",
        title: "Microsoft Learn - Kusto Query Language",
        url: "https://learn.microsoft.com/en-us/kusto/query/",
        note: "مرجع لتعلم KQL المستخدم في البحث وتحليل السجلات وبناء الاستعلامات داخل Microsoft Sentinel وخدمات Microsoft الأخرى.",
      },
      {
        id: "knowledge-12",
        title: "Splunk Security Learning Resources",
        url: "https://www.splunk.com/en_us/training.html",
        note: "مواد تدريبية لتعلم Splunk والبحث باستخدام SPL وتحليل البيانات الأمنية وبناء التقارير والتنبيهات.",
      },
      {
        id: "knowledge-13",
        title: "Splunk Search Tutorial",
        url: "https://docs.splunk.com/Documentation/Splunk/latest/SearchTutorial/WelcometotheSearchTutorial",
        note: "دليل عملي لفهم البحث في Splunk واستخدام الحقول والفلاتر وتجميع الأحداث وتحليل البيانات.",
      },
      {
        id: "knowledge-14",
        title: "Elastic Security Documentation",
        url: "https://www.elastic.co/guide/en/security/current/index.html",
        note: "التوثيق الرسمي لـ Elastic Security، ويشرح اكتشاف التهديدات وإدارة التنبيهات والتحقيق في الأحداث الأمنية.",
      },
      {
        id: "knowledge-15",
        title: "Wazuh Documentation",
        url: "https://documentation.wazuh.com/current/",
        note: "مرجع لتعلم مراقبة الأجهزة وتحليل السجلات واكتشاف الثغرات ومراقبة سلامة الملفات والاستجابة الأمنية باستخدام Wazuh.",
      },
      {
        id: "knowledge-16",
        title: "Security Onion Documentation",
        url: "https://docs.securityonion.net/en/2.4/",
        note: "دليل لمنصة Network Security Monitoring التي تجمع أدوات تحليل الشبكات والسجلات والتنبيهات والتحقيقات.",
      },
      {
        id: "knowledge-17",
        title: "Wireshark User Guide",
        url: "https://www.wireshark.org/docs/wsug_html_chunked/",
        note: "مرجع لتعلم تحليل Packet Captures وفهم البروتوكولات والاتصالات الشبكية والتحقيق في حركة البيانات.",
      },
      {
        id: "knowledge-18",
        title: "Zeek Documentation",
        url: "https://docs.zeek.org/",
        note: "تعلم استخدام Zeek لتحليل حركة الشبكة وإنشاء سجلات غنية بالتفاصيل تساعد في اكتشاف الأنشطة غير المعتادة.",
      },
      {
        id: "knowledge-19",
        title: "Suricata Documentation",
        url: "https://docs.suricata.io/",
        note: "دليل لنظام Network Threat Detection وIDS/IPS، مع شرح قواعد الكشف وتحليل التنبيهات وحركة الشبكة.",
      },
      {
        id: "knowledge-20",
        title: "Snort Documentation",
        url: "https://docs.snort.org/",
        note: "مرجع لتعلم أنظمة كشف ومنع التسلل المعتمدة على قواعد التوقيعات وتحليل حركة الشبكات.",
      },
      {
        id: "knowledge-21",
        title: "Sysmon Documentation",
        url: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
        note: "شرح أداة Sysmon لجمع أحداث تفصيلية عن العمليات والاتصالات وتغييرات النظام، وهي بيانات مفيدة للتحقيقات الأمنية.",
      },
      {
        id: "knowledge-22",
        title: "Windows Security Auditing",
        url: "https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/basic-audit-logon-events",
        note: "مرجع لفهم Windows Security Events وسجلات تسجيل الدخول والأنشطة المرتبطة بالحسابات والأجهزة.",
      },
      {
        id: "knowledge-23",
        title: "Linux Audit Documentation",
        url: "https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/",
        note: "مواد رسمية لفهم إدارة Linux وسجلات النظام والتدقيق الأمني ومراقبة الأنشطة على الخوادم.",
      },
      {
        id: "knowledge-24",
        title: "OWASP Top 10",
        url: "https://owasp.org/www-project-top-ten/",
        note: "مرجع لفهم أهم مخاطر تطبيقات الويب، ويساعد SOC Analyst على تفسير التنبيهات المتعلقة بالهجمات على التطبيقات.",
      },
      {
        id: "knowledge-25",
        title: "OWASP API Security Top 10",
        url: "https://owasp.org/www-project-api-security/",
        note: "مرجع للمخاطر الأمنية في واجهات API، مثل مشكلات التحكم في الوصول والمصادقة وإساءة استخدام الموارد.",
      },
      {
        id: "knowledge-26",
        title: "CISA Cybersecurity Resources",
        url: "https://www.cisa.gov/topics/cybersecurity-best-practices",
        note: "إرشادات وتنبيهات وموارد رسمية تساعد في متابعة التهديدات وأفضل ممارسات الحماية والاستجابة.",
      },
      {
        id: "knowledge-27",
        title: "CISA Known Exploited Vulnerabilities Catalog",
        url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
        note: "قاعدة للثغرات المعروفة باستغلالها فعليًا، تساعد في تحديد أولويات التنبيهات والثغرات التي تحتاج إلى معالجة عاجلة.",
      },
      {
        id: "knowledge-28",
        title: "FIRST CVSS",
        url: "https://www.first.org/cvss/",
        note: "مرجع لفهم نظام تقييم خطورة الثغرات CVSS وتفسير درجات الخطورة عند مراجعة تقارير الثغرات.",
      },
      {
        id: "knowledge-29",
        title: "VirusTotal Documentation",
        url: "https://docs.virustotal.com/",
        note: "تعلم استخدام معلومات الملفات والنطاقات وعناوين IP والـHashes لإثراء التحقيقات الأمنية ومراجعة مؤشرات الاختراق.",
      },
      {
        id: "knowledge-30",
        title: "SANS Security Operations",
        url: "https://www.sans.org/soc",
        note: "مواد متخصصة في مهام SOC وعمليات الدفاع وتحليل السجلات والشبكات والكشف عن التهديدات والاستجابة للحوادث.",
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
          title: "Security Operations Center (SOC)",
          year: null,
          url: "",
          note: "نموذج تشغيل أمني مركزي لمراقبة أنظمة المؤسسة وشبكاتها وتحليل الأحداث الأمنية والتنسيق بين Detection وInvestigation وIncident Response.",
        },
        {
          id: "before-2",
          title: "Log Management & Analysis",
          year: null,
          url: "",
          note: "جمع سجلات الأنظمة والشبكات والتطبيقات وتوحيدها وتحليلها، مع الاحتفاظ بها لفترات مناسبة لدعم التحقيقات والامتثال.",
        },
        {
          id: "before-3",
          title: "Network Traffic Analysis",
          year: null,
          url: "",
          note: "تحليل حركة الشبكة والبروتوكولات والاتصالات لفهم السلوك الطبيعي واكتشاف الاتصالات غير المعتادة أو المشبوهة.",
        },
        {
          id: "before-4",
          title: "Incident Triage",
          year: null,
          url: "",
          note: "فرز التنبيهات الأولية وتحديد مدى خطورتها ومصداقيتها وتأثيرها، ثم تحديد ما إذا كانت تستحق التصعيد والتحقيق.",
        },
        {
          id: "before-5",
          title: "Alert Prioritization",
          year: null,
          url: "",
          note: "ترتيب التنبيهات حسب Severity وAsset Criticality وThreat Context واحتمالية الاختراق لتوجيه وقت المحلل إلى الحالات الأهم.",
        },
        {
          id: "before-6",
          title: "Incident Response Lifecycle",
          year: 2004,
          url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
          note: "منهجية التعامل مع الحوادث الأمنية بداية من Preparation وDetection & Analysis، ثم Containment وEradication وRecovery واستخلاص الدروس.",
        },
        {
          id: "before-7",
          title: "MITRE ATT&CK Framework",
          year: 2013,
          url: "https://attack.mitre.org/",
          note: "قاعدة معرفة لتكتيكات وتقنيات المهاجمين، تُستخدم لربط سلوك التهديدات بالتنبيهات والأدلة وتقييم تغطية الكشف الدفاعي.",
        },
        {
          id: "before-8",
          title: "Cyber Kill Chain",
          year: 2011,
          url: "https://www.lockheedmartin.com/en-us/capabilities/cyber/cyber-kill-chain.html",
          note: "نموذج لتحليل مراحل الهجوم من الاستطلاع والتجهيز حتى التنفيذ وتحقيق الهدف، ويساعد على فهم نقاط اكتشاف الهجوم وإيقافه.",
        },
        {
          id: "before-9",
          title: "IOC Analysis",
          year: null,
          url: "",
          note: "تحليل Indicators of Compromise مثل عناوين IP والنطاقات وURLs وFile Hashes وربطها بسياق التهديد قبل اتخاذ إجراء.",
        },
        {
          id: "before-10",
          title: "Threat Intelligence Analysis",
          year: null,
          url: "",
          note: "جمع وتحليل معلومات التهديدات من المصادر الداخلية والخارجية لفهم الجهات المهاجمة وأساليبها والبنية التحتية المرتبطة بها.",
        },
        {
          id: "before-11",
          title: "Detection Engineering",
          year: null,
          url: "",
          note: "تصميم وتطوير واختبار قواعد الكشف عن الأنشطة المشبوهة، وتقليل False Positives وتحسين دقة التنبيهات.",
        },
        {
          id: "before-12",
          title: "Correlation Analysis",
          year: null,
          url: "",
          note: "ربط الأحداث القادمة من مصادر مختلفة مثل Endpoint وFirewall وIdentity وCloud Logs للوصول إلى صورة أوضح للحادث.",
        },
        {
          id: "before-13",
          title: "Digital Forensics Fundamentals",
          year: null,
          url: "",
          note: "جمع الأدلة الرقمية وحفظ سلامتها وتحليل آثار الأنظمة والملفات والذاكرة وسجلات الأحداث لدعم التحقيق الأمني.",
        },
        {
          id: "before-14",
          title: "Root Cause Analysis",
          year: null,
          url: "",
          note: "تحديد السبب الجذري للحادث بدل الاكتفاء بمعالجة الأعراض، وفهم نقطة الدخول والثغرات أو الإعدادات التي سمحت بحدوثه.",
        },
        {
          id: "before-15",
          title: "MITRE ATT&CK Mapping",
          year: null,
          url: "",
          note: "ربط الأدلة والتصرفات المرصودة بتقنيات ATT&CK المناسبة، وتوثيق التكتيكات المحتملة دون اعتبار كل تطابق دليلًا قاطعًا على الاختراق.",
        },
        {
          id: "before-16",
          title: "Threat Hunting",
          year: null,
          url: "",
          note: "البحث الاستباقي عن أنشطة تهديد لم تنتج عنها تنبيهات واضحة، باستخدام فرضيات وتحليل السجلات وسلوك الأجهزة والشبكات.",
        },
        {
          id: "before-17",
          title: "False Positive Management",
          year: null,
          url: "",
          note: "مراجعة التنبيهات غير الصحيحة وتحديد أسبابها وتحسين Detection Rules والـTuning لتقليل الضوضاء دون إخفاء تهديدات حقيقية.",
        },
        {
          id: "before-18",
          title: "Security Incident Documentation",
          year: null,
          url: "",
          note: "توثيق Timeline والأدلة والتحليلات والإجراءات المتخذة ونتائج التحقيق وسبب الإغلاق أو التصعيد بطريقة قابلة للمراجعة.",
        },
        {
          id: "before-19",
          title: "SOC Performance Metrics",
          year: null,
          url: "",
          note: "قياس أداء مركز العمليات باستخدام مؤشرات مثل MTTD وMTTR وMean Time to Triage وFalse Positive Rate وAlert Backlog وIncident Escalation Rate.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Bash",
          year: 1989,
          url: "https://www.gnu.org/software/bash/",
          note: "واجهة أوامر للتعامل مع Linux وجمع السجلات والبحث في الملفات وتشغيل أدوات التحليل وأتمتة المهام اليومية.",
        },
        {
          id: "tool-2",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "كتابة Scripts لأتمتة تحليل السجلات ومعالجة البيانات واستخراج مؤشرات الاختراق والتعامل مع APIs وبناء أدوات مساعدة للتحقيق.",
        },
        {
          id: "tool-3",
          title: "Zeek",
          year: 1995,
          url: "https://zeek.org/",
          note: "منصة Network Security Monitoring تحلل حركة الشبكة وتحولها إلى سجلات منظمة تساعد على التحقيق واكتشاف الاتصالات والسلوكيات غير الطبيعية.",
        },
        {
          id: "tool-4",
          title: "Windows Event Viewer",
          year: 1996,
          url: "https://learn.microsoft.com/en-us/shows/inside/event-viewer",
          note: "أداة مدمجة في Windows لمراجعة سجلات النظام والأمان والتطبيقات وتحليل أحداث تسجيل الدخول والأخطاء والأنشطة غير المعتادة.",
        },
        {
          id: "tool-5",
          title: "Nmap",
          year: 1997,
          url: "https://nmap.org/",
          note: "اكتشاف الأجهزة والخدمات والمنافذ داخل الشبكات المصرح بفحصها، ويساعد في فهم الأصول والتعرض الشبكي.",
        },
        {
          id: "tool-6",
          title: "Wireshark",
          year: 1998,
          url: "https://www.wireshark.org/",
          note: "تحليل Packet Captures وفحص البروتوكولات والاتصالات وتحديد الأنشطة غير المعتادة ومشكلات حركة البيانات.",
        },
        {
          id: "tool-7",
          title: "Snort",
          year: 1998,
          url: "https://www.snort.org/",
          note: "محرك IDS/IPS يعتمد على قواعد تحليل حركة الشبكة واكتشاف الأنماط المرتبطة بالتهديدات وإصدار التنبيهات.",
        },
        {
          id: "tool-8",
          title: "Nessus",
          year: 1998,
          url: "https://www.tenable.com/products/nessus",
          note: "ماسح للثغرات الأمنية يساعد على تحديد الأنظمة والخدمات المتأثرة، ويستخدمه محلل SOC بالتعاون مع فريق Vulnerability Management.",
        },
        {
          id: "tool-9",
          title: "IBM QRadar SIEM",
          year: 2003,
          url: "https://www.ibm.com/products/qradar-siem",
          note: "منصة SIEM لجمع الأحداث الأمنية وربطها وتحليلها وتحديد الأنشطة غير المعتادة داخل بيئات المؤسسات.",
        },
        {
          id: "tool-10",
          title: "Splunk Enterprise Security",
          year: 2011,
          url: "https://www.splunk.com/en_us/products/splunk-enterprise-security.html",
          note: "منصة Security Analytics وSIEM للبحث في البيانات الأمنية وربط الأحداث وإدارة التنبيهات والتحقيقات باستخدام SPL.",
        },
        {
          id: "tool-11",
          title: "VirusTotal",
          year: 2004,
          url: "https://www.virustotal.com/",
          note: "خدمة لفحص الملفات والروابط والنطاقات وعناوين IP والاستفادة من نتائج محركات الكشف ومعلومات التهديدات.",
        },
        {
          id: "tool-12",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات Scripts وقواعد الكشف وملفات الإعداد والتوثيق، مع إمكانية مراجعة التغييرات والعمل الجماعي.",
        },
        {
          id: "tool-13",
          title: "PowerShell",
          year: 2006,
          url: "https://learn.microsoft.com/en-us/powershell/",
          note: "إدارة Windows Systems وجمع المعلومات والأحداث وأتمتة مهام التحقيق والتحليل الأمني.",
        },
        {
          id: "tool-14",
          title: "Shodan",
          year: 2009,
          url: "https://www.shodan.io/",
          note: "محرك بحث عن الأجهزة والخدمات المتصلة بالإنترنت، يساعد في فهم التعرض الخارجي للأصول ضمن أعمال التقييم المصرح بها.",
        },
        {
          id: "tool-15",
          title: "Security Onion",
          year: 2009,
          url: "https://securityonionsolutions.com/",
          note: "منصة مفتوحة المصدر لمراقبة أمن الشبكات وتحليل حركة البيانات والتنبيهات والسجلات من خلال مجموعة أدوات متكاملة.",
        },
        {
          id: "tool-16",
          title: "Autopsy",
          year: 2009,
          url: "https://www.autopsy.com/",
          note: "أداة Digital Forensics لتحليل صور الأقراص والملفات والآثار الرقمية عند الحاجة إلى تحقيق جنائي رقمي.",
        },
        {
          id: "tool-17",
          title: "Suricata",
          year: 2009,
          url: "https://suricata.io/",
          note: "محرك IDS/IPS وNetwork Security Monitoring لتحليل حركة المرور واكتشاف الأنشطة الضارة باستخدام قواعد الكشف.",
        },
        {
          id: "tool-18",
          title: "MISP",
          year: 2012,
          url: "https://www.misp-project.org/",
          note: "منصة مفتوحة المصدر لإدارة ومشاركة مؤشرات التهديدات الأمنية وتبادل معلومات الاختراق بين فرق الأمن.",
        },
        {
          id: "tool-19",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار وفهم واجهات API، وقد يستخدمه المحلل عند التحقيق في تنبيهات مرتبطة باتصالات التطبيقات والخدمات.",
        },
        {
          id: "tool-20",
          title: "YARA",
          year: 2013,
          url: "https://virustotal.github.io/yara/",
          note: "إنشاء قواعد للتعرف على أنماط وخصائص الملفات، وتستخدم في تصنيف وتحليل عينات البرمجيات الضارة.",
        },
        {
          id: "tool-21",
          title: "MITRE ATT&CK Navigator",
          year: 2017,
          url: "https://mitre-attack.github.io/attack-navigator/",
          note: "أداة مرئية لاستكشاف تقنيات المهاجمين وتنظيم التغطية الدفاعية ومقارنة قدرات الكشف وتحديد الفجوات.",
        },
        {
          id: "tool-22",
          title: "Jupyter",
          year: 2014,
          url: "https://jupyter.org/",
          note: "بيئة تفاعلية لتحليل البيانات الأمنية وتجربة Python وتوثيق خطوات التحليل والرسوم والاستنتاجات.",
        },
        {
          id: "tool-23",
          title: "Sysmon",
          year: 2014,
          url: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
          note: "أداة من Microsoft Sysinternals لتسجيل أحداث تفصيلية عن العمليات والاتصالات وتغييرات النظام على Windows لدعم التحقيق الأمني.",
        },
        {
          id: "tool-24",
          title: "Wazuh",
          year: 2015,
          url: "https://wazuh.com/",
          note: "منصة مفتوحة المصدر لمراقبة الأجهزة وتحليل السجلات واكتشاف الثغرات ومراقبة سلامة الملفات والكشف عن التهديدات.",
        },
        {
          id: "tool-25",
          title: "Sigma",
          year: 2016,
          url: "https://sigmahq.io/",
          note: "صيغة مفتوحة لكتابة قواعد كشف التهديدات اعتمادًا على السجلات، ويمكن تحويل القواعد إلى صيغ تناسب منصات SIEM مختلفة.",
        },
        {
          id: "tool-26",
          title: "CyberChef",
          year: 2016,
          url: "https://gchq.github.io/CyberChef/",
          note: "أداة لمعالجة البيانات وتحويلها وفك ترميزها وتحليل النصوص والبيانات المرمزة أثناء التحقيقات الأمنية.",
        },
        {
          id: "tool-27",
          title: "TheHive",
          year: 2016,
          url: "https://thehive-project.org/",
          note: "منصة لإدارة الحوادث الأمنية والتحقيقات والمهام والتعاون بين أعضاء فريق Incident Response.",
        },
        {
          id: "tool-28",
          title: "AbuseIPDB",
          year: 2017,
          url: "https://www.abuseipdb.com/",
          note: "التحقق من سمعة عناوين IP ومراجعة البلاغات المرتبطة بالأنشطة المسيئة أو المشبوهة لإثراء التحقيقات.",
        },
        {
          id: "tool-29",
          title: "URLhaus",
          year: 2017,
          url: "https://urlhaus.abuse.ch/",
          note: "قاعدة معلومات عن روابط توزيع البرمجيات الضارة، تساعد في إثراء التحقيقات المتعلقة بالروابط المشبوهة.",
        },
        {
          id: "tool-30",
          title: "Velociraptor",
          year: 2018,
          url: "https://docs.velociraptor.app/",
          note: "منصة مفتوحة المصدر لجمع الأدلة من الأجهزة والاستعلام عنها ودعم Digital Forensics and Incident Response.",
        },
        {
          id: "tool-31",
          title: "OpenCTI",
          year: 2018,
          url: "https://filigran.io/solutions/opencti/",
          note: "منصة لإدارة Threat Intelligence وربط مؤشرات الاختراق والجهات والأنشطة والتقنيات ضمن سياق موحد.",
        },
        {
          id: "tool-32",
          title: "Elastic Security",
          year: 2019,
          url: "https://www.elastic.co/security",
          note: "منصة للكشف عن التهديدات ومراقبة الأحداث الأمنية وتحليل التنبيهات وإجراء التحقيقات باستخدام Elastic Stack.",
        },
        {
          id: "tool-33",
          title: "Microsoft Sentinel",
          year: 2019,
          url: "https://azure.microsoft.com/en-us/products/microsoft-sentinel",
          note: "منصة SIEM وSOAR سحابية لجمع السجلات وربط الأحداث وتحليل التنبيهات وإدارة الحوادث وأتمتة الاستجابة.",
        },
        {
          id: "tool-34",
          title: "Palo Alto Cortex XDR",
          year: 2019,
          url: "https://www.paloaltonetworks.com/cortex/cortex-xdr",
          note: "منصة للكشف والاستجابة للتهديدات عبر ربط بيانات الأجهزة والشبكات والسحابة وتحليل الحوادث.",
        },
        {
          id: "tool-35",
          title: "Nuclei",
          year: 2020,
          url: "https://docs.projectdiscovery.io/tools/nuclei/overview",
          note: "أداة فحص تعتمد على Templates لاكتشاف مشكلات أمنية معروفة في الأصول والخدمات ضمن نطاق مصرح به.",
        },
        {
          id: "tool-36",
          title: "Shuffle SOAR",
          year: 2021,
          url: "https://shuffler.io/",
          note: "منصة SOAR لأتمتة إجراءات الاستجابة وربط أدوات الأمن وتنفيذ Workflows لتقليل المهام اليدوية.",
        },
        {
          id: "tool-37",
          title: "Microsoft Defender XDR",
          year: 2022,
          url: "https://www.microsoft.com/en-us/security/business/endpoint-security/microsoft-defender-xdr",
          note: "منصة XDR تربط إشارات التهديدات من الأجهزة والهويات والبريد والتطبيقات لتسهيل التحقيق والاستجابة الموحدة.",
        },
        {
          id: "tool-38",
          title: "CrowdStrike Falcon",
          year: 2013,
          url: "https://www.crowdstrike.com/platform/",
          note: "منصة Endpoint Security وEDR/XDR لمراقبة الأجهزة وتحليل سلوك العمليات واكتشاف الأنشطة المشبوهة.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في شرح سجلات وأحداث أمنية بعد إزالة البيانات الحساسة، وتلخيص تقارير الحوادث وصياغة استعلامات أولية وشرح مفاهيم MITRE ATT&CK. يجب التحقق من النتائج وعدم رفع بيانات المؤسسة السرية.",
        },
        {
          id: "ai-2",
          title: "Microsoft Security Copilot",
          year: 2024,
          url: "https://www.microsoft.com/en-us/security/business/ai-machine-learning/microsoft-security-copilot",
          note: "مساعد AI متخصص في الأمن السيبراني لدعم التحقيق في الحوادث وتحليل التهديدات وتلخيص التنبيهات والعمل مع بيانات وأدوات Microsoft Security وفق الصلاحيات المتاحة.",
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
        title: "Security Alert Triage",
        note: "استقبل مجموعة تنبيهات من SIEM، وصنّفها حسب الخطورة والأولوية ومصداقية المؤشرات وتأثير الأصل المتأثر، ثم حدد التنبيهات التي تحتاج إلى تحقيق فوري أو تصعيد.",
      },
      {
        id: "practice-2",
        title: "SIEM Log Investigation",
        note: "اجمع سجلات من Windows وLinux وFirewall، وابحث عن الأحداث المرتبطة بمستخدم أو جهاز أو عنوان IP محدد، ثم اربطها زمنيًا لتكوين صورة أولية عن النشاط.",
      },
      {
        id: "practice-3",
        title: "Failed Login Investigation",
        note: "حلل سجلات محاولات تسجيل الدخول الفاشلة، وحدد الحسابات المتأثرة ومصادر المحاولات وتكرارها، وقارنها بسلوك المستخدم الطبيعي لتقييم احتمال Password Spraying أو Brute Force.",
      },
      {
        id: "practice-4",
        title: "Successful Login Anomaly Analysis",
        note: "افحص تسجيل دخول ناجحًا من جهاز أو موقع غير معتاد، وراجع وقت الدخول وسياق المستخدم ومعلومات الجهاز وMFA والأنشطة التي حدثت بعد المصادقة.",
      },
      {
        id: "practice-5",
        title: "Windows Event Log Analysis",
        note: "حلل Windows Security Events وSystem Logs باستخدام Event Viewer أو SIEM، وتعرّف على أحداث تسجيل الدخول وتغييرات الحسابات وتشغيل العمليات والأنشطة الإدارية.",
      },
      {
        id: "practice-6",
        title: "Sysmon Process Investigation",
        note: "استخدم سجلات Sysmon التدريبية لتحليل Process Creation وNetwork Connections وFile Creation، واربط العمليات بالعمليات الأب وهوية المستخدم وتوقيت التنفيذ.",
      },
      {
        id: "practice-7",
        title: "Linux Authentication Log Analysis",
        note: "حلل سجلات المصادقة في Linux، وابحث عن محاولات الدخول الفاشلة والاتصالات الناجحة وتغييرات الصلاحيات واستخدام الحسابات الإدارية.",
      },
      {
        id: "practice-8",
        title: "Phishing Email Investigation",
        note: "افحص رسالة بريد مشبوهة، وراجع Headers وSender Domain والروابط والمرفقات ونتائج فحص السمعة، ثم حدد المستلمين الآخرين المحتمل تأثرهم.",
      },
      {
        id: "practice-9",
        title: "Malicious URL Investigation",
        note: "حلل رابطًا مشبوهًا باستخدام مصادر Threat Intelligence، وافحص النطاق وتاريخ التسجيل وسمعة عنوان IP ونتائج الفحص، ثم وثّق مستوى الخطورة والأدلة.",
      },
      {
        id: "practice-10",
        title: "File Hash Investigation",
        note: "استخرج Hash لملف مشبوه وقارنه بمصادر Threat Intelligence مثل VirusTotal، ثم راجع نتائج الكشف وسياق الملف ومكان ظهوره داخل المؤسسة.",
      },
      {
        id: "practice-11",
        title: "Network Traffic Analysis",
        note: "حلل ملف PCAP باستخدام Wireshark، وحدد مصادر الاتصالات والوجهات والبروتوكولات والأنماط غير المعتادة، واربط النتائج بالتنبيهات الأمنية.",
      },
      {
        id: "practice-12",
        title: "DNS Query Investigation",
        note: "راجع سجلات DNS للبحث عن نطاقات غير مألوفة أو استعلامات متكررة أو أنماط اتصال غير طبيعية، وحدد الأجهزة والمستخدمين المرتبطين بها.",
      },
      {
        id: "practice-13",
        title: "Firewall Alert Investigation",
        note: "حلل تنبيهات Firewall وحالات السماح والمنع، وحدد مصدر الاتصال والوجهة والمنفذ والخدمة، ثم قيّم ما إذا كان الاتصال يتوافق مع سياسة الشبكة.",
      },
      {
        id: "practice-14",
        title: "Brute Force Detection",
        note: "أنشئ قاعدة كشف تدريبية لرصد محاولات المصادقة المتكررة، مع مراعاة عدد المحاولات والفترة الزمنية والحسابات المستهدفة ومصادر الاتصال.",
      },
      {
        id: "practice-15",
        title: "Password Spraying Detection",
        note: "حلل نمط محاولات الدخول التي تستهدف حسابات متعددة باستخدام عدد محدود من كلمات المرور، وصمم منطق كشف يميز النشاط المشبوه عن أخطاء المستخدمين.",
      },
      {
        id: "practice-16",
        title: "PowerShell Activity Investigation",
        note: "راجع سجلات PowerShell والعمليات المرتبطة بها، وحلل مصدر التنفيذ وهوية المستخدم والعملية الأب وسياق النشاط لتحديد ما إذا كان استخدامًا إداريًا مشروعًا.",
      },
      {
        id: "practice-17",
        title: "Suspicious Process Tree Analysis",
        note: "حلل Process Tree صادرًا من EDR، وتتبع العلاقة بين العمليات الأب والتابعة وسطر الأوامر ومستخدم النظام، وحدد الأنماط التي تحتاج إلى تحقيق.",
      },
      {
        id: "practice-18",
        title: "Endpoint Detection Investigation",
        note: "افتح تنبيهًا من EDR، وراجع الجهاز والعملية والملف والمؤشرات المرتبطة به، ثم حدد إجراءات التحقق والاحتواء المناسبة حسب سياسة المؤسسة.",
      },
      {
        id: "practice-19",
        title: "MITRE ATT&CK Mapping",
        note: "خذ مجموعة أحداث من سيناريو أمني تدريبي، واربط سلوك المهاجم المحتمل بتكتيكات وتقنيات MITRE ATT&CK، ثم حدد فرص تحسين الكشف.",
      },
      {
        id: "practice-20",
        title: "Threat Intelligence Enrichment",
        note: "اجمع معلومات إضافية عن IP وDomain وURL وFile Hash من مصادر موثوقة، وسجّل مصدر كل معلومة ودرجة الثقة وحداثة المؤشر.",
      },
      {
        id: "practice-21",
        title: "SIEM Correlation Rule Creation",
        note: "أنشئ قاعدة Correlation Rule تربط عدة أحداث مرتبطة، مثل محاولات الدخول الفاشلة يليها دخول ناجح ثم نشاط غير معتاد، واختبر دقة التنبيه.",
      },
      {
        id: "practice-22",
        title: "KQL Query Development",
        note: "اكتب استعلامات KQL في Microsoft Sentinel للبحث عن محاولات تسجيل الدخول والأجهزة والعمليات والاتصالات، ثم حسّن الاستعلام لتقليل النتائج غير المهمة.",
      },
      {
        id: "practice-23",
        title: "Splunk SPL Investigation",
        note: "استخدم SPL للبحث داخل بيانات تدريبية، واستخرج الأحداث حسب المستخدم والجهاز وعنوان IP، واستخدم التجميع الزمني والإحصاءات لاكتشاف الأنماط.",
      },
      {
        id: "practice-24",
        title: "False Positive Analysis",
        note: "راجع تنبيهًا أمنيًا اتضح أنه ناتج عن نشاط مشروع، وحدد سبب إطلاقه، ثم اقترح تحسينًا للقاعدة يحافظ على قدرتها على اكتشاف التهديدات الحقيقية.",
      },
      {
        id: "practice-25",
        title: "Incident Timeline Creation",
        note: "اجمع الأحداث من SIEM وEDR وFirewall والبريد الإلكتروني، وابنِ تسلسلًا زمنيًا يوضح بداية النشاط المشبوه وتطوره والأجهزة والحسابات المرتبطة به.",
      },
      {
        id: "practice-26",
        title: "Incident Escalation Report",
        note: "اكتب تقرير تصعيد يتضمن ملخص التنبيه والأدلة ومؤشرات الاختراق والأصول المتأثرة ومستوى الثقة والإجراءات المنفذة والتوصيات للفريق المسؤول.",
      },
      {
        id: "practice-27",
        title: "Incident Containment Simulation",
        note: "نفّذ محاكاة مكتبية لحادث اختراق حساب أو إصابة جهاز، وحدد قرارات عزل الجهاز وتعطيل الحساب وإبطال الجلسات وحفظ الأدلة وفق إجراءات المؤسسة.",
      },
      {
        id: "practice-28",
        title: "SOC Playbook Development",
        note: "اكتب Playbook للتعامل مع تنبيه محدد مثل Phishing أو Brute Force، ويشمل خطوات التحقق ومصادر البيانات وشروط التصعيد وإجراءات الإغلاق.",
      },
      {
        id: "practice-29",
        title: "SOC Metrics Dashboard",
        note: "أنشئ Dashboard يعرض عدد التنبيهات والحوادث حسب الخطورة ومتوسط زمن الفرز والتحقيق وMTTD وMTTR ونسبة False Positives والتذاكر المفتوحة.",
      },
      {
        id: "practice-30",
        title: "Detection Coverage Assessment",
        note: "قارن تقنيات MITRE ATT&CK ذات الصلة ببيئة تدريبية بقواعد الكشف الموجودة، وحدد السلوكيات التي لا توجد لها تغطية أو مصادر سجلات كافية.",
      },
      {
        id: "practice-31",
        title: "SOC Shift Handover",
        note: "جهّز تقرير تسليم وردية يتضمن الحوادث المفتوحة والتنبيهات قيد التحقيق والأجهزة المتأثرة والإجراءات السابقة والمخاطر والمهام المطلوبة من الوردية التالية.",
      },
      {
        id: "practice-32",
        title: "End-to-End SOC Investigation",
        note: "نفّذ سيناريو تحقيق متكامل يبدأ باستقبال SIEM Alert، ثم جمع الأدلة وتحليل السجلات وإثراء المؤشرات وربط الأحداث وتحديد نطاق التأثير، وينتهي بتقرير الحادث والتصعيد والتوصيات.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "SIEM Generates Too Many Alerts",
        note: "تستقبل الوردية عددًا ضخمًا من التنبيهات يصعب التعامل معه. راجع قواعد الكشف والعتبات ومصادر البيانات والتكرار، وصنّف التنبيهات حسب الخطورة والسياق دون تعطيل قواعد مهمة.",
      },
      {
        id: "troubleshooting-2",
        title: "High False Positive Rate",
        note: "تنتج قاعدة الكشف تنبيهات كثيرة عن أنشطة مشروعة. حلل الحالات السابقة وحدد الأنماط الطبيعية والاستثناءات، ثم حسّن منطق القاعدة واختبره على بيانات تاريخية.",
      },
      {
        id: "troubleshooting-3",
        title: "Potential Threat Is Not Detected",
        note: "اكتشفت المؤسسة نشاطًا مشبوهًا لم تصدر عنه أي تنبيهات. راجع مصادر السجلات وقواعد الكشف والتغطية التقنية، وحدد الفجوة التي سمحت بمرور النشاط دون اكتشاف.",
      },
      {
        id: "troubleshooting-4",
        title: "Missing Log Sources in SIEM",
        note: "لا تظهر سجلات أحد الخوادم أو الأجهزة في منصة SIEM. افحص Agent وحالة الاتصال والصلاحيات وإعدادات Forwarding ومعدل استقبال البيانات، ثم استعد الجمع وحدد فترة الانقطاع.",
      },
      {
        id: "troubleshooting-5",
        title: "Incorrect Log Parsing",
        note: "تظهر حقول السجلات بصورة غير صحيحة أو لا يمكن البحث فيها كما ينبغي. راجع Parsing وField Extraction وTimestamp Format وData Mapping، ثم اختبر التعديلات على عينات مختلفة.",
      },
      {
        id: "troubleshooting-6",
        title: "SIEM Time Synchronization Issues",
        note: "تظهر الأحداث بترتيب زمني غير منطقي بين الأنظمة. تحقق من Time Zones وNTP وإعدادات Timestamp، ثم صحح مصادر الوقت وأعد بناء Timeline للحادث.",
      },
      {
        id: "troubleshooting-7",
        title: "Repeated Failed Login Alerts",
        note: "يتكرر تنبيه محاولات الدخول الفاشلة على حسابات متعددة. راجع مصادر المحاولات والفترات الزمنية والحسابات المستهدفة، وحدد ما إذا كان السبب خطأ في إعداد تطبيق أو نشاط Password Spraying.",
      },
      {
        id: "troubleshooting-8",
        title: "Successful Login After Failed Attempts",
        note: "رصد النظام محاولات دخول فاشلة أعقبها تسجيل دخول ناجح. افحص الحساب والجهاز ومصدر الاتصال وMFA والأنشطة اللاحقة، وحدد ما إذا كان الحساب قد تعرض للاختراق.",
      },
      {
        id: "troubleshooting-9",
        title: "Unusual Login From New Location",
        note: "ظهر تسجيل دخول من موقع جغرافي غير معتاد. لا تعتمد على الموقع وحده؛ راجع VPN وعنوان IP والجهاز وسلوك المستخدم وسياق السفر وتاريخ المصادقة قبل تصنيف التنبيه.",
      },
      {
        id: "troubleshooting-10",
        title: "Suspicious Account Privilege Changes",
        note: "رصدت تغييرات غير معتادة في عضوية المجموعات أو الصلاحيات الإدارية. راجع سجل التغيير وهوية المنفذ والموافقة والوقت، ثم نسق مع IAM لإزالة أي صلاحيات غير مصرح بها.",
      },
      {
        id: "troubleshooting-11",
        title: "Phishing Email Reaches Multiple Employees",
        note: "وصلت رسالة تصيد إلى عدد كبير من الموظفين. حدد الرسائل المتطابقة والمستلمين والروابط والمرفقات، ثم نسق لحظر الرسالة والنطاق وإزالة النسخ المتبقية والتحقيق في أي تفاعل.",
      },
      {
        id: "troubleshooting-12",
        title: "Suspicious Attachment Detection",
        note: "أبلغ EDR أو Email Security عن مرفق مشبوه. تحقق من Hash ومصدر الرسالة وسلوك الملف ونتائج الفحص، وحدد ما إذا كان قد تم فتحه أو تنفيذه على أي جهاز.",
      },
      {
        id: "troubleshooting-13",
        title: "Malicious URL Access Alert",
        note: "حاول مستخدم الوصول إلى رابط مصنف على أنه ضار. راجع سجل المتصفح وDNS وProxy وEDR وسمعة النطاق، وحدد ما إذا كان الاتصال قد اكتمل أو تم حظره.",
      },
      {
        id: "troubleshooting-14",
        title: "Suspicious PowerShell Execution",
        note: "ظهر تنبيه عن تنفيذ PowerShell بسلوك غير معتاد. افحص Command Line وParent Process وهوية المستخدم ومصدر السكربت، وقارن النشاط بمهام الإدارة المعتمدة.",
      },
      {
        id: "troubleshooting-15",
        title: "Unusual Process Execution",
        note: "رصد EDR عملية غير معتادة على جهاز موظف. راجع مسار الملف والتوقيع الرقمي والـHash والعملية الأب واتصالات الشبكة، ثم قرر ما إذا كانت تحتاج إلى احتواء أو تصعيد.",
      },
      {
        id: "troubleshooting-16",
        title: "Unexpected Outbound Network Connection",
        note: "أرسل جهاز داخلي اتصالات إلى عنوان خارجي غير مألوف. افحص العملية المسؤولة وDNS والوجهة وتكرار الاتصال وحجم البيانات، وحدد ما إذا كان النشاط يمثل اتصالًا مشروعًا أو مؤشرًا على تهديد.",
      },
      {
        id: "troubleshooting-17",
        title: "Possible Command and Control Activity",
        note: "تظهر اتصالات دورية متكررة بين جهاز داخلي ووجهة خارجية مشبوهة. حلل نمط الاتصال والـDNS والعمليات المرتبطة ومعلومات Threat Intelligence، ثم وسّع التحقيق للأجهزة الأخرى.",
      },
      {
        id: "troubleshooting-18",
        title: "DNS Tunneling Suspicion",
        note: "تحتوي سجلات DNS على استعلامات طويلة أو متكررة وغير معتادة. راجع طول النطاقات ومعدل الاستعلامات والأجهزة المتأثرة وسياق التطبيقات، وحدد ما إذا كانت هناك دلائل كافية لتصعيد الحالة.",
      },
      {
        id: "troubleshooting-19",
        title: "Possible Data Exfiltration",
        note: "رصدت أدوات المراقبة نقل كمية كبيرة من البيانات إلى وجهة خارجية. تحقق من المستخدم والجهاز والوجهة ونوع البيانات والتوقيت وقنوات النقل، ونسق مع فريق حماية البيانات لتقييم الحادث.",
      },
      {
        id: "troubleshooting-20",
        title: "EDR Agent Stops Reporting",
        note: "توقف جهاز عن إرسال بياناته إلى منصة EDR. تحقق من حالة Agent والاتصال والسياسات والخدمات والتحديثات، ثم استعد المراقبة وتحقق من عدم وجود محاولة لتعطيل الحماية.",
      },
      {
        id: "troubleshooting-21",
        title: "Endpoint Alert Cannot Be Correlated",
        note: "يظهر تنبيه على EDR دون معلومات كافية عن المستخدم أو الشبكة أو العمليات. اجمع البيانات من مصادر أخرى مثل Windows Events وFirewall وIdentity Logs، ثم اربط الأحداث باستخدام الجهاز والتوقيت.",
      },
      {
        id: "troubleshooting-22",
        title: "Conflicting Threat Intelligence Results",
        note: "تعطي مصادر Threat Intelligence تقييمات مختلفة لنفس عنوان IP أو النطاق. راجع تاريخ البيانات ومصدرها ودرجة الثقة وسياق الاستخدام، ولا تصنف المؤشر كخبيث اعتمادًا على مصدر واحد فقط.",
      },
      {
        id: "troubleshooting-23",
        title: "Alert Severity Is Misclassified",
        note: "تم تصنيف تنبيه منخفض الخطورة رغم ارتباطه بأصل حساس، أو العكس. راجع تأثير الأصل وسياق المستخدم والأدلة واحتمالية الاستغلال، ثم عدّل الأولوية وفقًا لمصفوفة المخاطر.",
      },
      {
        id: "troubleshooting-24",
        title: "Investigation Has Insufficient Evidence",
        note: "لا تتوفر أدلة كافية لتأكيد أو نفي الاشتباه. حدد مصادر البيانات الناقصة، واطلب سجلات إضافية من الفرق المعنية، ووثّق درجة الثقة والافتراضات بدلًا من إصدار حكم غير مدعوم.",
      },
      {
        id: "troubleshooting-25",
        title: "Incident Scope Is Expanding",
        note: "اكتشفت أثناء التحقيق أن أكثر من جهاز أو حساب قد يكون متأثرًا. وسّع نطاق البحث باستخدام المؤشرات المشتركة وTimeline، وحدد الأصول المرتبطة ونسق قرارات الاحتواء مع Incident Response.",
      },
      {
        id: "troubleshooting-26",
        title: "Incident Escalation Is Delayed",
        note: "تتأخر إحالة الحادث إلى الفريق المسؤول بسبب غموض مستوى الخطورة أو نقص المعلومات. استخدم معايير التصعيد المعتمدة، وجهز ملخصًا بالأدلة والتأثير والإجراءات المطلوبة.",
      },
      {
        id: "troubleshooting-27",
        title: "SOC Shift Handover Is Incomplete",
        note: "تبدأ الوردية الجديدة دون معرفة حالة الحوادث المفتوحة أو الإجراءات السابقة. راجع سجل التذاكر وHandover Report، وحدد مالك كل حالة والخطوة التالية والموعد المطلوب.",
      },
      {
        id: "troubleshooting-28",
        title: "Incident Response Playbook Is Outdated",
        note: "لا تتوافق خطوات Playbook مع الأدوات أو الأنظمة الحالية. راجع إجراءات التحقيق والاحتواء ومصادر السجلات ومسارات التصعيد، ثم اختبر التعديلات بمحاكاة عملية.",
      },
      {
        id: "troubleshooting-29",
        title: "SOC Performance Metrics Are Inaccurate",
        note: "تعرض لوحة SOC أرقامًا غير متوافقة مع التذاكر الفعلية. راجع تعريفات MTTD وMTTR وطريقة احتساب التنبيهات والحوادث ومصادر البيانات، ثم وحّد المقاييس.",
      },
      {
        id: "troubleshooting-30",
        title: "Recurring Security Alert Pattern",
        note: "يتكرر نمط التنبيه نفسه دون الوصول إلى معالجة السبب الأساسي. نفّذ Root Cause Analysis، وحدد هل المشكلة في إعداد النظام أو سلوك المستخدم أو فجوة الكشف، ثم اقترح إجراءً وقائيًا وتابع فعاليته.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة SOC Analyst
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "soc-analyst-junior-day-1",
          title: "Monitor SIEM Security Alerts",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
          note: "يبدأ الشيفت بفتح SIEM Dashboard ومراجعة Incidents وAlerts الجديدة، ويتابع التنبيهات القادمة من Firewall وEDR وIdentity وCloud وEmail Security. يراجع Severity وTimestamp وAffected Assets، ويتأكد من عدم وجود Incident قديم لم تتم متابعته.",
        },
        {
          id: "soc-analyst-junior-day-2",
          title: "Perform Initial Alert Triage",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
          note: "يستلم Alert جديد ويحدد نوعه ومصدره والمستخدم أو الجهاز المتأثر، ويراجع Alert Details وEntities وEvidence. يصنف الحالة إلى True Positive أو False Positive أو Benign Positive أو Needs Further Investigation، ويسجل سبب التصنيف.",
        },
        {
          id: "soc-analyst-junior-day-3",
          title: "Investigate Authentication Anomalies",
          url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
          note: "يحلل Sign-in Logs لاكتشاف محاولات تسجيل الدخول الفاشلة والمتكررة، وImpossible Travel وUnusual Locations وUnfamiliar Sign-in Properties. يراجع المستخدم والجهاز والموقع والتوقيت وMFA Status، ويحدد هل النشاط طبيعي أم يحتاج إلى تصعيد.",
        },
        {
          id: "soc-analyst-junior-day-4",
          title: "Analyze Endpoint Security Alerts",
          url: "https://learn.microsoft.com/en-us/defender-endpoint/investigate-alerts",
          note: "يفحص تنبيهات EDR المتعلقة بتشغيل ملفات أو عمليات مشبوهة على الأجهزة. يراجع Process Name وParent Process وCommand Line وFile Hash وDevice Timeline، ويجمع الأدلة الأولية قبل تصعيد الحالة.",
        },
        {
          id: "soc-analyst-junior-day-5",
          title: "Investigate Phishing Email Reports",
          url: "https://learn.microsoft.com/en-us/defender-office-365/investigate-a-phish",
          note: "يستقبل بلاغًا من موظف عن رسالة مشبوهة، ويفحص Sender Address وEmail Headers وURLs وAttachments وDelivery Details. يتحقق هل الرسالة وصلت لمستخدمين آخرين، وهل تم فتح الرابط أو تحميل المرفق، ويوثق النتيجة.",
        },
        {
          id: "soc-analyst-junior-day-6",
          title: "Review Network Security Events",
          url: "https://www.zeek.org/",
          note: "يراجع Network Logs وFirewall Events وDNS Queries وProxy Logs لاكتشاف الاتصالات غير المعتادة، مثل الاتصال بدومينات مشبوهة أو زيادة غير طبيعية في الاتصالات الخارجية. يربط الأحداث بالجهاز والمستخدم والتوقيت.",
        },
        {
          id: "soc-analyst-junior-day-7",
          title: "Analyze Indicators of Compromise",
          url: "https://www.virustotal.com/gui/home/upload",
          note: "يفحص Indicators of Compromise مثل IP Addresses وDomains وURLs وFile Hashes باستخدام مصادر Threat Intelligence المعتمدة. يقارن النتائج بسياق المؤسسة، ويتجنب اعتبار أي نتيجة من مصدر خارجي دليلًا قاطعًا دون تحقق إضافي.",
        },
        {
          id: "soc-analyst-junior-day-8",
          title: "Investigate Suspicious User Activity",
          url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs",
          note: "يراجع User Activity وAudit Logs لاكتشاف سلوك غير معتاد، مثل إنشاء حسابات جديدة أو تغيير صلاحيات أو تسجيل الدخول من جهاز غير معروف أو تنفيذ عمليات إدارية غير متوقعة. يربط النشاط بصلاحيات المستخدم وطبيعة وظيفته.",
        },
        {
          id: "soc-analyst-junior-day-9",
          title: "Perform Basic SIEM Log Queries",
          url: "https://learn.microsoft.com/en-us/kusto/query/tutorials/learn-common-operators",
          note: "يستخدم KQL أو لغة الاستعلام الخاصة بمنصة SIEM للبحث عن أحداث مرتبطة بالتنبيه. يحدد Time Range وUser وIP وDevice، ويستخدم Filtering وSorting وSummarization لاستخراج الأحداث المهمة بدلًا من مراجعة آلاف السجلات يدويًا.",
        },
        {
          id: "soc-analyst-junior-day-10",
          title: "Review Malware Detection Alerts",
          url: "https://learn.microsoft.com/en-us/defender-endpoint/next-generation-protection",
          note: "يراجع تنبيهات Antivirus وEDR المتعلقة بالملفات المشبوهة، ويتحقق من File Hash وDetection Name وDevice وDetection Time وAction Taken. يحدد هل تم حظر الملف أو عزله بالفعل، ويجمع التفاصيل اللازمة للتحقيق والتصعيد.",
        },
        {
          id: "soc-analyst-junior-day-11",
          title: "Correlate Related Security Events",
          url: "https://attack.mitre.org/",
          note: "يربط مجموعة أحداث تبدو منفصلة، مثل تسجيل دخول غير معتاد يتبعه تشغيل Process مشبوه ثم اتصال Network غير طبيعي. يرتب الأحداث زمنيًا، ويحدد العلاقة بين المستخدم والجهاز ومصدر الاتصال، ويستعين بـ MITRE ATT&CK لفهم السلوك المحتمل.",
        },
        {
          id: "soc-analyst-junior-day-12",
          title: "Document and Escalate Security Incidents",
          url: "https://www.cisa.gov/resources-tools/resources/incident-response",
          note: "يجهز Incident Ticket يحتوي على Summary وSeverity وAffected Assets وTimeline وEvidence وQueries Used وActions Taken. يوضح ما تم التأكد منه وما يزال مجرد احتمال، ويرفع الحالات التي تحتاج تحقيقًا أعمق إلى SOC Level 2 أو Incident Response Team.",
        },
        {
          id: "soc-analyst-junior-day-13",
          title: "Manage SOC Shift Handover",
          url: "https://www.mitre.org/sites/default/files/2022-04/11-strategies-of-a-world-class-cybersecurity-operations-center.pdf",
          note: "قبل انتهاء الشيفت، يراجع Open Incidents وPending Investigations وUnassigned Alerts وEscalations. يجهز Shift Handover Report يوضح الحالات الحرجة، وما تم تنفيذه، والخطوات التالية، والجهة المسؤولة عن المتابعة.",
        },
        {
          id: "soc-analyst-junior-day-14",
          title: "Prepare Daily SOC Monitoring Report",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/monitor-your-data",
          note: "يجمع مؤشرات الشيفت مثل عدد Alerts وIncidents وTrue Positives وFalse Positives وEscalated Cases وPending Cases. يوضح أهم الأنشطة والمشكلات في Log Sources وMonitoring Coverage، ويقدم تقريرًا مختصرًا إلى Senior SOC Analyst.",
        },
      ],

      senior: [
        {
          id: "soc-analyst-senior-day-1",
          title: "Review SOC Incident Queue and Priorities",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
          note: "يبدأ بمراجعة Incident Queue والحالات التي تم تصعيدها من Level 1، ويراجع Severity وBusiness Impact وAffected Systems وSLA Status. يعيد ترتيب الأولويات حسب خطورة النشاط ونطاق التأثير، ويوزع التحقيقات على أعضاء الفريق.",
        },
        {
          id: "soc-analyst-senior-day-2",
          title: "Lead Advanced Security Incident Investigation",
          url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
          note: "يقود التحقيق في Incident معقد، ويحدد Scope وInitial Access وAffected Accounts وSystems وEvidence. يربط أحداث Endpoint وIdentity وNetwork وCloud في Timeline واحدة، ويحدد ما هو مؤكد وما يحتاج إلى أدلة إضافية.",
        },
        {
          id: "soc-analyst-senior-day-3",
          title: "Perform Advanced Threat Hunting",
          url: "https://www.mitre.org/focus-areas/cybersecurity/what-is-threat-hunting",
          note: "ينفذ Threat Hunting بشكل استباقي بدل انتظار Alerts، ويبدأ بفرضية مثل وجود Persistence أو Credential Abuse أو Lateral Movement. يبحث داخل Telemetry المتاحة عن سلوكيات مرتبطة بالفرضية، ويوثق النتائج حتى لو لم يكتشف Incident مؤكدًا.",
        },
        {
          id: "soc-analyst-senior-day-4",
          title: "Map Adversary Activity to MITRE ATT&CK",
          url: "https://attack.mitre.org/",
          note: "يحلل سلوك المهاجم المحتمل ويربط الأدلة بـ Tactics وTechniques وSub-techniques في MITRE ATT&CK. يحدد مراحل النشاط التي ظهرت في البيئة، ويستخدم الخريطة لتوجيه التحقيق واكتشاف فجوات Detection.",
        },
        {
          id: "soc-analyst-senior-day-5",
          title: "Investigate Identity-Based Attacks",
          url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
          note: "يحقق في حالات Account Compromise وCredential Abuse وSuspicious Privilege Changes. يربط Sign-in Logs مع MFA Events وAudit Logs وEndpoint Activity، ويحدد الحسابات المتأثرة ومدى احتمال استخدام بيانات اعتماد مسروقة.",
        },
        {
          id: "soc-analyst-senior-day-6",
          title: "Investigate Endpoint Attack Chains",
          url: "https://learn.microsoft.com/en-us/defender-endpoint/investigate-alerts",
          note: "يحلل سلسلة الأحداث على الجهاز بداية من Initial Execution وحتى أي نشاط لاحق مشبوه. يراجع Process Trees وCommand Lines وFile Activity وPersistence Indicators وNetwork Connections، ويحدد الأجهزة الأخرى التي قد تكون تأثرت.",
        },
        {
          id: "soc-analyst-senior-day-7",
          title: "Analyze Network-Based Threat Activity",
          url: "https://docs.zeek.org/en/current/logs/index.html",
          note: "يحلل Network Telemetry وDNS وProxy وFirewall وIDS/IPS Logs لتحديد الاتصالات المشبوهة والأنماط غير المعتادة. يبحث عن C2 Indicators وUnusual Data Transfers وSuspicious DNS Activity، ويربط النتائج بالأجهزة والمستخدمين المتأثرين.",
        },
        {
          id: "soc-analyst-senior-day-8",
          title: "Investigate Cloud Security Incidents",
          url: "https://learn.microsoft.com/en-us/azure/azure-monitor/platform/data-platform-logs",
          note: "يحقق في Cloud Security Alerts المتعلقة بـ IAM وStorage وCloud Resources وAdministrative Activity. يراجع Audit Trails وResource Changes وSign-in Events وNetwork Exposure، ويحدد نطاق الحادث وتأثيره على البيانات والخدمات السحابية.",
        },
        {
          id: "soc-analyst-senior-day-9",
          title: "Conduct Malware and Suspicious File Analysis",
          url: "https://www.virustotal.com/gui/home/upload",
          note: "يقود التحليل الأولي للملفات المشبوهة من خلال Hash Reputation وMetadata وDetection Results وBehavioral Reports من مصادر موثوقة. يربط النتائج بالأجهزة التي تعاملت مع الملف، ويحدد هل هناك مؤشرات تستدعي إحالة العينة إلى Malware Analysis Specialist.",
        },
        {
          id: "soc-analyst-senior-day-10",
          title: "Develop and Refine SIEM Detection Rules",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-built-in",
          note: "يراجع Detection Use Cases الحالية ويحدد التنبيهات التي تفشل في اكتشاف سلوك مهم أو تنتج False Positives كثيرة. يطور أو يحسن Detection Logic، ويختبرها على بيانات تاريخية، ويوثق شروط إطلاق التنبيه وحدوده.",
        },
        {
          id: "soc-analyst-senior-day-11",
          title: "Write and Validate Advanced KQL Queries",
          url: "https://learn.microsoft.com/en-us/kusto/query/tutorials/learn-common-operators",
          note: "يكتب KQL Queries متقدمة للتحقيق والبحث عن الأنماط المشبوهة، ويستخدم Joins وSummarize وTime Windows وParsing لربط مصادر بيانات متعددة. يراجع دقة النتائج وأداء الاستعلام، ويحول الاستعلامات المفيدة إلى Hunting Queries أو Detection Candidates.",
        },
        {
          id: "soc-analyst-senior-day-12",
          title: "Correlate Threat Intelligence with SOC Telemetry",
          url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
          note: "يتابع Threat Intelligence Reports وIOCs وKnown Exploited Vulnerabilities وAdversary Campaigns. يطابق المعلومات مع Assets وLogs وHistorical Events داخل المؤسسة، ويحدد هل التهديد ينطبق على البيئة فعلًا أم أنه مجرد خبر لا توجد له مؤشرات محلية.",
        },
        {
          id: "soc-analyst-senior-day-13",
          title: "Coordinate Incident Containment and Response",
          url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
          note: "ينسق مع Incident Response وIT وIdentity وNetwork Teams لتحديد إجراءات Containment المناسبة، مثل عزل Endpoint أو تعطيل حساب مخترق أو حظر مؤشر ضار. يوازن بين تقليل الضرر واستمرارية الأعمال، ويتأكد من وجود موافقة وصلاحية قبل تنفيذ الإجراءات.",
        },
        {
          id: "soc-analyst-senior-day-14",
          title: "Perform Incident Root Cause Analysis",
          url: "https://www.cisa.gov/resources-tools/resources/incident-response",
          note: "بعد احتواء الحادث، يحلل السبب الجذري وكيف بدأ النشاط وما الضوابط التي فشلت في منعه أو اكتشافه مبكرًا. يحدد Initial Access وSecurity Gaps وDetection Gaps، ويجهز Lessons Learned وتوصيات قابلة للتنفيذ.",
        },
        {
          id: "soc-analyst-senior-day-15",
          title: "Review SOC Detection Coverage and Gaps",
          url: "https://attack.mitre.org/",
          note: "يقارن تقنيات الهجوم ذات الصلة ببيئة المؤسسة مع Detection Rules وAvailable Telemetry. يحدد ATT&CK Techniques التي لا توجد لها تغطية كافية، ويفصل بين غياب Detection Rule وغياب Log Source، ثم يجهز أولويات التحسين.",
        },
        {
          id: "soc-analyst-senior-day-16",
          title: "Improve SOC Playbooks and Response Procedures",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
          note: "يراجع Incident Response Playbooks الخاصة بالتصيد واختراق الحسابات والبرمجيات الخبيثة وتسريب البيانات. يحدد خطوات التحقق والتصعيد والأدلة المطلوبة ومتى يجب إشراك الفرق الأخرى، ويقترح Automation للخطوات المتكررة بعد اختبارها واعتمادها.",
        },
        {
          id: "soc-analyst-senior-day-17",
          title: "Mentor Junior SOC Analysts",
          url: "https://www.ncsc.gov.uk/collection/building-a-security-operations-centre",
          note: "يراجع تحقيقات Junior Analysts وقرارات Alert Triage وجودة Evidence Collection. يشرح كيفية التمييز بين False Positive وTrue Positive، ويطلب من المحلل دعم استنتاجاته بالأدلة، ويقدم تدريبات عملية على سيناريوهات حوادث حقيقية أو محاكاة.",
        },
        {
          id: "soc-analyst-senior-day-18",
          title: "Present SOC Performance and Threat Trends",
          url: "https://www.mitre.org/sites/default/files/2022-04/11-strategies-of-a-world-class-cybersecurity-operations-center.pdf",
          note: "يجهز تقريرًا للإدارة يتضمن Incident Trends وDetection Coverage وFalse Positive Rate وMean Time to Detect (MTTD) وMean Time to Respond (MTTR) وSLA Performance. يشرح أهم الحوادث والاتجاهات المتكررة وفجوات الرؤية والموارد المطلوبة لتحسين SOC.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted SOC Research & Threat Intelligence",
          description:
            "استخدام AI للبحث الأمني، فهم التهديدات والهجمات، مراجعة Threat Intelligence، واستخراج المعلومات التي تساعد SOC Analyst في التحقيق واتخاذ قرارات مدعومة بالمصادر.",
          days: [
            {
              id: "soc-analyst-ai-research-1",
              title: "Research Cybersecurity Threats and Attack Techniques",
              url: "https://attack.mitre.org/",
              note: "يستخدم AI لفهم Attack Techniques وTactics الموجودة في MITRE ATT&CK، ويطلب منه شرح طريقة عمل الهجوم ومؤشرات اكتشافه والـ Logs التي يمكن أن تكشفه. يراجع المحلل المصادر الأصلية ويتأكد من أن التفسير ينطبق على بيئة المؤسسة.",
            },
            {
              id: "soc-analyst-ai-research-2",
              title: "Analyze Threat Intelligence Reports",
              url: "https://www.cisa.gov/news-events/cybersecurity-advisories",
              note: "يستخدم AI لتلخيص Threat Intelligence Reports وCybersecurity Advisories، واستخراج أسماء الحملات والمهاجمين والتقنيات والـ IOCs والثغرات المستغلة. يحول المعلومات إلى Threat Brief يوضح ما يستحق البحث عنه داخل المؤسسة.",
            },
            {
              id: "soc-analyst-ai-research-3",
              title: "Research Indicators of Compromise",
              url: "https://www.virustotal.com/",
              note: "يستخدم AI لتفسير IPs وDomains وURLs وFile Hashes ونتائج Threat Intelligence، ويفهم الفرق بين Reputation وDetection وContext. يراجع المؤشرات من مصادر موثوقة ولا يعتبر نتيجة أداة واحدة إثباتًا لوجود اختراق.",
            },
            {
              id: "soc-analyst-ai-research-4",
              title: "Research Malware Behavior and Attack Patterns",
              url: "https://www.malware-traffic-analysis.net/",
              note: "يستخدم AI لفهم تقارير Malware Analysis وNetwork Indicators وطرق انتشار البرمجيات الخبيثة. يطلب شرح السلوك المتوقع والـ Artifacts التي يمكن البحث عنها في EDR وSIEM، ثم يتحقق من ذلك باستخدام أدلة البيئة الفعلية.",
            },
            {
              id: "soc-analyst-ai-research-5",
              title: "Research SIEM Detection Use Cases",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-built-in",
              note: "يستخدم AI للبحث عن Detection Use Cases المناسبة لأنواع الهجمات المختلفة، مثل Brute Force وPassword Spraying وSuspicious PowerShell وPrivilege Escalation. يدرس شروط اكتشاف كل حالة ومصادر البيانات المطلوبة ومحدودياتها.",
            },
            {
              id: "soc-analyst-ai-research-6",
              title: "Research Incident Response Procedures",
              url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
              note: "يستخدم AI لمراجعة Incident Response Procedures وPlaybooks، وفهم خطوات التحليل والاحتواء والتعافي والتوثيق. يقارن الإجراءات بسياسات المؤسسة ويحدد الخطوات الناقصة التي تحتاج مراجعة من Incident Response Lead.",
            },
            {
              id: "soc-analyst-ai-research-7",
              title: "Study SOC Frameworks and Operational Standards",
              url: "https://www.nist.gov/cyberframework",
              note: "يستخدم AI لفهم NIST Cybersecurity Framework وطرق تنظيم وظائف Identify وProtect وDetect وRespond وRecover. يربط الإطار بمهام SOC اليومية، ويستخرج فرص تحسين المراقبة والاستجابة وقياس الأداء.",
            },
            {
              id: "soc-analyst-ai-research-8",
              title: "Investigate Emerging Threats and Vulnerabilities",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "يستخدم AI لمتابعة الثغرات التي يتم استغلالها فعليًا، ويقارنها بالتقنيات والأصول الموجودة داخل المؤسسة. يجهز قائمة بالتهديدات ذات الصلة، مع توضيح الأدلة المطلوبة للتحقق من وجود تعرض حقيقي.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Security Monitoring & Investigation",
          description:
            "استخدام AI لتحليل Security Events وLogs وAlerts، واكتشاف الأنماط غير الطبيعية، وربط الأدلة، وتحديد احتمالات الهجوم مع إبقاء القرار النهائي للمحلل.",
          days: [
            {
              id: "soc-analyst-ai-analysis-1",
              title: "Analyze SIEM Alerts and Prioritize Incidents",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
              note: "يدخل بيانات Alert إلى AI بعد إزالة المعلومات الحساسة غير الضرورية، ويطلب تحليل نوع التنبيه ومصدره والأصول المتأثرة ودرجة الخطورة. يقارن النتائج بالـ Alert Evidence وBusiness Context، ويحدد التنبيهات التي تحتاج تحقيقًا عاجلًا بدل الاعتماد على Severity وحدها.",
            },
            {
              id: "soc-analyst-ai-analysis-2",
              title: "Analyze Security Logs with AI",
              url: "https://learn.microsoft.com/en-us/kusto/query/tutorials/learn-common-operators",
              note: "يستخدم AI لفهم Windows Event Logs وAuthentication Logs وDNS وFirewall Events، ويساعده في تفسير الحقول واكتشاف التسلسل غير الطبيعي. يمكنه اقتراح KQL Queries للتحقيق، لكن المحلل يختبر الاستعلام ويتأكد من صحة النتائج.",
            },
            {
              id: "soc-analyst-ai-analysis-3",
              title: "Detect Suspicious Authentication Patterns",
              url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
              note: "يحلل AI سجلات تسجيل الدخول لاكتشاف أنماط مثل Password Spraying وBrute Force وImpossible Travel وUnusual Sign-in Behavior. يربط المحلل الأحداث بالمستخدم والجهاز والموقع وMFA ووقت النشاط لتحديد هل يوجد Account Compromise محتمل.",
            },
            {
              id: "soc-analyst-ai-analysis-4",
              title: "Investigate Endpoint Process and Execution Activity",
              url: "https://learn.microsoft.com/en-us/defender-endpoint/investigate-alerts",
              note: "يستخدم AI لتفسير Process Trees وParent-Child Relationships وCommand Lines وFile Activity. يطلب تحديد السلوك الذي يبدو غير طبيعي، ثم يراجع المحلل الأدلة من EDR ويحدد هل العملية مرتبطة بنشاط إداري مشروع أم بسلوك ضار محتمل.",
            },
            {
              id: "soc-analyst-ai-analysis-5",
              title: "Analyze Phishing Emails and Malicious URLs",
              url: "https://learn.microsoft.com/en-us/defender-office-365/investigate-a-phish",
              note: "يستخدم AI لتحليل Email Headers وSender Reputation وURLs وAttachments وMessage Content. يساعد في اكتشاف مؤشرات انتحال الهوية والروابط الخادعة، ويربط الرسالة بسجلات التسليم والنقرات لمعرفة نطاق التعرض.",
            },
            {
              id: "soc-analyst-ai-analysis-6",
              title: "Correlate Events Across Security Data Sources",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
              note: "يستخدم AI لربط أحداث SIEM وEDR وIdentity وNetwork وCloud في Timeline موحدة. يبحث عن علاقات بين حساب مخترق وجهاز متأثر واتصال خارجي مشبوه، ويفصل بين الأحداث المرتبطة فعليًا والأحداث المتزامنة فقط.",
            },
            {
              id: "soc-analyst-ai-analysis-7",
              title: "Map Observed Behavior to MITRE ATT&CK",
              url: "https://attack.mitre.org/",
              note: "يدخل الأدلة والسلوكيات المكتشفة إلى AI ويطلب اقتراح ATT&CK Techniques المحتملة. يتحقق المحلل من كل Technique مقابل الدليل الفعلي، ويتجنب تصنيف الهجوم اعتمادًا على تشابه عام أو افتراض غير مثبت.",
            },
            {
              id: "soc-analyst-ai-analysis-8",
              title: "Analyze Threat Hunting Hypotheses",
              url: "https://www.mitre.org/focus-areas/cybersecurity/what-is-threat-hunting",
              note: "يستخدم AI لتحويل فرضية Threat Hunting إلى أسئلة قابلة للاختبار، وتحديد البيانات المطلوبة وطرق البحث والاستعلامات المقترحة. ينفذ المحلل البحث داخل الأنظمة المصرح بها، ثم يقيم النتائج ويحدث الفرضية بناءً على الأدلة.",
            },
            {
              id: "soc-analyst-ai-analysis-9",
              title: "Identify False Positives and Detection Gaps",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/false-positives",
              note: "يستخدم AI لمقارنة التنبيهات المتكررة بالحالات السابقة وتحديد أسباب False Positives المحتملة، مثل نشاط إداري معروف أو قاعدة Detection واسعة. يراجع المحلل الأدلة قبل اقتراح تعديل Rule، ويتأكد أن تقليل الضوضاء لن يخفي هجمات حقيقية.",
            },
            {
              id: "soc-analyst-ai-analysis-10",
              title: "Analyze Incident Scope and Root Cause",
              url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
              note: "يستخدم AI لتنظيم Timeline والأجهزة والحسابات والمؤشرات المتأثرة، واقتراح سيناريوهات Initial Access وPersistence وLateral Movement. يختبر المحلل كل فرضية مقابل الأدلة، ويحدد السبب الجذري المؤكد والفجوات التي تحتاج مزيدًا من التحقيق.",
            },
          ],
        },

        production: {
          title: "AI-Assisted SOC Deliverables & Reporting",
          description:
            "استخدام AI لإنتاج المستندات والتقارير والتحليلات الفنية التي يحتاجها SOC Analyst أثناء التحقيق والتصعيد والتواصل مع الإدارة.",
          days: [
            {
              id: "soc-analyst-ai-production-1",
              title: "Generate Security Alert Investigation Reports",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
              note: "يستخدم AI لتحويل تفاصيل التنبيه والاستعلامات والأدلة إلى Investigation Report منظم يحتوي على Alert Summary وTimeline وAffected Entities وEvidence وFindings وRecommended Next Steps. يراجع المحلل كل معلومة قبل اعتماد التقرير.",
            },
            {
              id: "soc-analyst-ai-production-2",
              title: "Prepare Incident Timeline and Evidence Register",
              url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
              note: "يستخدم AI لترتيب الأحداث زمنيًا واستخراج Evidence Register يحتوي على Event ID وTimestamp وSource وRelated Entity وEvidence Description. يحتفظ المحلل بالمراجع الأصلية والسياق الزمني، ولا يسمح للأداة بتغيير الأدلة الأصلية.",
            },
            {
              id: "soc-analyst-ai-production-3",
              title: "Create Threat Intelligence Briefs",
              url: "https://www.cisa.gov/news-events/cybersecurity-advisories",
              note: "يستخدم AI لإنتاج Threat Intelligence Brief يلخص التهديد والحملة والتقنيات والمؤشرات والأصول المحتمل تعرضها. يتضمن التقرير Source References وConfidence Level وRelevance to Organization وRecommended Hunting Actions.",
            },
            {
              id: "soc-analyst-ai-production-4",
              title: "Draft SIEM Detection Rules and Queries",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
              note: "يستخدم AI لاقتراح KQL Queries وDetection Logic بناءً على سلوك مشبوه تم التحقيق فيه. ينتج مسودة تحتوي على Detection Objective وRequired Data Sources وQuery وExpected Results وKnown Limitations، ثم يختبرها المحلل قبل نشرها.",
            },
            {
              id: "soc-analyst-ai-production-5",
              title: "Prepare Threat Hunting Reports",
              url: "https://attack.mitre.org/",
              note: "يستخدم AI لتنظيم نتائج Threat Hunting في تقرير يوضح Hypothesis وScope وData Sources وQueries وFindings وATT&CK Mapping وUnresolved Questions. يميز التقرير بين عدم العثور على دليل وبين إثبات عدم وجود تهديد.",
            },
            {
              id: "soc-analyst-ai-production-6",
              title: "Create Incident Response Recommendations",
              url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
              note: "يستخدم AI لإعداد خيارات الاستجابة للحادث، مثل عزل جهاز أو تعطيل حساب أو حظر مؤشر ضار، مع توضيح التأثير المتوقع والمخاطر والاعتماديات. يراجع فريق Incident Response التوصيات ويوافق على التنفيذ حسب الصلاحيات.",
            },
            {
              id: "soc-analyst-ai-production-7",
              title: "Prepare SOC Shift Handover Reports",
              url: "https://www.ncsc.gov.uk/collection/building-a-security-operations-centre",
              note: "يستخدم AI لتجميع Open Incidents وPending Alerts وInvestigation Status وEscalation Requirements في Shift Handover Report. يوضح التقرير الحالة الحالية لكل Incident والمسؤول والخطوة التالية والموعد المطلوب للمتابعة.",
            },
            {
              id: "soc-analyst-ai-production-8",
              title: "Generate SOC KPI and Performance Reports",
              url: "https://www.splunk.com/en_us/blog/learn/security-operations-center-soc.html",
              note: "يستخدم AI لتحليل بيانات SOC وإعداد تقارير عن MTTD وMTTR وAlert Volume وFalse Positive Rate وIncident Backlog وSLA Compliance. يراجع المحلل تعريف كل KPI ومصدر البيانات وطريقة الحساب قبل عرض النتائج على الإدارة.",
            },
            {
              id: "soc-analyst-ai-production-9",
              title: "Document Lessons Learned and Detection Improvements",
              url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
              note: "بعد انتهاء الحادث، يستخدم AI لتجميع ما حدث وأسباب التأخير وفجوات Detection والاستجابة. ينتج Lessons Learned Report يحتوي على Corrective Actions وOwners وPriority وTarget Dates ومقترحات تحسين قابلة للقياس.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted SOC Workflow Automation",
          description:
            "استخدام AI مع SIEM وSOAR وEDR وThreat Intelligence لأتمتة الأعمال المتكررة في SOC، وتقليل وقت الفرز والتحقيق والتوثيق مع وجود ضوابط وموافقات بشرية.",
          days: [
            {
              id: "soc-analyst-ai-automation-1",
              title: "Automate Security Alert Enrichment",
              url: "https://docs.shuffle.dev/",
              note: "يبني Workflow يستقبل Alert من SIEM ويجمع تفاصيل إضافية مثل Asset Information وUser Context وIP Reputation وDomain Intelligence وFile Hash Reputation. يضيف النتائج إلى Incident Ticket لتسريع التحقيق دون اعتبار أي مصدر خارجي دليلًا نهائيًا.",
            },
            {
              id: "soc-analyst-ai-automation-2",
              title: "Automate Alert Classification and Routing",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
              note: "يستخدم AI لتصنيف التنبيهات حسب نوعها والأصول المتأثرة والأولوية المحتملة، ثم يوجهها إلى Queue أو Analyst مناسب. تظل قواعد Severity والتصعيد محددة بسياسات معتمدة، مع إمكانية مراجعة التصنيف وتصحيحه.",
            },
            {
              id: "soc-analyst-ai-automation-3",
              title: "Automate Threat Intelligence Lookups",
              url: "https://docs.virustotal.com/reference/overview",
              note: "ينشئ Workflow يأخذ IOCs من Incident ويستعلم عن Reputation وHistorical Context من Threat Intelligence APIs المصرح بها. يحفظ النتائج مع Timestamp وSource وConfidence، ويراعي API Limits وعدم إرسال بيانات المؤسسة الحساسة لخدمات خارجية غير معتمدة.",
            },
            {
              id: "soc-analyst-ai-automation-4",
              title: "Automate Incident Ticket Creation",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/create-manage-use-incidents",
              note: "يربط SIEM بنظام Ticketing لإنشاء Incident Record تلقائيًا عند تحقق شروط محددة. يضيف Alert Details وEntities وEvidence Links وInitial Classification، ويحدد Queue وOwner وSLA حسب سياسة المؤسسة.",
            },
            {
              id: "soc-analyst-ai-automation-5",
              title: "Automate Security Log Analysis Workflows",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/logic-apps-playbooks",
              note: "ينشئ Workflow لتجميع السجلات المرتبطة بالتنبيه وتشغيل استعلامات محددة وإعداد ملخص أولي للتحقيق. يتأكد من أن الاستعلامات محدودة زمنيًا ومصرح بها، وأن النتائج الأصلية متاحة للمحلل.",
            },
            {
              id: "soc-analyst-ai-automation-6",
              title: "Automate Phishing Report Processing",
              url: "https://learn.microsoft.com/en-us/defender-office-365/submissions-admin",
              note: "يبني Workflow يستقبل بلاغات Phishing من الموظفين، ويستخرج Sender وURLs وAttachments وMessage ID، ثم يجمع المعلومات اللازمة للتحليل. يمكنه اكتشاف البلاغات المتكررة وربطها بقضية واحدة، مع مراجعة المحلل قبل حذف الرسائل أو حظر المرسل.",
            },
            {
              id: "soc-analyst-ai-automation-7",
              title: "Automate Incident Notifications and Escalations",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks",
              note: "يجهز Workflow لإرسال Notifications إلى SOC Lead أو Incident Response Team عند تحقق شروط التصعيد، مع ملخص الحالة ودرجة الأولوية والأنظمة المتأثرة. يطبق Escalation Matrix المعتمدة ويسجل كل Notification في Audit Trail.",
            },
            {
              id: "soc-analyst-ai-automation-8",
              title: "Automate SOC Reporting and Shift Handover",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/monitor-your-data",
              note: "يجمع Workflow بيانات التنبيهات والحوادث وحالات التحقيق من SIEM وTicketing، ثم يولد Daily SOC Report وShift Handover Draft. يراجع المحلل الحالات المفتوحة والأرقام قبل تسليم التقرير.",
            },
            {
              id: "soc-analyst-ai-automation-9",
              title: "Automate Detection Health Monitoring",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/health-audit",
              note: "يراقب Log Source Health وData Ingestion وDetection Rule Execution وAutomation Failures. يرسل تنبيهًا عند توقف مصدر بيانات مهم أو انخفاض التغطية، حتى لا يخلط الفريق بين غياب الهجمات وغياب الرؤية الأمنية.",
            },
            {
              id: "soc-analyst-ai-automation-10",
              title: "Automate Incident Knowledge Base Updates",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
              note: "يحول التحقيقات المكتملة والمعتمدة إلى Knowledge Base Entries تحتوي على Incident Pattern وDetection Clues وQueries وLessons Learned. لا ينشر AI إجراءً جديدًا كإجراء معتمد قبل مراجعة SOC Lead.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered SOC Applications",
          description:
            "بناء تطبيقات داخلية باستخدام AI App Builders وLow-Code Platforms لعرض التنبيهات والتحقيقات والتهديدات ومؤشرات الأداء، وربطها بمصادر البيانات المصرح بها.",
          days: [
            {
              id: "soc-analyst-ai-app-1",
              title: "Build a SOC Command Center Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يبني Dashboard تعرض Live Incident Queue وAlert Volume وSeverity Distribution وOpen Cases وAnalyst Workload وSLA Status. يربطها ببيانات SIEM وTicketing المتاحة، ويتيح للإدارة رؤية الوضع التشغيلي دون كشف بيانات غير مصرح بها.",
            },
            {
              id: "soc-analyst-ai-app-2",
              title: "Build an AI Alert Triage Workbench",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني واجهة تعرض Alert Details وRelated Entities وThreat Intelligence Enrichment وAI Summary وSuggested Investigation Steps. يستطيع المحلل مراجعة التوصيات وتعديل التصنيف وإضافة ملاحظات قبل حفظ القرار.",
            },
            {
              id: "soc-analyst-ai-app-3",
              title: "Build an Incident Investigation Tracker",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ينشئ تطبيقًا لمتابعة Incidents من لحظة اكتشافها حتى الإغلاق، مع Timeline وEvidence Register وAssigned Analyst وInvestigation Status وEscalation History. يحتفظ التطبيق بسجل التعديلات والموافقات.",
            },
            {
              id: "soc-analyst-ai-app-4",
              title: "Build a Threat Intelligence Repository",
              url: "https://www.virustotal.com/",
              note: "يبني قاعدة بيانات منظمة لمؤشرات التهديد وتقارير الحملات، تتضمن IOC Type وValue وSource وFirst Seen وLast Seen وConfidence وRelated Incidents. يضيف Search وDuplicate Detection وExpiry Rules حتى لا يتم استخدام مؤشرات قديمة دون مراجعة.",
            },
            {
              id: "soc-analyst-ai-app-5",
              title: "Build a Security Investigation Timeline Tool",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "يبني أداة تستقبل الأحداث من مصادر مختلفة وتعرضها في Timeline موحد، مع إمكانية التصفية حسب User وDevice وIP وEvent Type. يستخدم AI لاقتراح العلاقات المحتملة بين الأحداث، ويتيح للمحلل تأكيد أو رفض كل علاقة.",
            },
            {
              id: "soc-analyst-ai-app-6",
              title: "Build a Threat Hunting Workspace",
              url: "https://attack.mitre.org/",
              note: "ينشئ مساحة عمل لحفظ Hunting Hypotheses وQueries وData Sources وATT&CK Techniques وResults. يتيح مقارنة نتائج عمليات البحث السابقة وإعادة تشغيل الاستعلامات وتوثيق الأدلة والفرضيات غير المثبتة.",
            },
            {
              id: "soc-analyst-ai-app-7",
              title: "Build a Detection Rule Management Portal",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
              note: "يبني تطبيقًا لإدارة Detection Rules يتضمن Rule Name وDetection Objective وQuery وRequired Data Sources وTest Results وFalse Positive Rate وOwner وVersion. يضيف Approval Workflow قبل نشر أي Rule على بيئة Production.",
            },
            {
              id: "soc-analyst-ai-app-8",
              title: "Build a SOC KPI and SLA Analytics Platform",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يبني تطبيقًا لمتابعة MTTD وMTTR وAlert Backlog وFalse Positive Rate وEscalation Rate وSLA Compliance. يتيح Drill-down حسب Incident Type وSeverity وShift وAnalyst، مع توضيح تعريفات المؤشرات ومصادر بياناتها.",
            },
            {
              id: "soc-analyst-ai-app-9",
              title: "Build a SOC Knowledge and Playbook Assistant",
              url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag",
              note: "يبني Knowledge Assistant يعتمد على RAG لاسترجاع المعلومات من Incident Reports وApproved Playbooks وInternal Procedures. يقدم إجابات مرتبطة بالمستندات الأصلية وأرقام الإصدارات، ويصرح عندما لا يجد دليلًا كافيًا بدل اختراع إجراء.",
            },
            {
              id: "soc-analyst-ai-app-10",
              title: "Build a SOC Shift Handover Portal",
              url: "https://www.microsoft.com/en-us/power-platform/products/power-apps",
              note: "ينشئ تطبيقًا لتسليم الشيفتات يحتوي على Open Incidents وPending Actions وEscalations وCritical Alerts وNext Shift Priorities. يتيح للمحلل مراجعة ملخص AI وإضافة ملاحظاته ثم اعتماد عملية التسليم.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "SOC Analyst AI Copilot",
          description:
            "مساعد ذكي يعمل بجانب SOC Analyst، ويربط بين SIEM وEDR وThreat Intelligence وTicketing وKnowledge Base من خلال Integrations مصرح بها. يساعد في فهم التنبيهات والتحقيق وجمع الأدلة وإعداد التقارير، لكنه لا يحل محل المحلل ولا يتخذ إجراءات احتواء مستقلة.",
          days: [
            {
              id: "soc-analyst-agent-single-1",
              title: "Build the SOC Analyst AI Copilot",
              url: "https://learn.microsoft.com/en-us/azure/ai-foundry/agents/overview",
              note: "يبني Agent متخصص في SOC باستخدام System Instructions واضحة، ويحدد دوره كمساعد للتحقيق وليس كجهة مستقلة لاتخاذ القرارات الأمنية. يجهز له مصادر المعرفة المعتمدة والأدوات التي يمكنه استخدامها، ويحدد صلاحيات القراءة والكتابة والموافقات.",
            },
            {
              id: "soc-analyst-agent-single-2",
              title: "Connect the Agent to SIEM and Security Data",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/",
              note: "يربط Agent بمنصة SIEM من خلال API أو Connector معتمد، ويمنحه صلاحية قراءة Alerts وIncidents وRelated Events فقط في البداية. يختبر قدرته على استرجاع البيانات الصحيحة وتحديد مصدر كل معلومة.",
            },
            {
              id: "soc-analyst-agent-single-3",
              title: "Enable Automated Alert Investigation",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
              note: "يجعل Agent يستقبل Alert ID، ويجمع تفاصيل التنبيه والكيانات المرتبطة به والسجلات ذات الصلة. يعرض للمحلل Investigation Summary وEvidence وPotential Explanations وRecommended Queries، مع روابط مباشرة للمصادر الأصلية.",
            },
            {
              id: "soc-analyst-agent-single-4",
              title: "Enable Threat Intelligence Enrichment",
              url: "https://docs.virustotal.com/reference/overview",
              note: "يمنح Agent أدوات للاستعلام عن IPs وDomains وURLs وFile Hashes من Threat Intelligence Sources المصرح بها. يعرض النتائج مع المصدر والتاريخ ومستوى الثقة، ويفصل بين المعلومات المؤكدة والاحتمالات.",
            },
            {
              id: "soc-analyst-agent-single-5",
              title: "Enable Security Log Investigation",
              url: "https://learn.microsoft.com/en-us/kusto/query/",
              note: "يستطيع Agent اقتراح KQL Queries بناءً على سؤال المحلل، ثم تنفيذ الاستعلامات المسموح بها عبر أدوات Read-only. يعرض Query وTime Range وData Sources وResults، ولا ينفذ استعلامًا غير محدود أو خارج نطاق التحقيق.",
            },
            {
              id: "soc-analyst-agent-single-6",
              title: "Enable Incident Correlation and Timeline Analysis",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
              note: "يجمع Agent الأحداث المتعلقة بنفس المستخدم أو الجهاز أو عنوان IP، ويرتبها زمنيًا، ويقترح علاقات بين الأحداث. يوضح لكل علاقة الدليل الذي يدعمها، ويطلب من المحلل تأكيد العلاقات غير المؤكدة.",
            },
            {
              id: "soc-analyst-agent-single-7",
              title: "Enable MITRE ATT&CK Investigation Mapping",
              url: "https://attack.mitre.org/",
              note: "يحلل Agent الأدلة ويقترح ATT&CK Techniques المحتملة مع سبب الربط ومصدره. يطلب المحلل رؤية الأدلة الداعمة قبل إضافة Technique إلى Incident Report، ويستبعد التصنيفات التي لا تدعمها البيانات.",
            },
            {
              id: "soc-analyst-agent-single-8",
              title: "Enable Incident Report Generation",
              url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
              note: "يولد Agent تقريرًا منظمًا يحتوي على Incident Summary وTimeline وAffected Assets وEvidence وInvestigation Steps وFindings وRecommended Actions. يضع روابط للأدلة ويشير إلى المعلومات الناقصة بدل افتراضها.",
            },
            {
              id: "soc-analyst-agent-single-9",
              title: "Enable SOC Knowledge Base Retrieval",
              url: "https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/rag",
              note: "يربط Agent بمستندات SOC الداخلية المعتمدة، مثل Playbooks وIncident Reports وDetection Documentation وEscalation Procedures. يجيب عن أسئلة المحلل مع ذكر المستند والنسخة والقسم الذي استند إليه.",
            },
            {
              id: "soc-analyst-agent-single-10",
              title: "Enable Incident Ticket and Handover Drafting",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
              note: "يجعل Agent يجهز Incident Tickets وShift Handover Notes وEscalation Messages اعتمادًا على بيانات التحقيق. يستطيع حفظ Draft في النظام المصرح به، لكن إرسال الإشعارات أو تغيير Incident Status يتطلب موافقة وفق سياسة المؤسسة.",
            },
            {
              id: "soc-analyst-agent-single-11",
              title: "Evaluate SOC Agent Accuracy and Reliability",
              url: "https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-approach-gen-ai",
              note: "يختبر Agent باستخدام مجموعة سيناريوهات تشمل True Positives وFalse Positives وMissing Evidence وAmbiguous Alerts وAdversarial Inputs. يقيس دقة الاستنتاجات وصحة الاستشهادات وجودة الاستعلامات، ويختبر مقاومته لاختلاق الأدلة أو اتباع تعليمات خبيثة داخل Logs.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent SOC Operations System",
          description:
            "نظام من عدة Agents متخصصين يعملون معًا على التحقيق في التنبيهات والحوادث الأمنية. لكل Agent وظيفة محددة، ويتشاركون Incident Context وEvidence References من خلال Orchestrator مركزي. لا يحصل أي Agent على صلاحيات تتجاوز دوره.",
          agents: {
            socOrchestrator: {
              title: "SOC Orchestrator Agent",
              description:
                "العقل المنظم الذي يستقبل Incident ويحدد المهام المطلوبة ويوزعها على Agents المتخصصين، ثم يجمع النتائج في Investigation Package واحدة.",
              days: [
                {
                  id: "soc-agent-orchestrator-1",
                  title: "Receive and Classify Security Incidents",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
                  note: "يستقبل Incident ويحدد نوعه الأولي، والأصول المتأثرة، والفرق التي يجب إشراكها. ينشئ Investigation Context مشتركًا ويمنع تكرار نفس المهمة على أكثر من Agent.",
                },
                {
                  id: "soc-agent-orchestrator-2",
                  title: "Coordinate Specialist Agent Investigations",
                  url: "https://learn.microsoft.com/en-us/azure/ai-foundry/agents/overview",
                  note: "يوزع مهام التحليل على Alert Triage وIdentity وEndpoint وNetwork وThreat Intelligence Agents، ويتابع حالة كل مهمة والبيانات المطلوبة منها.",
                },
                {
                  id: "soc-agent-orchestrator-3",
                  title: "Consolidate Evidence and Investigation Findings",
                  url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
                  note: "يجمع النتائج مع Source References وTimestamps وConfidence، ويفصل الأدلة المؤكدة عن الاستنتاجات والفرضيات. يكتشف التعارض بين نتائج Agents ويعرضه على المحلل بدل اختيار إجابة عشوائية.",
                },
                {
                  id: "soc-agent-orchestrator-4",
                  title: "Prepare Final Investigation Package",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
                  note: "يجمع Investigation Summary وTimeline وMITRE Mapping وAffected Assets وRecommended Next Steps في حزمة واحدة، ويعرضها على SOC Analyst للمراجعة والاعتماد.",
                },
              ],
            },

            alertTriageAgent: {
              title: "Alert Triage Agent",
              description:
                "متخصص في استقبال التنبيهات وفهمها وتصنيفها وتحديد الأولوية الأولية.",
              days: [
                {
                  id: "soc-agent-triage-1",
                  title: "Analyze Incoming SIEM Alerts",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/",
                  note: "يقرأ Alert Details وSeverity وEntities وDetection Logic، ويحدد نوع الحدث والمعلومات الناقصة اللازمة لبدء التحقيق.",
                },
                {
                  id: "soc-agent-triage-2",
                  title: "Identify Potential False Positives",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/false-positives",
                  note: "يقارن التنبيه بسياق النشاط المعروف والحالات السابقة، ويقترح أسباب False Positive المحتملة دون إغلاق التنبيه بنفسه.",
                },
                {
                  id: "soc-agent-triage-3",
                  title: "Prioritize and Route Incidents",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
                  note: "يقترح الأولوية والـ Queue المناسبة بناءً على Severity وAsset Criticality وBusiness Impact، ويجهز سبب التصعيد للمحلل.",
                },
              ],
            },

            identityInvestigationAgent: {
              title: "Identity Investigation Agent",
              description:
                "متخصص في تحليل Authentication وIdentity Events واكتشاف سلوكيات اختراق الحسابات.",
              days: [
                {
                  id: "soc-agent-identity-1",
                  title: "Investigate Suspicious Sign-in Activity",
                  url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
                  note: "يفحص Sign-in Logs وLocations وDevices وMFA وRisk Indicators، ويحدد أنماط تسجيل الدخول غير المعتادة.",
                },
                {
                  id: "soc-agent-identity-2",
                  title: "Detect Credential Abuse Patterns",
                  url: "https://attack.mitre.org/techniques/T1110/",
                  note: "يبحث عن Password Spraying وBrute Force وCredential Stuffing Patterns، ويربط محاولات الدخول بالحسابات وعناوين IP والتوقيت.",
                },
                {
                  id: "soc-agent-identity-3",
                  title: "Investigate Privilege and Account Changes",
                  url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-audit-logs",
                  note: "يراجع إضافة الحسابات للمجموعات الحساسة وتغييرات Roles وPermissions، ويحدد هل النشاط متوقع ومصرح به أم يحتاج تصعيدًا.",
                },
              ],
            },

            endpointInvestigationAgent: {
              title: "Endpoint Investigation Agent",
              description:
                "متخصص في تحليل EDR Alerts وProcess Trees وFile Activity وEndpoint Telemetry.",
              days: [
                {
                  id: "soc-agent-endpoint-1",
                  title: "Investigate Suspicious Process Execution",
                  url: "https://learn.microsoft.com/en-us/defender-endpoint/investigate-alerts",
                  note: "يفحص Process Trees وCommand Lines وParent Processes، ويحدد العمليات التي تستحق تحقيقًا إضافيًا.",
                },
                {
                  id: "soc-agent-endpoint-2",
                  title: "Analyze Malware and File Indicators",
                  url: "https://www.virustotal.com/",
                  note: "يجمع File Hashes وFile Metadata وDetection Results، ويربطها بالأجهزة والأحداث المرتبطة.",
                },
                {
                  id: "soc-agent-endpoint-3",
                  title: "Identify Endpoint Persistence and Lateral Movement",
                  url: "https://attack.mitre.org/",
                  note: "يبحث في الأدلة المتاحة عن مؤشرات Persistence وLateral Movement، ويحدد الأجهزة الأخرى التي قد تكون مرتبطة بالحادث.",
                },
              ],
            },

            networkInvestigationAgent: {
              title: "Network Investigation Agent",
              description:
                "متخصص في تحليل Network Telemetry وDNS وFirewall وProxy وIDS/IPS Events.",
              days: [
                {
                  id: "soc-agent-network-1",
                  title: "Analyze Suspicious Network Connections",
                  url: "https://docs.zeek.org/en/current/logs/index.html",
                  note: "يفحص Connections وSource/Destination IPs وPorts وProtocols، ويحدد الاتصالات غير المعتادة بالنسبة للبيئة.",
                },
                {
                  id: "soc-agent-network-2",
                  title: "Investigate DNS and Domain Activity",
                  url: "https://docs.zeek.org/en/current/logs/dns.html",
                  note: "يحلل DNS Queries وDomain Reputation وQuery Patterns، ويبحث عن مؤشرات DGA وSuspicious Domains وUnusual DNS Activity.",
                },
                {
                  id: "soc-agent-network-3",
                  title: "Identify Potential Command and Control Activity",
                  url: "https://attack.mitre.org/tactics/TA0011/",
                  note: "يربط Network Events بأنماط Command and Control المحتملة، ويبحث عن الاتصالات الدورية والوجهات غير المعتادة مع توضيح الأدلة وحدود التحليل.",
                },
              ],
            },

            threatIntelligenceAgent: {
              title: "Threat Intelligence Agent",
              description:
                "متخصص في جمع وتحليل وإثراء مؤشرات التهديد وربطها بالنشاط الموجود داخل المؤسسة.",
              days: [
                {
                  id: "soc-agent-ti-1",
                  title: "Collect Threat Intelligence Indicators",
                  url: "https://www.cisa.gov/news-events/cybersecurity-advisories",
                  note: "يجمع IOCs وThreat Reports وAdvisories من مصادر معتمدة، ويحتفظ بالمصدر وتاريخ النشر ودرجة الثقة.",
                },
                {
                  id: "soc-agent-ti-2",
                  title: "Enrich and Validate Indicators",
                  url: "https://docs.virustotal.com/",
                  note: "يستعلم عن IPs وDomains وHashes، ويقارن النتائج بين مصادر متعددة ويحدد المؤشرات المتضاربة أو القديمة.",
                },
                {
                  id: "soc-agent-ti-3",
                  title:
                    "Correlate Threat Intelligence with Internal Incidents",
                  url: "https://attack.mitre.org/",
                  note: "يطابق المؤشرات والتقنيات المعروفة مع Logs وIncidents الداخلية، ويحدد التهديدات التي تستحق Hunting أو Escalation.",
                },
              ],
            },

            phishingAnalysisAgent: {
              title: "Phishing Analysis Agent",
              description:
                "متخصص في فحص رسائل البريد المشبوهة وتحليل الروابط والمرفقات ومؤشرات انتحال الهوية.",
              days: [
                {
                  id: "soc-agent-phishing-1",
                  title: "Analyze Suspicious Email Headers",
                  url: "https://learn.microsoft.com/en-us/defender-office-365/message-headers-eop-mdo",
                  note: "يحلل Received Headers وSender Information وSPF وDKIM وDMARC وMessage Routing، ويحدد علامات الانتحال أو مسار الرسالة غير المعتاد.",
                },
                {
                  id: "soc-agent-phishing-2",
                  title: "Investigate Malicious URLs and Attachments",
                  url: "https://learn.microsoft.com/en-us/defender-office-365/investigate-a-phish",
                  note: "يستخرج URLs وAttachment Metadata وFile Hashes، ويثريها من مصادر موثوقة دون فتح ملفات خطرة على جهاز المحلل.",
                },
                {
                  id: "soc-agent-phishing-3",
                  title: "Identify Phishing Campaign Scope",
                  url: "https://learn.microsoft.com/en-us/defender-office-365/investigate-a-phish",
                  note: "يبحث عن الرسائل المشابهة والمستلمين الآخرين والنقرات المسجلة، ويحدد نطاق التعرض ويجهز قائمة بالحسابات التي تحتاج مراجعة.",
                },
              ],
            },

            logAnalysisAgent: {
              title: "Security Log Analysis Agent",
              description:
                "متخصص في فهم Security Logs وكتابة Queries واستخراج الأحداث المرتبطة بالتحقيق.",
              days: [
                {
                  id: "soc-agent-logs-1",
                  title: "Generate Investigation Queries",
                  url: "https://learn.microsoft.com/en-us/kusto/query/",
                  note: "يحول أسئلة المحقق إلى KQL Queries قابلة للاختبار، ويشرح وظيفة كل جزء من الاستعلام والحقول المطلوبة.",
                },
                {
                  id: "soc-agent-logs-2",
                  title: "Correlate Multi-Source Security Events",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/",
                  note: "يربط السجلات من Identity وEndpoint وNetwork وCloud، ويحدد الأحداث التي تحتاج مقارنة زمنية أو ربطًا باستخدام Entity IDs.",
                },
                {
                  id: "soc-agent-logs-3",
                  title: "Identify Missing Telemetry and Data Gaps",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/monitor-your-data",
                  note: "يحدد مصادر السجلات الغائبة أو المتوقفة أو غير المكتملة، ويشرح كيف تؤثر فجوات البيانات على قدرة SOC على اكتشاف التهديد.",
                },
              ],
            },

            threatHuntingAgent: {
              title: "Threat Hunting Agent",
              description:
                "متخصص في تحويل فرضيات التهديد إلى عمليات بحث استباقية داخل البيانات الأمنية.",
              days: [
                {
                  id: "soc-agent-hunting-1",
                  title: "Generate Threat Hunting Hypotheses",
                  url: "https://www.mitre.org/focus-areas/cybersecurity/what-is-threat-hunting",
                  note: "يقترح فرضيات بحث بناءً على Threat Intelligence وIncident History وATT&CK Techniques، ويحدد البيانات التي يمكن أن تثبت أو تنفي كل فرضية.",
                },
                {
                  id: "soc-agent-hunting-2",
                  title: "Execute Approved Hunting Queries",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/hunting",
                  note: "يشغل Queries معتمدة على بيانات SIEM المتاحة، ويجمع النتائج المرتبطة بالفرضية ضمن Time Range وScope محددين.",
                },
                {
                  id: "soc-agent-hunting-3",
                  title: "Document Hunting Findings",
                  url: "https://attack.mitre.org/",
                  note: "يجهز Hunting Report يوضح Hypothesis وQuery وEvidence وATT&CK Mapping وFindings وNext Steps، ويحدد الفرضيات التي لم يتم إثباتها.",
                },
              ],
            },

            detectionEngineeringAgent: {
              title: "Detection Engineering Agent",
              description:
                "متخصص في مراجعة Detection Rules واكتشاف فجوات التغطية واقتراح تحسينات قابلة للاختبار.",
              days: [
                {
                  id: "soc-agent-detection-1",
                  title: "Review Existing Detection Rules",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
                  note: "يراجع Detection Logic وRequired Data Sources وTrigger Conditions وHistorical Results، ويحدد القواعد التي تحتاج تحسينًا.",
                },
                {
                  id: "soc-agent-detection-2",
                  title: "Generate and Test Detection Logic",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
                  note: "يقترح Detection Queries بناءً على سيناريوهات الهجوم، ويختبرها على بيانات تاريخية أو Test Dataset، ويقيس النتائج وFalse Positives.",
                },
                {
                  id: "soc-agent-detection-3",
                  title: "Map Detection Coverage to MITRE ATT&CK",
                  url: "https://attack.mitre.org/",
                  note: "يربط Detection Rules بالتقنيات التي تغطيها، ويحدد ATT&CK Techniques التي لا توجد لها تغطية مناسبة أو لا تتوفر لها Telemetry كافية.",
                },
              ],
            },

            incidentResponseAgent: {
              title: "Incident Response Support Agent",
              description:
                "متخصص في تجهيز خيارات الاستجابة للحوادث وتنسيق المعلومات المطلوبة من الفرق المختلفة.",
              days: [
                {
                  id: "soc-agent-response-1",
                  title: "Prepare Incident Containment Options",
                  url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
                  note: "يجهز خيارات احتواء مناسبة لنوع الحادث، مثل Endpoint Isolation أو Account Disablement أو Network Blocking، مع توضيح الآثار الجانبية والاعتماديات.",
                },
                {
                  id: "soc-agent-response-2",
                  title: "Coordinate Response Tasks and Owners",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
                  note: "يحول خطة الاستجابة إلى مهام محددة بمالك وموعد وحالة تنفيذ، ويربطها بفرق SOC وIT وIdentity وInfrastructure.",
                },
                {
                  id: "soc-agent-response-3",
                  title: "Track Recovery and Post-Incident Actions",
                  url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
                  note: "يتابع مهام Recovery وLessons Learned وCorrective Actions، ويجمع الأدلة على تنفيذ التحسينات دون إغلاق أي إجراء قبل تأكيد مالكه.",
                },
              ],
            },

            reportingAgent: {
              title: "SOC Reporting Agent",
              description:
                "متخصص في إعداد تقارير الحوادث والشيفتات والأداء الأمني.",
              days: [
                {
                  id: "soc-agent-reporting-1",
                  title: "Generate Incident Investigation Reports",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
                  note: "يحول Investigation Findings إلى تقرير منظم يحتوي على Evidence وTimeline وImpact وRecommendations مع روابط الأدلة الأصلية.",
                },
                {
                  id: "soc-agent-reporting-2",
                  title: "Prepare SOC Shift Handover Summaries",
                  url: "https://www.ncsc.gov.uk/collection/building-a-security-operations-centre",
                  note: "يجمع Open Cases وPending Actions وEscalations وCritical Alerts في ملخص قابل للمراجعة والتسليم للشيفت التالي.",
                },
                {
                  id: "soc-agent-reporting-3",
                  title: "Monitor SOC KPIs and Performance Trends",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يحسب المؤشرات المعتمدة ويحلل الاتجاهات والتغيرات، ويجهز Dashboard وManagement Summary مع توضيح Data Quality وKPI Definitions.",
                },
              ],
            },

            qualityAssuranceAgent: {
              title: "SOC Investigation Quality Assurance Agent",
              description:
                "متخصص في مراجعة جودة التحقيقات والتأكد من أن النتائج مدعومة بأدلة ومصادر واضحة.",
              days: [
                {
                  id: "soc-agent-qa-1",
                  title: "Validate Investigation Evidence",
                  url: "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
                  note: "يتأكد من وجود Source وTimestamp وEntity لكل دليل، ويحدد الاستنتاجات التي لا تدعمها بيانات كافية.",
                },
                {
                  id: "soc-agent-qa-2",
                  title: "Review Incident Classification Accuracy",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/incident-investigation",
                  note: "يراجع تصنيف True Positive وFalse Positive وSeverity مقابل الأدلة وسياسات SOC، ويشير إلى الحالات التي تحتاج مراجعة بشرية.",
                },
                {
                  id: "soc-agent-qa-3",
                  title: "Detect Inconsistent or Unsupported Findings",
                  url: "https://learn.microsoft.com/en-us/azure/ai-foundry/concepts/evaluation-approach-gen-ai",
                  note: "يقارن استنتاجات Agents المختلفة ويكشف التناقضات والافتراضات غير المثبتة والمراجع المفقودة قبل تجميع التقرير النهائي.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص SOC Analyst
     * ----------------------------------------------------- */

    skills: [
      "Security Operations Center (SOC) Operations",
      "Cybersecurity Fundamentals",
      "Information Security",
      "Blue Team Operations",
      "Security Monitoring",
      "Security Event Analysis",
      "Security Alert Triage",
      "Alert Prioritization",
      "Incident Detection",
      "Incident Analysis",
      "Incident Investigation",
      "Incident Escalation",
      "Incident Documentation",
      "Incident Response Fundamentals",
      "Incident Containment Fundamentals",
      "Security Event Correlation",
      "Security Information and Event Management (SIEM)",
      "Security Orchestration, Automation and Response (SOAR)",
      "Extended Detection and Response (XDR)",
      "Endpoint Detection and Response (EDR)",
      "SIEM Administration Fundamentals",
      "SIEM Query Development",
      "SIEM Correlation Rules",
      "Detection Rule Tuning",
      "False Positive Analysis",
      "Security Use Case Development",
      "Security Dashboard Monitoring",
      "Log Management",
      "Log Collection",
      "Log Parsing",
      "Log Normalization",
      "Log Analysis",
      "Windows Event Log Analysis",
      "Windows Security Auditing",
      "Linux Log Analysis",
      "Sysmon Event Analysis",
      "Authentication Log Analysis",
      "Firewall Log Analysis",
      "DNS Log Analysis",
      "Proxy Log Analysis",
      "VPN Log Analysis",
      "Web Server Log Analysis",
      "Email Security Log Analysis",
      "Cloud Security Log Analysis",
      "Network Security Monitoring",
      "Network Traffic Analysis",
      "Packet Analysis",
      "TCP/IP Fundamentals",
      "DNS Analysis",
      "HTTP/HTTPS Analysis",
      "Wireshark",
      "Zeek",
      "Suricata",
      "Snort",
      "Security Onion",
      "Nmap",
      "Endpoint Security Monitoring",
      "Endpoint Telemetry Analysis",
      "Process Tree Analysis",
      "Process Execution Analysis",
      "Command-Line Analysis",
      "PowerShell Activity Analysis",
      "Windows Event Viewer",
      "Microsoft Sysmon",
      "Velociraptor",
      "Microsoft Defender XDR",
      "CrowdStrike Falcon",
      "Palo Alto Cortex XDR",
      "Threat Intelligence",
      "Threat Intelligence Enrichment",
      "Indicators of Compromise (IOCs)",
      "IP Reputation Analysis",
      "Domain Reputation Analysis",
      "URL Analysis",
      "File Hash Analysis",
      "VirusTotal",
      "AbuseIPDB",
      "URLhaus",
      "OpenCTI",
      "MISP",
      "MITRE ATT&CK Framework",
      "MITRE ATT&CK Mapping",
      "MITRE D3FEND",
      "Threat Hunting",
      "Hypothesis-Driven Threat Hunting",
      "Detection Engineering Fundamentals",
      "Detection Coverage Assessment",
      "Sigma Rules",
      "YARA Rules",
      "Security Correlation",
      "Brute Force Detection",
      "Password Spraying Detection",
      "Suspicious Login Detection",
      "Phishing Detection",
      "Malware Detection",
      "Command and Control Detection",
      "Data Exfiltration Detection",
      "Anomalous Network Activity Detection",
      "Suspicious Process Detection",
      "Identity and Access Monitoring",
      "Identity and Access Management Fundamentals",
      "Privileged Account Monitoring",
      "Multi-Factor Authentication Monitoring",
      "Active Directory Security Monitoring",
      "Email Security",
      "Phishing Email Analysis",
      "Email Header Analysis",
      "Malicious Attachment Analysis",
      "Malicious URL Analysis",
      "Malware Analysis Fundamentals",
      "Digital Forensics Fundamentals",
      "Evidence Collection",
      "Evidence Preservation",
      "Incident Timeline Reconstruction",
      "Root Cause Analysis",
      "Security Incident Classification",
      "Incident Severity Assessment",
      "Security Risk Assessment",
      "Vulnerability Management Awareness",
      "CVE Analysis",
      "CVSS Scoring",
      "CISA Known Exploited Vulnerabilities",
      "Cloud Security Monitoring",
      "AWS Security Monitoring",
      "Microsoft Azure Security Monitoring",
      "Google Cloud Security Monitoring",
      "Container Security Monitoring",
      "Security Automation",
      "SOAR Playbook Development",
      "Incident Response Playbooks",
      "SOC Procedures",
      "Shift Handover",
      "SOC Ticket Management",
      "Security Case Management",
      "Security Reporting",
      "SOC Metrics and KPIs",
      "Mean Time to Detect (MTTD)",
      "Mean Time to Respond (MTTR)",
      "False Positive Rate Analysis",
      "Alert Volume Analysis",
      "Detection Coverage Metrics",
      "Security Dashboard Development",
      "Splunk Enterprise Security",
      "Splunk Search Processing Language (SPL)",
      "Microsoft Sentinel",
      "Kusto Query Language (KQL)",
      "Elastic Security",
      "IBM QRadar SIEM",
      "Wazuh",
      "TheHive",
      "Shuffle SOAR",
      "CyberChef",
      "Autopsy",
      "Volatility",
      "Python for Security Analysis",
      "Bash Scripting",
      "PowerShell Scripting",
      "SQL Fundamentals",
      "Regular Expressions",
      "JSON Log Analysis",
      "CSV Data Analysis",
      "Excel",
      "Power BI",
      "Jupyter Notebook",
      "Git",
      "Linux Command Line",
      "Windows Administration Fundamentals",
      "Network Troubleshooting",
      "Technical Documentation",
      "Analytical Thinking",
      "Critical Thinking",
      "Pattern Recognition",
      "Attention to Detail",
      "Problem Solving",
      "Evidence-Based Decision Making",
      "Incident Prioritization",
      "Time Management",
      "Working Under Pressure",
      "Shift Work Management",
      "Clear Technical Communication",
      "Incident Reporting",
      "Cross-Functional Collaboration",
      "Teamwork",
      "Escalation Judgment",
      "Confidentiality",
      "Ethical Conduct",
      "Continuous Learning",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Strategy Manager باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "الأمن السيبراني / عمليات مركز العمليات الأمنية",
      level: "المستوى الوظيفي",
      title: "SOC Analyst",
      arabicTitle: "محلل مركز العمليات الأمنية",
      intro:
        "تعرّف على دور محلل مركز العمليات الأمنية، وكيف يراقب الأنظمة والشبكات، ويحلل التنبيهات الأمنية، ويحقق في الأنشطة المشبوهة للمساعدة في اكتشاف التهديدات والاستجابة للحوادث.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "عن التخصص",
      roleSummaryText:
        "SOC Analyst هو المسؤول عن مراقبة الأحداث والتنبيهات الأمنية داخل المؤسسة من خلال منصات SIEM وEDR وأدوات مراقبة الشبكات. يستقبل التنبيهات، ويفرزها حسب الأولوية والخطورة، ويحلل السجلات والأنشطة المرتبطة بها، ويجمع مؤشرات الاختراق (IOCs)، ويربط الأحداث ببعضها لتحديد ما إذا كان النشاط يمثل تهديدًا حقيقيًا. يوثق نتائج التحقيق ويتخذ إجراءات أولية ضمن صلاحياته، ويصعّد الحوادث التي تحتاج إلى تحليل أو احتواء متقدم. يعمل عادة ضمن Security Operations Center بنظام ورديات، ويتعاون مع فرق Incident Response وThreat Intelligence وSecurity Engineering وIT.",

      focus: "أهم مجالات التركيز",
      focusItems: [
        "مراقبة التنبيهات والأحداث الأمنية على مدار اليوم.",
        "فرز التنبيهات وتحديد الأولويات حسب الخطورة والسياق.",
        "تحليل سجلات Windows وLinux والشبكات والتطبيقات.",
        "استخدام منصات SIEM وEDR للتحقيق في الأنشطة المشبوهة.",
        "تحليل مؤشرات الاختراق ومصادر Threat Intelligence.",
        "اكتشاف أنماط الهجمات مثل Phishing وBrute Force والأنشطة غير المعتادة.",
        "ربط الأحداث وبناء Timeline لفهم نطاق الحوادث.",
        "توثيق التحقيقات وتصعيد الحالات إلى الفرق المختصة.",
        "تحسين دقة التنبيهات وتقليل False Positives.",
      ],

      organize: "فهم حدود التخصص",
      organizeText:
        "SOC Analyst يركز على المراقبة والكشف والتحليل الأولي للحوادث داخل مركز العمليات الأمنية. يختلف عن Incident Responder الذي يقود مراحل الاستجابة والاحتواء والتعافي للحوادث، وعن Threat Hunter الذي يبحث استباقيًا عن تهديدات قد لا تصدر عنها تنبيهات، وعن Security Engineer الذي يصمم وينفذ الحلول والبنية الأمنية. أما Digital Forensics Analyst فيتخصص أكثر في جمع الأدلة الرقمية وتحليلها. قد تتداخل هذه الأدوار حسب حجم المؤسسة ونضج فريق الأمن، لكن SOC Analyst ليس مسؤولًا بالضرورة عن تنفيذ جميع مراحل الاستجابة أو إجراء التحليل الجنائي المتقدم.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومجتمعات ومراجع تساعدك على تعلم عمليات SOC وتحليل السجلات والتنبيهات والتحقيقات الأمنية.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم العمل في التخصص",
      dayIntro:
        "يعمل محلل SOC غالبًا ضمن ورديات لمراقبة الأنظمة والتنبيهات. تختلف المسؤوليات حسب الخبرة وحجم مركز العمليات، ويعرض هذا القسم أمثلة لمهام المستوى المبتدئ والمستوى المتقدم.",
      junior: "مبتدئ",
      senior: "خبير",
      noDaysJunior: "لا توجد مهام يومية مضافة للمستوى المبتدئ.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى المتقدم.",
      dayNumber: "المهمة",

      profileNote:
        "التركيز الأساسي لمحلل SOC هو مراقبة التنبيهات وفرزها والتحقيق فيها وتوثيق النتائج والتصعيد عند الحاجة. لا يشترط إتقان جميع منصات SIEM أو EDR؛ يكفي البدء بمنصة واحدة والتعمق فيها مع فهم الشبكات وأنظمة التشغيل وتحليل السجلات وMITRE ATT&CK. بعض المؤسسات تقسم SOC إلى مستويات مثل Tier 1 وTier 2 وTier 3، بينما تختلف المسؤوليات الفعلية حسب حجم الفريق ونظام التشغيل الأمني. يجب أن تتم جميع الاختبارات والتحقيقات ضمن الأنظمة والبيئات المصرح بها.",

      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك في التخصص.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Cybersecurity / Security Operations Center",
      level: "Career Level",
      title: "SOC Analyst",
      arabicTitle: "Security Operations Center Analyst",
      intro:
        "Explore the SOC Analyst role and learn how professionals monitor systems and networks, investigate security alerts, and identify suspicious activities to support threat detection and incident response.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "A SOC Analyst monitors an organization's security events and alerts using SIEM, EDR, and network monitoring tools. The analyst receives and prioritizes alerts, investigates related logs and activities, collects Indicators of Compromise (IOCs), and correlates events to determine whether suspicious activity represents a genuine threat. The role includes documenting investigation findings, performing initial actions within assigned permissions, and escalating incidents that require advanced investigation or containment. SOC Analysts typically work within a Security Operations Center, often in shifts, and collaborate with Incident Response, Threat Intelligence, Security Engineering, and IT teams.",

      focus: "Key Areas of Focus",
      focusItems: [
        "Monitoring security events and alerts throughout the day.",
        "Triaging alerts and prioritizing them based on severity and context.",
        "Analyzing Windows, Linux, network, and application logs.",
        "Using SIEM and EDR platforms to investigate suspicious activities.",
        "Analyzing Indicators of Compromise and Threat Intelligence sources.",
        "Detecting attack patterns such as phishing, brute force, and anomalous activity.",
        "Correlating events and building incident timelines.",
        "Documenting investigations and escalating incidents to specialized teams.",
        "Improving alert accuracy and reducing false positives.",
      ],

      organize: "Understanding the Role Boundaries",
      organizeText:
        "A SOC Analyst focuses on security monitoring, threat detection, and initial incident investigation within a Security Operations Center. An Incident Responder leads incident containment, response, and recovery; a Threat Hunter proactively searches for threats that may not have triggered alerts; and a Security Engineer designs and implements security solutions and infrastructure. A Digital Forensics Analyst specializes in collecting and examining digital evidence. These responsibilities may overlap depending on the organization's size and security maturity, but a SOC Analyst is not necessarily responsible for every stage of incident response or advanced forensic analysis.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and references for learning SOC operations, log analysis, alert investigation, and incident handling.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Role",
      dayIntro:
        "SOC Analysts typically work in shifts to monitor systems and security alerts. Responsibilities vary by experience and SOC maturity. This section illustrates common junior and senior tasks.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No daily tasks have been added for the junior level.",
      noDaysSenior: "No daily tasks have been added for the senior level.",
      dayNumber: "Task",

      profileNote:
        "A SOC Analyst primarily monitors, triages, and investigates security alerts, documents findings, and escalates incidents when necessary. Mastering every SIEM or EDR platform is not required; starting with one platform and developing strong skills in networking, operating systems, log analysis, and MITRE ATT&CK is a practical approach. Some organizations structure SOC teams into Tier 1, Tier 2, and Tier 3, while actual responsibilities vary according to team size and operational maturity. All security testing and investigations must be performed within authorized systems and environments.",

      tabList: "Role Sections",
      savingNote: "Your progress in this role is being saved.",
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
      "[SOC Analyst] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "12-soc-analyst",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[SOC Analyst] Failed to register profile.");
    return;
  }

  console.info("[SOC Analyst] Profile registered successfully.");
})();
