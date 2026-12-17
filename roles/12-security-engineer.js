(() => {
  "use strict";

  /* =========================================================
   * 1. Security Engineer DATA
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
          title: "Microsoft Security",
          url: "https://www.youtube.com/@MicrosoftSecurity",
          note: "محتوى متخصص في Microsoft Defender وAzure Security وIdentity Protection وZero Trust وتصميم حلول الحماية المؤسسية.",
        },
        {
          id: "youtube-2",
          title: "Cisco Security",
          url: "https://www.youtube.com/@CiscoSecurity",
          note: "شرح Network Security وFirewalls وSASE وXDR وحلول حماية الشبكات والبنية التحتية.",
        },
        {
          id: "youtube-3",
          title: "AWS",
          url: "https://www.youtube.com/@amazonwebservices",
          note: "جلسات وورش عن Cloud Security وAWS IAM وNetwork Protection وInfrastructure Security.",
        },
        {
          id: "youtube-4",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@GoogleCloudTech",
          note: "شرح Google Cloud Security وIAM وCloud Architecture وKubernetes Security.",
        },
        {
          id: "youtube-5",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "تبسيط مفاهيم Security Architecture وEncryption وIdentity Management وCloud Security.",
        },
        {
          id: "youtube-6",
          title: "SANS Institute",
          url: "https://www.youtube.com/@SANSInstitute",
          note: "محاضرات وخبرات عملية في Network Defense وSecurity Engineering وIncident Response.",
        },
        {
          id: "youtube-7",
          title: "HackerSploit",
          url: "https://www.youtube.com/@HackerSploit",
          note: "تطبيقات عملية في Linux Security وNetwork Security وSystem Hardening وأساسيات اختبار الأنظمة.",
        },
        {
          id: "youtube-8",
          title: "The Cyber Mentor",
          url: "https://www.youtube.com/@TCMSecurityAcademy",
          note: "محتوى تقني عن Security Fundamentals وInfrastructure Security وطرق تقييم الأنظمة.",
        },
        {
          id: "youtube-9",
          title: "TechWorld with Nana",
          url: "https://www.youtube.com/@TechWorldwithNana",
          note: "شرح DevOps وDocker وKubernetes وCI/CD ومفاهيم مهمة لبناء بيئات تشغيل آمنة.",
        },
        {
          id: "youtube-10",
          title: "Cloud Security Alliance",
          url: "https://www.youtube.com/@cloudsecurityalliance",
          note: "ندوات ومناقشات حول Cloud Security وCloud Governance وSecurity Architecture.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "Microsoft Security",
          url: "https://www.facebook.com/MicrosoftSecurity/",
          note: "تحديثات وحلول Microsoft للأمن السيبراني وحماية المؤسسات.",
        },
        {
          id: "facebook-2",
          title: "Cisco",
          url: "https://www.facebook.com/Cisco/",
          note: "أخبار وتقنيات الشبكات والبنية التحتية وحلول الحماية.",
        },
        {
          id: "facebook-3",
          title: "AWS",
          url: "https://www.facebook.com/amazonwebservices/",
          note: "مستجدات AWS وCloud Infrastructure وSecurity Services.",
        },
        {
          id: "facebook-4",
          title: "OWASP",
          url: "https://www.facebook.com/owaspfoundation/",
          note: "أخبار ومشروعات ومبادرات مجتمع أمن التطبيقات.",
        },
        {
          id: "facebook-5",
          title: "Cloud Security Alliance",
          url: "https://www.facebook.com/CloudSecurityAlliance/",
          note: "محتوى وأبحاث وفعاليات متعلقة بحماية البيئات السحابية.",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "Microsoft Security",
          url: "https://www.instagram.com/microsoftsecurity/",
          note: "محتوى توعوي وتحديثات عن حلول Microsoft Security.",
        },
        {
          id: "instagram-2",
          title: "Cisco",
          url: "https://www.instagram.com/cisco/",
          note: "محتوى عن الشبكات والبنية التحتية وتقنيات الحماية.",
        },
        {
          id: "instagram-3",
          title: "AWS",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "محتوى تعليمي وأخبار عن Cloud Computing وخدمات AWS.",
        },
        {
          id: "instagram-4",
          title: "OWASP",
          url: "https://www.instagram.com/owasp/",
          note: "أنشطة ومشروعات وفعاليات مجتمع Application Security.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "Cisco",
          url: "https://www.tiktok.com/@cisco",
          note: "محتوى مبسط عن الشبكات والتقنيات والأمن السيبراني.",
        },
        {
          id: "tiktok-2",
          title: "AWS",
          url: "https://www.tiktok.com/@aws",
          note: "مفاهيم سريعة عن Cloud Computing وخدمات AWS.",
        },
        {
          id: "tiktok-3",
          title: "Microsoft",
          url: "https://www.tiktok.com/@microsoft",
          note: "محتوى تقني عام وتحديثات عن منتجات Microsoft.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "OWASP Community",
          url: "https://owasp.org/community/",
          note: "مجتمع عالمي لأمن التطبيقات، يضم مشروعات مفتوحة المصدر وفصولًا محلية وفعاليات ومراجع تقنية.",
        },
        {
          id: "community-2",
          title: "ISC2 Chapters Community",
          url: "https://isc2chapters.isc2.org/",
          note: "مجتمعات مهنية محلية وعالمية للتواصل وتبادل الخبرات في أمن المعلومات والبنية التحتية.",
        },
        {
          id: "community-3",
          title: "Cloud Security Alliance",
          url: "https://cloudsecurityalliance.org/",
          note: "مجتمع متخصص في Cloud Security وGovernance وCloud Controls وSecurity Research.",
        },
        {
          id: "community-4",
          title: "CIS Community",
          url: "https://www.cisecurity.org/",
          note: "مصادر وممارسات ومجتمعات مرتبطة بـ CIS Controls وSecurity Benchmarks وتحسين الوضع الأمني.",
        },
        {
          id: "community-5",
          title: "Microsoft Tech Community - Security",
          url: "https://techcommunity.microsoft.com/category/security",
          note: "نقاشات تقنية حول Microsoft Security وEntra وDefender وAzure Security.",
        },
        {
          id: "community-6",
          title: "AWS re:Post",
          url: "https://repost.aws/",
          note: "مجتمع أسئلة وإجابات تقنية حول AWS Architecture وIAM وNetwork Security وCloud Infrastructure.",
        },
        {
          id: "community-7",
          title: "Google Cloud Community",
          url: "https://www.googlecloudcommunity.com/",
          note: "مجتمع لمناقشة Google Cloud وIAM وInfrastructure وSecurity Services.",
        },
        {
          id: "community-8",
          title: "Reddit r/netsec",
          url: "https://www.reddit.com/r/netsec/",
          note: "نقاشات وأبحاث وأخبار تقنية في Network Security وInformation Security.",
        },
        {
          id: "community-9",
          title: "Reddit r/cybersecurity",
          url: "https://www.reddit.com/r/cybersecurity/",
          note: "مجتمع عام لمناقشة مجالات الأمن السيبراني والمسارات المهنية والتقنيات.",
        },
        {
          id: "community-10",
          title: "BSides Security Conferences",
          url: "https://bsides.org/",
          note: "مؤتمرات مجتمعية يشارك فيها متخصصون في الأمن السيبراني من خلال محاضرات وورش وتبادل الخبرات.",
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
        title: "Microsoft Learn - Security Engineer Career Path",
        url: "https://learn.microsoft.com/en-us/training/career-paths/security-engineer",
        note: "مسار رسمي يوضح مسؤوليات Security Engineer والمهارات المطلوبة لحماية الأنظمة والشبكات وتصميم الحلول الأمنية.",
      },
      {
        id: "knowledge-2",
        title: "Microsoft Azure Security Engineer (AZ-500)",
        url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-security-engineer/",
        note: "مرجع لتأمين Azure Identity وNetworking وCompute وStorage وإدارة Security Operations.",
      },
      {
        id: "knowledge-3",
        title: "AWS Security Documentation",
        url: "https://docs.aws.amazon.com/security/",
        note: "توثيق خدمات AWS الأمنية وإدارة الصلاحيات والتشفير وحماية الموارد ومراقبة البيئات السحابية.",
      },
      {
        id: "knowledge-4",
        title: "AWS Well-Architected Framework - Security Pillar",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/security-pillar/welcome.html",
        note: "مبادئ تصميم بنية AWS آمنة، تشمل Identity Management وDetection وInfrastructure Protection وData Protection.",
      },
      {
        id: "knowledge-5",
        title: "Google Cloud Security Engineer Learning Path",
        url: "https://cloud.google.com/learn/training/networking-security",
        note: "مسار متخصص في تقييم وتأمين بيئات Google Cloud والشبكات والهويات والأحمال التشغيلية.",
      },
      {
        id: "knowledge-6",
        title: "Google Cloud Security Documentation",
        url: "https://cloud.google.com/docs/security",
        note: "مرجع لتصميم وتأمين البنية السحابية وإدارة الوصول ومراقبة الموارد والخدمات.",
      },
      {
        id: "knowledge-7",
        title: "NIST Cybersecurity Framework 2.0",
        url: "https://www.nist.gov/cyberframework",
        note: "إطار لإدارة المخاطر الأمنية وتنظيم أنشطة الحوكمة والتعرف والحماية والكشف والاستجابة والتعافي.",
      },
      {
        id: "knowledge-8",
        title: "NIST SP 800-53 Security and Privacy Controls",
        url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
        note: "كتالوج ضوابط أمن المعلومات والخصوصية، مفيد عند تصميم Security Controls وتقييمها.",
      },
      {
        id: "knowledge-9",
        title: "NIST Zero Trust Architecture - SP 800-207",
        url: "https://csrc.nist.gov/pubs/sp/800/207/final",
        note: "مرجع لفهم وتصميم Zero Trust Architecture ومبادئ التحقق المستمر من المستخدمين والأجهزة والموارد.",
      },
      {
        id: "knowledge-10",
        title: "CIS Critical Security Controls",
        url: "https://www.cisecurity.org/controls",
        note: "مجموعة ضوابط عملية لتحسين الحماية وتقليل المخاطر عبر الأنظمة والشبكات والبيانات.",
      },
      {
        id: "knowledge-11",
        title: "CIS Benchmarks",
        url: "https://www.cisecurity.org/cis-benchmarks",
        note: "إرشادات Hardening وإعدادات آمنة لأنظمة التشغيل والخوادم وقواعد البيانات والمنصات السحابية.",
      },
      {
        id: "knowledge-12",
        title: "OWASP Application Security Verification Standard",
        url: "https://owasp.org/www-project-application-security-verification-standard/",
        note: "معيار للتحقق من متطلبات أمن التطبيقات وتصميم ضوابط الحماية واختبار تنفيذها.",
      },
      {
        id: "knowledge-13",
        title: "OWASP Top 10",
        url: "https://owasp.org/www-project-top-ten/",
        note: "مرجع لفهم أبرز مخاطر تطبيقات الويب وكيفية إدراج الحماية ضمن التصميم والتطوير.",
      },
      {
        id: "knowledge-14",
        title: "OWASP Software Assurance Maturity Model (SAMM)",
        url: "https://owaspsamm.org/",
        note: "نموذج لتقييم وتحسين نضج أنشطة Secure Software Development داخل المؤسسات.",
      },
      {
        id: "knowledge-15",
        title: "NIST Secure Software Development Framework",
        url: "https://csrc.nist.gov/pubs/sp/800/218/final",
        note: "إطار لإدخال الممارسات الأمنية في دورة تطوير البرمجيات وتقليل الثغرات قبل وبعد الإطلاق.",
      },
      {
        id: "knowledge-16",
        title: "Microsoft Security Engineering",
        url: "https://www.microsoft.com/en-us/securityengineering/",
        note: "ممارسات Microsoft في Secure by Design وThreat Modeling وهندسة الأنظمة والخدمات الآمنة.",
      },
      {
        id: "knowledge-17",
        title: "Microsoft Security Architecture",
        url: "https://learn.microsoft.com/en-us/security/",
        note: "مراجع لتصميم وتنفيذ حلول الحماية وإدارة الهوية والأجهزة والبيانات والخدمات.",
      },
      {
        id: "knowledge-18",
        title: "Azure Cloud Adoption Framework - Security",
        url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/secure/",
        note: "إرشادات لبناء استراتيجية أمنية وإدارة المخاطر وحماية موارد Azure أثناء تبني السحابة.",
      },
      {
        id: "knowledge-19",
        title: "Cloud Security Alliance - Security Guidance",
        url: "https://cloudsecurityalliance.org/research/guidance",
        note: "أبحاث وإرشادات لتصميم Cloud Security Controls وإدارة المخاطر والحوكمة السحابية.",
      },
      {
        id: "knowledge-20",
        title: "CSA Cloud Controls Matrix",
        url: "https://cloudsecurityalliance.org/research/cloud-controls-matrix",
        note: "إطار ضوابط لتقييم أمن الخدمات السحابية وربط المتطلبات التقنية والامتثال وإدارة المخاطر.",
      },
      {
        id: "knowledge-21",
        title: "MITRE ATT&CK",
        url: "https://attack.mitre.org/",
        note: "قاعدة معرفة بسلوكيات وتقنيات المهاجمين، تساعد في Threat Modeling وتصميم وسائل الكشف والدفاع.",
      },
      {
        id: "knowledge-22",
        title: "MITRE D3FEND",
        url: "https://d3fend.mitre.org/",
        note: "قاعدة معرفة تربط التهديدات بأساليب وتقنيات الدفاع السيبراني.",
      },
      {
        id: "knowledge-23",
        title: "SANS Security Resources",
        url: "https://www.sans.org/white-papers/",
        note: "أبحاث وأوراق تقنية عن Network Security وSystem Hardening وSecurity Architecture والاستجابة للحوادث.",
      },
      {
        id: "knowledge-24",
        title: "Cisco Security Learning",
        url: "https://www.cisco.com/site/us/en/learn/training-certifications/training/security/index.html",
        note: "تعلم Network Security وFirewall وSecure Access وIdentity وEnterprise Network Protection.",
      },
      {
        id: "knowledge-25",
        title: "Kubernetes Security Documentation",
        url: "https://kubernetes.io/docs/concepts/security/",
        note: "شرح حماية Kubernetes Cluster وRBAC وSecrets وPod Security وNetwork Policies.",
      },
      {
        id: "knowledge-26",
        title: "Docker Security Documentation",
        url: "https://docs.docker.com/engine/security/",
        note: "ممارسات تأمين Docker Engine والحاويات والصلاحيات والعزل وتقليل سطح الهجوم.",
      },
      {
        id: "knowledge-27",
        title: "HashiCorp Vault Documentation",
        url: "https://developer.hashicorp.com/vault/docs",
        note: "مرجع لإدارة Secrets وCredentials وEncryption وDynamic Secrets والتحكم في الوصول.",
      },
      {
        id: "knowledge-28",
        title: "Terraform Security Guidance",
        url: "https://developer.hashicorp.com/terraform/tutorials/security",
        note: "تعلم تأمين Infrastructure as Code وإدارة الأسرار والصلاحيات ومراجعة تغييرات البنية التحتية.",
      },
      {
        id: "knowledge-29",
        title: "Red Hat Security Documentation",
        url: "https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/",
        note: "مراجع تأمين Linux والخوادم وإدارة الصلاحيات وSELinux والتحديثات الأمنية.",
      },
      {
        id: "knowledge-30",
        title: "CompTIA Security+",
        url: "https://www.comptia.org/certifications/security",
        note: "مرجع تأسيسي لمفاهيم الشبكات الآمنة وإدارة المخاطر والتشفير والهوية والتهديدات والضوابط الأمنية.",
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
          title: "Security Principles & CIA Triad",
          year: 1970,
          url: "",
          note: "المبادئ الأساسية للسرية Confidentiality والسلامة Integrity والتوافر Availability، وهي الأساس الذي تُبنى عليه قرارات الحماية الأمنية.",
        },
        {
          id: "before-2",
          title: "Defense in Depth",
          year: 1990,
          url: "",
          note: "تصميم الحماية على طبقات متعددة تشمل الشبكة والأجهزة والهويات والتطبيقات والبيانات، بحيث لا يؤدي فشل طبقة واحدة إلى اختراق النظام بالكامل.",
        },
        {
          id: "before-3",
          title: "Least Privilege Principle",
          year: null,
          url: "",
          note: "منح المستخدمين والخدمات أقل قدر من الصلاحيات اللازمة لأداء مهامهم، ومراجعة الصلاحيات دوريًا لتقليل مخاطر الوصول غير المصرح به.",
        },
        {
          id: "before-4",
          title: "Network Segmentation",
          year: null,
          url: "",
          note: "تقسيم الشبكة إلى مناطق منفصلة حسب مستوى الثقة والوظيفة، وتحديد الاتصالات المسموح بها بينها لتقليل انتشار الهجمات.",
        },
        {
          id: "before-5",
          title: "Threat Modeling",
          year: null,
          url: "",
          note: "تحليل النظام قبل بنائه أو تعديله لتحديد الأصول المهمة ونقاط الدخول والتهديدات المحتملة ومسارات الهجوم والضوابط المناسبة.",
        },
        {
          id: "before-6",
          title: "Security Risk Assessment",
          year: null,
          url: "",
          note: "تحديد المخاطر الأمنية وتقييم احتمالية حدوثها وتأثيرها وترتيبها حسب الأولوية، ثم اختيار إجراءات المعالجة المناسبة.",
        },
        {
          id: "before-7",
          title: "Security Hardening",
          year: null,
          url: "",
          note: "تقليل سطح الهجوم من خلال تعطيل الخدمات غير الضرورية وإغلاق المنافذ غير المستخدمة وتطبيق الإعدادات الآمنة وتحديث الأنظمة.",
        },
        {
          id: "before-8",
          title: "Identity & Access Management",
          year: null,
          url: "",
          note: "إدارة دورة حياة حسابات المستخدمين والأدوار والصلاحيات والمصادقة، مع تطبيق MFA وRole-Based Access Control ومراجعة الوصول.",
        },
        {
          id: "before-9",
          title: "Vulnerability Management Lifecycle",
          year: null,
          url: "",
          note: "حصر الأصول وفحصها وتحديد الثغرات وتقييم خطورتها وترتيب أولويات الإصلاح والتحقق من نجاح المعالجة.",
        },
        {
          id: "before-10",
          title: "Patch Management",
          year: null,
          url: "",
          note: "إدارة تحديثات أنظمة التشغيل والبرامج والمكونات لمعالجة الثغرات المعروفة، مع اختبار التحديثات ومتابعة نجاح نشرها.",
        },
        {
          id: "before-11",
          title: "Incident Response Lifecycle",
          year: null,
          url: "",
          note: "إعداد إجراءات التعامل مع الحوادث الأمنية من الاكتشاف والتحليل والاحتواء إلى إزالة السبب واستعادة الأنظمة واستخلاص الدروس.",
        },
        {
          id: "before-12",
          title: "Digital Forensics & Evidence Handling",
          year: null,
          url: "",
          note: "جمع الأدلة الرقمية وحفظها وتحليلها بطريقة تحافظ على سلامتها وقابليتها للمراجعة، مع توثيق سلسلة حيازة الأدلة Chain of Custody.",
        },
        {
          id: "before-13",
          title: "Security Monitoring & Log Analysis",
          year: null,
          url: "",
          note: "جمع سجلات الأنظمة والشبكات والتطبيقات وتحليلها لاكتشاف الأنشطة غير المعتادة وربط الأحداث الأمنية ببعضها.",
        },
        {
          id: "before-14",
          title: "Firewall Policy Management",
          year: null,
          url: "",
          note: "تصميم ومراجعة قواعد Firewall لتحديد الاتصالات المسموح بها حسب المصدر والوجهة والمنفذ والبروتوكول، مع إزالة القواعد غير الضرورية.",
        },
        {
          id: "before-15",
          title: "Secure Configuration Management",
          year: null,
          url: "",
          note: "توحيد الإعدادات الأمنية للأنظمة والخوادم والأجهزة ومراجعتها باستمرار لمنع الانحراف عن Security Baselines المعتمدة.",
        },
        {
          id: "before-16",
          title: "Secure Software Development Lifecycle",
          year: null,
          url: "",
          note: "دمج المتطلبات والفحوص الأمنية في مراحل تصميم وتطوير واختبار ونشر البرمجيات بدلًا من اكتشاف المشكلات بعد إطلاقها.",
        },
        {
          id: "before-17",
          title: "OWASP Top 10",
          year: 2003,
          url: "https://owasp.org/www-project-top-ten/",
          note: "مرجع توعوي لتصنيف أبرز مخاطر تطبيقات الويب، واستخدامه لتوجيه مراجعات الكود واختبارات أمن التطبيقات.",
        },
        {
          id: "before-18",
          title: "CIS Controls",
          year: 2008,
          url: "https://www.cisecurity.org/controls",
          note: "مجموعة ضوابط دفاعية ذات أولويات عملية لتحسين أمن المؤسسات، تشمل إدارة الأصول والثغرات والتحكم في الوصول والمراقبة.",
        },
        {
          id: "before-19",
          title: "ISO/IEC 27001",
          year: 2005,
          url: "https://www.iso.org/standard/27001",
          note: "معيار لنظام إدارة أمن المعلومات ISMS يساعد المؤسسة على تحديد المخاطر الأمنية وتطبيق الضوابط ومراجعة فعاليتها.",
        },
        {
          id: "before-20",
          title: "NIST Cybersecurity Framework",
          year: 2014,
          url: "https://www.nist.gov/cyberframework",
          note: "إطار لإدارة مخاطر الأمن السيبراني وتنظيم العمل حول وظائف Govern وIdentify وProtect وDetect وRespond وRecover.",
        },
        {
          id: "before-21",
          title: "MITRE ATT&CK Framework",
          year: 2013,
          url: "https://attack.mitre.org/",
          note: "قاعدة معرفة لتكتيكات وتقنيات المهاجمين تساعد في فهم سلوك التهديدات وربطها بوسائل الكشف والحماية والاستجابة.",
        },
        {
          id: "before-22",
          title: "Zero Trust Architecture",
          year: 2010,
          url: "",
          note: "نموذج أمني لا يفترض الثقة تلقائيًا داخل الشبكة أو خارجها، ويعتمد على التحقق المستمر من الهوية والجهاز والسياق والصلاحيات.",
        },
        {
          id: "before-23",
          title: "DevSecOps",
          year: 2010,
          url: "",
          note: "دمج الأمن في دورة DevOps من خلال فحص الكود والاعتماديات والحاويات والبنية التحتية وإضافة Security Gates إلى CI/CD Pipelines.",
        },
        {
          id: "before-24",
          title: "Security Metrics & KPIs",
          year: null,
          url: "",
          note: "قياس فعالية الأمن من خلال مؤشرات مثل عدد الثغرات الحرجة المفتوحة، Mean Time to Detect، Mean Time to Respond، Patch Compliance، وتغطية MFA وEndpoint Protection.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Bash",
          year: 1989,
          url: "https://www.gnu.org/software/bash/",
          note: "Shell لإدارة Linux وUnix وتنفيذ أوامر النظام وأتمتة مهام إدارة الخوادم ومراجعة إعداداتها الأمنية.",
        },
        {
          id: "tool-2",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "لغة برمجة تُستخدم في أتمتة المهام الأمنية ومعالجة السجلات والتعامل مع APIs وبناء Scripts للتحليل والدفاع.",
        },
        {
          id: "tool-3",
          title: "Wireshark",
          year: 1998,
          url: "https://www.wireshark.org/",
          note: "تحليل حركة الشبكات وملفات Packet Capture وفهم البروتوكولات وتشخيص الاتصالات والمشكلات الأمنية.",
        },
        {
          id: "tool-4",
          title: "Nessus",
          year: 1998,
          url: "https://www.tenable.com/products/nessus",
          note: "ماسح للثغرات الأمنية يساعد في تقييم الأنظمة والأجهزة والخدمات واكتشاف الإعدادات الضعيفة والبرمجيات غير المحدثة.",
        },
        {
          id: "tool-5",
          title: "Snort",
          year: 1998,
          url: "https://www.snort.org/",
          note: "محرك Network Intrusion Detection and Prevention لتحليل حركة الشبكة واكتشاف الأنماط المشبوهة باستخدام قواعد الكشف.",
        },
        {
          id: "tool-6",
          title: "OpenSSL",
          year: 1998,
          url: "https://www.openssl.org/",
          note: "مجموعة أدوات ومكتبات للتعامل مع التشفير والشهادات الرقمية وبروتوكولات TLS والتحقق من إعدادات الاتصالات الآمنة.",
        },
        {
          id: "tool-7",
          title: "Fortinet FortiGate",
          year: 2002,
          url: "https://www.fortinet.com/products/next-generation-firewall",
          note: "حل Firewall لتأمين الشبكات وإدارة سياسات المرور وVPN وخدمات الحماية من التهديدات.",
        },
        {
          id: "tool-8",
          title: "Metasploit Framework",
          year: 2003,
          url: "https://www.metasploit.com/",
          note: "إطار عمل لتقييم الثغرات والتحقق من نتائج الاختبارات الأمنية في بيئات مختبرية أو أنظمة مصرح باختبارها.",
        },
        {
          id: "tool-9",
          title: "Burp Suite",
          year: 2003,
          url: "https://portswigger.net/burp",
          note: "أداة لاختبار أمن تطبيقات الويب وفحص حركة HTTP وتحليل الطلبات والاستجابات ضمن نطاق اختبار مصرح به.",
        },
        {
          id: "tool-10",
          title: "Nmap",
          year: 1997,
          url: "https://nmap.org/",
          note: "اكتشاف الأجهزة والخدمات على الشبكات المصرح بفحصها، ودعم Network Inventory وتقييم سطح التعرض.",
        },
        {
          id: "tool-11",
          title: "Zeek",
          year: 1995,
          url: "https://zeek.org/",
          note: "Network Security Monitor يحول حركة الشبكة إلى سجلات منظمة تساعد في مراقبة الاتصالات والتحقيق وتحليل السلوك.",
        },
        {
          id: "tool-12",
          title: "Kali Linux",
          year: 2013,
          url: "https://www.kali.org/",
          note: "توزيعة Linux متخصصة في الاختبارات الأمنية والتقييمات المصرح بها، وتضم مجموعة واسعة من أدوات الأمن السيبراني.",
        },
        {
          id: "tool-13",
          title: "Greenbone OpenVAS",
          year: 2005,
          url: "https://greenbone.net/en/",
          note: "حل لإدارة الثغرات وإجراء تقييمات أمنية للبنية التحتية ومراجعة النتائج وتحديد أولويات المعالجة.",
        },
        {
          id: "tool-14",
          title: "Cisco Secure Firewall",
          year: 2005,
          url: "https://www.cisco.com/site/us/en/products/security/firewalls/index.html",
          note: "حلول حماية للشبكات وإدارة سياسات المرور والتهديدات والاتصالات بين أجزاء البنية التحتية.",
        },
        {
          id: "tool-15",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات ملفات الإعدادات والسياسات الأمنية وScripts وقواعد الكشف ومراجعة التغييرات.",
        },
        {
          id: "tool-16",
          title: "NIST National Vulnerability Database",
          year: 2005,
          url: "https://nvd.nist.gov/",
          note: "قاعدة بيانات للثغرات المعروفة ومراجعة CVE وبيانات CVSS لدعم Vulnerability Management وتقييم المخاطر.",
        },
        {
          id: "tool-17",
          title: "AWS IAM",
          year: 2006,
          url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/",
          note: "إدارة المستخدمين والأدوار والسياسات والصلاحيات وتطبيق Least Privilege داخل AWS.",
        },
        {
          id: "tool-18",
          title: "PowerShell",
          year: 2006,
          url: "https://learn.microsoft.com/en-us/powershell/",
          note: "إدارة Windows Systems وأتمتة إعدادات الأمان والصلاحيات ومراجعة تكوين الأنظمة.",
        },
        {
          id: "tool-19",
          title: "VirtualBox",
          year: 2007,
          url: "https://www.virtualbox.org/",
          note: "تشغيل أنظمة افتراضية لبناء مختبرات تعليمية معزولة وتجربة أنظمة التشغيل وأدوات الأمن دون التأثير على بيئة العمل.",
        },
        {
          id: "tool-20",
          title: "Hashcat",
          year: 2009,
          url: "https://hashcat.net/hashcat/",
          note: "أداة لتقييم قوة كلمات المرور والتحقق من مقاومة كلمات المرور المجزأة للتخمين في اختبارات أمنية مصرح بها.",
        },
        {
          id: "tool-21",
          title: "Shodan",
          year: 2009,
          url: "https://www.shodan.io/",
          note: "محرك بحث للأجهزة والخدمات المتصلة بالإنترنت، يستخدم في Asset Discovery وExternal Attack Surface Awareness.",
        },
        {
          id: "tool-22",
          title: "Autopsy",
          year: 2009,
          url: "https://www.autopsy.com/",
          note: "أداة Digital Forensics لتحليل صور الأقراص والملفات والأدلة الرقمية ودعم التحقيقات الجنائية.",
        },
        {
          id: "tool-23",
          title: "Lynis",
          year: 2007,
          url: "https://cisofy.com/lynis/",
          note: "مراجعة إعدادات أمان Linux وUnix واكتشاف نقاط الضعف وتحسين System Hardening.",
        },
        {
          id: "tool-24",
          title: "Security Onion",
          year: 2009,
          url: "https://securityonionsolutions.com/",
          note: "منصة مفتوحة المصدر لمراقبة الشبكات واكتشاف التهديدات وتحليل الأحداث والتحقيق في الحوادث الأمنية.",
        },
        {
          id: "tool-25",
          title: "OWASP ZAP",
          year: 2010,
          url: "https://www.zaproxy.org/",
          note: "أداة مفتوحة المصدر لاختبار أمن تطبيقات الويب واكتشاف بعض أنواع الثغرات ومراجعة الإعدادات الأمنية.",
        },
        {
          id: "tool-26",
          title: "Suricata",
          year: 2010,
          url: "https://suricata.io/",
          note: "محرك مفتوح المصدر لاكتشاف ومنع التهديدات الشبكية وتحليل حركة المرور باستخدام قواعد الكشف.",
        },
        {
          id: "tool-27",
          title: "Microsoft Intune",
          year: 2011,
          url: "https://learn.microsoft.com/en-us/mem/intune/",
          note: "إدارة الأجهزة والسياسات الأمنية والتشفير والامتثال وحماية أجهزة المؤسسة.",
        },
        {
          id: "tool-28",
          title: "Splunk Enterprise Security",
          year: 2011,
          url: "https://www.splunk.com/en_us/products/enterprise-security.html",
          note: "منصة Security Analytics لمراقبة الأحداث الأمنية وتحليل السجلات واكتشاف الأنشطة المشبوهة وإدارة التحقيقات.",
        },
        {
          id: "tool-29",
          title: "Cloudflare WAF",
          year: 2012,
          url: "https://www.cloudflare.com/application-services/products/waf/",
          note: "حماية تطبيقات الويب وواجهات API وإدارة قواعد Web Application Firewall.",
        },
        {
          id: "tool-30",
          title: "Ansible",
          year: 2012,
          url: "https://www.ansible.com/",
          note: "أتمتة إعداد الخوادم وتطبيق Security Configurations وHardening Policies بشكل متكرر.",
        },
        {
          id: "tool-31",
          title: "Have I Been Pwned",
          year: 2013,
          url: "https://haveibeenpwned.com/",
          note: "خدمة للتحقق مما إذا كانت عناوين البريد الإلكتروني قد ظهرت في تسريبات بيانات معروفة، وتدعم الوعي بمخاطر الحسابات المكشوفة.",
        },
        {
          id: "tool-32",
          title: "YARA",
          year: 2013,
          url: "https://virustotal.github.io/yara/",
          note: "أداة لإنشاء قواعد تساعد على تصنيف واكتشاف الملفات بناءً على أنماط وخصائص محددة، وتستخدم في Malware Analysis.",
        },
        {
          id: "tool-33",
          title: "CrowdStrike Falcon",
          year: 2013,
          url: "https://www.crowdstrike.com/platform/",
          note: "منصة Endpoint Security وEDR/XDR لمراقبة الأجهزة واكتشاف الأنشطة المشبوهة ودعم الاستجابة للحوادث.",
        },
        {
          id: "tool-34",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "إنشاء وتشغيل الحاويات وفهم عزل التطبيقات وتأمين Container Environments.",
        },
        {
          id: "tool-35",
          title: "Keycloak",
          year: 2014,
          url: "https://www.keycloak.org/",
          note: "إدارة الهوية والمصادقة والتفويض وSingle Sign-On وربط التطبيقات بمزودي الهوية.",
        },
        {
          id: "tool-36",
          title: "Kubernetes",
          year: 2014,
          url: "https://kubernetes.io/",
          note: "إدارة أحمال التشغيل الموزعة وتطبيق RBAC وNetwork Policies وPod Security.",
        },
        {
          id: "tool-37",
          title: "Terraform",
          year: 2014,
          url: "https://developer.hashicorp.com/terraform",
          note: "إنشاء وإدارة البنية التحتية باستخدام Infrastructure as Code مع مراعاة الصلاحيات والسياسات الآمنة.",
        },
        {
          id: "tool-38",
          title: "Microsoft Defender for Cloud",
          year: 2015,
          url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/",
          note: "إدارة الوضع الأمني للموارد السحابية واكتشاف المخاطر والثغرات ومتابعة Security Recommendations. بدأ المنتج باسم Azure Security Center.",
        },
        {
          id: "tool-39",
          title: "Wazuh",
          year: 2015,
          url: "https://wazuh.com/",
          note: "منصة مفتوحة المصدر تجمع وظائف SIEM وXDR لمراقبة الأجهزة وتحليل السجلات واكتشاف التهديدات وإدارة الثغرات.",
        },
        {
          id: "tool-40",
          title: "Snyk",
          year: 2015,
          url: "https://snyk.io/",
          note: "فحص الثغرات في Dependencies وContainer Images وInfrastructure as Code ضمن DevSecOps.",
        },
        {
          id: "tool-41",
          title: "HashiCorp Vault",
          year: 2015,
          url: "https://www.hashicorp.com/products/vault",
          note: "إدارة كلمات المرور والمفاتيح وAPI Tokens والأسرار المستخدمة في الأنظمة والتطبيقات.",
        },
        {
          id: "tool-42",
          title: "SonarQube",
          year: 2007,
          url: "https://www.sonarsource.com/products/sonarqube/",
          note: "تحليل جودة الكود واكتشاف Security Hotspots والمشكلات البرمجية التي قد تؤثر على الأمان.",
        },
        {
          id: "tool-43",
          title: "Microsoft Sentinel",
          year: 2019,
          url: "https://learn.microsoft.com/en-us/azure/sentinel/",
          note: "منصة SIEM وSOAR لجمع السجلات وتحليل الأحداث وبناء قواعد الكشف وأتمتة الاستجابة.",
        },
        {
          id: "tool-44",
          title: "Elastic Security",
          year: 2019,
          url: "https://www.elastic.co/security",
          note: "منصة لاكتشاف التهديدات والتحقيق في الحوادث وتحليل البيانات الأمنية ومتابعة التنبيهات.",
        },
        {
          id: "tool-45",
          title: "Ghidra",
          year: 2019,
          url: "https://ghidra-sre.org/",
          note: "منصة Reverse Engineering لتحليل الملفات التنفيذية وفهم البرمجيات ودراسة سلوك الملفات المشبوهة.",
        },
        {
          id: "tool-46",
          title: "Trivy",
          year: 2019,
          url: "https://trivy.dev/",
          note: "فحص Container Images وDependencies وInfrastructure as Code بحثًا عن الثغرات والإعدادات الخطرة.",
        },
        {
          id: "tool-47",
          title: "Checkov",
          year: 2019,
          url: "https://www.checkov.io/",
          note: "فحص Infrastructure as Code واكتشاف الإعدادات غير الآمنة قبل نشر البنية التحتية.",
        },
        {
          id: "tool-48",
          title: "Cloudflare Zero Trust",
          year: 2020,
          url: "https://www.cloudflare.com/zero-trust/",
          note: "تطبيق Zero Trust Access وحماية الاتصال بالتطبيقات الداخلية ومراقبة الوصول.",
        },
        {
          id: "tool-49",
          title: "Qualys VMDR",
          year: 2020,
          url: "https://www.qualys.com/apps/vulnerability-management-detection-response/",
          note: "إدارة الثغرات والأصول الأمنية وتحديد أولويات الإصلاح ومتابعة المعالجة.",
        },
        {
          id: "tool-50",
          title: "Nuclei",
          year: 2021,
          url: "https://github.com/projectdiscovery/nuclei",
          note: "ماسح قائم على قوالب لفحص الأصول والخدمات واكتشاف مشكلات أمنية معروفة ضمن نطاقات مصرح بها.",
        },
        {
          id: "tool-51",
          title: "Microsoft Defender XDR",
          year: 2024,
          url: "https://learn.microsoft.com/en-us/defender-xdr/",
          note: "منصة حماية واكتشاف واستجابة تربط التنبيهات عبر الأجهزة والهويات والبريد والتطبيقات السحابية. الاسم الحالي يعكس إعادة تسمية وتوسيع منظومة Microsoft Defender.",
        },
        {
          id: "tool-52",
          title: "Microsoft Entra ID",
          year: 2023,
          url: "https://www.microsoft.com/en-us/security/business/identity-access/microsoft-entra-id",
          note: "إدارة الهوية والوصول وMFA وConditional Access وPrivileged Identity Management. الاسم Microsoft Entra ID حل محل Azure Active Directory.",
        },
        {
          id: "tool-53",
          title: "AWS Security Hub",
          year: 2018,
          url: "https://docs.aws.amazon.com/securityhub/",
          note: "تجميع نتائج الأمان وتقييم الوضع الأمني لخدمات AWS ومتابعة المخاطر والامتثال.",
        },
        {
          id: "tool-54",
          title: "AWS GuardDuty",
          year: 2017,
          url: "https://docs.aws.amazon.com/guardduty/",
          note: "اكتشاف التهديدات والأنشطة غير المعتادة في حسابات AWS والشبكات والخدمات.",
        },
        {
          id: "tool-55",
          title: "AWS WAF",
          year: 2015,
          url: "https://docs.aws.amazon.com/waf/",
          note: "حماية تطبيقات الويب وواجهات API من أنماط الهجمات والطلبات الضارة.",
        },
        {
          id: "tool-56",
          title: "Google Security Command Center",
          year: 2017,
          url: "https://cloud.google.com/security-command-center",
          note: "إدارة المخاطر والثغرات والأصول والتهديدات الأمنية داخل Google Cloud.",
        },
        {
          id: "tool-57",
          title: "Google Cloud IAM",
          year: 2010,
          url: "https://cloud.google.com/iam/docs",
          note: "إدارة الهويات والأدوار والصلاحيات وتأمين الوصول إلى موارد Google Cloud.",
        },
        {
          id: "tool-58",
          title: "Palo Alto Networks Next-Generation Firewall",
          year: 2007,
          url: "https://www.paloaltonetworks.com/network-security/next-generation-firewall",
          note: "إدارة سياسات Firewall وNetwork Segmentation وThreat Prevention وحماية حركة الشبكة.",
        },
        {
          id: "tool-59",
          title: "YubiKey",
          year: 2008,
          url: "https://www.yubico.com/products/",
          note: "مفاتيح أمان مادية لدعم MFA وPasswordless Authentication وحماية الحسابات الحساسة.",
        },
        {
          id: "tool-60",
          title: "Sysmon",
          year: 2014,
          url: "https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon",
          note: "أداة من Microsoft Sysinternals لتسجيل أحداث تفصيلية في Windows، وتوفير بيانات تساعد في التحقيقات الأمنية.",
        },
        {
          id: "tool-61",
          title: "Velociraptor",
          year: 2018,
          url: "https://docs.velociraptor.app/",
          note: "منصة مفتوحة المصدر للتحقيقات الرقمية والاستجابة للحوادث وجمع الأدلة من الأجهزة وتحليلها.",
        },
        {
          id: "tool-62",
          title: "Volatility 3",
          year: 2007,
          url: "https://github.com/volatilityfoundation/volatility3",
          note: "إطار عمل لتحليل الذاكرة الرقمية واستخراج معلومات من Memory Dumps أثناء التحقيق في الحوادث.",
        },
        {
          id: "tool-63",
          title: "Sigma",
          year: 2017,
          url: "https://sigmahq.io/",
          note: "صيغة مفتوحة لكتابة قواعد اكتشاف الأنشطة المشبوهة في السجلات الأمنية وتحويلها إلى صيغ متوافقة مع منصات مختلفة.",
        },
        {
          id: "tool-64",
          title: "MITRE ATT&CK Navigator",
          year: 2018,
          url: "https://mitre-attack.github.io/attack-navigator/",
          note: "أداة مرئية لرسم وتحليل تغطية تقنيات الهجوم وربطها بقدرات الكشف والدفاع وتقييم فجوات الحماية.",
        },
        {
          id: "tool-65",
          title: "CyberChef",
          year: 2016,
          url: "https://gchq.github.io/CyberChef/",
          note: "أداة لتحليل البيانات وتحويل النصوص وترميزها وفك ترميزها والتعامل مع صيغ مختلفة أثناء التحقيقات الأمنية.",
        },
        {
          id: "tool-66",
          title: "KeePassXC",
          year: 2016,
          url: "https://keepassxc.org/",
          note: "مدير كلمات مرور مفتوح المصدر يساعد على تخزين بيانات الاعتماد بصورة مشفرة وتنظيمها بأمان.",
        },
        {
          id: "tool-67",
          title: "Bitwarden",
          year: 2016,
          url: "https://bitwarden.com/",
          note: "إدارة كلمات المرور وبيانات الاعتماد ومشاركتها بطريقة آمنة للأفراد والفرق والمؤسسات.",
        },
        {
          id: "tool-68",
          title: "OpenSCAP",
          year: 2008,
          url: "https://www.open-scap.org/",
          note: "تقييم إعدادات الأنظمة ومراجعة Compliance وSecurity Configuration باستخدام معايير قابلة للفحص.",
        },
        {
          id: "tool-69",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "بيئة لتطوير Scripts ومراجعة ملفات Configuration وInfrastructure as Code.",
        },
        {
          id: "tool-70",
          title: "JupyterLab",
          year: 2018,
          url: "https://jupyter.org/",
          note: "تحليل البيانات الأمنية وتجربة Python Notebooks وبناء تقارير وتحليلات تقنية.",
        },
        {
          id: "tool-71",
          title: "Gitleaks",
          year: 2018,
          url: "https://github.com/gitleaks/gitleaks",
          note: "اكتشاف Secrets وCredentials التي قد تتسرب داخل Git Repositories.",
        },
        {
          id: "tool-72",
          title: "Nmap",
          year: 1997,
          url: "https://nmap.org/",
          note: "اكتشاف الأجهزة والخدمات المفتوحة ومراجعة Network Exposure داخل الشبكات المصرح بها.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "المساعدة في فهم Security Concepts وتحليل مخرجات الفحوص وكتابة مسودات Scripts وقواعد الكشف وتلخيص تقارير الثغرات، مع مراجعة النتائج وعدم مشاركة أسرار أو سجلات حساسة.",
        },
        {
          id: "ai-2",
          title: "Microsoft Security Copilot",
          year: 2024,
          url: "https://www.microsoft.com/en-us/security/business/ai-machine-learning/microsoft-security-copilot",
          note: "مساعد متخصص في الأمن السيبراني لدعم التحقيق في الحوادث وتحليل التهديدات وتلخيص التنبيهات والعمل مع بيانات ومنتجات Microsoft Security حسب التراخيص والتكاملات المتاحة.",
        },
        {
          id: "ai-3",
          title: "Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "المساعدة في مراجعة إعدادات الأنظمة وشرح الكود وملفات Infrastructure as Code وتحليل تقارير الأمن وصياغة إجراءات المعالجة، مع التحقق من المخرجات.",
        },
        {
          id: "ai-4",
          title: "Google Gemini",
          year: 2023,
          url: "https://gemini.google.com/",
          note: "دعم البحث التقني وشرح المفاهيم الأمنية وتحليل المستندات وكتابة مسودات Scripts وتوثيق الإجراءات، مع مراجعة أي توصيات أمنية قبل تطبيقها.",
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
        title: "Enterprise Security Architecture Design",
        note: "صمم Security Architecture لمؤسسة لديها مستخدمون وخوادم وتطبيقات داخلية وخدمات سحابية. حدد Security Zones وTrust Boundaries وSecurity Controls ونقاط المراقبة، واشرح كيف ستقلل المخاطر دون تعطيل العمليات.",
      },
      {
        id: "practice-2",
        title: "Infrastructure Security Assessment",
        note: "راجع البنية التحتية الافتراضية لمؤسسة تشمل Servers وNetwork Devices وEndpoints. أنشئ Asset Inventory، وحدد الأنظمة الحساسة والإعدادات الضعيفة والأصول المكشوفة، ثم جهز تقريرًا بأولويات المعالجة.",
      },
      {
        id: "practice-3",
        title: "Network Segmentation Design",
        note: "صمم شبكة مقسمة إلى VLANs ومناطق منفصلة للموظفين والخوادم وقواعد البيانات والإدارة والأنظمة الحساسة. حدد الاتصالات المسموح بها بين المناطق وطبق Least Privilege على مستوى Network Access.",
      },
      {
        id: "practice-4",
        title: "Firewall Policy Design",
        note: "أنشئ مجموعة Firewall Rules بناءً على متطلبات العمل. حدد Source وDestination وPorts وProtocols، وراجع القواعد الواسعة أو المكررة، واختبر أن الخدمات المطلوبة تعمل دون فتح اتصالات غير ضرورية.",
      },
      {
        id: "practice-5",
        title: "Secure Remote Access Architecture",
        note: "صمم آلية آمنة للوصول عن بُعد إلى أنظمة المؤسسة باستخدام VPN أو Zero Trust Network Access. حدد شروط المصادقة وMFA وصلاحيات المستخدمين ومراقبة الجلسات وإمكانية إلغاء الوصول.",
      },
      {
        id: "practice-6",
        title: "Zero Trust Architecture Implementation Plan",
        note: "ضع خطة لتطبيق Zero Trust تبدأ بحصر الهويات والأجهزة والموارد، ثم بناء سياسات التحقق المستمر والوصول المشروط وتقسيم الشبكة ومراقبة الاتصالات.",
      },
      {
        id: "practice-7",
        title: "Active Directory Security Hardening",
        note: "أنشئ مختبر Active Directory وراجع Domain Users وGroups وPrivileged Accounts وGroup Policies. طبق Least Privilege وAccount Separation وMFA حيثما أمكن، ووثق إعدادات الحماية.",
      },
      {
        id: "practice-8",
        title: "Windows Server Hardening",
        note: "جهز Windows Server داخل مختبر معزول، وطبق Security Baseline، وأوقف الخدمات غير الضرورية، واضبط Firewall وAudit Policies وRemote Access وPatch Management.",
      },
      {
        id: "practice-9",
        title: "Linux Server Hardening",
        note: "أمّن Linux Server من خلال إدارة المستخدمين والمجموعات والصلاحيات وSSH وFirewall وSELinux أو AppArmor والتحديثات الأمنية، ثم اختبر أن الإعدادات لم تعطل الخدمات.",
      },
      {
        id: "practice-10",
        title: "Secure Configuration Baseline",
        note: "أنشئ Security Baseline لأنظمة Windows وLinux وفق CIS Benchmarks المناسبة. قارن الإعدادات الحالية بالمطلوب، وسجل الانحرافات وخطة التصحيح والاستثناءات المعتمدة.",
      },
      {
        id: "practice-11",
        title: "Identity and Access Management Design",
        note: "صمم IAM Model يحدد الأدوار والصلاحيات ودورة حياة الحسابات وعمليات Joiner-Mover-Leaver. طبق Role-Based Access Control وLeast Privilege ومراجعات الوصول الدورية.",
      },
      {
        id: "practice-12",
        title: "Privileged Access Management Plan",
        note: "حدد الحسابات ذات الصلاحيات المرتفعة، وصمم آلية لإدارة Administrator Access باستخدام حسابات منفصلة وMFA وJust-in-Time Access وتسجيل الجلسات ومراجعة الصلاحيات.",
      },
      {
        id: "practice-13",
        title: "Multi-Factor Authentication Deployment",
        note: "خطط لنشر MFA على حسابات الموظفين والمسؤولين والخدمات الحساسة. حدد Authentication Methods وسياسات الاستثناء والطوارئ، واختبر سيناريوهات فقدان وسيلة المصادقة.",
      },
      {
        id: "practice-14",
        title: "Public Key Infrastructure Design",
        note: "صمم PKI بسيطًا لإدارة الشهادات الرقمية داخل المؤسسة. حدد Certificate Authority وCertificate Templates وCertificate Lifecycle وRenewal وRevocation وآلية حماية المفاتيح الخاصة.",
      },
      {
        id: "practice-15",
        title: "TLS and Encryption Implementation",
        note: "راجع إعدادات TLS للخدمات الداخلية والخارجية، وتحقق من صلاحية الشهادات والبروتوكولات ومجموعات التشفير. صمم سياسة لتشفير البيانات أثناء النقل والتخزين.",
      },
      {
        id: "practice-16",
        title: "Vulnerability Management Program",
        note: "أنشئ دورة لإدارة الثغرات تشمل Asset Discovery وScanning وRisk Prioritization وRemediation وValidation. استخدم CVE وCVSS وسياق الأصول لتحديد أولويات الإصلاح.",
      },
      {
        id: "practice-17",
        title: "Security Patch Management",
        note: "صمم Patch Management Process للخوادم وأجهزة المستخدمين. حدد مستويات الخطورة ومواعيد التحديث وبيئات الاختبار وRollback Procedures وآلية التحقق بعد التثبيت.",
      },
      {
        id: "practice-18",
        title: "Endpoint Security Architecture",
        note: "صمم خطة حماية لأجهزة المؤسسة باستخدام EDR وEndpoint Firewall وDisk Encryption وApplication Control وDevice Compliance. حدد سياسات الأجهزة ومراقبة حالة الحماية.",
      },
      {
        id: "practice-19",
        title: "Cloud Security Architecture on AWS",
        note: "صمم بيئة AWS آمنة تشمل IAM Roles وVPC Segmentation وSecurity Groups وEncryption وCloudTrail وGuardDuty. وثق حدود الثقة وتدفق البيانات والصلاحيات.",
      },
      {
        id: "practice-20",
        title: "Azure Cloud Security Implementation",
        note: "أنشئ تصورًا أمنيًا لبيئة Azure يشمل Microsoft Entra ID وRBAC وNetwork Security Groups وKey Vault وDefender for Cloud وLogging.",
      },
      {
        id: "practice-21",
        title: "Cloud Security Posture Assessment",
        note: "نفذ تقييمًا أمنيًا لبيئة سحابية تجريبية. راجع Public Exposure وIAM Permissions وStorage Configurations وEncryption وLogging وNetwork Access، ثم جهز Remediation Plan.",
      },
      {
        id: "practice-22",
        title: "Secure Storage and Database Configuration",
        note: "صمم إعدادات آمنة لقواعد البيانات ومخازن الملفات. حدد صلاحيات الوصول والتشفير والنسخ الاحتياطي وعزل الشبكة وإدارة الأسرار ومراقبة عمليات الوصول.",
      },
      {
        id: "practice-23",
        title: "Web Application Security Architecture",
        note: "راجع تصميم تطبيق ويب من منظور Security Engineer. حدد Trust Boundaries وAuthentication وAuthorization وSession Management وTLS وWAF وLogging ومتطلبات حماية البيانات.",
      },
      {
        id: "practice-24",
        title: "API Security Design",
        note: "صمم ضوابط حماية لواجهات API تشمل OAuth 2.0 أو آلية مصادقة مناسبة وAuthorization وRate Limiting وInput Validation وSecret Management وAPI Logging.",
      },
      {
        id: "practice-25",
        title: "DevSecOps Pipeline Integration",
        note: "صمم CI/CD Pipeline يتضمن SAST وSCA وSecret Scanning وContainer Image Scanning وIaC Scanning. حدد سياسات منع النشر عند وجود مخاطر حرجة.",
      },
      {
        id: "practice-26",
        title: "Container Security Assessment",
        note: "افحص Docker Images وراجع Base Images وDependencies وRoot Privileges وExposed Ports وSecrets. ضع سياسات لتقليل Image Size وتقليل Attack Surface.",
      },
      {
        id: "practice-27",
        title: "Kubernetes Security Configuration",
        note: "صمم Kubernetes Security Controls تشمل RBAC وNetwork Policies وPod Security وSecrets Management وImage Policies وAudit Logging، واختبرها في Cluster تجريبي.",
      },
      {
        id: "practice-28",
        title: "Infrastructure as Code Security Review",
        note: "راجع Terraform أو Ansible Configurations بحثًا عن صلاحيات زائدة وموارد مكشوفة وأسرار مكتوبة داخل الملفات وإعدادات تشفير ناقصة. أضف فحوصًا آلية قبل النشر.",
      },
      {
        id: "practice-29",
        title: "Security Monitoring Architecture",
        note: "صمم Architecture لجمع Security Logs من الخوادم والشبكات والسحابة وأنظمة الهوية. حدد Log Sources وRetention وAlerting وSIEM Integration ومتطلبات حماية السجلات.",
      },
      {
        id: "practice-30",
        title: "Backup and Disaster Recovery Security",
        note: "صمم استراتيجية نسخ احتياطي آمنة تشمل Encryption وAccess Restrictions وImmutable Backups وOffline Copies واختبارات الاستعادة وتحديد RPO وRTO.",
      },
      {
        id: "practice-31",
        title: "Security Controls Validation",
        note: "اختبر فعالية الضوابط الأمنية بعد تنفيذها، مثل Firewall Rules وMFA وEndpoint Protection وEncryption وLogging. سجل نتائج الاختبار والأدلة والثغرات المتبقية.",
      },
      {
        id: "practice-32",
        title: "End-to-End Security Engineering Project",
        note: "نفذ مشروعًا متكاملًا لتأمين مؤسسة افتراضية: ابدأ بتقييم الأصول والمخاطر، ثم صمم Security Architecture، وطبق Network Segmentation وIAM وSystem Hardening وCloud Security وMonitoring، وأنهِ المشروع بتوثيق التصميم ونتائج الاختبارات وخطة التشغيل.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Firewall Blocks Legitimate Business Traffic",
        note: "توقف تطبيق عن الاتصال بخدمة داخلية بعد تحديث Firewall Policy. راجع Source وDestination وPorts وLogs وNetwork Routes، وحدد القاعدة المسؤولة. عدّل السياسة بأقل صلاحية ممكنة واختبر الاتصال قبل اعتماد التغيير.",
      },
      {
        id: "troubleshooting-2",
        title: "Unexpected Network Exposure",
        note: "اكتشفت أن خادمًا داخليًا أصبح متاحًا من شبكة غير موثوقة. تحقق من Public IP وFirewall Rules وSecurity Groups وNAT وRouting، ثم أزل التعرض غير الضروري وراجع سبب حدوثه.",
      },
      {
        id: "troubleshooting-3",
        title: "Network Segmentation Breaks Application Communication",
        note: "توقف الاتصال بين Application Server وDatabase Server بعد تطبيق Network Segmentation. راجع تدفق البيانات والاعتماديات والمنافذ المطلوبة، ثم أنشئ قواعد اتصال محددة بدلًا من السماح العام بين الشبكات.",
      },
      {
        id: "troubleshooting-4",
        title: "VPN Authentication Failure",
        note: "الموظفون لا يستطيعون الاتصال بشبكة المؤسسة عبر VPN. راجع Authentication Logs وMFA وCertificates وIdentity Provider وVPN Configuration، وحدد ما إذا كانت المشكلة في الهوية أو الشبكة أو الشهادات.",
      },
      {
        id: "troubleshooting-5",
        title: "Zero Trust Policy Blocks Authorized Users",
        note: "مستخدمون مصرح لهم فقدوا الوصول إلى تطبيق داخلي بعد تطبيق Zero Trust. راجع Device Compliance وIdentity Signals وConditional Access وPolicy Evaluation، ثم صحح شروط الوصول دون تعطيل الضوابط الأمنية.",
      },
      {
        id: "troubleshooting-6",
        title: "Excessive Administrative Privileges",
        note: "اكتشفت أن عددًا كبيرًا من الموظفين يمتلكون Administrator Access. راجع Group Memberships وRole Assignments وAccess Reviews، ثم قلل الصلاحيات وطبق Least Privilege مع خطة لاختبار تأثير التغيير.",
      },
      {
        id: "troubleshooting-7",
        title: "Multi-Factor Authentication Lockout",
        note: "مستخدمون فقدوا الوصول إلى حساباتهم بعد تفعيل MFA. راجع Authentication Methods وConditional Access وRecovery Procedures، ثم نفذ استعادة آمنة للهوية مع الحفاظ على حماية الحسابات.",
      },
      {
        id: "troubleshooting-8",
        title: "Service Account Permission Failure",
        note: "توقفت خدمة آلية بعد تعديل صلاحيات Service Account. راجع Dependencies وAssigned Roles وSecret Rotation وAudit Logs، وحدد الصلاحيات الدقيقة المطلوبة بدلًا من إعادة منح صلاحيات واسعة.",
      },
      {
        id: "troubleshooting-9",
        title: "Expired TLS Certificate",
        note: "أصبحت خدمة داخلية أو خارجية غير متاحة بسبب انتهاء شهادة TLS. تحقق من Certificate Chain وExpiration وRenewal Process وBindings، ثم جدد الشهادة واختبر الاتصال والتجديد الآلي.",
      },
      {
        id: "troubleshooting-10",
        title: "TLS Handshake Failure",
        note: "تفشل الاتصالات الآمنة بين تطبيقين بعد تغيير إعدادات TLS. راجع Supported Protocols وCipher Suites وCertificate Trust وHostname Validation، وحدد سبب عدم التوافق مع الحفاظ على معايير التشفير الآمنة.",
      },
      {
        id: "troubleshooting-11",
        title: "Windows Server Hardening Breaks a Critical Service",
        note: "توقفت خدمة بعد تطبيق Security Baseline على Windows Server. قارن الإعدادات قبل وبعد التغيير، وراجع Service Permissions وGroup Policies وEvent Logs، ثم عدل الاستثناء المحدد مع توثيق المبرر والمخاطر.",
      },
      {
        id: "troubleshooting-12",
        title: "Linux SSH Access Is Lost After Hardening",
        note: "فقد فريق الإدارة الوصول إلى Linux Server بعد تغيير SSH Configuration. تحقق من sshd_config وFirewall وAuthentication Methods وSELinux وLogs، واستخدم Console Access لاستعادة الوصول بطريقة آمنة.",
      },
      {
        id: "troubleshooting-13",
        title: "Security Patch Causes Application Failure",
        note: "تسبب تحديث أمني في تعطل تطبيق إنتاجي. راجع Patch Dependencies وApplication Logs وCompatibility، وطبق Rollback أو Mitigation معتمدًا عند الضرورة، ثم اختبر التحديث في بيئة مماثلة قبل إعادة نشره.",
      },
      {
        id: "troubleshooting-14",
        title: "Vulnerability Scanner Reports False Positives",
        note: "تظهر نتائج فحص لا تنطبق على النظام أو نسخته الحالية. تحقق من Asset Identification وPlugin Evidence وSoftware Version وScan Configuration، ثم وثق الاستنتاج واطلب استثناءً مبررًا عند ثبوت الخطأ.",
      },
      {
        id: "troubleshooting-15",
        title: "Critical Vulnerability Cannot Be Patched Immediately",
        note: "ظهرت ثغرة حرجة في نظام لا يمكن إيقافه حاليًا. قيّم قابلية الاستغلال والتعرض وأهمية الأصل، ثم طبق Compensating Controls مثل Network Restrictions وWAF Rules وMonitoring لحين توفر الإصلاح.",
      },
      {
        id: "troubleshooting-16",
        title: "Endpoint Protection Agent Stops Reporting",
        note: "توقفت أجهزة عن إرسال بياناتها إلى منصة EDR. راجع Agent Health وNetwork Connectivity وProxy وService Status وCertificates، ثم أعد الاتصال واختبر وصول Telemetry.",
      },
      {
        id: "troubleshooting-17",
        title: "EDR Blocks a Legitimate Business Application",
        note: "منعت منصة Endpoint Protection تطبيقًا داخليًا من العمل. افحص Detection Details وFile Reputation وProcess Behavior وPolicy Scope، ثم تحقق من سلامة التطبيق قبل إنشاء استثناء ضيق ومراقب.",
      },
      {
        id: "troubleshooting-18",
        title: "Cloud Storage Becomes Publicly Accessible",
        note: "اكتشفت أن Storage Bucket يحتوي على بيانات متاحة للعامة دون قصد. أوقف الوصول العام، وراجع IAM Policies وBucket Policies وAccess Logs، وحدد البيانات المتأثرة وسبب التغيير.",
      },
      {
        id: "troubleshooting-19",
        title: "Cloud IAM Permissions Are Overly Broad",
        note: "حساب خدمة سحابية يمتلك صلاحيات واسعة تتجاوز احتياجاته. حلل API Actions والموارد المستخدمة وسجلات الوصول، ثم أعد تصميم IAM Policy وفق Least Privilege واختبر وظائف الخدمة.",
      },
      {
        id: "troubleshooting-20",
        title: "Cloud Security Findings Keep Reappearing",
        note: "تعود المخالفات الأمنية بعد إصلاحها في البيئة السحابية. راجع Infrastructure as Code وDeployment Pipelines وConfiguration Drift، ثم عالج مصدر الإعداد غير الآمن بدلًا من إصلاح المورد يدويًا فقط.",
      },
      {
        id: "troubleshooting-21",
        title: "Cloud Security Monitoring Is Incomplete",
        note: "بعض الموارد السحابية لا تظهر في Security Monitoring Platform. تحقق من Log Sources وCloud Integrations وPermissions وRegion Coverage وRetention، ثم اختبر وصول الأحداث من كل مصدر.",
      },
      {
        id: "troubleshooting-22",
        title: "Database Access Control Misconfiguration",
        note: "تمكن مستخدم من الوصول إلى بيانات خارج نطاق عمله. راجع Database Roles وSchemas وGrants وApplication Service Accounts، ثم صحح الصلاحيات واختبر الفصل بين المستخدمين والبيانات.",
      },
      {
        id: "troubleshooting-23",
        title: "Secrets Exposed in Source Code",
        note: "اكتشفت API Keys أو Credentials داخل Git Repository. ألغِ الأسرار المكشوفة ودوّرها، وراجع سجلات استخدامها، ثم انقلها إلى Secret Manager وأضف Secret Scanning إلى CI/CD.",
      },
      {
        id: "troubleshooting-24",
        title: "Container Image Contains Critical Vulnerabilities",
        note: "أظهر فحص Container Image وجود ثغرات في Base Image أو Dependencies. حدد الحزم المتأثرة، وحدثها أو استبدل الصورة، ثم أعد الفحص وراجع سياسات منع نشر الصور عالية الخطورة.",
      },
      {
        id: "troubleshooting-25",
        title: "Kubernetes Workload Runs with Excessive Privileges",
        note: "تعمل بعض Pods بصلاحيات مرتفعة دون حاجة. راجع Security Context وRBAC وService Accounts وPod Security Settings، ثم قلل الصلاحيات واختبر أن التطبيق لا يزال يعمل.",
      },
      {
        id: "troubleshooting-26",
        title: "DevSecOps Pipeline Blocks All Deployments",
        note: "أصبحت عمليات النشر تفشل بعد إضافة Security Scanning. راجع Scanner Configuration وSeverity Thresholds وFalse Positives وPolicy Exceptions، ثم افصل بين Findings التي تتطلب إيقاف النشر والتنبيهات التي تحتاج متابعة.",
      },
      {
        id: "troubleshooting-27",
        title: "WAF Blocks Legitimate Application Requests",
        note: "تتسبب قواعد WAF في منع طلبات صحيحة من المستخدمين. راجع Request Samples وRule IDs وApplication Behavior، واستخدم Narrow Exclusions عند الحاجة بعد التأكد من عدم فتح ثغرة جديدة.",
      },
      {
        id: "troubleshooting-28",
        title: "Backup Exists but Recovery Fails",
        note: "اكتشفت المؤسسة أن النسخ الاحتياطية موجودة لكن عملية الاستعادة لا تعمل. راجع Backup Integrity وEncryption Keys وAccess Permissions وRecovery Procedures، ثم نفذ Restore Test وحدد أسباب فشل الاستعادة.",
      },
      {
        id: "troubleshooting-29",
        title: "Security Control Conflicts with Business Operations",
        note: "تسبب ضابط أمني في تعطيل عملية تشغيلية أساسية. حدد المتطلب التجاري والتهديد الذي يعالجه الضابط، ثم قارن بدائل التحكم وقيّم المخاطر ونفذ حلًا متوازنًا بموافقة أصحاب الصلاحية.",
      },
      {
        id: "troubleshooting-30",
        title: "Security Configuration Drift Across Environments",
        note: "أصبحت إعدادات الحماية مختلفة بين Development وTesting وProduction. قارن Configurations وInfrastructure as Code وChange History، ثم أنشئ Baseline موحدًا وآلية مستمرة لاكتشاف الانحرافات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم في حياة Security Engineer
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "Review Security Engineering Tasks",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يبدأ يومه بمراجعة المهام المفتوحة في Security Backlog، ومراجعة طلبات تغيير إعدادات الأنظمة والشبكات، وتحديد المهام ذات الأولوية بالتنسيق مع Senior Security Engineer.",
        },
        {
          id: "junior-day-2",
          title: "Review Infrastructure Security Status",
          url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction",
          note: "يراجع حالة الخوادم والأجهزة والخدمات السحابية من خلال Security Dashboards، ويتحقق من ظهور الأصول المهمة وعدم وجود إعدادات مخالفة للسياسات المعتمدة.",
        },
        {
          id: "junior-day-3",
          title: "Perform Security Configuration Checks",
          url: "https://www.cisecurity.org/cis-benchmarks",
          note: "يفحص إعدادات Windows وLinux وNetwork Devices وفق Security Baselines، ويسجل الإعدادات غير الآمنة ويرفع النتائج للمراجعة قبل تنفيذ التغييرات.",
        },
        {
          id: "junior-day-4",
          title: "Review Firewall Rules",
          url: "https://learn.microsoft.com/en-us/azure/firewall/secure-firewall",
          note: "يراجع Firewall Change Requests، ويتأكد من وجود مبرر تجاري لكل اتصال مطلوب، ويحلل Source وDestination وPorts، ثم يجهز القواعد المقترحة لموافقة المسؤول.",
        },
        {
          id: "junior-day-5",
          title: "Support Vulnerability Management",
          url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
          note: "يتابع نتائج Vulnerability Scans، ويطابق الثغرات مع الأصول والإصدارات المتأثرة، ويجمع المعلومات اللازمة لتحديد أولويات المعالجة.",
        },
        {
          id: "junior-day-6",
          title: "Assist with Security Patch Testing",
          url: "https://learn.microsoft.com/en-us/windows/deployment/update/waas-manage-updates-wufb",
          note: "يختبر التحديثات الأمنية في بيئة غير إنتاجية، ويراجع تأثيرها على الخدمات والتطبيقات، ويوثق نتائج الاختبار قبل اقتراح نشرها على Production.",
        },
        {
          id: "junior-day-7",
          title: "Review Identity and Access Permissions",
          url: "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/custom-overview",
          note: "يفحص طلبات إضافة المستخدمين أو تعديل الصلاحيات، ويتحقق من توافقها مع Roles وAccess Policies، ويساعد في مراجعة الحسابات ذات الامتيازات المرتفعة.",
        },
        {
          id: "junior-day-8",
          title: "Support Endpoint Security Operations",
          url: "https://learn.microsoft.com/en-us/defender-endpoint/",
          note: "يتابع حالة EDR وEndpoint Protection Agents، ويراجع الأجهزة التي لا ترسل Telemetry، ويساعد في تشخيص مشاكل الاتصال والسياسات بالتنسيق مع IT.",
        },
        {
          id: "junior-day-9",
          title: "Review Cloud Security Findings",
          url: "https://cloud.google.com/security/command-center/docs/concepts-security-findings",
          note: "يراجع Security Findings من AWS أو Azure أو Google Cloud، ويتحقق من إعدادات IAM وStorage وNetwork Exposure وEncryption، ثم يوثق المخالفات.",
        },
        {
          id: "junior-day-10",
          title: "Assist with Secure Server Configuration",
          url: "https://www.cisecurity.org/cis-benchmarks",
          note: "ينفذ تغييرات Hardening معتمدة على الخوادم، مثل إيقاف الخدمات غير الضرورية وتحديث الإعدادات وضبط الصلاحيات، ثم يتأكد من استمرار الخدمات.",
        },
        {
          id: "junior-day-11",
          title: "Review Security Logs and Monitoring",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources",
          note: "يتحقق من وصول سجلات الأنظمة والأجهزة إلى منصة المراقبة، ويراجع Log Sources وRetention وCollection Errors، ويصعّد أي فجوات في التغطية.",
        },
        {
          id: "junior-day-12",
          title: "Support Security Testing",
          url: "https://csrc.nist.gov/pubs/sp/800/115/final",
          note: "يساعد في اختبارات التحقق من Firewall Rules وMFA وTLS وAccess Controls داخل بيئات مصرح بها، ويوثق النتائج والأدلة الفنية.",
        },
        {
          id: "junior-day-13",
          title: "Update Security Documentation",
          url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
          note: "يحدث Network Diagrams وSecurity Configuration Records وAsset Inventories وChange Logs، ويضمن أن المستندات تعكس الإعدادات الفعلية للبيئة.",
        },
        {
          id: "junior-day-14",
          title: "Prepare Security Engineering Report",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يجمع ما تم إنجازه من إعدادات وفحوص ومعالجات، ويوثق المخاطر المتبقية والمشكلات المفتوحة، ويقدم تقريرًا مختصرًا إلى Senior Security Engineer.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "Review Enterprise Security Architecture",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يبدأ بمراجعة الوضع الأمني العام للبنية التحتية، ويقيم التغييرات الجديدة في التطبيقات والشبكات والسحابة، ويتأكد من توافقها مع Security Architecture وBusiness Requirements.",
        },
        {
          id: "senior-day-2",
          title: "Lead Security Architecture Decisions",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يقود اجتماعات تصميم الحلول الجديدة، ويحدد Trust Boundaries وSecurity Zones وIdentity Controls وEncryption Requirements، ويوازن بين مستوى الحماية والأداء والتكلفة.",
        },
        {
          id: "senior-day-3",
          title: "Review Critical Security Risks",
          url: "https://www.nist.gov/cyberframework",
          note: "يراجع المخاطر عالية التأثير والثغرات الحرجة والأصول المكشوفة، ويحدد الأولويات بالتعاون مع Infrastructure وCloud وApplication Teams، ويتابع قرارات المعالجة.",
        },
        {
          id: "senior-day-4",
          title: "Approve Security Architecture Changes",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يراجع التغييرات المعمارية المقترحة، ويتحقق من آثارها على Network Segmentation وIdentity وData Protection وMonitoring، ويعتمد التوصيات ضمن صلاحياته.",
        },
        {
          id: "senior-day-5",
          title: "Lead Network Security Improvements",
          url: "https://www.nist.gov/publications/zero-trust-architecture",
          note: "يراجع تصميم الشبكة وسياسات Firewall وRemote Access وZero Trust، ويحدد فرص تقليل Attack Surface وتحسين العزل ومراقبة الاتصالات.",
        },
        {
          id: "senior-day-6",
          title: "Oversee Identity and Privileged Access",
          url: "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure",
          note: "يراجع تصميم IAM وPAM وMFA وConditional Access، ويتأكد من أن الصلاحيات تتناسب مع المسؤوليات وأن الحسابات الحساسة تخضع لرقابة مناسبة.",
        },
        {
          id: "senior-day-7",
          title: "Review Cloud Security Architecture",
          url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/",
          note: "يقيم تصميم البيئات السحابية وCloud Landing Zones وIAM وNetwork Controls وEncryption وLogging، ويتابع معالجة المخاطر المرتبطة بالخدمات والموارد.",
        },
        {
          id: "senior-day-8",
          title: "Lead Vulnerability Remediation Planning",
          url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
          note: "يراجع الثغرات ذات الأولوية، ويوازن بين خطورة الثغرة وقابلية استغلالها وأهمية الأصل، ويحدد مواعيد المعالجة والضوابط التعويضية ومخاطر التأجيل.",
        },
        {
          id: "senior-day-9",
          title: "Review Security Engineering Standards",
          url: "https://www.cisecurity.org/cis-benchmarks",
          note: "يحدث Security Baselines وHardening Standards وConfiguration Templates، ويتأكد من توافقها مع NIST وCIS والمعايير التي تعتمدها المؤسسة.",
        },
        {
          id: "senior-day-10",
          title: "Oversee DevSecOps Integration",
          url: "https://owasp.org/www-project-devsecops-guideline/",
          note: "يراجع دمج SAST وSCA وContainer Scanning وIaC Scanning داخل CI/CD، ويحدد سياسات Security Gates والاستثناءات وآلية التعامل مع النتائج.",
        },
        {
          id: "senior-day-11",
          title: "Coordinate Security Incident Engineering Support",
          url: "https://www.cisa.gov/resources-tools/resources/incident-response",
          note: "يتعاون مع SOC وIncident Response عند وجود حادث يحتاج إلى تغييرات في البنية التحتية، مثل عزل نظام أو إلغاء صلاحيات أو تحديث Firewall Rules، ويتأكد من تنفيذها بشكل آمن.",
        },
        {
          id: "senior-day-12",
          title: "Review Security Monitoring Coverage",
          url: "https://learn.microsoft.com/en-us/azure/sentinel/overview",
          note: "يقيم تغطية السجلات والتنبيهات للأصول الحرجة، ويتأكد من تكامل SIEM وEDR وCloud Monitoring، ويحدد الأنظمة التي تحتاج إلى تحسين في الرؤية الأمنية.",
        },
        {
          id: "senior-day-13",
          title: "Lead Security Design Reviews with Engineering Teams",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يجتمع مع Developers وDevOps وInfrastructure Architects لمراجعة التصاميم الجديدة، ويحدد متطلبات الحماية قبل الإطلاق بدلًا من اكتشاف المشكلات بعد النشر.",
        },
        {
          id: "senior-day-14",
          title: "Manage Security Exceptions and Risk Acceptance",
          url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
          note: "يراجع طلبات الاستثناء من Security Policies، ويقيم المخاطر والضوابط البديلة ومدة الاستثناء، ويرفع قرارات قبول المخاطر إلى أصحاب الصلاحية.",
        },
        {
          id: "senior-day-15",
          title: "Review Business Continuity and Recovery Security",
          url: "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final",
          note: "يتابع تصميم النسخ الاحتياطية واستعادة الأنظمة وDisaster Recovery، ويتأكد من حماية النسخ ومفاتيح التشفير وصلاحيات الاستعادة ونتائج الاختبارات.",
        },
        {
          id: "senior-day-16",
          title: "Mentor Security Engineering Team",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يراجع التصاميم والتغييرات التي ينفذها Junior Engineers، ويشرح أسباب القرارات الأمنية، ويوجه الفريق في تحليل المشكلات واختيار الضوابط المناسبة.",
        },
        {
          id: "senior-day-17",
          title: "Present Security Posture to Management",
          url: "https://www.nist.gov/cyberframework",
          note: "يعرض مستوى الحماية والمخاطر الحرجة وحالة المعالجة والتحديات الهندسية على الإدارة، ويربط التوصيات بالتأثير على الأعمال والموارد المطلوبة.",
        },
        {
          id: "senior-day-18",
          title: "Drive Security Engineering Roadmap",
          url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
          note: "يحدد أولويات التحسين للفترة القادمة، مثل Zero Trust وCloud Security وAutomation وInfrastructure Hardening وIdentity Protection، ويحولها إلى مبادرات بمالكين ومواعيد ومؤشرات قياس.",
        },
      ],

      aiAssisted: {
        research: {
          title: "AI-Assisted Security Engineering Research",
          description:
            "استخدام AI للبحث الهندسي، فهم المعايير، مقارنة الحلول الأمنية، وتحويل المتطلبات إلى Security Design Decisions قابلة للتنفيذ.",
          days: [
            {
              id: "security-engineer-research-nist",
              title: "Security Architecture Research",
              url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
              note: "استخدمي AI لفهم مبادئ Systems Security Engineering، وتحويل متطلبات المشروع إلى Security Requirements، مثل Authentication وAuthorization وEncryption وLogging وTrust Boundaries. المطلوب في النهاية Security Requirements Document.",
            },
            {
              id: "security-engineer-research-zero-trust",
              title: "Zero Trust Architecture Research",
              url: "https://csrc.nist.gov/pubs/sp/800/207/final",
              note: "اطلبي من AI تحليل بيئة المؤسسة من منظور Zero Trust، وتحديد احتياجات Identity Verification وDevice Trust وLeast Privilege وNetwork Segmentation. قارني التصميم الحالي بالتصميم المستهدف، وجهزي Gap Assessment.",
            },
            {
              id: "security-engineer-research-cis",
              title: "Security Hardening Standards Research",
              url: "https://www.cisecurity.org/cis-benchmarks",
              note: "استخدمي AI لفهم CIS Benchmarks الخاصة بـ Windows وLinux وCloud وNetwork Devices، وتصنيف الإعدادات إلى Required وRecommended، وتجهيز Baseline مناسب لبيئة العمل. لا تطبقي الإعدادات تلقائيًا دون اختبار.",
            },
            {
              id: "security-engineer-research-cloud",
              title: "Cloud Security Architecture Research",
              url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/",
              note: "ابحثي بمساعدة AI عن أفضل تصميم لتأمين Cloud Landing Zones، وIAM وNetwork Isolation وKey Management وLogging وStorage. قارني بين متطلبات AWS وAzure وGoogle Cloud حسب المنصة المستخدمة.",
            },
            {
              id: "security-engineer-research-iam",
              title: "IAM and Privileged Access Research",
              url: "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/overview",
              note: "استخدمي AI لمراجعة نماذج RBAC وABAC وPAM وMFA وConditional Access، وتحديد مخاطر Excessive Permissions وPrivilege Escalation. جهزي Access Control Design يوضح الأدوار والصلاحيات والموافقات.",
            },
            {
              id: "security-engineer-research-devsecops",
              title: "DevSecOps Security Practices Research",
              url: "https://owasp.org/www-project-devsecops-guideline/",
              note: "اطلبي من AI تصميم Security Controls داخل SDLC وCI/CD، وتحديد أماكن SAST وSCA وSecrets Scanning وContainer Scanning وIaC Scanning. الناتج Pipeline Security Requirements وSecurity Gates Proposal.",
            },
            {
              id: "security-engineer-research-threat-model",
              title: "Threat Modeling Research",
              url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool",
              note: "استخدمي AI لفهم Architecture Diagram وتحديد Assets وEntry Points وTrust Boundaries والتهديدات المحتملة. استعيني بمنهجية STRIDE لإعداد Threat Model، ثم تحققي من كل تهديد مع فريق التطوير.",
            },
            {
              id: "security-engineer-research-owasp",
              title: "Application Security Standards Research",
              url: "https://owasp.org/www-project-application-security-verification-standard/",
              note: "استخدمي AI لمراجعة متطلبات Application Security، مثل Authentication وSession Management وInput Validation وCryptography وAPI Security، وتحويلها إلى Security Design Checklist للفريق.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Security Engineering Analysis",
          description:
            "تحليل الإعدادات والثغرات والصلاحيات والتصميمات والـ Security Findings، بهدف الوصول إلى قرارات هندسية مدعومة بالأدلة.",
          days: [
            {
              id: "security-engineer-analysis-configuration",
              title: "Analyze Security Configuration Baselines",
              url: "https://www.cisecurity.org/cis-benchmarks",
              note: "ارفعي نتائج Configuration Assessment بعد إزالة البيانات الحساسة، واستخدمي AI لمقارنة الإعدادات بالـ Security Baseline، وتصنيف Non-Compliant Settings حسب التأثير وإمكانية المعالجة. الناتج Configuration Gap Report.",
            },
            {
              id: "security-engineer-analysis-firewall",
              title: "Analyze Firewall Rule Changes",
              url: "https://learn.microsoft.com/en-us/azure/firewall/rule-processing",
              note: "استخدمي AI لمراجعة Firewall Rules المقترحة، واكتشاف القواعد الواسعة أو المتكررة أو المتعارضة، وتحليل Source وDestination وPorts وProtocols. الناتج Rule Review Report، والاعتماد النهائي من المسؤول المختص.",
            },
            {
              id: "security-engineer-analysis-vulnerabilities",
              title: "Prioritize Vulnerability Remediation",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "ادمجي نتائج Vulnerability Scans مع بيانات الأصول وCriticality وCISA KEV وCVSS، واستخدمي AI لتجميع الثغرات حسب الأولوية وتأثيرها على الأعمال. لا تعتمدي على CVSS وحده في ترتيب المعالجة.",
            },
            {
              id: "security-engineer-analysis-cloud",
              title: "Analyze Cloud Security Findings",
              url: "https://cloud.google.com/security/command-center/docs/concepts-security-findings",
              note: "استخدمي AI لتصنيف Cloud Findings إلى IAM وStorage وNetwork وEncryption وLogging، وربط كل Finding بالأصل المتأثر والسبب الجذري والإجراء المقترح. الناتج Cloud Security Remediation Plan.",
            },
            {
              id: "security-engineer-analysis-iam",
              title: "Analyze Identity and Access Risks",
              url: "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure",
              note: "حللي بيانات الصلاحيات باستخدام AI لاكتشاف الحسابات ذات الامتيازات الزائدة، والصلاحيات غير المستخدمة، وغياب MFA، وتعارض الأدوار. الناتج Privileged Access Review مع توصيات Least Privilege.",
            },
            {
              id: "security-engineer-analysis-network",
              title: "Analyze Network Segmentation",
              url: "https://csrc.nist.gov/pubs/sp/800/207/final",
              note: "استخدمي AI لمراجعة Network Diagrams وقواعد الاتصال المصرح بها، وتحديد الاتصالات غير الضرورية بين Security Zones، ونقاط الاعتماد المشتركة. الناتج Network Segmentation Gap Analysis.",
            },
            {
              id: "security-engineer-analysis-devsecops",
              title: "Analyze CI/CD Security Findings",
              url: "https://owasp.org/www-project-devsecops-guideline/",
              note: "اجمعي نتائج SAST وSCA وContainer وIaC Scans، واستخدمي AI لتجميع النتائج المتكررة وتحديد السبب الجذري ومكان الإصلاح داخل Pipeline أو Source Code أو Infrastructure Configuration.",
            },
            {
              id: "security-engineer-analysis-architecture",
              title: "Review Security Architecture Designs",
              url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
              note: "استخدمي AI لمراجعة Architecture Diagrams وData Flows وTrust Boundaries، واكتشاف نقاط الضعف المحتملة في Authentication وEncryption وNetwork Isolation وSecrets Management. الناتج Architecture Review Findings.",
            },
            {
              id: "security-engineer-analysis-attack-surface",
              title: "Analyze Enterprise Attack Surface",
              url: "https://www.nist.gov/cyberframework",
              note: "اربطي Asset Inventory وExternal Exposure وCloud Resources وOpen Ports وKnown Vulnerabilities، واستخدمي AI لتحديد الأصول المكشوفة ذات الأولوية. الناتج Attack Surface Exposure Report.",
            },
            {
              id: "security-engineer-analysis-resilience",
              title: "Analyze Backup and Recovery Security",
              url: "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final",
              note: "استخدمي AI لمراجعة Backup Architecture وRecovery Procedures وAccess Permissions وEncryption وRecovery Testing، وتحديد مخاطر Ransomware أو فقدان مفاتيح التشفير أو عدم القدرة على الاستعادة.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Security Engineering Production",
          description:
            "إنتاج المستندات والتصميمات والخطط الفنية التي يحتاجها Security Engineer لتسليم شغل هندسي قابل للمراجعة والتنفيذ.",
          days: [
            {
              id: "security-engineer-production-architecture",
              title: "Create Security Architecture Documents",
              url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
              note: "استخدمي AI لتحويل متطلبات النظام إلى Security Architecture Document يشمل Components وTrust Boundaries وIdentity Controls وEncryption وLogging وNetwork Zones. راجعي التصميم مع أصحاب الأنظمة قبل اعتماده.",
            },
            {
              id: "security-engineer-production-hardening",
              title: "Prepare Security Hardening Standards",
              url: "https://www.cisecurity.org/cis-benchmarks",
              note: "جهزي بمساعدة AI Hardening Checklist لأنظمة Windows وLinux وCloud، مع الإعداد الحالي والمطلوب وطريقة التحقق وتأثير التغيير وخطة Rollback. الناتج Security Configuration Baseline.",
            },
            {
              id: "security-engineer-production-firewall",
              title: "Prepare Firewall Change Specifications",
              url: "https://learn.microsoft.com/en-us/azure/firewall/secure-firewall",
              note: "استخدمي AI لصياغة Firewall Change Request يوضح Business Justification وSource وDestination وPort وProtocol وExpiration Date وValidation Steps وRollback Plan.",
            },
            {
              id: "security-engineer-production-vulnerability",
              title: "Create Vulnerability Remediation Plans",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "حوّلي نتائج الثغرات إلى Remediation Plan يحتوي على الأصل المتأثر والأولوية والمالك والموعد والإجراء الفني وطريقة التحقق والـ Compensating Controls عند تعذر الإصلاح.",
            },
            {
              id: "security-engineer-production-cloud",
              title: "Design Cloud Security Controls",
              url: "https://learn.microsoft.com/en-us/azure/security/fundamentals/best-practices-and-patterns",
              note: "استخدمي AI لإعداد Cloud Security Design يغطي IAM وNetwork Security وStorage وEncryption وKey Management وLogging وSecrets. حددي مسؤولية كل فريق ومتطلبات الاختبار قبل النشر.",
            },
            {
              id: "security-engineer-production-iam",
              title: "Document IAM and PAM Architecture",
              url: "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/overview",
              note: "جهزي Identity and Access Management Design يوضح Roles وPermission Boundaries وMFA وPrivileged Access وAccess Review وEmergency Accounts، مع مصفوفة الصلاحيات والموافقات.",
            },
            {
              id: "security-engineer-production-devsecops",
              title: "Create DevSecOps Pipeline Security Requirements",
              url: "https://owasp.org/www-project-devsecops-guideline/",
              note: "استخدمي AI لإنتاج CI/CD Security Requirements تشمل SAST وSCA وSecret Detection وContainer Scanning وIaC Scanning، مع تحديد متى يتم إيقاف Build ومتى يسمح باستثناء موثق.",
            },
            {
              id: "security-engineer-production-threatmodel",
              title: "Produce Threat Models and Mitigation Plans",
              url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool",
              note: "حوّلي نتائج Threat Modeling إلى Threat Register يوضح التهديد والأصل المتأثر والسيناريو والضابط المقترح والمسؤول وطريقة التحقق، مع ربط كل قرار بالتصميم.",
            },
            {
              id: "security-engineer-production-test",
              title: "Prepare Security Validation Test Plans",
              url: "https://csrc.nist.gov/pubs/sp/800/115/final",
              note: "استخدمي AI لإعداد Test Cases للتحقق من MFA وTLS وFirewall Rules وAccess Controls وLogging وHardening، مع Preconditions وExpected Results وEvidence. الاختبارات تكون داخل نطاق مصرح به.",
            },
            {
              id: "security-engineer-production-report",
              title: "Prepare Security Engineering Review Reports",
              url: "https://www.nist.gov/cyberframework",
              note: "استخدمي AI لتجميع الأعمال الهندسية المنفذة والمخاطر المتبقية والقرارات المفتوحة، وإعداد تقرير للإدارة يوضح Security Posture وRemediation Progress وDependencies وResource Requirements.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Security Engineering Automation",
          description:
            "استخدام AI مع Workflow Automation لتقليل الأعمال المتكررة في مراجعة الإعدادات وإدارة الثغرات والتغييرات الأمنية.",
          days: [
            {
              id: "security-engineer-automation-findings",
              title: "Automate Security Findings Intake",
              url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/workflow-automation",
              note: "صممي Workflow يستقبل Security Findings من Cloud Security Platforms، ويصنفها حسب نوع المشكلة والأصل والدرجة، وينشئ Ticket للفريق المسؤول مع الأدلة والتوصية.",
            },
            {
              id: "security-engineer-automation-vulnerability",
              title: "Automate Vulnerability Ticket Management",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "اربطي نتائج Vulnerability Scanner بنظام Tickets، واستخدمي AI لإزالة التكرار وإضافة Asset Criticality وCISA KEV Context، ثم توجيه التذاكر إلى أصحاب الأنظمة.",
            },
            {
              id: "security-engineer-automation-baseline",
              title: "Automate Security Baseline Compliance Checks",
              url: "https://www.cisecurity.org/cis-benchmarks",
              note: "أنشئي Workflow يقارن نتائج Configuration Scans بالـ Approved Baselines، ويسجل Non-Compliant Settings ويفتح مهام معالجة. أي تغيير على Production يحتاج موافقة واختبارًا.",
            },
            {
              id: "security-engineer-automation-access",
              title: "Automate Access Review Workflows",
              url: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
              note: "صممي Workflow دوري يجمع Access Reviews ويرسلها إلى Managers وSystem Owners، ويتابع الحسابات والصلاحيات التي تنتظر المراجعة، مع تسجيل قرارات الموافقة والرفض.",
            },
            {
              id: "security-engineer-automation-firewall",
              title: "Automate Firewall Change Request Workflows",
              url: "https://learn.microsoft.com/en-us/azure/firewall/secure-firewall",
              note: "أنشئي نموذجًا لاستقبال Firewall Change Requests، يتحقق من اكتمال البيانات ويكشف الطلبات المتشابهة ويجهز ملخص المخاطر للمراجع. لا يتم نشر أي Rule دون موافقة المسؤول.",
            },
            {
              id: "security-engineer-automation-devsecops",
              title: "Automate DevSecOps Security Gates",
              url: "https://owasp.org/www-project-devsecops-guideline/",
              note: "اربطي نتائج Security Scanners داخل CI/CD، واستخدمي AI لتلخيص النتائج وتحديد المالك، مع تطبيق سياسات Build Gates المعتمدة وإدارة الاستثناءات من خلال Approval Workflow.",
            },
            {
              id: "security-engineer-automation-certificates",
              title: "Automate Certificate and Secret Expiry Monitoring",
              url: "https://learn.microsoft.com/en-us/azure/key-vault/certificates/about-certificates",
              note: "صممي نظامًا يتابع تواريخ انتهاء TLS Certificates ومفاتيح التشفير والأسرار، ويرسل تنبيهات مبكرة إلى المسؤولين، مع عدم إرسال قيم الأسرار نفسها إلى AI أو سجلات غير آمنة.",
            },
            {
              id: "security-engineer-automation-change",
              title: "Automate Security Change Tracking",
              url: "https://learn.microsoft.com/en-us/azure/well-architected/security/",
              note: "اربطي Change Management بسجلات الأصول والإعدادات الأمنية، بحيث يتم تسجيل التغيير والمالك والموافقة والاختبار ونتيجة التنفيذ، مع تنبيه الفريق عند وجود تغيير غير موثق.",
            },
            {
              id: "security-engineer-automation-reporting",
              title: "Automate Security Engineering Reporting",
              url: "https://learn.microsoft.com/en-us/power-bi/",
              note: "اجمعي بيانات Vulnerability Management وConfiguration Compliance وCloud Findings وIAM Reviews في Dashboard يتم تحديثه تلقائيًا، مع AI لتلخيص التغيرات المهمة دون اختلاق أسباب غير مثبتة.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Builder for Security Engineering",
          description:
            "بناء تطبيقات داخلية صغيرة تساعد فريق Security Engineering على إدارة التصميمات والإعدادات والثغرات والتغييرات والاختبارات.",
          days: [
            {
              id: "security-engineer-appbuilder-command",
              title: "Build Security Engineering Command Center",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني تطبيقًا يجمع Security Backlog وOpen Findings وCritical Assets وChange Requests وRemediation Progress، مع صلاحيات مختلفة للمهندسين والمديرين.",
            },
            {
              id: "security-engineer-appbuilder-baseline",
              title: "Build Security Configuration Compliance App",
              url: "https://www.cisecurity.org/cis-benchmarks",
              note: "أنشئي تطبيقًا يرفع نتائج Configuration Scans ويقارنها بالـ Approved Baselines، ويعرض Non-Compliant Settings ونسبة الالتزام والمسؤول عن كل معالجة.",
            },
            {
              id: "security-engineer-appbuilder-vulnerability",
              title: "Build Vulnerability Remediation Tracker",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "ابني لوحة لإدارة الثغرات تربط Vulnerability ID بالأصل وCriticality وCVSS وKEV Status والمالك والموعد والإجراء وحالة التحقق بعد الإصلاح.",
            },
            {
              id: "security-engineer-appbuilder-firewall",
              title: "Build Firewall Rule Review Portal",
              url: "https://learn.microsoft.com/en-us/azure/firewall/secure-firewall",
              note: "أنشئي Portal يستقبل طلبات Firewall Changes، ويعرض تفاصيل الاتصال والمبرر التجاري والمخاطر والموافقات وتاريخ الانتهاء، مع سجل كامل للتغييرات.",
            },
            {
              id: "security-engineer-appbuilder-iam",
              title: "Build IAM and Privileged Access Review App",
              url: "https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview",
              note: "ابني تطبيقًا لمراجعة الحسابات والأدوار والصلاحيات الحساسة، ويعرض Last Review وOwner وMFA Status وAccess Decision وPending Approvals.",
            },
            {
              id: "security-engineer-appbuilder-cloud",
              title: "Build Cloud Security Posture Dashboard",
              url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction",
              note: "أنشئي Dashboard يعرض Cloud Assets وSecurity Recommendations وMisconfigurations وPublic Exposure وEncryption Status، مع تصنيف المخاطر حسب الحساب والاشتراك والبيئة.",
            },
            {
              id: "security-engineer-appbuilder-architecture",
              title: "Build Security Architecture Repository",
              url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
              note: "ابني مستودعًا لتصميمات الأنظمة يحتوي على Architecture Diagrams وThreat Models وSecurity Requirements وDesign Review Findings وApproved Exceptions، مع Version History.",
            },
            {
              id: "security-engineer-appbuilder-devsecops",
              title: "Build DevSecOps Findings Portal",
              url: "https://owasp.org/www-project-devsecops-guideline/",
              note: "أنشئي تطبيقًا يجمع نتائج SAST وSCA وContainer وIaC Scans، ويعرض Severity وRepository وBuild وOwner وRemediation Status، مع ربط النتائج بالـ CI/CD.",
            },
            {
              id: "security-engineer-appbuilder-change",
              title: "Build Security Change Management App",
              url: "https://learn.microsoft.com/en-us/power-apps/",
              note: "ابني نظامًا لإدارة Security Changes يحتوي على Request وRisk Assessment وApprovals وTesting Evidence وRollback Plan وImplementation Result، ويمنع إغلاق الطلب قبل اكتمال الأدلة.",
            },
            {
              id: "security-engineer-appbuilder-testing",
              title: "Build Security Validation and Evidence Portal",
              url: "https://csrc.nist.gov/pubs/sp/800/115/final",
              note: "أنشئي تطبيقًا لإدارة Security Test Plans وTest Cases وExpected Results وScreenshots وEvidence وDefects وRetesting، بحيث يصبح كل اختبار مرتبطًا بالضابط الأمني الذي يتحقق منه.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Security Engineer AI Copilot",
          description:
            "مساعد هندسي متخصص يعمل مع Security Engineer على فهم البيئة وتحليل التصميمات والإعدادات وتجهيز التغييرات والاختبارات والتوثيق. لا يستبدل موافقة المهندس أو صلاحيات التغيير.",
          days: [
            {
              id: "security-engineer-agent-single-intake",
              title: "Security Engineering Request Assistant",
              url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
              note: "يستقبل طلبًا مثل تأمين Server جديد أو مراجعة Cloud Architecture، ويجمع Business Requirements وSystem Details وData Sensitivity وDependencies، ثم يحدد المعلومات الناقصة قبل بدء التحليل.",
            },
            {
              id: "security-engineer-agent-single-design",
              title: "Security Design Review Assistant",
              url: "https://csrc.nist.gov/pubs/sp/800/207/final",
              note: "يقرأ التصميمات والـ Data Flows المعتمدة، ويقترح Trust Boundaries وIdentity Controls وNetwork Segmentation وEncryption Requirements، ويخرج Design Review Checklist.",
            },
            {
              id: "security-engineer-agent-single-config",
              title: "Security Configuration Review Assistant",
              url: "https://www.cisecurity.org/cis-benchmarks",
              note: "يفحص Configuration Reports مقارنة بالـ Approved Baselines، ويشرح الإعدادات المخالفة وتأثيرها وطريقة التحقق والإصلاح، مع الإشارة إلى المرجع الذي استند إليه.",
            },
            {
              id: "security-engineer-agent-single-vulnerability",
              title: "Vulnerability Remediation Assistant",
              url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
              note: "يربط نتائج الثغرات بأهمية الأصول وسياق الاستغلال، ويجهز Remediation Tickets ويقترح ترتيب التنفيذ والاختبار، ويطلب تأكيد المهندس قبل اعتماد الأولوية النهائية.",
            },
            {
              id: "security-engineer-agent-single-cloud",
              title: "Cloud Security Engineering Assistant",
              url: "https://learn.microsoft.com/en-us/azure/security/fundamentals/",
              note: "يساعد في مراجعة Cloud Configurations وIAM وStorage وNetwork وKey Management، ويقترح حلولًا هندسية قابلة للمراجعة، مع مراعاة المنصة والإصدار المستخدمين.",
            },
            {
              id: "security-engineer-agent-single-devsecops",
              title: "DevSecOps Pipeline Assistant",
              url: "https://owasp.org/www-project-devsecops-guideline/",
              note: "يراجع Pipeline Configuration وSecurity Scan Results، ويقترح أماكن إدخال الفحوص الأمنية وسياسات Security Gates، ويشرح تأثير كل تغيير على Build وDeployment.",
            },
            {
              id: "security-engineer-agent-single-test",
              title: "Security Validation Assistant",
              url: "https://csrc.nist.gov/pubs/sp/800/115/final",
              note: "يجهز Test Cases للتحقق من الضوابط بعد تنفيذ التغيير، ويقارن Expected Results بالنتائج الفعلية، ويصنف الاختبارات الناجحة والفاشلة والاختبارات التي تحتاج إلى إعادة.",
            },
            {
              id: "security-engineer-agent-single-documentation",
              title: "Security Engineering Documentation Assistant",
              url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
              note: "يحوّل ملاحظات المهندس وسجلات التغيير والأدلة إلى Technical Documentation وConfiguration Records وRisk Notes وImplementation Reports، مع الحفاظ على الروابط بين المستندات والتغييرات.",
            },
            {
              id: "security-engineer-agent-single-review",
              title: "Independent Security Design Reviewer",
              url: "https://www.nist.gov/cyberframework",
              note: "يراجع الحل المقترح بصورة نقدية، ويسأل عن نقاط الفشل والاعتماديات والصلاحيات الزائدة والـ Rollback والـ Monitoring، ويعرض Assumptions وUnresolved Risks قبل التنفيذ.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Security Engineering Team",
          description:
            "فريق من AI Agents متخصصين في أجزاء مختلفة من Security Engineering، يعملون على نفس مستودع المشروع والتصميمات المعتمدة، ويجمعون نتائجهم في مخرجات هندسية موحدة يراجعها Security Engineer.",
          agents: {
            securityArchitectureAgent: {
              title: "Security Architecture Agent",
              description: "متخصص في تصميم ومراجعة البنية الأمنية للأنظمة.",
              days: [
                {
                  id: "security-engineer-multi-architecture-1",
                  title: "Review System Security Architecture",
                  url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
                  note: "يراجع Architecture Diagrams وData Flows وTrust Boundaries، ويحدد Security Requirements والفجوات المعمارية.",
                },
                {
                  id: "security-engineer-multi-architecture-2",
                  title: "Generate Security Design Recommendations",
                  url: "https://csrc.nist.gov/pubs/sp/800/207/final",
                  note: "يقترح Security Zones وZero Trust Controls وIdentity Boundaries وEncryption Requirements، ويربط كل توصية بالمتطلب الذي تعالجه.",
                },
              ],
            },

            cloudSecurityAgent: {
              title: "Cloud Security Agent",
              description: "متخصص في مراجعة وتأمين Cloud Infrastructure.",
              days: [
                {
                  id: "security-engineer-multi-cloud-1",
                  title: "Review Cloud Configuration Findings",
                  url: "https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-cloud-introduction",
                  note: "يفحص Cloud Findings وMisconfigurations وPublic Exposure وEncryption Status، ويحدد الأصول المتأثرة.",
                },
                {
                  id: "security-engineer-multi-cloud-2",
                  title: "Prepare Cloud Remediation Plans",
                  url: "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/",
                  note: "يجهز خطط معالجة لـ IAM وStorage وNetwork وLogging وKey Management، مع توضيح خطوات التحقق والـ Rollback.",
                },
              ],
            },

            identitySecurityAgent: {
              title: "Identity and Access Security Agent",
              description: "متخصص في IAM وPAM وMFA وLeast Privilege.",
              days: [
                {
                  id: "security-engineer-multi-iam-1",
                  title: "Review Identity Permissions",
                  url: "https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/overview",
                  note: "يحلل Roles وPermissions وPrivileged Accounts، ويكشف الصلاحيات الزائدة وتعارض الأدوار ومخاطر الحسابات الحساسة.",
                },
                {
                  id: "security-engineer-multi-iam-2",
                  title: "Prepare Privileged Access Improvements",
                  url: "https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure",
                  note: "يقترح تحسينات على PAM وMFA وJust-in-Time Access وAccess Reviews، ويجهز خطة مراجعة واعتماد.",
                },
              ],
            },

            networkSecurityAgent: {
              title: "Network Security Agent",
              description:
                "متخصص في Network Segmentation وFirewall Architecture وSecure Connectivity.",
              days: [
                {
                  id: "security-engineer-multi-network-1",
                  title: "Review Network Security Design",
                  url: "https://csrc.nist.gov/pubs/sp/800/207/final",
                  note: "يراجع Network Diagrams وSecurity Zones وConnectivity Requirements، ويحدد الاتصالات غير الضرورية ونقاط ضعف العزل.",
                },
                {
                  id: "security-engineer-multi-network-2",
                  title: "Analyze Firewall Rule Changes",
                  url: "https://learn.microsoft.com/en-us/azure/firewall/secure-firewall",
                  note: "يفحص Firewall Change Requests ويحدد القواعد الواسعة أو المتكررة أو غير المبررة، ويجهز توصيات للمراجعة.",
                },
              ],
            },

            vulnerabilityAgent: {
              title: "Vulnerability Management Agent",
              description: "متخصص في تحليل الثغرات وتحديد أولويات المعالجة.",
              days: [
                {
                  id: "security-engineer-multi-vuln-1",
                  title: "Correlate Vulnerability Findings",
                  url: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
                  note: "يربط نتائج Scanners مع Asset Inventory وCriticality وKnown Exploited Vulnerabilities، ويكشف التكرار والأصول المتأثرة.",
                },
                {
                  id: "security-engineer-multi-vuln-2",
                  title: "Build Remediation Priority Queue",
                  url: "https://www.first.org/cvss/",
                  note: "ينشئ قائمة أولويات تراعي Severity وExploitability وBusiness Impact وExposure، ويجهز مبررات المعالجة أو طلبات الاستثناء.",
                },
              ],
            },

            hardeningAgent: {
              title: "Infrastructure Hardening Agent",
              description: "متخصص في Secure Configuration وSystem Hardening.",
              days: [
                {
                  id: "security-engineer-multi-hardening-1",
                  title: "Compare Systems Against Security Baselines",
                  url: "https://www.cisecurity.org/cis-benchmarks",
                  note: "يقارن إعدادات Windows وLinux وNetwork Devices بالـ Approved Security Baselines، ويحدد حالات عدم الالتزام.",
                },
                {
                  id: "security-engineer-multi-hardening-2",
                  title: "Prepare Hardening Change Plans",
                  url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
                  note: "يجهز خطوات Hardening لكل نظام، ويحدد التأثير والاعتماديات والاختبارات المطلوبة وخطة Rollback قبل التنفيذ.",
                },
              ],
            },

            devSecOpsAgent: {
              title: "DevSecOps Security Agent",
              description:
                "متخصص في دمج الأمن داخل Software Development Lifecycle وCI/CD.",
              days: [
                {
                  id: "security-engineer-multi-devsecops-1",
                  title: "Review CI/CD Security Controls",
                  url: "https://owasp.org/www-project-devsecops-guideline/",
                  note: "يراجع SAST وSCA وSecret Scanning وContainer Scanning وIaC Scanning، ويحدد فجوات الفحص داخل Pipeline.",
                },
                {
                  id: "security-engineer-multi-devsecops-2",
                  title: "Prepare Secure Pipeline Improvements",
                  url: "https://owasp.org/www-project-application-security-verification-standard/",
                  note: "يقترح Security Gates وVulnerability Policies وException Workflows، ويحدد شروط النجاح والفشل لكل مرحلة.",
                },
              ],
            },

            threatModelingAgent: {
              title: "Threat Modeling Agent",
              description:
                "متخصص في اكتشاف التهديدات المحتملة وتحليل المخاطر التصميمية.",
              days: [
                {
                  id: "security-engineer-multi-threat-1",
                  title: "Generate Threat Models",
                  url: "https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool",
                  note: "يحلل Data Flows وTrust Boundaries وEntry Points، ويقترح Threat Scenarios باستخدام STRIDE.",
                },
                {
                  id: "security-engineer-multi-threat-2",
                  title: "Map Threats to Security Controls",
                  url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
                  note: "يربط كل تهديد بالضوابط الأمنية المناسبة، ويحدد الضوابط الموجودة والفجوات والأدلة المطلوبة للتحقق.",
                },
              ],
            },

            securityTestingAgent: {
              title: "Security Testing Agent",
              description:
                "متخصص في إعداد اختبارات التحقق من الضوابط والتغييرات الأمنية.",
              days: [
                {
                  id: "security-engineer-multi-testing-1",
                  title: "Generate Security Test Cases",
                  url: "https://csrc.nist.gov/pubs/sp/800/115/final",
                  note: "يحول Security Requirements إلى Test Cases تحتوي على Preconditions وTest Steps وExpected Results وEvidence Requirements.",
                },
                {
                  id: "security-engineer-multi-testing-2",
                  title: "Review Security Test Results",
                  url: "https://owasp.org/www-project-application-security-verification-standard/",
                  note: "يقارن النتائج بالمتطلبات، ويصنف Failed Controls وUnverified Controls، ويجهز Retesting Plan.",
                },
              ],
            },

            securityMonitoringAgent: {
              title: "Security Monitoring Engineering Agent",
              description:
                "متخصص في مراجعة التغطية الأمنية وتكامل مصادر السجلات.",
              days: [
                {
                  id: "security-engineer-multi-monitoring-1",
                  title: "Review Security Telemetry Coverage",
                  url: "https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources",
                  note: "يراجع Log Sources وTelemetry Coverage وCollection Errors، ويحدد الأصول التي لا ترسل بيانات كافية إلى منصات المراقبة.",
                },
                {
                  id: "security-engineer-multi-monitoring-2",
                  title: "Identify Detection Coverage Gaps",
                  url: "https://attack.mitre.org/",
                  note: "يربط الأصول والتقنيات المستخدمة بتغطية Detection الحالية، ويقترح مصادر بيانات وتحسينات هندسية لسد الفجوات.",
                },
              ],
            },

            securityChangeAgent: {
              title: "Security Change Management Agent",
              description:
                "متخصص في مراجعة التغييرات الهندسية ومخاطرها وأدلة تنفيذها.",
              days: [
                {
                  id: "security-engineer-multi-change-1",
                  title: "Review Security Change Requests",
                  url: "https://learn.microsoft.com/en-us/azure/well-architected/security/",
                  note: "يفحص Change Requests ويتأكد من وجود المبرر والنطاق والمخاطر والاختبارات والاعتمادات المطلوبة.",
                },
                {
                  id: "security-engineer-multi-change-2",
                  title: "Track Change Validation Evidence",
                  url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
                  note: "يربط التغيير بالموافقة وTest Results وImplementation Evidence وRollback Plan، ويحدد الطلبات التي ينقصها توثيق.",
                },
              ],
            },

            securityDocumentationAgent: {
              title: "Security Documentation Agent",
              description:
                "متخصص في توثيق التصميمات والإعدادات والتغييرات والضوابط الأمنية.",
              days: [
                {
                  id: "security-engineer-multi-docs-1",
                  title: "Maintain Security Engineering Documentation",
                  url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
                  note: "ينظم Security Architecture Documents وConfiguration Baselines وNetwork Diagrams وChange Records، ويربط كل مستند بالنظام والإصدار المسؤول عنه.",
                },
                {
                  id: "security-engineer-multi-docs-2",
                  title: "Prepare Engineering Status Reports",
                  url: "https://www.nist.gov/cyberframework",
                  note: "يجمع حالة الأعمال والمخاطر والفجوات والمعالجات، ويجهز تقريرًا هندسيًا موحدًا للفريق والإدارة.",
                },
              ],
            },

            qualityAssuranceAgent: {
              title: "Security Engineering Quality Assurance Agent",
              description:
                "مراجع مستقل لجودة التوصيات والاختبارات والأدلة قبل التسليم.",
              days: [
                {
                  id: "security-engineer-multi-qa-1",
                  title: "Validate Security Recommendations",
                  url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
                  note: "يتحقق من أن كل توصية مرتبطة بمشكلة أو متطلب واضح، وأنها مناسبة للبيئة ولا تتجاهل الأداء والتوافق والاعتماديات.",
                },
                {
                  id: "security-engineer-multi-qa-2",
                  title: "Check Evidence and Technical Consistency",
                  url: "https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final",
                  note: "يراجع تطابق النتائج مع الأدلة والمراجع والإصدارات، ويكشف التناقضات والافتراضات والمعلومات الناقصة قبل اعتماد التقرير.",
                },
              ],
            },

            securityOrchestratorAgent: {
              title: "Security Engineering Orchestrator",
              description:
                "المنسق الرئيسي الذي يوزع المهام على الوكلاء المتخصصين ويجمع المخرجات في Engineering Review Package.",
              days: [
                {
                  id: "security-engineer-multi-orchestrator-1",
                  title: "Coordinate Security Engineering Workflow",
                  url: "https://csrc.nist.gov/pubs/sp/800/160/v1/r1/final",
                  note: "يستقبل طلب المشروع، ويحدد الوكلاء المطلوبين، ويوزع مهام Architecture وCloud وIAM وNetwork وVulnerability وDevSecOps، ويتابع الاعتماديات.",
                },
                {
                  id: "security-engineer-multi-orchestrator-2",
                  title: "Consolidate Security Engineering Deliverables",
                  url: "https://www.nist.gov/cyberframework",
                  note: "يجمع Design Reviews وRisk Findings وRemediation Plans وTest Results وDocumentation في حزمة واحدة، ويعرض التعارضات والقرارات التي تحتاج إلى Security Engineer.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Security Engineer
     * ----------------------------------------------------- */

    skills: [
      "Security Engineering",
      "Cybersecurity Engineering",
      "Information Security",
      "Security Architecture",
      "Enterprise Security Architecture",
      "Security by Design",
      "Secure Systems Design",
      "Security Infrastructure Design",
      "Security Controls Implementation",
      "Security Controls Validation",
      "Defense in Depth",
      "Zero Trust Architecture",
      "Security Posture Management",
      "Attack Surface Management",
      "Security Risk Assessment",
      "Threat Modeling",
      "Threat Analysis",
      "Security Requirements Engineering",
      "Security Policy Implementation",
      "Security Standards and Baselines",
      "NIST Cybersecurity Framework",
      "CIS Critical Security Controls",
      "ISO 27001 Awareness",
      "NIST Security Controls",
      "Network Security",
      "Network Architecture",
      "Network Segmentation",
      "VLAN Configuration",
      "TCP/IP",
      "DNS Security",
      "HTTP/HTTPS",
      "Firewall Administration",
      "Next-Generation Firewalls",
      "Firewall Policy Design",
      "Network Access Control",
      "Network Access Security",
      "VPN Architecture",
      "Remote Access Security",
      "Zero Trust Network Access",
      "IDS/IPS",
      "Network Traffic Analysis",
      "Packet Analysis",
      "Wireshark",
      "Nmap",
      "Cisco Security",
      "Palo Alto Networks",
      "Fortinet FortiGate",
      "Cloudflare Security",
      "System Security",
      "Windows Server Security",
      "Linux Security",
      "Operating System Hardening",
      "Server Hardening",
      "Secure Configuration Management",
      "CIS Benchmarks",
      "Group Policy Management",
      "Active Directory Security",
      "SELinux",
      "AppArmor",
      "SSH Security",
      "Patch Management",
      "Endpoint Security",
      "Endpoint Detection and Response (EDR)",
      "Extended Detection and Response (XDR)",
      "Endpoint Protection Platforms",
      "Microsoft Defender XDR",
      "CrowdStrike Falcon",
      "Microsoft Intune",
      "Identity and Access Management (IAM)",
      "Privileged Access Management (PAM)",
      "Role-Based Access Control (RBAC)",
      "Attribute-Based Access Control (ABAC)",
      "Least Privilege",
      "Multi-Factor Authentication (MFA)",
      "Single Sign-On (SSO)",
      "Conditional Access",
      "Identity Lifecycle Management",
      "Privileged Account Security",
      "Microsoft Entra ID",
      "AWS IAM",
      "Keycloak",
      "Public Key Infrastructure (PKI)",
      "Certificate Management",
      "Digital Certificates",
      "TLS/SSL",
      "Cryptography Fundamentals",
      "Encryption at Rest",
      "Encryption in Transit",
      "Key Management",
      "Secrets Management",
      "HashiCorp Vault",
      "OpenSSL",
      "Cloud Security",
      "Cloud Security Architecture",
      "Cloud Infrastructure Security",
      "Cloud Security Posture Management (CSPM)",
      "Cloud Identity Security",
      "Cloud Network Security",
      "Cloud Workload Protection",
      "Cloud Security Monitoring",
      "AWS Security",
      "Microsoft Azure Security",
      "Google Cloud Security",
      "AWS Security Hub",
      "AWS GuardDuty",
      "Microsoft Defender for Cloud",
      "Google Security Command Center",
      "Cloud Security Alliance Controls Matrix",
      "Container Security",
      "Docker Security",
      "Kubernetes Security",
      "Container Image Security",
      "Kubernetes RBAC",
      "Pod Security",
      "Network Policies",
      "Docker",
      "Kubernetes",
      "Trivy",
      "Application Security",
      "Web Application Security",
      "API Security",
      "OWASP Top 10",
      "OWASP ASVS",
      "Secure Software Development",
      "Secure Coding Fundamentals",
      "Web Application Firewall (WAF)",
      "API Authentication",
      "API Authorization",
      "Input Validation",
      "Session Security",
      "DevSecOps",
      "Secure CI/CD Pipelines",
      "Security Automation",
      "Infrastructure as Code (IaC) Security",
      "Terraform Security",
      "Ansible Security",
      "SAST",
      "DAST",
      "Software Composition Analysis (SCA)",
      "Secret Scanning",
      "Dependency Vulnerability Management",
      "GitHub Advanced Security",
      "Snyk",
      "SonarQube",
      "Checkov",
      "Vulnerability Management",
      "Vulnerability Assessment",
      "Vulnerability Prioritization",
      "CVE Analysis",
      "CVSS Scoring",
      "Security Patch Management",
      "Configuration Auditing",
      "Security Testing",
      "Penetration Testing Awareness",
      "Security Validation",
      "Security Monitoring",
      "Security Information and Event Management (SIEM)",
      "Security Logging",
      "Log Management",
      "Security Event Correlation",
      "Microsoft Sentinel",
      "Splunk Enterprise Security",
      "Elastic Security",
      "Wazuh",
      "Security Incident Response Fundamentals",
      "Incident Containment Coordination",
      "Digital Forensics Awareness",
      "Security Troubleshooting",
      "Root Cause Analysis",
      "Security Architecture Review",
      "Security Design Review",
      "Security Documentation",
      "Technical Documentation",
      "Security Change Management",
      "Configuration Management",
      "Change Impact Analysis",
      "Security Exception Management",
      "Risk Acceptance Assessment",
      "Business Continuity Security",
      "Disaster Recovery Security",
      "Backup Security",
      "Data Loss Prevention (DLP)",
      "Data Protection",
      "Database Security",
      "Storage Security",
      "Secure File Transfer",
      "Security Compliance",
      "Security Auditing",
      "Security Governance Awareness",
      "Security Metrics",
      "Security Reporting",
      "Security Roadmap Development",
      "Security Engineering Project Management",
      "Cross-Functional Collaboration",
      "Infrastructure Team Collaboration",
      "DevOps Collaboration",
      "Software Engineering Collaboration",
      "SOC Collaboration",
      "Cloud Architecture Collaboration",
      "Python",
      "PowerShell",
      "Bash",
      "Git",
      "Terraform",
      "Ansible",
      "Visual Studio Code",
      "JupyterLab",
      "Linux Command Line",
      "Windows Administration",
      "Analytical Thinking",
      "Systems Thinking",
      "Critical Thinking",
      "Problem Solving",
      "Technical Decision Making",
      "Risk-Based Prioritization",
      "Attention to Detail",
      "Technical Communication",
      "Stakeholder Management",
      "Teamwork",
      "Documentation Skills",
      "Professional Judgment",
      "Confidentiality",
      "Continuous Learning",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Security Engineer باللغتين العربية والإنجليزية
   * ======================================================= */

  const ui = {
    ar: {
      library: "مكتبة التخصصات",
      close: "إغلاق",
      crumb: "الأمن السيبراني / هندسة الأمن السيبراني",
      level: "المستوى الوظيفي",
      title: "Security Engineer",
      arabicTitle: "مهندس أمن سيبراني",
      intro:
        "تعرّف على دور مهندس الأمن السيبراني، وكيف يصمم وينفذ حلول الحماية، ويؤمّن الشبكات والأنظمة والبنية السحابية والتطبيقات، ويحول المتطلبات الأمنية إلى ضوابط تقنية قابلة للتطبيق والاختبار.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة والتعلم",
      tools: "الأدوات",
      practice: "التدريب العملي",
      dayTab: "يوم في الوظيفة",

      roleSummary: "عن التخصص",
      roleSummaryText:
        "Security Engineer هو المسؤول عن تصميم وتنفيذ وصيانة الحلول والضوابط الأمنية التي تحمي البنية التقنية للمؤسسة. يدرس الأنظمة والشبكات والتطبيقات والبيئات السحابية، ويحدد المخاطر ونقاط الضعف، ثم يصمم وسائل الحماية المناسبة مثل Firewall Policies وNetwork Segmentation وIAM وMFA وEncryption وEndpoint Protection وCloud Security Controls. يشارك في System Hardening وVulnerability Management وDevSecOps وSecurity Monitoring، ويختبر فعالية الضوابط ويعالج مشكلات التوافق والأداء الناتجة عن تطبيقها. يتعاون مع فرق Infrastructure وCloud وDevOps وSoftware Engineering وSOC لضمان دمج الحماية في تصميم الأنظمة وتشغيلها.",

      focus: "أهم مجالات التركيز",
      focusItems: [
        "تصميم Security Architecture لحماية الأنظمة والبنية التحتية.",
        "تأمين الشبكات باستخدام Firewall وNetwork Segmentation وVPN وZero Trust.",
        "تطبيق System Hardening على Windows وLinux والخوادم.",
        "تصميم وإدارة IAM وPAM وMFA وLeast Privilege.",
        "تأمين البيئات السحابية على AWS وAzure وGoogle Cloud.",
        "حماية التطبيقات وواجهات API ودمج Security Controls في دورة التطوير.",
        "تأمين Docker وKubernetes وInfrastructure as Code.",
        "إدارة الثغرات والتحديثات الأمنية والتحقق من المعالجة.",
        "تصميم التشفير وإدارة الشهادات والأسرار الرقمية.",
        "دمج المراقبة الأمنية واختبار فعالية الضوابط وتحسينها باستمرار.",
      ],

      organize: "فهم حدود التخصص",
      organizeText:
        "Security Engineer يركز على هندسة وتنفيذ وسائل الحماية داخل البنية التقنية. يختلف عن SOC Analyst الذي يركز على مراقبة التنبيهات وتحليل الأحداث الأمنية، وعن Penetration Tester الذي يختبر الأنظمة بحثًا عن الثغرات من منظور هجومي مصرح به. أما Security Architect فيركز عادة على التصميم الأمني عالي المستوى والقرارات المعمارية عبر المؤسسة، بينما Incident Responder يقود التعامل مع الحوادث واحتواءها والتعافي منها. وDevSecOps Engineer يركز بصورة أكبر على دمج الأمن في أدوات وعمليات التطوير والنشر. قد تتداخل المسؤوليات حسب الشركة والتخصص؛ فقد يكون Security Engineer متخصصًا في Cloud Security أو Network Security أو Application Security أو Identity Security أو Infrastructure Security.",

      sourceTitle: "مصادر التعلم",
      sourceHelp:
        "قنوات ومجتمعات ومراجع تساعدك على تعلم هندسة الأمن السيبراني وتصميم البنية الأمنية وتأمين الشبكات والأنظمة والسحابة.",
      emptySource: "لا توجد مصادر مضافة حاليًا.",
      channelCount: "مصدر واحد",
      channelCountPlural: "مصادر",
      openLink: "فتح المصدر",

      dayTitle: "يوم العمل في التخصص",
      dayIntro:
        "يجمع عمل Security Engineer بين التصميم والتنفيذ والمراجعة وحل المشكلات الأمنية. تختلف طبيعة اليوم حسب التخصص والبيئة التقنية، ويعرض هذا القسم مهام المستوى المبتدئ والمتقدم.",
      junior: "مبتدئ",
      senior: "خبير",
      noDaysJunior: "لا توجد مهام يومية مضافة للمستوى المبتدئ.",
      noDaysSenior: "لا توجد مهام يومية مضافة للمستوى المتقدم.",
      dayNumber: "المهمة",

      profileNote:
        "Security Engineering مجال واسع، وليس مطلوبًا من كل مهندس إتقان جميع الأدوات والتخصصات المذكورة. يبدأ المسار عادة بفهم الشبكات وأنظمة التشغيل وإدارة الهوية ومبادئ الحماية، ثم يتعمق في مسار مثل Cloud Security أو Network Security أو Application Security أو Infrastructure Security. تختلف صلاحيات التنفيذ والاعتماد حسب المؤسسة؛ فقد ينفذ المهندس التغييرات أو يجهزها للمراجعة والموافقة وفق نظام إدارة التغيير. ويجب أن تتم اختبارات الأنظمة والتطبيقات والشبكات ضمن نطاق مصرح به.",

      tabList: "أقسام التخصص",
      savingNote: "يتم حفظ تقدمك في التخصص.",
    },

    en: {
      library: "Role Library",
      close: "Close",
      crumb: "Cybersecurity / Security Engineering",
      level: "Career Level",
      title: "Security Engineer",
      arabicTitle: "Cybersecurity Engineer",
      intro:
        "Explore the Security Engineer role and learn how professionals design and implement security solutions, protect networks, systems, cloud infrastructure, and applications, and translate security requirements into practical, testable technical controls.",

      overview: "Overview",
      visual: "Visual Sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A Day in the Role",

      roleSummary: "Role Summary",
      roleSummaryText:
        "A Security Engineer designs, implements, and maintains the security solutions and controls that protect an organization's technology infrastructure. The role involves assessing systems, networks, applications, and cloud environments, identifying risks and weaknesses, and implementing appropriate protections such as firewall policies, network segmentation, IAM, MFA, encryption, endpoint protection, and cloud security controls. Security Engineers contribute to system hardening, vulnerability management, DevSecOps, and security monitoring. They validate security controls and troubleshoot compatibility or performance issues caused by security configurations. They work closely with Infrastructure, Cloud, DevOps, Software Engineering, and SOC teams to integrate security into system design and operations.",

      focus: "Key Areas of Focus",
      focusItems: [
        "Designing security architectures for systems and infrastructure.",
        "Securing networks through firewalls, segmentation, VPNs, and Zero Trust.",
        "Hardening Windows, Linux, and server environments.",
        "Implementing IAM, PAM, MFA, and least-privilege access.",
        "Securing cloud environments across AWS, Azure, and Google Cloud.",
        "Protecting applications and APIs and integrating security into development workflows.",
        "Securing Docker, Kubernetes, and Infrastructure as Code.",
        "Managing vulnerabilities, security patches, and remediation validation.",
        "Implementing encryption and managing certificates and digital secrets.",
        "Integrating security monitoring and continuously validating security controls.",
      ],

      organize: "Understanding the Role Boundaries",
      organizeText:
        "A Security Engineer focuses on engineering and implementing security controls across technology infrastructure. A SOC Analyst primarily monitors alerts and investigates security events, while a Penetration Tester assesses systems for vulnerabilities through authorized offensive testing. A Security Architect typically focuses on high-level security design and enterprise-wide architectural decisions. An Incident Responder leads incident handling, containment, and recovery. A DevSecOps Engineer focuses more specifically on integrating security into software development and deployment workflows. Responsibilities can overlap depending on the organization and specialization. Security Engineers may specialize in Cloud Security, Network Security, Application Security, Identity Security, or Infrastructure Security.",

      sourceTitle: "Learning Sources",
      sourceHelp:
        "Explore channels, communities, and references for learning security engineering, security architecture, and infrastructure, network, and cloud protection.",
      emptySource: "No sources have been added yet.",
      channelCount: "source",
      channelCountPlural: "sources",
      openLink: "Open Source",

      dayTitle: "A Day in the Role",
      dayIntro:
        "Security Engineering combines architecture, implementation, review, and security troubleshooting. Daily responsibilities vary by specialization and technology environment. This section illustrates junior and senior responsibilities.",
      junior: "Junior",
      senior: "Senior",
      noDaysJunior: "No daily tasks have been added for the junior level.",
      noDaysSenior: "No daily tasks have been added for the senior level.",
      dayNumber: "Task",

      profileNote:
        "Security Engineering is a broad field, and no individual engineer is expected to master every listed tool or specialization. A typical foundation includes networking, operating systems, identity management, and security fundamentals, followed by deeper specialization in areas such as Cloud Security, Network Security, Application Security, or Infrastructure Security. Implementation and approval authority vary by organization; engineers may execute changes directly or prepare them for review and approval under change-management procedures. All system, application, and network testing must be performed within an authorized scope.",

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
      "[Security Engineer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "12-security-engineer",
    ui: ui,
    data: data,
  });

  if (!registered) {
    console.error("[Security Engineer] Failed to register profile.");
    return;
  }

  console.info("[Security Engineer] Profile registered successfully.");
})();
