(() => {
  "use strict";

  /* =========================================================
   * 1. Cybersecurity Specialist DATA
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
          url: "https://www.youtube.com/@JohnHammond010",
          note: "شروحات عملية في Cybersecurity وMalware Analysis وDigital Forensics وCTF وتحليل التهديدات.",
        },
        {
          id: "youtube-2",
          title: "David Bombal",
          url: "https://www.youtube.com/@davidbombal",
          note: "محتوى عن Networking وLinux وCybersecurity وNetwork Security وأساسيات البنية التحتية.",
        },
        {
          id: "youtube-3",
          title: "HackerSploit",
          url: "https://www.youtube.com/@HackerSploit",
          note: "دروس في أساسيات الأمن السيبراني وأدوات الاختبار الأمني وإدارة الأنظمة ومفاهيم الدفاع والهجوم.",
        },
        {
          id: "youtube-4",
          title: "LiveOverflow",
          url: "https://www.youtube.com/@LiveOverflow",
          note: "محتوى تقني متعمق عن Computer Security وWeb Security وBinary Exploitation وCTF.",
        },
        {
          id: "youtube-5",
          title: "NetworkChuck",
          url: "https://www.youtube.com/@NetworkChuck",
          note: "شروحات مرئية للمبتدئين في الشبكات وLinux وCloud وCybersecurity والأدوات التقنية.",
        },
        {
          id: "youtube-6",
          title: "13Cubed",
          url: "https://www.youtube.com/@13Cubed",
          note: "متخصص في Digital Forensics وIncident Response وتحليل Windows Artifacts والتحقيق في الحوادث.",
        },
        {
          id: "youtube-7",
          title: "The Cyber Mentor",
          url: "https://www.youtube.com/@TCMSecurityAcademy",
          note: "محتوى تدريبي عن Ethical Hacking وPenetration Testing وSecurity Fundamentals والتطوير المهني.",
        },
        {
          id: "youtube-8",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شرح مفاهيم Cybersecurity وCloud Security وIdentity Management وThreat Detection وتقنيات المؤسسات.",
        },
        {
          id: "youtube-9",
          title: "Microsoft Security",
          url: "https://www.youtube.com/@MicrosoftSecurity",
          note: "محتوى عن Microsoft Security وDefender وSentinel وIdentity Protection وCloud Security.",
        },
        {
          id: "youtube-10",
          title: "SANS Institute",
          url: "https://www.youtube.com/@SANSInstitute",
          note: "محاضرات وندوات متخصصة في الدفاع السيبراني والاستجابة للحوادث والتحقيقات الرقمية وأمن المؤسسات.",
        },
        {
          id: "youtube-11",
          title: "CISA",
          url: "https://www.youtube.com/@CISAgov",
          note: "توعية ومحتوى رسمي عن التهديدات السيبرانية والأمن القومي الرقمي وإدارة المخاطر وحماية البنية التحتية.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "SANS Institute",
          url: "https://www.facebook.com/SANSInstitute/",
          note: "متابعة أخبار التدريب والندوات والموضوعات المهنية في Information Security وIncident Response.",
        },
        {
          id: "facebook-2",
          title: "OWASP",
          url: "https://www.facebook.com/owasp/",
          note: "متابعة موارد ومبادرات أمن تطبيقات الويب والمشروعات المجتمعية والمعايير الأمنية.",
        },
        {
          id: "facebook-3",
          title: "Cisco Networking Academy",
          url: "https://www.facebook.com/CiscoNetworkingAcademy/",
          note: "محتوى تعليمي عن الشبكات وأمن الشبكات والمسارات المهنية والتدريب التقني.",
        },
        {
          id: "facebook-4",
          title: "Kaspersky",
          url: "https://www.facebook.com/Kaspersky/",
          note: "متابعة التوعية بالتهديدات الرقمية والبرمجيات الخبيثة وأمن الأجهزة والبيانات.",
          },
        {
          id: "facebook-5",
          title: "[انا]Tech Stack",
          url: "https://www.facebook.com/profile.php?id=61587398051434",
          note: "Unlocking Secrets of IT infra ",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "SANS Institute",
          url: "https://www.instagram.com/sansinstitute/",
          note: "محتوى مهني ومرئي عن الأمن السيبراني والتدريب والمهارات المطلوبة في المجال.",
        },
        {
          id: "instagram-2",
          title: "Cisco",
          url: "https://www.instagram.com/cisco/",
          note: "متابعة موضوعات الشبكات والبنية التحتية والأمن الرقمي وتقنيات المؤسسات.",
        },
        {
          id: "instagram-3",
          title: "OWASP",
          url: "https://www.instagram.com/owasp/",
          note: "متابعة مجتمع أمن التطبيقات والمشروعات والفعاليات والمحتوى التوعوي.",
        },
        {
          id: "instagram-4",
          title: "Kaspersky",
          url: "https://www.instagram.com/kaspersky/",
          note: "محتوى توعوي عن التهديدات الرقمية والخصوصية والهجمات الإلكترونية وأساليب الحماية.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Cisco",
          url: "https://www.tiktok.com/@cisco",
          note: "محتوى قصير عن الشبكات والتقنيات والأمن الرقمي والمسارات المهنية التقنية.",
        },
        {
          id: "tiktok-2",
          title: "Kaspersky",
          url: "https://www.tiktok.com/@kaspersky",
          note: "محتوى توعوي سريع عن الأمن الرقمي والاحتيال الإلكتروني والتهديدات وطرق الوقاية.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "OWASP Community",
          url: "https://owasp.org/",
          note: "مجتمع عالمي مفتوح يطور موارد ومشروعات ومعايير أمن تطبيقات الويب وواجهات API.",
        },
        {
          id: "community-2",
          title: "ISC2 Community",
          url: "https://community.isc2.org/",
          note: "مجتمع مهني لمتخصصي الأمن السيبراني لمناقشة الشهادات والمسارات المهنية والممارسات الأمنية.",
        },
        {
          id: "community-3",
          title: "SANS Internet Storm Center",
          url: "https://isc.sans.edu/",
          note: "متابعة التهديدات والنشاطات المشبوهة والتحليلات الأمنية والتنبيهات المتعلقة بالهجمات الرقمية.",
        },
        {
          id: "community-4",
          title: "Reddit - Cybersecurity",
          url: "https://www.reddit.com/r/cybersecurity/",
          note: "مناقشات مهنية حول المجال والأخبار والوظائف والمسارات المختلفة والتحديات التقنية.",
        },
        {
          id: "community-5",
          title: "Reddit - NetSec",
          url: "https://www.reddit.com/r/netsec/",
          note: "متابعة الأبحاث الأمنية والأدوات والثغرات والتحليلات التقنية المنشورة من مجتمع الأمن السيبراني.",
        },
        {
          id: "community-6",
          title: "TryHackMe Community",
          url: "https://tryhackme.com/",
          note: "منصة تعليمية ومجتمع للتدريب العملي على الأمن السيبراني من خلال مسارات وغرف وتحديات تعليمية.",
        },
        {
          id: "community-7",
          title: "Hack The Box",
          url: "https://www.hackthebox.com/",
          note: "مجتمع ومنصة تدريب عملية لتطوير مهارات الأمن الهجومي والدفاعي وحل التحديات الأمنية.",
        },
        {
          id: "community-8",
          title: "CyberDefenders",
          url: "https://cyberdefenders.org/",
          note: "منصة تدريب دفاعي تعتمد على سيناريوهات التحقيق الرقمي وتحليل الحوادث وThreat Hunting.",
        },
        {
          id: "community-9",
          title: "Blue Team Labs Online",
          url: "https://blueteamlabs.online/",
          note: "مجتمع ومنصة تطبيقية للتدرب على مهام SOC والتحليل الجنائي الرقمي واكتشاف التهديدات.",
        },
        {
          id: "community-10",
          title: "FIRST - Forum of Incident Response and Security Teams",
          url: "https://www.first.org/",
          note: "مجتمع دولي لفرق الاستجابة للحوادث الأمنية وتبادل الخبرات وأفضل ممارسات التنسيق والتعامل مع التهديدات.",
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
        note: "إطار مرجعي لإدارة مخاطر الأمن السيبراني، ويغطي وظائف Govern وIdentify وProtect وDetect وRespond وRecover.",
      },
      {
        id: "knowledge-2",
        title: "NIST NICE Workforce Framework",
        url: "https://www.nist.gov/itl/applied-cybersecurity/nice/nice-framework-resource-center",
        note: "فهم الوظائف والتخصصات والمهارات والمعارف المطلوبة في سوق الأمن السيبراني، ويساعد على التمييز بين المسارات المهنية المختلفة.",
      },
      {
        id: "knowledge-3",
        title: "CISA Cybersecurity Resources",
        url: "https://www.cisa.gov/cybersecurity",
        note: "موارد رسمية عن حماية الأنظمة والشبكات والبنية التحتية وإدارة الثغرات والتهديدات والاستجابة للحوادث.",
      },
      {
        id: "knowledge-4",
        title: "CIS Critical Security Controls",
        url: "https://www.cisecurity.org/controls",
        note: "مجموعة ضوابط أمنية عملية تساعد المؤسسات على تحديد أولويات الحماية وتقليل المخاطر وتحسين الوضع الأمني.",
      },
      {
        id: "knowledge-5",
        title: "MITRE ATT&CK",
        url: "https://attack.mitre.org/",
        note: "قاعدة معرفة لسلوكيات وتقنيات المهاجمين في العالم الحقيقي، تستخدم في Threat Intelligence وThreat Hunting وDetection Engineering.",
      },
      {
        id: "knowledge-6",
        title: "MITRE D3FEND",
        url: "https://d3fend.mitre.org/",
        note: "مرجع للتقنيات والإجراءات الدفاعية التي تساعد في بناء استراتيجيات الحماية وربط وسائل الدفاع بأساليب الهجوم.",
      },
      {
        id: "knowledge-7",
        title: "OWASP Top 10",
        url: "https://owasp.org/www-project-top-ten/",
        note: "مرجع لأبرز مخاطر أمن تطبيقات الويب، ويساعد على فهم أخطاء التصميم والتطوير والتكوين التي قد تؤدي إلى ثغرات.",
      },
      {
        id: "knowledge-8",
        title: "OWASP Web Security Testing Guide",
        url: "https://owasp.org/www-project-web-security-testing-guide/",
        note: "منهجية مرجعية لتقييم أمن تطبيقات الويب وفحص ضوابط المصادقة والجلسات والتحقق من المدخلات وإدارة الأخطاء.",
      },
      {
        id: "knowledge-9",
        title: "OWASP API Security Top 10",
        url: "https://owasp.org/www-project-api-security/",
        note: "فهم المخاطر الشائعة في واجهات API، مثل ضعف التحكم في الوصول والمصادقة وسوء التكوين وإدارة الموارد.",
      },
      {
        id: "knowledge-10",
        title: "PortSwigger Web Security Academy",
        url: "https://portswigger.net/web-security",
        note: "منصة مجانية للتعلم العملي عن ثغرات تطبيقات الويب من خلال شروحات ومختبرات تفاعلية آمنة.",
      },
      {
        id: "knowledge-11",
        title: "Google Cybersecurity Certificate",
        url: "https://grow.google/certificates/cybersecurity/",
        note: "مسار تأسيسي لتعلم مفاهيم الأمن السيبراني وLinux وSQL وPython ومراقبة الحوادث وتحليل المخاطر ومهام SOC.",
      },
      {
        id: "knowledge-12",
        title: "Cisco Networking Academy - Cybersecurity",
        url: "https://www.netacad.com/",
        note: "دورات تأسيسية في الشبكات والأمن السيبراني وأمن الأجهزة والأنظمة ومهارات الحماية والاستجابة للتهديدات.",
      },
      {
        id: "knowledge-13",
        title: "ISC2 Certified in Cybersecurity",
        url: "https://www.isc2.org/certifications/cc",
        note: "مسار تأسيسي لفهم مبادئ الأمن السيبراني ومفاهيم Security Principles وIncident Response وAccess Controls.",
      },
      {
        id: "knowledge-14",
        title: "CompTIA Security+",
        url: "https://www.comptia.org/certifications/security",
        note: "مرجع لتعلم أساسيات التهديدات والثغرات والهندسة الأمنية وأمن الشبكات والهوية وإدارة المخاطر.",
      },
      {
        id: "knowledge-15",
        title: "SANS Cyber Aces",
        url: "https://www.sans.org/cyberaces/",
        note: "مواد تأسيسية في أنظمة التشغيل والشبكات وإدارة الأنظمة ومفاهيم الأمن السيبراني.",
      },
      {
        id: "knowledge-16",
        title: "TryHackMe Learning Paths",
        url: "https://tryhackme.com/paths",
        note: "مسارات تدريبية منظمة لتعلم Cybersecurity Fundamentals وSOC وNetwork Security وWeb Security وغيرها.",
      },
      {
        id: "knowledge-17",
        title: "Hack The Box Academy",
        url: "https://academy.hackthebox.com/",
        note: "مواد تدريبية عملية في أساسيات الأنظمة والشبكات والاختبار الأمني وActive Directory والأمن الدفاعي.",
      },
      {
        id: "knowledge-18",
        title: "Microsoft Learn - Security",
        url: "https://learn.microsoft.com/en-us/training/browse/?products=security",
        note: "تعلم حماية بيئات Microsoft وIdentity وCloud Security وMicrosoft Defender وMicrosoft Sentinel.",
      },
      {
        id: "knowledge-19",
        title: "AWS Security Documentation",
        url: "https://docs.aws.amazon.com/security/",
        note: "مرجع لأمن البنية السحابية وإدارة الهوية والصلاحيات وحماية البيانات وتسجيل الأحداث ومراقبة موارد AWS.",
      },
      {
        id: "knowledge-20",
        title: "Google Cloud Security",
        url: "https://cloud.google.com/security",
        note: "فهم ضوابط أمن الخدمات السحابية وإدارة الهوية وحماية البيانات ومراقبة التهديدات وتأمين البنية التحتية.",
      },
      {
        id: "knowledge-21",
        title: "Kali Linux Documentation",
        url: "https://www.kali.org/docs/",
        note: "توثيق نظام Kali Linux وأدواته وإعداد بيئة اختبار أمني تعليمية ومصرح بها.",
      },
      {
        id: "knowledge-22",
        title: "Wireshark Documentation",
        url: "https://www.wireshark.org/docs/",
        note: "تعلم تحليل حركة الشبكات وفهم البروتوكولات وفحص ملفات Packet Capture وتشخيص المشكلات الأمنية.",
      },
      {
        id: "knowledge-23",
        title: "Splunk Security Education",
        url: "https://www.splunk.com/en_us/training.html",
        note: "مواد تدريبية عن تحليل سجلات الأنظمة وبناء الاستعلامات ومراقبة الأحداث واستخدام Splunk في Security Operations.",
      },
      {
        id: "knowledge-24",
        title: "Elastic Security Documentation",
        url: "https://www.elastic.co/guide/en/security/current/index.html",
        note: "تعلم استخدام Elastic Security في اكتشاف التهديدات وتحليل الأحداث وبناء قواعد التنبيه والتحقيق في الحوادث.",
      },
      {
        id: "knowledge-25",
        title: "Wazuh Documentation",
        url: "https://documentation.wazuh.com/",
        note: "مرجع لإعداد واستخدام منصة أمنية مفتوحة المصدر لمراقبة الأنظمة وتحليل السجلات واكتشاف التهديدات وإدارة الثغرات.",
      },
      {
        id: "knowledge-26",
        title: "The DFIR Report",
        url: "https://thedfirreport.com/",
        note: "تقارير تحليلية لحوادث اختراق حقيقية، تساعد على فهم مراحل الهجوم وآليات اكتشافه والاستجابة له.",
      },
      {
        id: "knowledge-27",
        title: "CyberDefenders Training",
        url: "https://cyberdefenders.org/",
        note: "مختبرات تطبيقية في Blue Team وDigital Forensics وIncident Response وThreat Hunting وتحليل الأدلة الرقمية.",
      },
      {
        id: "knowledge-28",
        title: "Blue Team Labs Online",
        url: "https://blueteamlabs.online/",
        note: "تدريبات عملية على تحليل التنبيهات والسجلات والأدلة الرقمية والتحقيق في الحوادث الأمنية.",
      },
      {
        id: "knowledge-29",
        title: "NIST National Vulnerability Database",
        url: "https://nvd.nist.gov/",
        note: "قاعدة بيانات للثغرات المعروفة ومعلومات CVE وتصنيفات الخطورة والبيانات المرتبطة بإدارة الثغرات.",
      },
      {
        id: "knowledge-30",
        title: "FIRST - Common Vulnerability Scoring System",
        url: "https://www.first.org/cvss/",
        note: "تعلم منهجية CVSS لتقييم شدة الثغرات ومقارنة مستويات الخطورة ودعم ترتيب أولويات المعالجة.",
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
          title: "CIA Triad",
          year: null,
          url: "",
          note: "الإطار الأساسي لأمن المعلومات، ويعتمد على Confidentiality وIntegrity وAvailability لتقييم مدى سرية البيانات وسلامتها وتوافرها.",
        },
        {
          id: "before-2",
          title: "STRIDE Threat Modeling",
          year: 1999,
          url: "",
          note: "تحليل تهديدات الأنظمة والتطبيقات من خلال Spoofing وTampering وRepudiation وInformation Disclosure وDenial of Service وElevation of Privilege.",
        },
        {
          id: "before-3",
          title: "OWASP Top 10",
          year: 2003,
          url: "https://owasp.org/www-project-top-ten/",
          note: "مرجع للتعرف على أبرز مخاطر أمن تطبيقات الويب، واستخدامه في مراجعة التطبيقات وتحديد أولويات الاختبارات والمعالجة.",
        },
        {
          id: "before-4",
          title: "NIST Incident Response Guidelines",
          year: 2004,
          url: "https://csrc.nist.gov/pubs/sp/800/61/r2/final",
          note: "اتباع منهجية منظمة للاستعداد للحوادث الأمنية واكتشافها وتحليلها واحتوائها والتعافي منها وتوثيق الدروس المستفادة.",
        },
        {
          id: "before-5",
          title: "ISO/IEC 27001",
          year: 2005,
          url: "https://www.iso.org/standard/27001",
          note: "تطبيق متطلبات نظام إدارة أمن المعلومات ISMS، وتحديد المخاطر والضوابط والمسؤوليات ومراجعة فعالية الحماية داخل المؤسسة.",
        },
        {
          id: "before-6",
          title: "CVSS (Common Vulnerability Scoring System)",
          year: 2005,
          url: "https://www.first.org/cvss/",
          note: "تقييم شدة الثغرات الأمنية باستخدام درجات ومقاييس موحدة، للمساعدة في ترتيب أولويات المعالجة وفق التأثير وقابلية الاستغلال.",
        },
        {
          id: "before-7",
          title: "CIS Critical Security Controls",
          year: 2008,
          url: "https://www.cisecurity.org/controls",
          note: "تطبيق مجموعة ضوابط دفاعية ذات أولوية لتحسين حماية الأصول والأنظمة وإدارة الحسابات ومراقبة الشبكات والاستجابة للتهديدات.",
        },
        {
          id: "before-8",
          title: "Cyber Kill Chain",
          year: 2011,
          url: "",
          note: "تحليل مراحل الهجوم السيبراني لفهم كيفية انتقال المهاجم من الاستطلاع إلى تحقيق أهدافه، وتحديد نقاط يمكن عندها اكتشاف النشاط أو إيقافه.",
        },
        {
          id: "before-9",
          title: "MITRE ATT&CK Framework",
          year: 2013,
          url: "https://attack.mitre.org/",
          note: "تصنيف سلوكيات وتقنيات المهاجمين وربطها بمصادر الكشف والتحليل والاستجابة، واستخدامه لتقييم التغطية الدفاعية والفجوات الأمنية.",
        },
        {
          id: "before-10",
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "تنظيم برنامج الأمن السيبراني حول وظائف Govern وIdentify وProtect وDetect وRespond وRecover، وتقييم مستوى النضج والتحسين.",
        },
        {
          id: "before-11",
          title: "Risk Assessment & Vulnerability Management",
          year: null,
          url: "",
          note: "تحديد الأصول والتهديدات والثغرات وتقييم احتمالية الاستغلال وتأثيره، ثم ترتيب المعالجة وفق مستوى المخاطر وأهمية الأصل.",
        },
        {
          id: "before-12",
          title: "Security Hardening",
          year: null,
          url: "",
          note: "تقليل سطح الهجوم من خلال مراجعة إعدادات أنظمة التشغيل والخوادم والشبكات والتطبيقات، وإزالة الخدمات غير الضرورية وتطبيق الإعدادات الآمنة.",
        },
        {
          id: "before-13",
          title: "Network Security Assessment",
          year: null,
          url: "",
          note: "مراجعة تصميم الشبكات وتقسيمها وصلاحيات الوصول والخدمات المكشوفة وقواعد الحماية، وتحديد نقاط الضعف في البنية التحتية.",
        },
        {
          id: "before-14",
          title: "Penetration Testing Methodology",
          year: null,
          url: "",
          note: "تنفيذ اختبارات أمنية وفق نطاق وتفويض واضحين، وتوثيق النتائج والأدلة وتقييم الأثر وتقديم توصيات المعالجة وإعادة الاختبار.",
        },
        {
          id: "before-15",
          title: "Web Application Security Testing",
          year: null,
          url: "",
          note: "تقييم أمن تطبيقات الويب من حيث المصادقة وإدارة الجلسات والتحكم في الوصول والتحقق من المدخلات وإعدادات الخادم وحماية البيانات.",
        },
        {
          id: "before-16",
          title: "Security Operations & SIEM Monitoring",
          year: null,
          url: "",
          note: "مراقبة الأحداث والسجلات الأمنية وربط التنبيهات وتحديد الأنشطة غير المعتادة، وتحويل المؤشرات إلى تحقيقات قابلة للتوثيق.",
        },
        {
          id: "before-17",
          title: "Threat Intelligence",
          year: null,
          url: "",
          note: "جمع وتحليل معلومات التهديدات ومؤشرات الاختراق TTPs وIOCs لفهم أساليب المهاجمين وتحديث قواعد الكشف والإجراءات الدفاعية.",
        },
        {
          id: "before-18",
          title: "Digital Forensics & Incident Response (DFIR)",
          year: null,
          url: "",
          note: "جمع الأدلة الرقمية وحفظ سلامتها وتحليل سجلات الأنظمة والذاكرة والملفات، وإعادة بناء الأحداث لدعم التحقيق والاستجابة للحوادث.",
        },
        {
          id: "before-19",
          title: "Malware Analysis",
          year: null,
          url: "",
          note: "تحليل الملفات المشبوهة لفهم سلوكها ومؤشرات نشاطها وتأثيرها، باستخدام التحليل الساكن والديناميكي داخل بيئات معزولة وآمنة.",
        },
        {
          id: "before-20",
          title: "Detection Engineering",
          year: null,
          url: "",
          note: "تصميم واختبار قواعد الكشف عن الأنشطة المشبوهة، وربطها بمصادر السجلات وتقنيات MITRE ATT&CK، وتقليل التنبيهات الخاطئة.",
        },
        {
          id: "before-21",
          title: "Identity & Access Management (IAM)",
          year: null,
          url: "",
          note: "إدارة هويات المستخدمين وصلاحياتهم وتطبيق Least Privilege وMulti-Factor Authentication ومراجعة الحسابات والامتيازات.",
        },
        {
          id: "before-22",
          title: "Cryptography & Key Management",
          year: null,
          url: "",
          note: "فهم التشفير المتماثل وغير المتماثل والـ Hashing والشهادات الرقمية وإدارة المفاتيح لحماية البيانات والاتصالات.",
        },
        {
          id: "before-23",
          title: "Security Awareness & Phishing Prevention",
          year: null,
          url: "",
          note: "رفع وعي الموظفين بالتصيد والهندسة الاجتماعية وحماية بيانات الاعتماد والإبلاغ عن الأنشطة المشبوهة، وقياس فعالية برامج التوعية.",
        },
        {
          id: "before-24",
          title: "Security Documentation & Reporting",
          year: null,
          url: "",
          note: "إعداد تقارير الثغرات والحوادث والتقييمات الأمنية، وتوثيق الأدلة ومستوى الخطورة والإجراءات التصحيحية وحالة المعالجة.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Kali Linux",
          year: 2013,
          url: "https://www.kali.org/",
          note: "توزيعة Linux متخصصة في الاختبارات الأمنية والتقييمات المصرح بها، وتضم مجموعة واسعة من أدوات الأمن السيبراني.",
        },
        {
          id: "tool-2",
          title: "Wireshark",
          year: 1998,
          url: "https://www.wireshark.org/",
          note: "تحليل حركة الشبكات وملفات Packet Capture وفهم البروتوكولات وتشخيص الاتصالات والمشكلات الأمنية. بدأ المشروع باسم Ethereal.",
        },
        {
          id: "tool-3",
          title: "Nmap",
          year: 1997,
          url: "https://nmap.org/",
          note: "اكتشاف الأجهزة والخدمات على الشبكات المصرح بفحصها، ودعم Network Inventory وتقييم سطح التعرض.",
        },
        {
          id: "tool-4",
          title: "Burp Suite",
          year: 2003,
          url: "https://portswigger.net/burp",
          note: "أداة لاختبار أمن تطبيقات الويب وفحص حركة HTTP وتحليل الطلبات والاستجابات ضمن نطاق اختبار مصرح به.",
        },
        {
          id: "tool-5",
          title: "OWASP ZAP",
          year: 2010,
          url: "https://www.zaproxy.org/",
          note: "أداة مفتوحة المصدر لاختبار أمن تطبيقات الويب واكتشاف بعض أنواع الثغرات ومراجعة الإعدادات الأمنية.",
        },
        {
          id: "tool-6",
          title: "Metasploit Framework",
          year: 2003,
          url: "https://www.metasploit.com/",
          note: "إطار عمل لتقييم الثغرات والتحقق من نتائج الاختبارات الأمنية في بيئات مختبرية أو أنظمة مصرح باختبارها.",
        },
        {
          id: "tool-7",
          title: "OpenVAS / Greenbone",
          year: 2005,
          url: "https://www.greenbone.net/",
          note: "حل لإدارة الثغرات وإجراء تقييمات أمنية للبنية التحتية ومراجعة النتائج وتحديد أولويات المعالجة.",
        },
        {
          id: "tool-8",
          title: "Nessus",
          year: 1998,
          url: "https://www.tenable.com/products/nessus",
          note: "ماسح للثغرات الأمنية يساعد في تقييم الأنظمة والأجهزة والخدمات واكتشاف الإعدادات الضعيفة والبرمجيات غير المحدثة.",
        },
        {
          id: "tool-9",
          title: "Microsoft Sentinel",
          year: 2019,
          url: "https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-sentinel",
          note: "منصة SIEM وSOAR لجمع الأحداث الأمنية وربطها وتحليلها واكتشاف التهديدات وإدارة الاستجابة للحوادث.",
        },
        {
          id: "tool-10",
          title: "Splunk Enterprise Security",
          year: 2003,
          url: "https://www.splunk.com/en_us/products/enterprise-security.html",
          note: "منصة Security Analytics لمراقبة الأحداث الأمنية وتحليل السجلات واكتشاف الأنشطة المشبوهة وإدارة التحقيقات. تعتمد على منصة Splunk التي ظهرت في 2003.",
        },
        {
          id: "tool-11",
          title: "Elastic Security",
          year: 2018,
          url: "https://www.elastic.co/security",
          note: "منصة لاكتشاف التهديدات والتحقيق في الحوادث وتحليل البيانات الأمنية ومتابعة التنبيهات. تاريخ الحل الأمني يختلف عن تاريخ تأسيس Elastic.",
        },
        {
          id: "tool-12",
          title: "Wazuh",
          year: 2015,
          url: "https://wazuh.com/",
          note: "منصة مفتوحة المصدر تجمع وظائف SIEM وXDR لمراقبة الأجهزة وتحليل السجلات واكتشاف التهديدات وإدارة الثغرات.",
        },
        {
          id: "tool-13",
          title: "Security Onion",
          year: 2009,
          url: "https://securityonionsolutions.com/",
          note: "منصة مفتوحة المصدر لمراقبة الشبكات واكتشاف التهديدات وتحليل الأحداث والتحقيق في الحوادث الأمنية.",
        },
        {
          id: "tool-14",
          title: "Zeek",
          year: 1995,
          url: "https://zeek.org/",
          note: "Network Security Monitor يحول حركة الشبكة إلى سجلات منظمة تساعد في مراقبة الاتصالات والتحقيق وتحليل السلوك. كان يُعرف سابقًا باسم Bro.",
        },
        {
          id: "tool-15",
          title: "Suricata",
          year: 2009,
          url: "https://suricata.io/",
          note: "محرك مفتوح المصدر لاكتشاف ومنع التهديدات الشبكية وتحليل حركة المرور باستخدام قواعد الكشف.",
        },
        {
          id: "tool-16",
          title: "Snort",
          year: 1998,
          url: "https://www.snort.org/",
          note: "نظام Network Intrusion Detection and Prevention لتحليل حركة الشبكة واكتشاف الأنماط المشبوهة.",
        },
        {
          id: "tool-17",
          title: "Microsoft Defender XDR",
          year: 2022,
          url: "https://www.microsoft.com/en-us/security/business/siem-and-xdr/microsoft-defender-xdr",
          note: "منصة حماية واكتشاف واستجابة تربط التنبيهات عبر الأجهزة والهويات والبريد والتطبيقات السحابية. الاسم الحالي يعكس تطور منتجات Microsoft Defender السابقة.",
        },
        {
          id: "tool-18",
          title: "CrowdStrike Falcon",
          year: 2011,
          url: "https://www.crowdstrike.com/platform/",
          note: "منصة Endpoint Security وEDR/XDR لمراقبة الأجهزة واكتشاف الأنشطة المشبوهة ودعم الاستجابة للحوادث.",
        },
        {
          id: "tool-19",
          title: "Sysmon",
          year: 2014,
          url: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
          note: "أداة من Microsoft Sysinternals لتسجيل أحداث تفصيلية في Windows، وتوفير بيانات تساعد في التحقيقات الأمنية.",
        },
        {
          id: "tool-20",
          title: "Velociraptor",
          year: 2017,
          url: "https://docs.velociraptor.app/",
          note: "منصة مفتوحة المصدر للتحقيقات الرقمية والاستجابة للحوادث وجمع الأدلة من الأجهزة وتحليلها.",
        },
        {
          id: "tool-21",
          title: "Autopsy",
          year: 2009,
          url: "https://www.autopsy.com/",
          note: "أداة Digital Forensics لتحليل صور الأقراص والملفات والأدلة الرقمية ودعم التحقيقات الجنائية.",
        },
        {
          id: "tool-22",
          title: "Volatility 3",
          year: 2007,
          url: "https://github.com/volatilityfoundation/volatility3",
          note: "إطار عمل لتحليل الذاكرة الرقمية واستخراج معلومات من Memory Dumps أثناء التحقيق في الحوادث. يعود المشروع الأصلي Volatility إلى 2007، بينما Volatility 3 إصدار أحدث.",
        },
        {
          id: "tool-23",
          title: "Ghidra",
          year: 2019,
          url: "https://ghidra-sre.org/",
          note: "منصة Reverse Engineering لتحليل الملفات التنفيذية وفهم البرمجيات ودراسة سلوك الملفات المشبوهة.",
        },
        {
          id: "tool-24",
          title: "YARA",
          year: 2013,
          url: "https://virustotal.github.io/yara/",
          note: "أداة لإنشاء قواعد تساعد على تصنيف واكتشاف الملفات بناءً على أنماط وخصائص محددة، وتستخدم في Malware Analysis.",
        },
        {
          id: "tool-25",
          title: "Sigma",
          year: 2017,
          url: "https://sigmahq.io/",
          note: "صيغة مفتوحة لكتابة قواعد اكتشاف الأنشطة المشبوهة في السجلات الأمنية وتحويلها إلى صيغ متوافقة مع منصات مختلفة.",
        },
        {
          id: "tool-26",
          title: "MITRE ATT&CK Navigator",
          year: 2018,
          url: "https://mitre-attack.github.io/attack-navigator/",
          note: "أداة مرئية لرسم وتحليل تغطية تقنيات الهجوم وربطها بقدرات الكشف والدفاع وتقييم فجوات الحماية.",
        },
        {
          id: "tool-27",
          title: "Nuclei",
          year: 2021,
          url: "https://github.com/projectdiscovery/nuclei",
          note: "ماسح قائم على قوالب لفحص الأصول والخدمات واكتشاف مشكلات أمنية معروفة ضمن نطاقات مصرح بها.",
        },
        {
          id: "tool-28",
          title: "CyberChef",
          year: 2016,
          url: "https://gchq.github.io/CyberChef/",
          note: "أداة لتحليل البيانات وتحويل النصوص وترميزها وفك ترميزها والتعامل مع صيغ مختلفة أثناء التحقيقات الأمنية.",
        },
        {
          id: "tool-29",
          title: "Shodan",
          year: 2009,
          url: "https://www.shodan.io/",
          note: "محرك بحث للأجهزة والخدمات المتصلة بالإنترنت، يستخدم في Asset Discovery وExternal Attack Surface Awareness.",
        },
        {
          id: "tool-30",
          title: "Have I Been Pwned",
          year: 2013,
          url: "https://haveibeenpwned.com/",
          note: "خدمة للتحقق مما إذا كانت عناوين البريد الإلكتروني قد ظهرت في تسريبات بيانات معروفة، وتدعم الوعي بمخاطر الحسابات المكشوفة.",
        },
        {
          id: "tool-31",
          title: "OpenSSL",
          year: 1998,
          url: "https://www.openssl.org/",
          note: "مجموعة أدوات ومكتبات للتعامل مع التشفير والشهادات الرقمية وبروتوكولات TLS والتحقق من إعدادات الاتصالات الآمنة.",
        },
        {
          id: "tool-32",
          title: "Hashcat",
          year: 2009,
          url: "https://hashcat.net/hashcat/",
          note: "أداة لتقييم قوة كلمات المرور والتحقق من مقاومة كلمات المرور المجزأة للتخمين في اختبارات أمنية مصرح بها.",
        },
        {
          id: "tool-33",
          title: "KeePassXC",
          year: 2013,
          url: "https://keepassxc.org/",
          note: "مدير كلمات مرور مفتوح المصدر يساعد على تخزين بيانات الاعتماد بصورة مشفرة وتنظيمها بأمان.",
        },
        {
          id: "tool-34",
          title: "Bitwarden",
          year: 2016,
          url: "https://bitwarden.com/",
          note: "إدارة كلمات المرور وبيانات الاعتماد ومشاركتها بطريقة آمنة للأفراد والفرق والمؤسسات.",
        },
        {
          id: "tool-35",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "إنشاء بيئات معزولة لتشغيل التطبيقات والخدمات واختبار إعداداتها الأمنية وتقليل الاعتماد على الأنظمة المحلية.",
        },
        {
          id: "tool-36",
          title: "VirtualBox",
          year: 2007,
          url: "https://www.virtualbox.org/",
          note: "تشغيل أنظمة افتراضية لبناء مختبرات تعليمية معزولة وتجربة أنظمة التشغيل وأدوات الأمن دون التأثير على بيئة العمل.",
        },
        {
          id: "tool-37",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "أتمتة المهام الأمنية ومعالجة السجلات وتحليل البيانات وكتابة أدوات مساعدة وتطوير Scripts للاستخدام الدفاعي.",
        },
        {
          id: "tool-38",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات ملفات الإعدادات الأمنية والسكربتات وقواعد الكشف والتوثيق ومراجعة التغييرات.",
        },
        {
          id: "tool-39",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "بيئة لتطوير سكربتات Python وPowerShell وBash ومراجعة ملفات الإعدادات وقواعد الأتمتة الأمنية.",
        },
        {
          id: "tool-40",
          title: "NIST National Vulnerability Database",
          year: 2005,
          url: "https://nvd.nist.gov/",
          note: "البحث عن معلومات الثغرات المعروفة ومراجعة بيانات CVE وتصنيفات CVSS لدعم Vulnerability Management.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في شرح التنبيهات الأمنية، وتلخيص تقارير الحوادث، وفهم السجلات، وصياغة تقارير الثغرات، ومراجعة Scripts دفاعية. يجب عدم مشاركة بيانات حساسة أو أسرار الوصول.",
        },
        {
          id: "ai-2",
          title: "Microsoft Security Copilot",
          year: 2024,
          url: "https://www.microsoft.com/en-us/security/business/ai-machine-learning/microsoft-security-copilot",
          note: "مساعد أمني مدعوم بالذكاء الاصطناعي يساعد فرق الأمن في التحقيق في الحوادث وتحليل التهديدات وتلخيص التنبيهات والعمل مع بيانات وأدوات Microsoft الأمنية.",
        },
        {
          id: "ai-3",
          title: "Google Security Operations with Gemini",
          year: 2024,
          url: "https://cloud.google.com/chronicle",
          note: "استخدام قدرات Gemini داخل Google Security Operations لدعم تحليل التهديدات والتحقيق في التنبيهات وصياغة الاستعلامات وفهم الأحداث الأمنية.",
        },
        {
          id: "ai-4",
          title: "CrowdStrike Charlotte AI",
          year: 2023,
          url: "https://www.crowdstrike.com/platform/charlotte-ai/",
          note: "مساعد ذكاء اصطناعي ضمن منصة CrowdStrike Falcon لدعم محللي الأمن في التحقيقات وفهم التنبيهات وتسريع عمليات Threat Hunting والاستجابة.",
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
        title: "Security Asset Inventory",
        note: "أنشئ سجلًا للأصول التقنية داخل مؤسسة افتراضية، يشمل الخوادم وأجهزة الموظفين والشبكات والتطبيقات وقواعد البيانات والخدمات السحابية، وحدد مالك كل أصل وأهميته ومستوى حساسيته.",
      },
      {
        id: "practice-2",
        title: "Security Risk Assessment",
        note: "قيّم المخاطر الأمنية لنظام محدد من خلال تحديد الأصول والتهديدات والثغرات واحتمالية الاستغلال وتأثيره على الأعمال، ثم رتب المخاطر حسب الأولوية.",
      },
      {
        id: "practice-3",
        title: "Network Security Assessment",
        note: "حلل تصميم شبكة افتراضية، وحدد نقاط الدخول والمناطق الحساسة والاتصالات غير الضرورية، واقترح تقسيم الشبكة إلى Security Zones مع تطبيق مبدأ Least Privilege.",
      },
      {
        id: "practice-4",
        title: "Network Traffic Analysis",
        note: "استخدم Wireshark لتحليل ملف PCAP تدريبي، وحدد الاتصالات غير المعتادة ومصادر الحركة والوجهات والبروتوكولات، ثم وثّق أي مؤشرات تستحق التحقيق.",
      },
      {
        id: "practice-5",
        title: "Port and Service Discovery",
        note: "استخدم Nmap داخل مختبر تملكه أو بيئة تدريب مصرح بها لاكتشاف المنافذ والخدمات، وقارن النتائج بالخدمات المطلوبة وحدد المنافذ التي تحتاج إلى مراجعة.",
      },
      {
        id: "practice-6",
        title: "Firewall Rule Review",
        note: "راجع مجموعة قواعد Firewall افتراضية، واكتشف القواعد الواسعة أو المتعارضة أو غير المستخدمة، واقترح تعديلات تقلل سطح الهجوم دون تعطيل الخدمات.",
      },
      {
        id: "practice-7",
        title: "Vulnerability Assessment",
        note: "نفّذ فحصًا أمنيًا على جهاز مختبري باستخدام أداة مثل Nessus أو Greenbone، ثم صنّف النتائج حسب الخطورة وقابلية الاستغلال وأهمية الأصل.",
      },
      {
        id: "practice-8",
        title: "Vulnerability Remediation Plan",
        note: "حوّل نتائج فحص الثغرات إلى خطة معالجة تتضمن التحديثات المطلوبة والإجراءات التعويضية والمسؤول عن التنفيذ والموعد النهائي وطريقة التحقق.",
      },
      {
        id: "practice-9",
        title: "Web Application Security Review",
        note: "راجع تطبيق ويب تدريبي باستخدام OWASP Top 10، وافحص ضوابط المصادقة والتحكم في الوصول وإدارة الجلسات والتحقق من المدخلات ومعالجة الأخطاء.",
      },
      {
        id: "practice-10",
        title: "API Security Assessment",
        note: "اختبر API داخل بيئة تدريبية باستخدام Postman أو Burp Suite، وراجع Authentication وAuthorization والتحقق من المدخلات ومعدلات الطلبات وحماية البيانات.",
      },
      {
        id: "practice-11",
        title: "Identity and Access Review",
        note: "راجع حسابات المستخدمين والصلاحيات والمجموعات في بيئة افتراضية، وحدد الحسابات غير النشطة والصلاحيات الزائدة والحسابات ذات الامتيازات الحساسة.",
      },
      {
        id: "practice-12",
        title: "Multi-Factor Authentication Audit",
        note: "قيّم تغطية MFA للحسابات الحساسة، وحدد الأنظمة والاستثناءات التي لا تستخدم المصادقة متعددة العوامل، واقترح خطة تطبيق تدريجية.",
      },
      {
        id: "practice-13",
        title: "Endpoint Security Configuration",
        note: "جهّز إعدادات حماية لجهاز Windows تجريبي، تشمل Antivirus وEndpoint Detection وFirewall والتحديثات وتشفير القرص وسياسات الحماية.",
      },
      {
        id: "practice-14",
        title: "System Hardening Checklist",
        note: "أنشئ قائمة System Hardening لخادم Linux أو Windows، تشمل تعطيل الخدمات غير الضرورية وتقوية إعدادات الدخول والصلاحيات والتسجيل والتحديثات.",
      },
      {
        id: "practice-15",
        title: "Security Log Analysis",
        note: "حلل سجلات النظام والمصادقة باستخدام Linux Logs أو Windows Event Viewer، وابحث عن محاولات الدخول الفاشلة والأنشطة غير المعتادة والتغييرات الحساسة.",
      },
      {
        id: "practice-16",
        title: "SIEM Alert Investigation",
        note: "أنشئ سيناريو تدريبيًا في Splunk أو Microsoft Sentinel، ثم حلل التنبيه واربط الأحداث بالمستخدم والجهاز والوقت ومصدر النشاط لتحديد ما إذا كان حقيقيًا.",
      },
      {
        id: "practice-17",
        title: "Threat Hunting Exercise",
        note: "استخدم مؤشرات وسلوكيات من MITRE ATT&CK للبحث داخل سجلات تدريبية عن أنشطة مشبوهة لم تظهر كتنبيهات واضحة، وسجّل فرضيات البحث ونتائجه.",
      },
      {
        id: "practice-18",
        title: "Phishing Email Analysis",
        note: "حلل رسالة تصيد تدريبية من خلال مراجعة Headers والروابط والمرفقات واسم المرسل ومؤشرات التلاعب، ثم اكتب تقريرًا يوضح أسباب تصنيفها.",
      },
      {
        id: "practice-19",
        title: "Malware Triage",
        note: "افحص عينة تدريبية آمنة أو تقرير تحليل جاهز داخل بيئة معزولة، وراجع Hashes والعمليات والاتصالات ومؤشرات الاختراق دون تشغيل ملفات مجهولة على جهازك الشخصي.",
      },
      {
        id: "practice-20",
        title: "Incident Response Plan",
        note: "اكتب خطة استجابة لحادث أمني تشمل التحضير والاكتشاف والتحليل والاحتواء والإزالة والتعافي واستخلاص الدروس، وحدد مسؤوليات الفرق المشاركة.",
      },
      {
        id: "practice-21",
        title: "Incident Investigation Timeline",
        note: "اجمع الأحداث من سجلات متعددة وابنِ Timeline يوضح بداية الحادث وتطور النشاط والأنظمة المتأثرة والإجراءات التي اتخذها فريق الأمن.",
      },
      {
        id: "practice-22",
        title: "Digital Forensics Basics",
        note: "تدرّب على تحليل صورة قرص أو بيانات جنائية تدريبية باستخدام Autopsy، مع توثيق الأدلة والحفاظ على سلامتها وسلسلة حيازتها Chain of Custody.",
      },
      {
        id: "practice-23",
        title: "Threat Intelligence Report",
        note: "اجمع معلومات عن تهديد إلكتروني من مصادر موثوقة، واربط مؤشرات الاختراق والتكتيكات والتقنيات بإطار MITRE ATT&CK، ثم أعد تقريرًا قابلًا للاستخدام.",
      },
      {
        id: "practice-24",
        title: "Security Awareness Campaign",
        note: "صمم حملة توعية للموظفين حول التصيد وكلمات المرور والهندسة الاجتماعية والتعامل مع البيانات، وحدد طريقة قياس تحسن السلوك الأمني.",
      },
      {
        id: "practice-25",
        title: "Backup and Recovery Security Review",
        note: "راجع سياسة النسخ الاحتياطي والاستعادة، وتحقق من فصل النسخ عن بيئة التشغيل وحمايتها واختبار استعادتها وتحديد أهداف RPO وRTO.",
      },
      {
        id: "practice-26",
        title: "Cloud Security Configuration Review",
        note: "راجع بيئة Cloud تدريبية على AWS أو Azure أو Google Cloud، وافحص IAM والتخزين العام والشبكات والتشفير والتسجيل وإعدادات الوصول.",
      },
      {
        id: "practice-27",
        title: "Container Security Review",
        note: "افحص Docker Image تدريبية بحثًا عن حزم قديمة وثغرات وصلاحيات زائدة وأسرار مكشوفة، ثم اقترح تحسينات على Dockerfile وإعدادات التشغيل.",
      },
      {
        id: "practice-28",
        title: "Security Policy Development",
        note: "اكتب سياسة أمن معلومات مختصرة لمؤسسة افتراضية تشمل إدارة الوصول وكلمات المرور والأجهزة والبيانات والاستجابة للحوادث والإبلاغ عن المخاطر.",
      },
      {
        id: "practice-29",
        title: "Security Controls Mapping",
        note: "اربط الضوابط الأمنية الحالية بإطار NIST Cybersecurity Framework أو CIS Controls، وحدد الضوابط المطبقة والفجوات والأدلة المطلوبة للتحقق.",
      },
      {
        id: "practice-30",
        title: "Security Metrics Dashboard",
        note: "أنشئ لوحة مؤشرات تعرض عدد الثغرات حسب الخطورة ومدة معالجتها والحوادث الأمنية والتنبيهات ونسبة تغطية MFA والتحديثات باستخدام Excel أو Power BI.",
      },
      {
        id: "practice-31",
        title: "Security Incident Tabletop Exercise",
        note: "نفّذ محاكاة مكتبية لحادث Ransomware أو اختراق حساب، ووزع الأدوار على الفرق، واتخذ قرارات الاحتواء والتواصل والتعافي دون تنفيذ هجوم حقيقي.",
      },
      {
        id: "practice-32",
        title: "End-to-End Cybersecurity Assessment",
        note: "نفّذ تقييمًا أمنيًا متكاملًا لبيئة تدريبية يبدأ بحصر الأصول وتقييم المخاطر وفحص الثغرات ومراجعة السجلات وينتهي بخطة معالجة وتقرير تنفيذي.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Repeated Failed Login Attempts",
        note: "لاحظت عددًا كبيرًا من محاولات تسجيل الدخول الفاشلة على حساب واحد. راجع سجلات المصادقة وعناوين IP والأجهزة وتوقيت المحاولات، وحدد ما إذا كان السبب خطأ مستخدم أو نشاطًا آليًا مشبوهًا.",
      },
      {
        id: "troubleshooting-2",
        title: "Suspicious Successful Login",
        note: "ظهر تسجيل دخول ناجح من موقع أو جهاز غير معتاد. تحقق من هوية المستخدم وسياق الجلسة وسجلات MFA والأنشطة اللاحقة، ثم قرر ما إذا كانت هناك حاجة لإبطال الجلسات وإعادة تعيين بيانات الدخول.",
      },
      {
        id: "troubleshooting-3",
        title: "Unexpected Privilege Escalation",
        note: "اكتشفت أن مستخدمًا حصل على صلاحيات إدارية دون طلب معتمد. راجع سجل تغييرات الصلاحيات وعمليات الموافقة والحسابات المنفذة، ثم أزل الصلاحيات غير المصرح بها وحدد سبب الخلل.",
      },
      {
        id: "troubleshooting-4",
        title: "Unusual Outbound Network Traffic",
        note: "يرسل جهاز داخل الشبكة حجمًا غير معتاد من البيانات إلى وجهة خارجية. حلل سجلات الشبكة وDNS والاتصالات والعمليات المرتبطة، وحدد ما إذا كان النشاط مشروعًا أو قد يشير إلى تسريب بيانات.",
      },
      {
        id: "troubleshooting-5",
        title: "Firewall Blocking Legitimate Traffic",
        note: "توقفت خدمة مشروعة بعد تحديث قواعد Firewall. راجع سجلات الحظر ومسار الاتصال والمنافذ المطلوبة، ثم عدّل القاعدة بأقل نطاق صلاحيات ممكن مع اختبار عدم فتح وصول غير ضروري.",
      },
      {
        id: "troubleshooting-6",
        title: "Unnecessary Open Ports",
        note: "أظهر فحص الشبكة وجود منافذ مفتوحة لا تتوافق مع وظيفة الخادم. تحقق من الخدمات المرتبطة بها ومالك النظام، ثم أغلق الخدمات غير المطلوبة أو قيّد الوصول إليها.",
      },
      {
        id: "troubleshooting-7",
        title: "Critical Vulnerability Detected",
        note: "كشف فحص الثغرات عن ثغرة حرجة في خادم مهم. تحقق من إصدار النظام وقابلية الاستغلال والتعرض الفعلي، ثم نسق تطبيق التصحيح أو إجراءً تعويضيًا مع اختبار الخدمة بعد المعالجة.",
      },
      {
        id: "troubleshooting-8",
        title: "Vulnerability Scan False Positive",
        note: "أبلغت أداة الفحص عن ثغرة لا تبدو موجودة في النظام. تحقق من إصدار البرنامج والإعدادات والأدلة الفنية، وقارن النتائج بمصدر موثوق قبل تصنيفها False Positive.",
      },
      {
        id: "troubleshooting-9",
        title: "Patch Installation Failure",
        note: "فشل تثبيت تحديث أمني على خادم حساس. افحص سجل التحديث والاعتماديات ومساحة التخزين والتوافق، وحدد طريقة معالجة آمنة مع خطة Rollback عند الحاجة.",
      },
      {
        id: "troubleshooting-10",
        title: "Endpoint Protection Disabled",
        note: "اكتشفت أن برنامج الحماية على أحد الأجهزة متوقف أو لا يرسل بياناته. تحقق من حالة الخدمة والسياسات والاتصال بمنصة الإدارة، ثم أعد تفعيل الحماية وابحث عن سبب تعطيلها.",
      },
      {
        id: "troubleshooting-11",
        title: "SIEM Alert Overload",
        note: "تستقبل منصة SIEM عددًا كبيرًا من التنبيهات المتكررة التي يصعب التحقيق فيها. حلل مصادر الضوضاء وقواعد الكشف والعتبات، ثم حسّن Correlation Rules دون إخفاء مؤشرات التهديد الحقيقية.",
      },
      {
        id: "troubleshooting-12",
        title: "Missing Security Logs",
        note: "توقفت بعض الأنظمة عن إرسال سجلاتها إلى منصة المراقبة. تحقق من Agents والاتصال والصلاحيات والتخزين وإعدادات Forwarding، ثم استعد جمع السجلات وحدد الفترة التي تأثرت.",
      },
      {
        id: "troubleshooting-13",
        title: "Suspicious PowerShell Activity",
        note: "رصدت منصة الأمن نشاط PowerShell غير معتاد. راجع Command Line وسجل العمليات وهوية المستخدم والعمليات الأب، وقارن السلوك بسياق الإدارة الطبيعي قبل تصعيد الحادث.",
      },
      {
        id: "troubleshooting-14",
        title: "Potential Phishing Campaign",
        note: "أبلغ عدة موظفين عن رسائل متشابهة تطلب بيانات الدخول. اجمع الرسائل وHeaders والروابط، وابحث عن المستلمين الآخرين، ثم نسق حظر المؤشرات وإزالة الرسائل والتوعية.",
      },
      {
        id: "troubleshooting-15",
        title: "Malicious Email Attachment",
        note: "أظهر فحص مرفق بريد إلكتروني مؤشرات ضارة. اعزل الرسالة والجهاز عند الحاجة، واحفظ الأدلة، وافحص الأجهزة الأخرى التي استقبلت المرفق، واتبع إجراءات Incident Response.",
      },
      {
        id: "troubleshooting-16",
        title: "Possible Malware Infection",
        note: "ظهرت عملية غير معروفة واتصالات غير معتادة على جهاز موظف. اجمع مؤشرات الاختراق وافحص العمليات والملفات والسجلات، واعزل الجهاز وفق إجراءات المؤسسة دون إتلاف الأدلة.",
      },
      {
        id: "troubleshooting-17",
        title: "Ransomware Indicators",
        note: "لاحظت تغيرًا جماعيًا في امتدادات الملفات وارتفاعًا غير معتاد في نشاط الكتابة. فعّل إجراءات الاستجابة للحوادث واعزل الأنظمة المتأثرة ونسق مع فرق الاستعادة والتحقيق.",
      },
      {
        id: "troubleshooting-18",
        title: "Unexpected Data Exfiltration Risk",
        note: "أظهرت سجلات DLP أو الشبكة نقلًا غير معتاد لبيانات حساسة. تحقق من نوع البيانات والوجهة وهوية المستخدم وقناة النقل، ثم اتبع إجراءات حماية البيانات والتصعيد المعتمدة.",
      },
      {
        id: "troubleshooting-19",
        title: "MFA Authentication Failure",
        note: "يعجز مستخدمون عن إكمال المصادقة متعددة العوامل. راجع حالة التسجيل والوقت ومزامنة الأجهزة وسياسات Conditional Access وخدمات المصادقة، ثم استعد الوصول بطريقة تحقق آمنة.",
      },
      {
        id: "troubleshooting-20",
        title: "Excessive User Permissions",
        note: "وجدت مستخدمين يمتلكون صلاحيات تتجاوز احتياجات وظائفهم. قارن الأدوار بالمهام الفعلية وسجل الموافقات، ثم طبّق Least Privilege واختبر تأثير التغييرات.",
      },
      {
        id: "troubleshooting-21",
        title: "Exposed Cloud Storage",
        note: "اكتشفت أن مساحة تخزين سحابية قد تسمح بالوصول العام. تحقق من إعدادات الوصول والبيانات الموجودة وسجلات الاستخدام، ثم قيّد الوصول وقيّم احتمالية تعرض البيانات.",
      },
      {
        id: "troubleshooting-22",
        title: "Cloud IAM Misconfiguration",
        note: "تحتوي سياسة IAM على صلاحيات واسعة أو غير مبررة. راجع الأدوار والسياسات والحسابات الخدمية ومسارات الوصول، ثم استبدل الصلاحيات العامة بأذونات محددة واختبر التطبيقات.",
      },
      {
        id: "troubleshooting-23",
        title: "Exposed API Credentials",
        note: "عُثر على API Key أو Secret داخل مستودع كود أو ملف إعدادات. أوقف استخدام السر المكشوف ودوّره، وافحص سجلات الوصول، ثم انقل الأسرار إلى Secret Manager وأضف فحوصات تمنع تكرار المشكلة.",
      },
      {
        id: "troubleshooting-24",
        title: "API Authorization Bypass",
        note: "يستطيع مستخدم الوصول إلى بيانات لا تخص حسابه عبر API. راجع Authorization على مستوى كل مورد، واختبر صلاحيات المستخدمين المختلفة، ثم عالج الخلل وأعد اختبارات الوصول.",
      },
      {
        id: "troubleshooting-25",
        title: "Container Image Vulnerabilities",
        note: "كشف فحص Docker Image عن حزم تحتوي على ثغرات معروفة. حدد الحزم المتأثرة وأهمية استخدامها، وحدّث الصورة الأساسية والاعتماديات، ثم أعد الفحص واختبر التطبيق.",
      },
      {
        id: "troubleshooting-26",
        title: "Backup Recovery Failure",
        note: "فشلت عملية استعادة نسخة احتياطية أثناء اختبار التعافي. افحص سلامة النسخة والصلاحيات والتشفير والاعتماديات وإجراءات الاستعادة، ثم حدّث خطة النسخ الاحتياطي واختبرها مجددًا.",
      },
      {
        id: "troubleshooting-27",
        title: "Security Incident Scope Is Unclear",
        note: "لا تعرف الفرق ما الأنظمة أو الحسابات التي تأثرت بحادث أمني. اجمع السجلات والمؤشرات من مصادر متعددة، وابنِ Timeline وحدد نطاق التأثير مع توثيق ما هو مؤكد وما يزال غير محسوم.",
      },
      {
        id: "troubleshooting-28",
        title: "Security Control Not Enforced",
        note: "توجد سياسة أمنية معتمدة لكنها غير مطبقة على بعض الأنظمة. قارن إعدادات الأنظمة بالسياسة، وحدد الاستثناءات والجهات المسؤولة، ثم ضع خطة تنفيذ ومتابعة قابلة للقياس.",
      },
      {
        id: "troubleshooting-29",
        title: "Incident Response Coordination Failure",
        note: "تتأخر الاستجابة بسبب عدم وضوح المسؤوليات بين الأمن وتقنية المعلومات والإدارة. راجع Incident Response Plan ومسارات التصعيد والاتصال، وحدد صاحب القرار لكل مرحلة.",
      },
      {
        id: "troubleshooting-30",
        title: "Recurring Security Incidents",
        note: "تتكرر حوادث من النوع نفسه رغم إغلاق البلاغات السابقة. نفّذ Root Cause Analysis، وراجع جودة المعالجة والضوابط الوقائية والتوعية، ثم أنشئ إجراءات تصحيحية وتابع فعاليتها.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Cybersecurity Specialist
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Security Alerts",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases",
          note: "يبدأ اليوم بمراجعة التنبيهات الواردة من SIEM وEndpoint Protection، وفرزها حسب الخطورة وتحديد التنبيهات التي تحتاج إلى تحقيق أو تصعيد.",
        },
        {
          id: "junior-day-2",
          title: "Monitor Security Dashboards",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/overview",
          note: "يتابع لوحات المراقبة الخاصة بمحاولات الدخول والحوادث والثغرات وحالة الأجهزة، ويرصد أي تغيرات غير معتادة مقارنة بمستويات النشاط الطبيعية.",
        },
        {
          id: "junior-day-3",
          title: "Investigate Authentication Events",
          url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
          note: "يراجع سجلات تسجيل الدخول ومحاولات المصادقة الفاشلة وتغييرات الحسابات، ويتحقق من الأنشطة غير المعتادة بالتعاون مع مسؤول الهوية والوصول.",
        },
        {
          id: "junior-day-4",
          title: "Analyze Suspicious Emails",
          url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
          note: "يفحص الرسائل التي يبلغ عنها الموظفون، ويراجع المرسل والروابط والمرفقات وHeaders، ثم يوثق النتائج ويرفع الحالات المشبوهة للفريق المختص.",
        },
        {
          id: "junior-day-5",
          title: "Review Vulnerability Scan Results",
          url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
          note: "يراجع تقارير فحص الثغرات الجديدة، ويتأكد من الأصول المتأثرة ومستويات الخطورة والإصدارات، ويجهز قائمة بالمشكلات التي تحتاج إلى معالجة.",
        },
        {
          id: "junior-day-6",
          title: "Track Security Patches",
          url: "https://www.cisecurity.org/controls/v8",
          note: "يتابع حالة التحديثات الأمنية على الخوادم والأجهزة، ويتحقق من الأنظمة التي لم تستكمل التصحيحات، وينسق مع فرق التشغيل لمتابعة التنفيذ.",
        },
        {
          id: "junior-day-7",
          title: "Review Endpoint Protection Status",
          url: "https://learn.microsoft.com/en-us/defender-endpoint/",
          note: "يتأكد من أن الأجهزة المسجلة ترسل بياناتها لمنصة الحماية وأن خدمات Antivirus وEDR تعمل بصورة سليمة، ويوثق الأجهزة غير المحمية.",
        },
        {
          id: "junior-day-8",
          title: "Analyze Network Logs",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources",
          note: "يراجع سجلات Firewall وDNS والاتصالات الشبكية، ويبحث عن أنماط غير معتادة أو اتصالات محظورة أو مصادر تحتاج إلى مراجعة.",
        },
        {
          id: "junior-day-9",
          title: "Maintain Security Documentation",
          url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
          note: "يحدّث سجلات الأصول والثغرات والحوادث والإجراءات الأمنية، ويتأكد من تسجيل الأدلة والنتائج والمسؤوليات بصورة منظمة.",
        },
        {
          id: "junior-day-10",
          title: "Support Access Reviews",
          url: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
          note: "يساعد في مراجعة حسابات المستخدمين والمجموعات والصلاحيات، ويجهز تقارير الحسابات غير النشطة أو الامتيازات التي تحتاج إلى موافقة.",
        },
        {
          id: "junior-day-11",
          title: "Assist Incident Investigation",
          url: "https://csrc.nist.gov/Projects/incident-response",
          note: "يجمع السجلات والمؤشرات المرتبطة بحادث تحت إشراف عضو أكثر خبرة، ويساعد في تحديد الأجهزة والحسابات والفترة الزمنية المتأثرة.",
        },
        {
          id: "junior-day-12",
          title: "Validate Security Controls",
          url: "https://www.cisecurity.org/controls/cis-controls-list",
          note: "يتحقق من تطبيق بعض الضوابط الأمنية مثل MFA وتشفير الأجهزة وسياسات كلمات المرور والتحديثات، ويوثق حالات عدم الالتزام.",
        },
        {
          id: "junior-day-13",
          title: "Coordinate with IT Teams",
          url: "https://www.cisecurity.org/controls/v8",
          note: "يتابع طلبات معالجة الثغرات وإغلاق المنافذ وتحديث الأنظمة مع فرق الشبكات والبنية التحتية والتطوير، ويتأكد من توثيق نتائج التنفيذ.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Daily Security Report",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/monitor-your-data",
          note: "يلخص التنبيهات والحوادث والثغرات المفتوحة والإجراءات المنفذة والمخاطر التي تحتاج إلى متابعة، ويرفع التقرير إلى المسؤول المباشر.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Prioritize Security Risks",
          url: "https://www.nist.gov/cyberframework",
          note: "يراجع مستوى المخاطر على مستوى المؤسسة، ويرتب أولويات المعالجة وفقًا لحساسية الأصول واحتمالية الاستغلال وتأثير الحوادث على استمرارية الأعمال.",
        },
        {
          id: "senior-day-2",
          title: "Lead Security Incident Investigation",
          url: "https://csrc.nist.gov/Projects/incident-response",
          note: "يقود التحقيق في الحوادث المعقدة، ويحدد نطاق التأثير والأدلة المطلوبة والفرق المشاركة، ويتخذ قرارات الاحتواء بالتنسيق مع أصحاب الصلاحية.",
        },
        {
          id: "senior-day-3",
          title: "Review Threat Intelligence",
          url: "https://attack.mitre.org/",
          note: "يتابع التهديدات النشطة والتقنيات الجديدة ومؤشرات الاختراق، ويربطها بالأنظمة والتقنيات المستخدمة داخل المؤسسة لتحديد مستوى التعرض.",
        },
        {
          id: "senior-day-4",
          title: "Evaluate Security Architecture",
          url: "https://csrc.nist.gov/pubs/sp/800/207/final",
          note: "يراجع تصميم الشبكات والأنظمة والتطبيقات السحابية، ويحدد نقاط الضعف في ضوابط الحماية والتقسيم والعزل وإدارة الوصول.",
        },
        {
          id: "senior-day-5",
          title: "Oversee Vulnerability Management",
          url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
          note: "يراجع الثغرات الحرجة والمتأخرة، ويحدد أولويات المعالجة والاستثناءات المقبولة، ويتابع التزام الفرق بالمواعيد ومعايير التحقق.",
        },
        {
          id: "senior-day-6",
          title: "Improve Detection Engineering",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
          note: "يراجع قواعد الكشف في SIEM وEDR، ويحلل التنبيهات الكاذبة والفجوات في التغطية، ويطور منطق الكشف بالتعاون مع فريق المراقبة.",
        },
        {
          id: "senior-day-7",
          title: "Coordinate Security Operations",
          url: "https://csrc.nist.gov/Projects/incident-response",
          note: "ينسق بين SOC والشبكات والبنية التحتية والتطوير وإدارة الأنظمة لضمان التعامل مع الحوادث والمخاطر دون التأثير غير الضروري على الخدمات.",
        },
        {
          id: "senior-day-8",
          title: "Review Identity and Privileged Access",
          url: "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure",
          note: "يراجع ضوابط الحسابات الحساسة وPAM وMFA وسياسات الوصول، ويتأكد من وجود موافقات ومراقبة مناسبة للأنشطة ذات الامتيازات العالية.",
        },
        {
          id: "senior-day-9",
          title: "Assess Cloud Security Posture",
          url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction",
          note: "يراجع مخاطر بيئات Cloud وإعدادات IAM والتخزين والشبكات والتسجيل والتشفير، ويحدد التحسينات المطلوبة وفقًا لطبيعة الأنظمة والبيانات.",
        },
        {
          id: "senior-day-10",
          title: "Review Incident Response Readiness",
          url: "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final",
          note: "يختبر جاهزية خطط الاستجابة والتصعيد والنسخ الاحتياطي والتعافي، ويناقش نتائج المحاكاة ويحدد الفجوات التي تحتاج إلى تحسين.",
        },
        {
          id: "senior-day-11",
          title: "Guide Security Assessments",
          url: "https://owasp.org/projects/top-ten",
          note: "يوجه عمليات التقييم الأمني واختبارات الضوابط ومراجعات التطبيقات، ويتأكد من أن نطاق الاختبار مصرح به وأن النتائج موثقة وقابلة للمعالجة.",
        },
        {
          id: "senior-day-12",
          title: "Review Security Policies and Standards",
          url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
          note: "يراجع سياسات أمن المعلومات ومعايير الإعداد الآمن وإدارة الثغرات والاستجابة للحوادث، ويحدثها بما يتناسب مع التهديدات ومتطلبات المؤسسة.",
        },
        {
          id: "senior-day-13",
          title: "Manage Security Exceptions",
          url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
          note: "يدرس طلبات الاستثناء من الضوابط الأمنية، ويقيّم المخاطر والبدائل التعويضية ومدة الاستثناء والجهة المسؤولة عن قبوله ومراجعته.",
        },
        {
          id: "senior-day-14",
          title: "Mentor Junior Security Specialists",
          url: "https://www.nist.gov/cyberframework",
          note: "يراجع تحقيقات أعضاء الفريق الأقل خبرة وتقاريرهم، ويوجههم في تحليل السجلات وتقييم الثغرات وتوثيق الحوادث واتخاذ قرارات التصعيد.",
        },
        {
          id: "senior-day-15",
          title: "Coordinate Security with Leadership",
          url: "https://www.nist.gov/cyberframework",
          note: "يعرض المخاطر والحوادث ومؤشرات الأداء على الإدارة، ويشرح تأثيرها على الأعمال والخيارات المتاحة والموارد المطلوبة للمعالجة.",
        },
        {
          id: "senior-day-16",
          title: "Track Security Program Performance",
          url: "https://www.cisecurity.org/controls/v8",
          note: "يتابع مؤشرات مثل زمن اكتشاف الحوادث ومعالجتها ونسبة معالجة الثغرات وتغطية الأصول والالتزام بالضوابط، ويحدد فرص تحسين الأداء.",
        },
        {
          id: "senior-day-17",
          title: "Coordinate Audit and Compliance Evidence",
          url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
          note: "يتعاون مع فرق الحوكمة والمخاطر والامتثال والمراجعة لتوفير الأدلة الفنية على تطبيق الضوابط، ومعالجة الملاحظات الأمنية المفتوحة.",
        },
        {
          id: "senior-day-18",
          title: "Plan Security Improvements",
          url: "https://www.nist.gov/cyberframework",
          note: "يحدد المبادرات الأمنية ذات الأولوية مثل تحسين المراقبة أو إدارة الهوية أو حماية Cloud، ويضع خطة تنفيذ ومسؤوليات ومؤشرات لقياس النتائج.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Cybersecurity Research",
          description:
            "استخدام AI لفهم التهديدات والثغرات والمعايير الأمنية، وربط المعلومات بالتقنيات والأصول الموجودة داخل المؤسسة.",
          days: [
            {
              id: "cyber-specialist-research-security-frameworks",
              title: "Research Cybersecurity Frameworks and Controls",
              url: "https://www.nist.gov/cyberframework",
              note: "استخدمي AI لمقارنة NIST Cybersecurity Framework وNIST SP 800-53 وCIS Controls وISO 27001. المطلوب ربط كل إطار بالضوابط الموجودة داخل المؤسسة وتحديد الفجوات والأدلة المطلوبة لإثبات التطبيق.",
            },
            {
              id: "cyber-specialist-research-threat-intelligence",
              title: "Research Threat Intelligence and Attack Techniques",
              url: "https://attack.mitre.org/",
              note: "استخدمي AI لتحليل تقارير التهديدات وربط السلوكيات بتقنيات MITRE ATT&CK، مثل Initial Access وPersistence وCredential Access. حددي هل التقنية ذات صلة فعلًا بالبيئة المستخدمة، وما مصادر المعلومات التي تدعم الاستنتاج.",
            },
            {
              id: "cyber-specialist-research-known-exploited-vulnerabilities",
              title: "Research Known Exploited Vulnerabilities",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "اطلبي من AI مراجعة الثغرات المنشورة ومقارنتها بقائمة CISA KEV، وتحديد المنتجات والإصدارات المتأثرة. لا تعتمدي على CVSS وحده؛ تحققي من وجود استغلال فعلي ومن تعرض أصول المؤسسة للثغرة.",
            },
            {
              id: "cyber-specialist-research-incident-response",
              title: "Research Incident Response Procedures",
              url: "https://csrc.nist.gov/Projects/incident-response",
              note: "استخدمي AI لفهم دورة الاستجابة للحوادث وتوزيع المسؤوليات بين SOC وIT وInfrastructure وLegal وManagement. قارني الإجراءات الحالية بخطة المؤسسة وحددي النواقص في الاكتشاف والاحتواء والتعافي والتوثيق.",
            },
            {
              id: "cyber-specialist-research-detection-engineering",
              title: "Research Detection Engineering Techniques",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
              note: "استخدمي AI للبحث عن أساليب بناء Detection Rules وربطها بمصادر السجلات وسلوكيات المهاجمين. افهمي متطلبات كل قاعدة ومتى تنتج False Positives، وما الاختبارات اللازمة قبل نشرها.",
            },
            {
              id: "cyber-specialist-research-identity-security",
              title: "Research Identity and Privileged Access Security",
              url: "https://learn.microsoft.com/en-us/entra/identity/",
              note: "ابحثي باستخدام AI عن أفضل ممارسات MFA وConditional Access وPrivileged Identity Management وLeast Privilege. قارنيها بإعدادات المؤسسة وحددي الحسابات والامتيازات التي تحتاج مراجعة.",
            },
            {
              id: "cyber-specialist-research-cloud-security",
              title: "Research Cloud Security Best Practices",
              url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/",
              note: "استخدمي AI لمراجعة مخاطر Cloud IAM والتخزين والشبكات والتشفير والتسجيل ومفاتيح الوصول. اربطي كل توصية بمزود الخدمة الفعلي والخدمات المستخدمة، ولا تخلطي بين إعدادات AWS وAzure وGoogle Cloud.",
            },
            {
              id: "cyber-specialist-research-application-security",
              title: "Research Application Security Standards",
              url: "https://owasp.org/www-project-top-ten/",
              note: "استخدمي AI لفهم مخاطر تطبيقات الويب وواجهات API، ومراجعة OWASP Top 10 وOWASP API Security Top 10. حوّلي النتائج إلى متطلبات دفاعية قابلة للتحقق ضمن دورة تطوير البرمجيات.",
            },
            {
              id: "cyber-specialist-research-security-operations",
              title: "Research SOC and Security Operations Practices",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/overview",
              note: "اطلبي من AI مقارنة عمليات SOC وإدارة التنبيهات والتحقيق والتصعيد وقياس الأداء. حددي ما يجب أن يكون في إجراءات التشغيل اليومية وما يحتاج تدخلًا من Senior Analyst أو Incident Responder.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Cybersecurity Analysis",
          description:
            "تحويل السجلات والتنبيهات والأدلة الفنية إلى نتائج تحقيق وتقييم مخاطر وتوصيات دفاعية قابلة للتحقق.",
          days: [
            {
              id: "cyber-specialist-analysis-alert-triage",
              title: "Analyze and Prioritize Security Alerts",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases",
              note: "استخدمي AI لتلخيص التنبيهات وتجميع الأحداث المرتبطة بالحساب والجهاز وعنوان IP والتوقيت. صنفي التنبيه حسب الخطورة والأدلة المتاحة، وافصلي بين Alert يحتاج تحقيقًا وIncident مؤكد.",
            },
            {
              id: "cyber-specialist-analysis-authentication-events",
              title: "Analyze Authentication and Identity Events",
              url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
              note: "حللي سجلات الدخول ومحاولات المصادقة الفاشلة وتغير المواقع والأجهزة وMFA. اطلبي من AI بناء Timeline ومقارنة النشاط بالسلوك المعتاد، مع مراعاة VPN والسفر والأنظمة الوسيطة قبل اعتبار النشاط اختراقًا.",
            },
            {
              id: "cyber-specialist-analysis-phishing-emails",
              title: "Investigate Suspicious Emails and Phishing Reports",
              url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
              note: "استخدمي AI لتلخيص محتوى الرسالة وتحليل مؤشرات الاشتباه ونتائج فحص الروابط والمرفقات وEmail Headers بعد الحصول على البيانات بطريقة آمنة. لا تفتحي الروابط أو المرفقات المشبوهة في بيئة العمل العادية.",
            },
            {
              id: "cyber-specialist-analysis-vulnerability-prioritization",
              title: "Prioritize Vulnerabilities by Business Risk",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "ادمجي نتائج Vulnerability Scanner مع بيانات الأصول وحساسيتها وإمكانية الوصول إليها ووجود استغلال معروف. استخدمي AI لترتيب أولويات المعالجة، مع توضيح سبب الأولوية والأنظمة المتأثرة والمهلة المقترحة.",
            },
            {
              id: "cyber-specialist-analysis-endpoint-telemetry",
              title: "Analyze Endpoint Security Telemetry",
              url: "https://learn.microsoft.com/en-us/defender-endpoint/",
              note: "حللي بيانات EDR المتعلقة بالعمليات والملفات والاتصالات والتنبيهات. استخدمي AI لترتيب الأحداث زمنيًا وربطها بالجهاز والمستخدم، مع عدم اعتبار ظهور عملية أو ملف وحده دليلًا قاطعًا على الاختراق.",
            },
            {
              id: "cyber-specialist-analysis-network-logs",
              title: "Analyze Network and DNS Logs",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources",
              note: "استخدمي AI لمراجعة سجلات Firewall وDNS وProxy والاتصالات غير المعتادة، واكتشاف الأنماط التي تستحق التحقيق. تحققي من سياق الشبكة ووقت الحدث وسياسات الاتصال قبل تصعيد الحالة.",
            },
            {
              id: "cyber-specialist-analysis-incident-timeline",
              title: "Build Incident Timeline and Evidence Correlation",
              url: "https://csrc.nist.gov/Projects/incident-response",
              note: "اجمعي الأحداث من SIEM وEDR وIdentity وFirewall في Timeline موحد. استخدمي AI لربط الأحداث وتحديد الحسابات والأصول المتأثرة والفجوات الزمنية، مع الحفاظ على توقيت المصادر وسلامة الأدلة.",
            },
            {
              id: "cyber-specialist-analysis-threat-mapping",
              title: "Map Observed Activity to MITRE ATT&CK",
              url: "https://attack.mitre.org/",
              note: "قارني السلوكيات المرصودة بتقنيات MITRE ATT&CK، وحددي التقنية المحتملة ومستوى الثقة والأدلة المؤيدة والمعارضة. لا تنسبي Technique لمهاجم اعتمادًا على تشابه سطحي فقط.",
            },
            {
              id: "cyber-specialist-analysis-detection-coverage",
              title: "Analyze Security Detection Coverage",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
              note: "استخدمي AI لمقارنة مصادر السجلات وقواعد الكشف بتقنيات التهديد ذات الأولوية. حددي المناطق التي لا توجد لها Telemetry كافية، والقواعد التي تنتج تنبيهات كثيرة دون قيمة تحقيقية.",
            },
            {
              id: "cyber-specialist-analysis-cloud-posture",
              title: "Assess Cloud Security Misconfigurations",
              url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction",
              note: "حللي نتائج Cloud Security Posture Management لتحديد إعدادات التخزين أو الشبكات أو الهوية أو التسجيل التي تزيد التعرض للمخاطر. اربطي كل مشكلة بالـ Resource المتأثر والمالك والإجراء التصحيحي.",
            },
            {
              id: "cyber-specialist-analysis-access-review",
              title: "Analyze Access and Privileged Account Risks",
              url: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
              note: "استخدمي AI لمراجعة الحسابات غير النشطة والامتيازات الزائدة والحسابات الخدمية وعضويات المجموعات الحساسة. جهزي قائمة بالمخالفات المحتملة والمالك المطلوب منه تأكيد الحاجة للصلاحية.",
            },
            {
              id: "cyber-specialist-analysis-control-effectiveness",
              title: "Evaluate Security Control Effectiveness",
              url: "https://www.cisecurity.org/controls/v8",
              note: "قارني الضوابط المطلوبة بالأدلة الفنية المتاحة، مثل MFA والتشفير والتحديثات وتغطية EDR والنسخ الاحتياطي. استخدمي AI لاكتشاف الأدلة الناقصة أو الضوابط المطبقة جزئيًا، ولا تساوي بين وجود Policy وتطبيقها فعليًا.",
            },
            {
              id: "cyber-specialist-analysis-security-metrics",
              title: "Analyze Security Operations KPIs",
              url: "https://www.nist.gov/cyberframework",
              note: "حللي مؤشرات مثل Mean Time to Detect وMean Time to Respond ونسبة معالجة الثغرات وتغطية الأصول ومعدل False Positives. افحصي تعريف كل KPI وطريقة حسابه قبل مقارنة الفرق أو الفترات.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Cybersecurity Deliverables",
          description:
            "إعداد تقارير التحقيق والتقييم والتوثيق الفني التي يحتاجها فريق الأمن والإدارة وفرق التشغيل.",
          days: [
            {
              id: "cyber-specialist-production-daily-security-report",
              title: "Prepare Daily Security Operations Report",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/monitor-your-data",
              note: "استخدمي AI لتجهيز تقرير يومي يشمل التنبيهات والحوادث والثغرات والأصول المتأثرة والإجراءات المفتوحة والتصعيدات. يجب أن تكون الأرقام مرتبطة ببيانات SIEM وEDR الفعلية.",
            },
            {
              id: "cyber-specialist-production-incident-report",
              title: "Prepare Security Incident Investigation Report",
              url: "https://csrc.nist.gov/Projects/incident-response",
              note: "جهزي تقريرًا يوضح ملخص الحادث والتوقيت والنطاق والأصول والحسابات المتأثرة والأدلة والتحليل والإجراءات المتخذة والمخاطر المتبقية. افصلي بين الحقائق المؤكدة والفرضيات التي لم يتم إثباتها.",
            },
            {
              id: "cyber-specialist-production-phishing-report",
              title: "Prepare Phishing Investigation Report",
              url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
              note: "استخدمي AI لإعداد تقرير يوضح خصائص الرسالة ومؤشرات الاشتباه ونتائج الفحص والمستخدمين الذين أبلغوا عنها والإجراءات المطلوبة. لا تضعي بيانات حساسة أو محتوى رسائل داخلي في خدمات AI غير معتمدة.",
            },
            {
              id: "cyber-specialist-production-vulnerability-report",
              title: "Create Vulnerability Assessment Report",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "جهزي تقريرًا بالثغرات مرتبة حسب المخاطر، مع الأصول والإصدارات المتأثرة ودرجة الخطورة والاستغلال المعروف والتوصية ومالك المعالجة والموعد المستهدف.",
            },
            {
              id: "cyber-specialist-production-remediation-tracker",
              title: "Build Vulnerability Remediation Tracker",
              url: "https://www.cisecurity.org/controls/v8",
              note: "استخدمي AI لإنشاء سجل متابعة يوضح الثغرة والأصل والمالك والأولوية والحالة ودليل الإصلاح ونتيجة إعادة الفحص. ميّزي بين Patch تم تثبيته وثغرة تم التحقق من إغلاقها.",
            },
            {
              id: "cyber-specialist-production-threat-intelligence-brief",
              title: "Prepare Threat Intelligence Brief",
              url: "https://attack.mitre.org/",
              note: "حوّلي المعلومات الاستخباراتية إلى ملخص يوضح التهديد والتقنيات والمؤشرات والأصول المحتمل تأثرها وإجراءات الدفاع المقترحة. أضيفي المصدر وتاريخ النشر ومستوى الثقة ومدى انطباقه على المؤسسة.",
            },
            {
              id: "cyber-specialist-production-detection-documentation",
              title: "Document SIEM Detection Rules",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
              note: "استخدمي AI لتوثيق هدف قاعدة الكشف ومصدر البيانات والمنطق المستخدم والحقول المطلوبة وشروط التنبيه ونتائج الاختبار ومخاطر False Positives وخطة المراجعة.",
            },
            {
              id: "cyber-specialist-production-access-review",
              title: "Prepare Access Review Evidence Pack",
              url: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
              note: "جهزي ملف مراجعة الصلاحيات يتضمن الحسابات والمجموعات والأدوار والامتيازات والمالك وقرار المراجعة والأدلة. اتركي اعتماد الإزالة أو التعديل لصاحب الصلاحية.",
            },
            {
              id: "cyber-specialist-production-security-assessment",
              title: "Prepare Security Assessment Report",
              url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
              note: "استخدمي AI لتنظيم نتائج تقييم الضوابط وربط كل ملاحظة بالمتطلب والدليل ومستوى الفجوة والتوصية والمالك. لا تكتبي أن الضابط ناجح لمجرد وجود مستند سياسة.",
            },
            {
              id: "cyber-specialist-production-security-runbooks",
              title: "Create Security Operations Runbooks",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
              note: "جهزي Runbooks واضحة للتعامل مع أنواع التنبيهات والحوادث المتكررة، تشمل شروط البدء وخطوات التحقق والتصعيد والأدلة المطلوبة والإجراءات التي تحتاج موافقة.",
            },
            {
              id: "cyber-specialist-production-security-risk-register",
              title: "Maintain Cybersecurity Risk Register",
              url: "https://www.nist.gov/cyberframework",
              note: "استخدمي AI لتحديث سجل المخاطر وربط كل خطر بالأصل والتهديد والثغرة والضابط والمالك وخطة المعالجة والمخاطر المتبقية. اجعلي التقييمات قابلة للتتبع والمراجعة.",
            },
            {
              id: "cyber-specialist-production-security-executive-report",
              title: "Prepare Executive Cybersecurity Report",
              url: "https://www.nist.gov/cyberframework",
              note: "حوّلي النتائج الفنية إلى تقرير للإدارة يوضح مستوى التعرض والمخاطر التجارية والحوادث والاتجاهات والموارد المطلوبة والقرارات. تجنبي إغراق الإدارة بتفاصيل Logs أو أسماء أدوات دون تفسير أثرها.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Cybersecurity Automation",
          description:
            "أتمتة جمع الأدلة والفرز والتوثيق والتصعيد، مع تطبيق صلاحيات محددة وموافقات بشرية على الإجراءات المؤثرة.",
          days: [
            {
              id: "cyber-specialist-automation-alert-enrichment",
              title: "Automate Security Alert Enrichment",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
              note: "أنشئي Workflow يضيف سياقًا للتنبيه مثل بيانات الأصل والمستخدم ودرجة حساسيته ونتائج Threat Intelligence والحوادث السابقة. الهدف تقليل وقت الفرز دون تغيير حالة التنبيه تلقائيًا.",
            },
            {
              id: "cyber-specialist-automation-alert-deduplication",
              title: "Automate Alert Deduplication and Grouping",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/overview",
              note: "استخدمي قواعد تجميع لتقليل التنبيهات المتكررة وربط الأحداث التي تخص نفس المستخدم أو الجهاز أو الحادث. احتفظي بالأحداث الأصلية حتى لا يؤدي الدمج إلى فقدان دليل مهم.",
            },
            {
              id: "cyber-specialist-automation-phishing-intake",
              title: "Automate Phishing Report Intake",
              url: "https://learn.microsoft.com/en-us/microsoft-365/security/office-365-security/",
              note: "أنشئي مسارًا يستقبل بلاغات الموظفين عن الرسائل المشبوهة، ويحفظ بيانات الرسالة وHeaders والمرسل والوقت، ثم ينشئ Case للمراجعة. لا يفتح المرفقات أو ينفذ الروابط تلقائيًا.",
            },
            {
              id: "cyber-specialist-automation-vulnerability-alerts",
              title: "Automate Vulnerability Prioritization Alerts",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "اربطي نتائج الفحص مع بيانات الأصول وكتالوج الثغرات المستغلة، وأنشئي تنبيهات عند ظهور ثغرة ذات أولوية على أصل حساس. وجّهي المهمة إلى مالك الأصل وفريق المعالجة.",
            },
            {
              id: "cyber-specialist-automation-patch-followup",
              title: "Automate Patch and Remediation Follow-up",
              url: "https://www.cisecurity.org/controls/v8",
              note: "أنشئي تذكيرات للثغرات والتحديثات المتأخرة، مع تصعيد الحالات التي تجاوزت SLA المعتمد. لا تغلقي التذكرة لمجرد أن فريق IT أبلغ عن تثبيت التحديث؛ يلزم تحقق فني.",
            },
            {
              id: "cyber-specialist-automation-identity-alerts",
              title: "Automate Identity Risk Notifications",
              url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
              note: "راقبي إشارات الدخول غير المعتادة وتغييرات الصلاحيات والحسابات الحساسة، ثم أنشئي تنبيهات للجهة المسؤولة. أي تعطيل حساب أو إلغاء صلاحية يحتاج سياسة معتمدة أو موافقة مخولة.",
            },
            {
              id: "cyber-specialist-automation-incident-case-management",
              title: "Automate Incident Case Management",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases",
              note: "أنشئي Case تلقائيًا عند تحقق شروط محددة، مع جمع التنبيهات المرتبطة والأصول والأحداث والتوقيت والمالك. استخدمي AI لإعداد ملخص أولي يراجعه المحقق قبل اعتماد تصنيف الحادث.",
            },
            {
              id: "cyber-specialist-automation-evidence-collection",
              title: "Automate Security Evidence Collection",
              url: "https://csrc.nist.gov/pubs/sp/800/86/final",
              note: "أتمتي جمع الأدلة المصرح بها من المصادر المحددة وتسجيل وقت الجمع والمصدر وهوية من قام به. حافظي على النسخ الأصلية وسجل الوصول، ولا تسمحي للـ AI بتعديل الأدلة أو استبدالها.",
            },
            {
              id: "cyber-specialist-automation-security-reporting",
              title: "Automate Security Reporting",
              url: "https://learn.microsoft.com/en-us/power-automate/",
              note: "اربطي بيانات التنبيهات والثغرات والحوادث بلوحة وتقارير دورية، مع فحوصات لجودة البيانات وتاريخ آخر تحديث. اجعلي التقارير مسودات قابلة للمراجعة قبل توزيعها.",
            },
            {
              id: "cyber-specialist-automation-control-compliance",
              title: "Automate Security Control Evidence Tracking",
              url: "https://www.cisecurity.org/controls/v8",
              note: "أنشئي Workflow يطلب أدلة تطبيق الضوابط من الفرق المالكة، ويتابع المواعيد والملاحظات وحالة المعالجة. لا تمنحي الضابط حالة Compliant تلقائيًا دون تحقق من الدليل.",
            },
            {
              id: "cyber-specialist-automation-security-escalation",
              title: "Automate Security Escalation Workflows",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
              note: "حددي قواعد تصعيد حسب نوع الحادث وخطورته والأصل المتأثر وساعات العمل. يرسل النظام إشعارًا للفريق المختص ويحفظ سجل التصعيد، بينما تظل إجراءات الاحتواء الحساسة خاضعة للموافقة.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Cybersecurity Applications",
          description:
            "بناء أدوات داخلية تساعد فريق الأمن على إدارة التنبيهات والحوادث والثغرات والأدلة والضوابط.",
          days: [
            {
              id: "cyber-specialist-app-security-command-center",
              title: "Build Security Operations Command Center",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني واجهة موحدة تعرض التنبيهات والحوادث والثغرات والأصول المعرضة للمخاطر وحالة المعالجة. أضيفي فلاتر حسب الخطورة والفريق والمالك وتاريخ آخر تحديث.",
            },
            {
              id: "cyber-specialist-app-alert-triage",
              title: "Build Security Alert Triage Workspace",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "أنشئي تطبيقًا لفرز التنبيهات وتسجيل قرار المحلل والأدلة والتصنيف وسبب التصعيد. أضيفي إمكانية ربط التنبيهات المرتبطة بنفس المستخدم أو الجهاز.",
            },
            {
              id: "cyber-specialist-app-incident-management",
              title: "Build Incident Management Platform",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني نظامًا لإدارة الحوادث من لحظة البلاغ حتى الإغلاق، يشمل Timeline والأصول والحسابات والأدلة والمهام والفرق المشاركة والموافقات والدروس المستفادة.",
            },
            {
              id: "cyber-specialist-app-vulnerability-management",
              title: "Build Vulnerability Management Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئي Dashboard يربط الثغرات بالأصول والمالكين ودرجة الخطورة والاستغلال المعروف وحالة المعالجة. أظهري الثغرات الحرجة المتأخرة ومعدل الإغلاق وإعادة الفحص.",
            },
            {
              id: "cyber-specialist-app-asset-security-inventory",
              title: "Build Security Asset Inventory",
              url: "https://www.cisecurity.org/controls/v8",
              note: "ابني سجلًا للأصول يتضمن نوع الأصل والمالك والنظام والتصنيف والحساسية ومصدر البيانات وحالة الحماية. اربطيه بنتائج الفحص والتغطية الأمنية لتحديد الأصول غير المعروفة أو غير المحمية.",
            },
            {
              id: "cyber-specialist-app-threat-intelligence",
              title: "Build Threat Intelligence Workspace",
              url: "https://attack.mitre.org/",
              note: "أنشئي مساحة تجمع تقارير التهديدات ومصادرها وتقنياتها ومؤشراتها ومدى انطباقها على بيئة المؤسسة. أضيفي مستوى الثقة وتاريخ آخر تحقق حتى لا تتحول المعلومات القديمة إلى تنبيهات مضللة.",
            },
            {
              id: "cyber-specialist-app-access-review",
              title: "Build Identity and Access Review Portal",
              url: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
              note: "ابني تطبيقًا لمراجعة الحسابات والمجموعات والصلاحيات والامتيازات، يرسل طلبات تأكيد للمديرين ويحفظ قرارات المراجعة والموافقات وسجل التغييرات.",
            },
            {
              id: "cyber-specialist-app-detection-library",
              title: "Build Detection Rules Knowledge Base",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
              note: "أنشئي مكتبة لقواعد الكشف تشمل الغرض ومصدر البيانات والمنطق والحقول والاختبارات والنتائج وMITRE Mapping والمالك وتاريخ آخر مراجعة.",
            },
            {
              id: "cyber-specialist-app-control-assessment",
              title: "Build Security Control Assessment Tracker",
              url: "https://www.cisecurity.org/controls/cis-controls-list",
              note: "ابني نظامًا لتقييم الضوابط الأمنية وتسجيل المتطلبات والأدلة وحالة التطبيق والفجوات والإجراءات التصحيحية والمسؤوليات ومواعيد إعادة التقييم.",
            },
            {
              id: "cyber-specialist-app-security-kpi",
              title: "Build Cybersecurity KPI Dashboard",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "أنشئي لوحة لقياس سرعة اكتشاف الحوادث والاستجابة لها ومعالجة الثغرات وتغطية الأصول وجودة التنبيهات. وضحي تعريف كل مؤشر ومصدره ودورية تحديثه.",
            },
            {
              id: "cyber-specialist-app-security-knowledge-base",
              title: "Build Security Knowledge and Runbook Portal",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/automation/automation",
              note: "ابني مكتبة لإجراءات التشغيل والتحقيق والتصعيد والتعامل مع أنواع التنبيهات المتكررة. أضيفي مالك الإجراء ورقم الإصدار وتاريخ المراجعة والصلاحيات المطلوبة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Cybersecurity Specialist AI Copilot",
          description:
            "مساعد أمني يعمل مع المختص في فرز التنبيهات وتحليل السجلات والثغرات وتجهيز تقارير الحوادث، باستخدام مصادر وبيانات مصرح بها.",
          days: [
            {
              id: "cyber-specialist-agent-security-copilot",
              title: "Cybersecurity Operations Copilot",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/overview",
              note: "يستقبل سؤال المحلل أو Case ID، ويبحث في مصادر الأمن المصرح بها، ويجمع سياق الأصل والمستخدم والأحداث المرتبطة، ثم يعرض ملخصًا بالأدلة والأسئلة التي تحتاج تحقيقًا.",
            },
            {
              id: "cyber-specialist-agent-alert-triage",
              title: "Security Alert Triage Assistant",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases",
              note: "يلخص التنبيه ويعرض مستوى الخطورة والأصل المتأثر والأحداث المرتبطة والتفسيرات المحتملة، ويقترح خطوات تحقق دفاعية. لا يغلق التنبيه أو يعلن وجود Incident مؤكد دون مراجعة المحلل.",
            },
            {
              id: "cyber-specialist-agent-log-analysis",
              title: "Security Log Analysis Assistant",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources",
              note: "يساعد في فهم سجلات المصادقة والشبكة والأجهزة، وتنظيم الأحداث زمنيًا واكتشاف العلاقات بينها. يوضح الحقول الناقصة وحدود الاستنتاج بدل اختلاق أحداث غير موجودة.",
            },
            {
              id: "cyber-specialist-agent-phishing",
              title: "Phishing Investigation Assistant",
              url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
              note: "يفحص البيانات النصية وHeaders ونتائج أدوات الفحص الآمنة، ويجهز ملخصًا بمؤشرات الاشتباه والأدلة والأسئلة المطلوبة. لا ينفذ الروابط ولا يفتح المرفقات.",
            },
            {
              id: "cyber-specialist-agent-vulnerability",
              title: "Vulnerability Prioritization Assistant",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "يربط نتائج الثغرات بقائمة KEV وبيانات الأصول والحساسية والتعرض، ويجهز قائمة أولويات معالجة مع سبب كل أولوية ومستوى الثقة.",
            },
            {
              id: "cyber-specialist-agent-threat-intelligence",
              title: "Threat Intelligence Assistant",
              url: "https://attack.mitre.org/",
              note: "يلخص تقارير التهديدات ويربط السلوكيات بتقنيات MITRE ATT&CK، ثم يقارنها بما يمكن ملاحظته في بيئة المؤسسة ويقترح مصادر تحقق إضافية.",
            },
            {
              id: "cyber-specialist-agent-incident-investigation",
              title: "Incident Investigation Assistant",
              url: "https://csrc.nist.gov/Projects/incident-response",
              note: "يساعد في بناء Timeline للحادث وربط الأجهزة والحسابات والأحداث والأدلة، ويجهز قائمة بالأسئلة والفجوات والجهات التي يجب إشراكها في التحقيق.",
            },
            {
              id: "cyber-specialist-agent-detection-engineering",
              title: "Detection Engineering Assistant",
              url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
              note: "يساعد في صياغة مسودات Detection Rules وتوثيق منطقها ومصادر بياناتها واختبارها على بيانات مصرح بها. يجب اختبار القواعد ومراجعة False Positives قبل نشرها.",
            },
            {
              id: "cyber-specialist-agent-cloud-security",
              title: "Cloud Security Review Assistant",
              url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/",
              note: "يراجع نتائج تقييم Cloud Security ويشرح الإعدادات عالية المخاطر والموارد المتأثرة والتوصيات الدفاعية، مع مراعاة مزود الخدمة وسياق النظام.",
            },
            {
              id: "cyber-specialist-agent-reporting",
              title: "Cybersecurity Reporting Assistant",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "يحول نتائج التحقيقات والثغرات والضوابط إلى مسودات تقارير فنية وتنفيذية، ويربط كل نتيجة بمصدرها ويضع علامات على المعلومات غير المؤكدة.",
            },
          ],
        },

        multiAgent: {
          title: "Cybersecurity Multi-Agent System",
          description:
            "فريق من وكلاء AI المتخصصين في عمليات الأمن السيبراني. يعملون على بيانات أمنية مشتركة ومصرح بها، ويتبادلون نتائج التحليل مع الاحتفاظ بمصدر كل معلومة ومستوى الثقة فيها.",
          agents: {
            securityTriageAgent: {
              title: "Security Alert Triage Agent",
              description:
                "مسؤول عن فرز التنبيهات وتجميع الأحداث وتحديد الحالات التي تحتاج تحقيقًا.",
              days: [
                {
                  id: "cyber-specialist-multi-triage-classification",
                  title: "Alert Classification and Prioritization",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases",
                  note: "يجمع سياق التنبيه والأصل والمستخدم والتوقيت، ويقترح تصنيفًا وأولوية مع توضيح الأدلة ومستوى الثقة.",
                },
                {
                  id: "cyber-specialist-multi-alert-correlation",
                  title: "Alert Correlation and Deduplication",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/overview",
                  note: "يربط التنبيهات المتشابهة ويكشف التكرار والعلاقات المحتملة، مع الاحتفاظ بكل سجل أصلي حتى لا تضيع تفاصيل التحقيق.",
                },
              ],
            },

            identitySecurityAgent: {
              title: "Identity Security Agent",
              description:
                "متخصص في تحليل أحداث الهوية والمصادقة والحسابات ذات الامتيازات العالية.",
              days: [
                {
                  id: "cyber-specialist-multi-identity-analysis",
                  title: "Authentication and Sign-in Analysis",
                  url: "https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-ins",
                  note: "يراجع سجلات الدخول ومحاولات المصادقة والتغييرات غير المعتادة، ويربط الأحداث بالحساب والجهاز وسياق الوصول.",
                },
                {
                  id: "cyber-specialist-multi-privileged-access",
                  title: "Privileged Access Review",
                  url: "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure",
                  note: "يكشف الامتيازات الزائدة والحسابات الحساسة التي تحتاج مراجعة، ويجهز توصيات للمسؤول دون تغيير الصلاحيات بنفسه.",
                },
              ],
            },

            phishingAnalysisAgent: {
              title: "Phishing Analysis Agent",
              description:
                "متخصص في تحليل بلاغات البريد الإلكتروني والرسائل المشبوهة وتجهيز نتائج التحقيق.",
              days: [
                {
                  id: "cyber-specialist-multi-email-analysis",
                  title: "Suspicious Email Analysis",
                  url: "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing",
                  note: "يراجع بيانات الرسالة وHeaders والروابط ونتائج الفحص، ويحدد مؤشرات الاشتباه والأدلة الناقصة.",
                },
                {
                  id: "cyber-specialist-multi-phishing-campaign",
                  title: "Phishing Campaign Correlation",
                  url: "https://learn.microsoft.com/en-us/microsoft-365/security/office-365-security/",
                  note: "يربط البلاغات المتشابهة حسب المرسل والنطاق والموضوع والمؤشرات، ويجهز قائمة بالمستخدمين والرسائل التي تحتاج مراجعة.",
                },
              ],
            },

            vulnerabilityAgent: {
              title: "Vulnerability Management Agent",
              description:
                "متخصص في مراجعة الثغرات وربطها بالأصول وترتيب أولويات المعالجة.",
              days: [
                {
                  id: "cyber-specialist-multi-vulnerability-review",
                  title: "Vulnerability Assessment Analysis",
                  url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
                  note: "يحلل نتائج الفحص ويحدد المنتجات والإصدارات والأصول المتأثرة، ويتحقق من وجود استغلال معروف ومعلومات موثوقة عن الثغرة.",
                },
                {
                  id: "cyber-specialist-multi-remediation-tracking",
                  title: "Remediation Validation Tracking",
                  url: "https://www.cisecurity.org/controls/v8",
                  note: "يتابع مهام المعالجة ومواعيدها وأدلة الإصلاح ونتائج إعادة الفحص، ويكشف الثغرات التي أُغلقت إداريًا دون تحقق فني.",
                },
              ],
            },

            threatIntelligenceAgent: {
              title: "Threat Intelligence Agent",
              description:
                "يجمع معلومات التهديدات ويربطها بتقنيات الهجوم ومدى انطباقها على بيئة المؤسسة.",
              days: [
                {
                  id: "cyber-specialist-multi-threat-research",
                  title: "Threat Intelligence Collection",
                  url: "https://attack.mitre.org/",
                  note: "يجمع تقارير التهديدات ومصادرها وتواريخها ومؤشرات الثقة، ويفصل بين المعلومات المؤكدة والادعاءات غير المتحققة.",
                },
                {
                  id: "cyber-specialist-multi-attack-mapping",
                  title: "MITRE ATT&CK Mapping",
                  url: "https://attack.mitre.org/",
                  note: "يربط السلوكيات المرصودة بتقنيات ATT&CK، ويقارنها بالتقنيات التي يمكن رصدها داخل بيئة المؤسسة.",
                },
              ],
            },

            incidentInvestigationAgent: {
              title: "Incident Investigation Agent",
              description:
                "يساعد المحققين في تجميع الأدلة وبناء التسلسل الزمني وتحديد نطاق الحادث.",
              days: [
                {
                  id: "cyber-specialist-multi-incident-timeline",
                  title: "Incident Timeline Reconstruction",
                  url: "https://csrc.nist.gov/Projects/incident-response",
                  note: "ينظم الأحداث من مصادر مختلفة في تسلسل زمني، ويربطها بالأصول والحسابات ويحدد الفترات التي لا تتوفر عنها أدلة كافية.",
                },
                {
                  id: "cyber-specialist-multi-incident-scope",
                  title: "Incident Scope and Impact Analysis",
                  url: "https://csrc.nist.gov/pubs/sp/800/86/final",
                  note: "يساعد في تحديد الأنظمة والحسابات والبيانات المحتمل تأثرها، ويفصل بين النطاق المؤكد والنطاق الذي ما زال قيد التحقيق.",
                },
              ],
            },

            detectionEngineeringAgent: {
              title: "Detection Engineering Agent",
              description:
                "متخصص في مراجعة منطق الكشف وتحسين التغطية وتقليل التنبيهات غير المفيدة.",
              days: [
                {
                  id: "cyber-specialist-multi-detection-rule-review",
                  title: "Detection Rule Review",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-custom",
                  note: "يراجع قواعد الكشف ومصادر البيانات والحقول وشروط التنبيه، ويحدد مشكلات الجودة والتكرار والاعتماد على بيانات غير متوفرة.",
                },
                {
                  id: "cyber-specialist-multi-detection-coverage",
                  title: "Detection Coverage Assessment",
                  url: "https://attack.mitre.org/",
                  note: "يقارن تقنيات التهديد ذات الأولوية بقواعد الكشف وبيانات الرصد المتاحة، ويحدد فجوات التغطية التي تحتاج معالجة.",
                },
              ],
            },

            endpointSecurityAgent: {
              title: "Endpoint Security Agent",
              description:
                "متخصص في مراجعة حالة حماية الأجهزة وتحليل Telemetry الخاصة بها.",
              days: [
                {
                  id: "cyber-specialist-multi-endpoint-health",
                  title: "Endpoint Protection Health Review",
                  url: "https://learn.microsoft.com/en-us/defender-endpoint/",
                  note: "يراجع تغطية الأجهزة واتصالها بمنصة الحماية وحالة الخدمات والتحديثات، ويحدد الأجهزة التي تحتاج متابعة.",
                },
                {
                  id: "cyber-specialist-multi-endpoint-events",
                  title: "Endpoint Event Investigation",
                  url: "https://learn.microsoft.com/en-us/defender-endpoint/",
                  note: "يربط أحداث الجهاز بالتنبيهات والمستخدمين والتوقيت، ويجهز ملخصًا فنيًا للمحلل دون تنفيذ إجراءات عزل أو حذف.",
                },
              ],
            },

            networkSecurityAgent: {
              title: "Network Security Agent",
              description:
                "متخصص في تحليل سجلات الشبكة وDNS وFirewall ومؤشرات الاتصال غير المعتاد.",
              days: [
                {
                  id: "cyber-specialist-multi-network-logs",
                  title: "Network Traffic Log Analysis",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources",
                  note: "يراجع سجلات الشبكة والاتصالات المرفوضة ومصادر الحركة، ويحدد الأنماط التي تحتاج تحقيقًا مع مراعاة بنية الشبكة.",
                },
                {
                  id: "cyber-specialist-multi-network-dns",
                  title: "DNS and Network Anomaly Review",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/overview",
                  note: "يبحث عن أنماط DNS والاتصال غير المعتادة ويربطها بالأجهزة والأحداث الأخرى، ثم يجهز الأدلة والأسئلة اللازمة للتحقق.",
                },
              ],
            },

            cloudSecurityAgent: {
              title: "Cloud Security Agent",
              description:
                "متخصص في تقييم الوضع الأمني للسحابة ومراجعة إعدادات الهوية والتخزين والشبكات.",
              days: [
                {
                  id: "cyber-specialist-multi-cloud-posture",
                  title: "Cloud Security Posture Review",
                  url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/",
                  note: "يراجع نتائج Cloud Security Posture ويحدد الموارد والإعدادات عالية المخاطر والأدلة والتوصيات المناسبة.",
                },
                {
                  id: "cyber-specialist-multi-cloud-identity",
                  title: "Cloud Identity and Configuration Review",
                  url: "https://learn.microsoft.com/en-us/entra/identity/",
                  note: "يراجع إعدادات الهوية والوصول والتسجيل والتشفير، ويقارنها بالسياسات الأمنية المعتمدة.",
                },
              ],
            },

            securityComplianceAgent: {
              title: "Security Compliance Agent",
              description:
                "يساعد في ربط الضوابط الأمنية بالمتطلبات والأدلة والملاحظات التصحيحية.",
              days: [
                {
                  id: "cyber-specialist-multi-control-mapping",
                  title: "Security Control Mapping",
                  url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
                  note: "يربط المتطلبات الأمنية بالضوابط المطبقة والأدلة المتاحة، ويكشف المتطلبات التي لا يوجد لها دليل كافٍ.",
                },
                {
                  id: "cyber-specialist-multi-audit-evidence",
                  title: "Audit Evidence Preparation",
                  url: "https://www.cisecurity.org/controls/cis-controls-list",
                  note: "ينظم الأدلة الفنية ونتائج الاختبارات والملاحظات وخطط المعالجة في حزمة مراجعة قابلة للتتبع.",
                },
              ],
            },

            securityReportingAgent: {
              title: "Cybersecurity Reporting Agent",
              description:
                "يجمع نتائج التحليل ويحولها إلى تقارير تشغيلية وتنفيذية واضحة.",
              days: [
                {
                  id: "cyber-specialist-multi-technical-reporting",
                  title: "Technical Security Reporting",
                  url: "https://learn.microsoft.com/en-us/power-bi/",
                  note: "يجهز التقارير الفنية عن التنبيهات والحوادث والثغرات والأصول والإجراءات المفتوحة، مع ربط كل رقم بمصدر البيانات.",
                },
                {
                  id: "cyber-specialist-multi-executive-reporting",
                  title: "Executive Risk Reporting",
                  url: "https://www.nist.gov/cyberframework",
                  note: "يلخص المخاطر الأمنية من منظور أثرها على الأعمال، ويعرض الاتجاهات والقرارات المطلوبة والموارد التي تحتاج اعتمادًا.",
                },
              ],
            },

            securityOrchestratorAgent: {
              title: "Security Orchestrator Agent",
              description:
                "ينسق مهام الوكلاء المتخصصين ويجمع نتائجهم في صورة تحقيق أو تقييم أمني متكامل.",
              days: [
                {
                  id: "cyber-specialist-multi-orchestrator-investigation",
                  title: "Coordinate Security Investigation",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases",
                  note: "يستقبل Case، ويوزع مهام التحليل على وكلاء الهوية والشبكة والأجهزة والتهديدات، ثم يجمع النتائج في Timeline موحد مع توضيح التعارضات والفجوات.",
                },
                {
                  id: "cyber-specialist-multi-orchestrator-response",
                  title: "Prepare Coordinated Response Recommendations",
                  url: "https://csrc.nist.gov/Projects/incident-response",
                  note: "يجمع التوصيات من الوكلاء ويعرض خيارات الاستجابة والمخاطر والآثار المحتملة على الخدمات. لا ينفذ إجراءات الاحتواء أو التعافي دون تفويض وموافقة الجهة المسؤولة.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Cybersecurity Specialist
     * ----------------------------------------------------- */

    skills: [
      "Cybersecurity Fundamentals",
      "Information Security",
      "Information Assurance",
      "Security Risk Assessment",
      "Threat Assessment",
      "Threat Intelligence",
      "Threat Modeling",
      "Attack Surface Management",
      "Security Architecture",
      "Defense in Depth",
      "Zero Trust Security",
      "Least Privilege",
      "Security by Design",
      "Network Security",
      "Network Segmentation",
      "TCP/IP Fundamentals",
      "DNS Security",
      "Firewall Management",
      "VPN Security",
      "IDS/IPS",
      "Network Traffic Analysis",
      "Packet Analysis",
      "Wireshark",
      "Nmap",
      "Endpoint Security",
      "Endpoint Detection and Response (EDR)",
      "Extended Detection and Response (XDR)",
      "Antivirus Management",
      "Endpoint Hardening",
      "Operating System Security",
      "Windows Security",
      "Linux Security",
      "System Hardening",
      "Identity and Access Management (IAM)",
      "Privileged Access Management (PAM)",
      "Multi-Factor Authentication (MFA)",
      "Role-Based Access Control (RBAC)",
      "Access Reviews",
      "Authentication and Authorization",
      "Vulnerability Management",
      "Vulnerability Assessment",
      "Vulnerability Scanning",
      "Vulnerability Prioritization",
      "Security Patch Management",
      "Configuration Management",
      "CVE Analysis",
      "CVSS Scoring",
      "NIST National Vulnerability Database",
      "Web Application Security",
      "API Security",
      "OWASP Top 10",
      "OWASP API Security Top 10",
      "Secure Authentication",
      "Session Management",
      "Input Validation",
      "Access Control Testing",
      "Burp Suite",
      "OWASP ZAP",
      "Cloud Security Fundamentals",
      "AWS Security",
      "Microsoft Azure Security",
      "Google Cloud Security",
      "Cloud Identity and Access Management",
      "Cloud Security Posture Management",
      "Cloud Workload Protection",
      "Container Security",
      "Docker Security",
      "Kubernetes Security Fundamentals",
      "Security Monitoring",
      "Security Operations",
      "Security Information and Event Management (SIEM)",
      "Security Alert Triage",
      "Log Analysis",
      "Security Event Correlation",
      "Detection Engineering",
      "Threat Hunting",
      "MITRE ATT&CK Framework",
      "MITRE D3FEND",
      "Microsoft Sentinel",
      "Splunk Enterprise Security",
      "Elastic Security",
      "Wazuh",
      "Incident Response",
      "Incident Detection",
      "Incident Investigation",
      "Incident Containment",
      "Incident Eradication",
      "Incident Recovery",
      "Root Cause Analysis",
      "Digital Forensics Fundamentals",
      "Evidence Preservation",
      "Chain of Custody",
      "Malware Analysis Fundamentals",
      "Phishing Analysis",
      "Email Security",
      "Data Loss Prevention (DLP)",
      "Data Protection",
      "Data Classification",
      "Encryption",
      "Cryptography Fundamentals",
      "Public Key Infrastructure (PKI)",
      "Certificate Management",
      "Backup Security",
      "Disaster Recovery",
      "Business Continuity",
      "Security Awareness",
      "Security Policy Development",
      "Security Standards",
      "Security Controls Assessment",
      "NIST Cybersecurity Framework",
      "NIST NICE Framework",
      "CIS Critical Security Controls",
      "ISO/IEC 27001 Awareness",
      "Security Governance",
      "Risk Management",
      "Compliance Awareness",
      "Security Audit Support",
      "Security Documentation",
      "Security Metrics and KPIs",
      "Security Reporting",
      "Security Assessment",
      "Security Testing",
      "Penetration Testing Fundamentals",
      "Secure Software Development Awareness",
      "DevSecOps Fundamentals",
      "CI/CD Security",
      "Git Security",
      "Secrets Management",
      "Python for Cybersecurity",
      "Bash Scripting",
      "PowerShell",
      "Linux Command Line",
      "Windows Event Viewer",
      "Sysmon",
      "Velociraptor",
      "Autopsy",
      "Volatility",
      "YARA",
      "Sigma Rules",
      "Nuclei",
      "Metasploit Framework",
      "OpenVAS",
      "Greenbone",
      "Nessus",
      "Security Onion",
      "Zeek",
      "Suricata",
      "Snort",
      "Ghidra",
      "CyberChef",
      "Docker",
      "VirtualBox",
      "Git",
      "VS Code",
      "Technical Documentation",
      "Analytical Thinking",
      "Critical Thinking",
      "Problem Solving",
      "Attention to Detail",
      "Incident Prioritization",
      "Decision Making Under Pressure",
      "Risk-Based Thinking",
      "Communication Skills",
      "Cross-Functional Collaboration",
      "Stakeholder Management",
      "Security Awareness Communication",
      "Continuous Learning",
      "Ethical Conduct",
      "Confidentiality",
      "Professional Judgment",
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
      crumb: "الأمن السيبراني / أمن المعلومات والحماية",
      level: "المستوى الوظيفي",
      title: "Cybersecurity Specialist",
      arabicTitle: "أخصائي أمن سيبراني",
      intro:
        "تعرّف على دور أخصائي الأمن السيبراني، والمهارات والأدوات التي يحتاجها لحماية الأنظمة والشبكات والبيانات من التهديدات والهجمات الرقمية.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "عن التخصص",
      roleSummaryText:
        "أخصائي الأمن السيبراني مسؤول عن حماية البنية التقنية والأنظمة والشبكات والتطبيقات والبيانات داخل المؤسسة. يقيّم المخاطر والثغرات، ويراقب الأنشطة الأمنية، ويحقق في التنبيهات والحوادث، ويساعد في تطبيق الضوابط الأمنية وتقليل احتمالات الاختراق وتسريب البيانات. قد يعمل في مجالات متعددة مثل Security Operations وIncident Response وVulnerability Management وNetwork Security وCloud Security وSecurity Engineering وGRC، وفقًا لطبيعة المؤسسة وخبرته.",

      focus: "أهم مجالات التركيز",
      focusItems: [
        "حماية الأنظمة والشبكات والأجهزة الطرفية والبيانات.",
        "اكتشاف التهديدات والثغرات الأمنية وتقييم مستوى خطورتها.",
        "مراقبة السجلات والتنبيهات والتحقيق في الأنشطة المشبوهة.",
        "الاستجابة للحوادث الأمنية واحتواؤها والمساعدة في التعافي.",
        "تطبيق ضوابط الوصول والتشفير والتحديثات والإعدادات الآمنة.",
        "تقييم أمن التطبيقات وواجهات API والبيئات السحابية.",
        "توثيق المخاطر والضوابط والإجراءات والتوصيات الأمنية.",
      ],

      organize: "فهم حدود التخصص",
      organizeText:
        "Cybersecurity Specialist مسمى عام يشمل أكثر من مسار. SOC Analyst يركز على مراقبة التنبيهات وتحليلها، وPenetration Tester يختبر الأنظمة بحثًا عن نقاط الضعف ضمن نطاق مصرح به، وSecurity Engineer يبني ويطبق الحلول الأمنية، وIncident Responder يقود التحقيق والاستجابة للحوادث، وGRC Specialist يركز على الحوكمة والمخاطر والامتثال. قد تتداخل هذه المسؤوليات، لكن ليس مطلوبًا من كل أخصائي أمن سيبراني أن يكون متخصصًا في جميع هذه المجالات.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومجتمعات ومراجع تساعدك على فهم التخصص ومتابعة الممارسات والأدوات الأمنية.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم العمل في التخصص",
      dayIntro:
        "تختلف المهام حسب المسار الأمني وحجم المؤسسة. يعرض هذا القسم أمثلة على المسؤوليات اليومية في المستوى المبتدئ والمستوى الأكثر خبرة.",
      junior: "مبتدئ",
      senior: "خبير",
      noDaysJunior: "لا توجد مهام يومية مضافة للمستوى المبتدئ.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى المتقدم.",
      dayNumber: "المهمة",

      profileNote:
        "لا يشترط أن يتقن أخصائي الأمن السيبراني جميع الأدوات أو المسارات. تختلف المتطلبات حسب التخصص والقطاع والبيئة التقنية. الأساس المهم هو فهم الشبكات وأنظمة التشغيل ومبادئ الحماية وتحليل المخاطر والسجلات، مع الالتزام بالاختبار والتقييم داخل الأنظمة والبيئات المصرح بها فقط.",

      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك في التخصص.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Cybersecurity / Information Security and Protection",
      level: "Career Level",
      title: "Cybersecurity Specialist",
      arabicTitle: "Cybersecurity Specialist",
      intro:
        "Explore the Cybersecurity Specialist role, including the skills and tools required to protect systems, networks, and data against digital threats and attacks.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "A Cybersecurity Specialist helps protect an organization's technology infrastructure, systems, networks, applications, and data. The role involves assessing security risks and vulnerabilities, monitoring security activity, investigating alerts and incidents, and implementing controls to reduce the likelihood and impact of breaches and data exposure. Depending on the organization and experience level, the specialist may work across Security Operations, Incident Response, Vulnerability Management, Network Security, Cloud Security, Security Engineering, or GRC.",

      focus: "Key Areas of Focus",
      focusItems: [
        "Protecting systems, networks, endpoints, and organizational data.",
        "Identifying security threats and vulnerabilities and assessing their severity.",
        "Monitoring logs and alerts and investigating suspicious activities.",
        "Responding to security incidents, containing threats, and supporting recovery.",
        "Applying access controls, encryption, security updates, and secure configurations.",
        "Assessing the security of applications, APIs, and cloud environments.",
        "Documenting security risks, controls, procedures, and recommendations.",
      ],

      organize: "Understanding the Role Boundaries",
      organizeText:
        "Cybersecurity Specialist is a broad job title covering several career paths. A SOC Analyst focuses on monitoring and investigating alerts; a Penetration Tester assesses systems for weaknesses within an authorized scope; a Security Engineer designs and implements security solutions; an Incident Responder leads incident investigation and response; and a GRC Specialist focuses on governance, risk, and compliance. These responsibilities can overlap, but not every Cybersecurity Specialist is expected to specialize in all of them.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and references to understand the role and keep up with security practices and tools.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Role",
      dayIntro:
        "Daily responsibilities vary depending on the security specialization and organization size. This section illustrates typical responsibilities at junior and senior levels.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No daily tasks have been added for the junior level.",
      noDaysSenior: "No daily tasks have been added for the senior level.",
      dayNumber: "Task",

      profileNote:
        "A Cybersecurity Specialist is not expected to master every security tool or specialization. Requirements depend on the role, industry, and technology environment. Core foundations include networking, operating systems, security principles, risk assessment, and log analysis. Security testing and assessments must always be performed within authorized systems and environments only.",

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
      "[Cybersecurity Specialist] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "12-cybersecurity-specialist",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Cybersecurity Specialist] Failed to register profile.");

    return;
  }

  console.info("[Cybersecurity Specialist] Profile registered successfully.");
})();
