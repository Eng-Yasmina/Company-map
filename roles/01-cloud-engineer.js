(() => {
  "use strict";

  /* =========================================================
   * 1. Cloud Engineer DATA
   * ======================================================= */

  const data = {
    /* -------------------------------------------------------
     * VISUAL SOURCES
     * المصادر المرئية والمراجع
     * ----------------------------------------------------- */

    sources: {
      youtube: [
        {
          id: "source-yt-1",
          title: "Amazon Web Services",
          url: "https://www.youtube.com/@amazonwebservices",
          note: "المصدر الرسمي لتعلم AWS وCloud Architecture وCloud Infrastructure والخدمات السحابية.",
        },
        {
          id: "source-yt-2",
          title: "Microsoft Azure",
          url: "https://www.youtube.com/@MicrosoftAzure",
          note: "شروحات رسمية لخدمات Azure وإدارة الموارد السحابية والشبكات والأمان.",
        },
        {
          id: "source-yt-3",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@googlecloudtech",
          note: "تعلم Google Cloud Platform وCloud Networking وCompute وStorage وKubernetes.",
        },
        {
          id: "source-yt-4",
          title: "TechWorld with Nana",
          url: "https://www.youtube.com/@TechWorldwithNana",
          note: "شروحات عملية في Cloud Engineering وDevOps وDocker وKubernetes وTerraform.",
        },
        {
          id: "source-yt-5",
          title: "NetworkChuck",
          url: "https://www.youtube.com/@NetworkChuck",
          note: "محتوى تعليمي عن Cloud Computing وNetworking وLinux وCybersecurity.",
        },
        {
          id: "source-yt-6",
          title: "freeCodeCamp",
          url: "https://www.youtube.com/@freecodecamp",
          note: "دورات طويلة ومجانية في AWS وAzure وGCP وCloud Architecture وInfrastructure.",
        },
        {
          id: "source-yt-7",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شرح مفاهيم Cloud Computing وHybrid Cloud وVirtualization وCloud Security.",
        },
        {
          id: "source-yt-8",
          title: "Google Cloud",
          url: "https://www.youtube.com/@googlecloud",
          note: "تحديثات وشروحات Google Cloud والخدمات السحابية وتطبيقات الذكاء الاصطناعي.",
        },
        {
          id: "source-yt-9",
          title: "AWS Events",
          url: "https://www.youtube.com/@AWSEventsChannel",
          note: "مؤتمرات وجلسات تقنية متقدمة حول تصميم وإدارة البنية التحتية السحابية.",
        },
        {
          id: "source-yt-10",
          title: "Microsoft Mechanics",
          url: "https://www.youtube.com/@MicrosoftMechanics",
          note: "شروحات تقنية لخدمات Microsoft Cloud وAzure وإدارة الأنظمة المؤسسية.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Amazon Web Services",
          url: "https://www.facebook.com/amazonwebservices/",
          note: "متابعة أخبار AWS والخدمات السحابية والفعاليات والتحديثات التقنية.",
        },
        {
          id: "source-fb-2",
          title: "Microsoft Azure",
          url: "https://www.facebook.com/MicrosoftAzure/",
          note: "متابعة تحديثات Azure والتقنيات السحابية وحلول المؤسسات.",
        },
        {
          id: "source-fb-3",
          title: "Google Cloud",
          url: "https://www.facebook.com/googlecloud/",
          note: "أخبار Google Cloud والخدمات والبنية التحتية السحابية.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Amazon Web Services",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "محتوى تعليمي وأخبار وتحديثات حول خدمات AWS.",
        },
        {
          id: "source-ig-2",
          title: "Microsoft Azure",
          url: "https://www.instagram.com/microsoftazure/",
          note: "متابعة تقنيات Azure والحلول السحابية.",
        },
        {
          id: "source-ig-3",
          title: "Google Cloud",
          url: "https://www.instagram.com/googlecloud/",
          note: "محتوى عن Cloud Computing وAI وGoogle Cloud.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "AWS re:Post",
          url: "https://repost.aws/",
          note: "مجتمع رسمي لطرح الأسئلة ومناقشة مشكلات AWS والحصول على حلول تقنية.",
        },
        {
          id: "source-community-2",
          title: "Microsoft Q&A",
          url: "https://learn.microsoft.com/en-us/answers/",
          note: "مجتمع متخصص لمناقشة مشكلات Azure وخدمات Microsoft Cloud.",
        },
        {
          id: "source-community-3",
          title: "Google Cloud Community",
          url: "https://www.googlecloudcommunity.com/",
          note: "مجتمع لمناقشة خدمات Google Cloud والتحديات التقنية.",
        },
        {
          id: "source-community-4",
          title: "Reddit Cloud Computing",
          url: "https://www.reddit.com/r/cloudcomputing/",
          note: "مناقشات وتجارب عملية حول Cloud Computing والخدمات السحابية.",
        },
        {
          id: "source-community-5",
          title: "Reddit AWS",
          url: "https://www.reddit.com/r/aws/",
          note: "مجتمع متخصص في AWS وإدارة الموارد السحابية وحل المشكلات.",
        },
        {
          id: "source-community-6",
          title: "Reddit Azure",
          url: "https://www.reddit.com/r/AZURE/",
          note: "مناقشات حول Microsoft Azure والشهادات والخدمات السحابية.",
        },
        {
          id: "source-community-7",
          title: "Reddit Google Cloud",
          url: "https://www.reddit.com/r/googlecloud/",
          note: "تبادل الخبرات والأسئلة المتعلقة بمنصة Google Cloud.",
        },
        {
          id: "source-community-8",
          title: "Cloud Native Computing Foundation",
          url: "https://www.cncf.io/",
          note: "مصدر مهم لتقنيات Cloud Native وKubernetes والبنية التحتية الحديثة.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * مكتبة المعرفة والمفاهيم والاختصارات
     * ----------------------------------------------------- */

    knowledge: [
      {
        id: "knowledge-1",
        title: "Cloud Computing Fundamentals",
        url: "https://www.nist.gov/publications/nist-definition-cloud-computing",
        note: "فهم أساسيات الحوسبة السحابية ومميزاتها ونماذج تقديم الخدمات والبنية التحتية.",
      },
      {
        id: "knowledge-2",
        title: "Cloud Service Models",
        url: "https://aws.amazon.com/types-of-cloud-computing/",
        note: "فهم نماذج IaaS وPaaS وSaaS والاختلافات بينها وحالات الاستخدام.",
      },
      {
        id: "knowledge-3",
        title: "Cloud Deployment Models",
        url: "https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-are-private-public-hybrid-clouds/",
        note: "دراسة Public Cloud وPrivate Cloud وHybrid Cloud وMulti-Cloud.",
      },
      {
        id: "knowledge-4",
        title: "AWS Cloud Architecture",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
        note: "فهم تصميم الأنظمة السحابية على AWS وفق مبادئ الأمان والاعتمادية والأداء والتكلفة.",
      },
      {
        id: "knowledge-5",
        title: "Microsoft Azure Architecture",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "تعلم تصميم البنية التحتية السحابية باستخدام خدمات Azure والمعماريات المرجعية.",
      },
      {
        id: "knowledge-6",
        title: "Google Cloud Architecture",
        url: "https://cloud.google.com/architecture",
        note: "دراسة تصميم الأنظمة وتوزيع الموارد وتحسين الأداء والاعتمادية على Google Cloud.",
      },
      {
        id: "knowledge-7",
        title: "Cloud Networking",
        url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
        note: "فهم الشبكات السحابية وVirtual Private Cloud وSubnets وRouting وInternet Gateways.",
      },
      {
        id: "knowledge-8",
        title: "Virtualization",
        url: "https://www.redhat.com/en/topics/virtualization/what-is-virtualization",
        note: "فهم Virtual Machines وHypervisors وتقنيات المحاكاة الافتراضية.",
      },
      {
        id: "knowledge-9",
        title: "Compute Services",
        url: "https://aws.amazon.com/ec2/",
        note: "دراسة خدمات الحوسبة السحابية وإدارة Virtual Machines وCompute Instances.",
      },
      {
        id: "knowledge-10",
        title: "Cloud Storage",
        url: "https://aws.amazon.com/s3/",
        note: "فهم Object Storage وBlock Storage وFile Storage وإدارة البيانات السحابية.",
      },
      {
        id: "knowledge-11",
        title: "Cloud Databases",
        url: "https://aws.amazon.com/products/databases/",
        note: "دراسة قواعد البيانات السحابية العلائقية وغير العلائقية وخدمات إدارتها.",
      },
      {
        id: "knowledge-12",
        title: "Load Balancing",
        url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html",
        note: "فهم توزيع حركة المرور بين الخوادم وتحسين الأداء والتوافر.",
      },
      {
        id: "knowledge-13",
        title: "Auto Scaling",
        url: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
        note: "إدارة التوسع التلقائي للموارد حسب حجم الاستخدام والطلب.",
      },
      {
        id: "knowledge-14",
        title: "Cloud Security Fundamentals",
        url: "https://cloud.google.com/security",
        note: "فهم مبادئ حماية البيانات والموارد السحابية وإدارة المخاطر الأمنية.",
      },
      {
        id: "knowledge-15",
        title: "Identity and Access Management",
        url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
        note: "إدارة المستخدمين والأدوار والصلاحيات وتطبيق Least Privilege.",
      },
      {
        id: "knowledge-16",
        title: "Cloud IAM on Azure",
        url: "https://learn.microsoft.com/en-us/entra/identity/",
        note: "فهم إدارة الهوية والوصول والمصادقة والصلاحيات داخل Microsoft Cloud.",
      },
      {
        id: "knowledge-17",
        title: "Infrastructure as Code",
        url: "https://developer.hashicorp.com/terraform/intro",
        note: "إدارة وإنشاء البنية التحتية باستخدام ملفات تعريفية قابلة للتكرار والتحكم في الإصدارات.",
      },
      {
        id: "knowledge-18",
        title: "Terraform",
        url: "https://developer.hashicorp.com/terraform/docs",
        note: "تعلم كتابة Terraform Configurations وإدارة الموارد السحابية باستخدام IaC.",
      },
      {
        id: "knowledge-19",
        title: "Ansible",
        url: "https://docs.ansible.com/",
        note: "أتمتة إعداد الخوادم وإدارة التكوينات وتنفيذ المهام التشغيلية.",
      },
      {
        id: "knowledge-20",
        title: "Docker & Containerization",
        url: "https://docs.docker.com/get-started/",
        note: "فهم Containers وImages وDockerfiles وطرق تشغيل التطبيقات داخل الحاويات.",
      },
      {
        id: "knowledge-21",
        title: "Kubernetes",
        url: "https://kubernetes.io/docs/concepts/overview/",
        note: "فهم Container Orchestration وإدارة التطبيقات الموزعة والحاويات.",
      },
      {
        id: "knowledge-22",
        title: "Serverless Computing",
        url: "https://aws.amazon.com/serverless/",
        note: "دراسة تشغيل التطبيقات والخدمات دون إدارة الخوادم مباشرة.",
      },
      {
        id: "knowledge-23",
        title: "Cloud Monitoring",
        url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
        note: "متابعة أداء الموارد السحابية ومراقبة Metrics وLogs وAlerts.",
      },
      {
        id: "knowledge-24",
        title: "Disaster Recovery",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
        note: "تصميم خطط استعادة الأنظمة والبيانات بعد الأعطال والكوارث.",
      },
      {
        id: "knowledge-25",
        title: "High Availability",
        url: "https://learn.microsoft.com/en-us/azure/reliability/",
        note: "تصميم الأنظمة لتقليل وقت التوقف وضمان استمرار الخدمات.",
      },
      {
        id: "knowledge-26",
        title: "Cloud Cost Optimization",
        url: "https://aws.amazon.com/aws-cost-management/",
        note: "تحليل استهلاك الموارد السحابية وتقليل التكاليف دون التأثير على الأداء والاعتمادية.",
      },
      {
        id: "knowledge-27",
        title: "Cloud Migration",
        url: "https://aws.amazon.com/cloud-migration/",
        note: "فهم استراتيجيات نقل التطبيقات والبيانات من مراكز البيانات التقليدية إلى Cloud.",
      },
      {
        id: "knowledge-28",
        title: "Multi-Cloud Architecture",
        url: "https://cloud.google.com/architecture/framework",
        note: "فهم تصميم وإدارة الأنظمة التي تعتمد على أكثر من مزود خدمات سحابية.",
      },
      {
        id: "knowledge-29",
        title: "Cloud Native Architecture",
        url: "https://www.cncf.io/",
        note: "دراسة تصميم التطبيقات الحديثة المعتمدة على Microservices وContainers والخدمات السحابية.",
      },
      {
        id: "knowledge-30",
        title: "Cloud Compliance and Governance",
        url: "https://aws.amazon.com/compliance/",
        note: "فهم سياسات الحوكمة والامتثال وإدارة البيانات والمتطلبات التنظيمية.",
      },
      {
        id: "knowledge-31",
        title: "DNS Management",
        url: "https://developers.cloudflare.com/dns/",
        note: "فهم سجلات DNS وإدارة النطاقات وربط الخدمات السحابية.",
      },
      {
        id: "knowledge-32",
        title: "SSL/TLS and HTTPS",
        url: "https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security",
        note: "فهم تشفير الاتصالات وإدارة الشهادات وتأمين الاتصال بين الخدمات.",
      },
      {
        id: "knowledge-33",
        title: "Cloud Logging",
        url: "https://cloud.google.com/logging/docs",
        note: "جمع وتحليل سجلات الأنظمة والخدمات السحابية لتشخيص المشكلات.",
      },
      {
        id: "knowledge-34",
        title: "Site Reliability Engineering",
        url: "https://sre.google/sre-book/table-of-contents/",
        note: "فهم مبادئ SRE وSLI وSLO وSLA وإدارة اعتمادية الأنظمة.",
      },
      {
        id: "knowledge-35",
        title: "Cloud Design Patterns",
        url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/",
        note: "التعرف على أنماط التصميم المعماري للأنظمة السحابية وحلول المشكلات المتكررة.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: {
      // 3.1 ما قبل البرامج
      beforeSoftware: [
        {
          title: "Manual Server Administration",
          period: "قبل أنظمة إدارة الخوادم الحديثة",
          year: 1950,
          note: "كانت إدارة الحواسيب المركزية تتم من خلال إجراءات تشغيل يدوية، ومتابعة موارد الأجهزة والعمليات وجدولة المهام بواسطة فرق التشغيل.",
          url: "https://www.ibm.com/history/mainframe",
        },
        {
          title: "Paper Infrastructure Documentation",
          period: "قبل أدوات Infrastructure Management",
          year: 1960,
          note: "كانت فرق التشغيل توثق إعدادات الأجهزة والشبكات وعناوين IP وتوصيلات الخوادم وإجراءات الصيانة في سجلات ورقية ومخططات يدوية.",
          url: "https://www.computerhistory.org/",
        },
        {
          title: "Manual Network Configuration",
          period: "قبل أدوات Network Automation",
          year: 1970,
          note: "كان مهندسو الشبكات يضبطون أجهزة الاتصال والمسارات وإعدادات الشبكة يدويًا، ويتابعون الأعطال من خلال الفحص المباشر وسجلات التشغيل.",
          url: "https://www.internetsociety.org/internet/history-internet/",
        },
        {
          title: "Mainframe Operations",
          period: "بدايات الحوسبة المؤسسية",
          year: 1970,
          note: "اعتمدت المؤسسات على فرق تشغيل متخصصة لإدارة الحواسيب المركزية وجدولة الأعمال ومراقبة الموارد والتعامل مع أعطال الأنظمة.",
          url: "https://www.ibm.com/history/mainframe",
        },
        {
          title: "Manual Disaster Recovery Planning",
          period: "قبل أدوات Disaster Recovery Automation",
          year: 1980,
          note: "كانت المؤسسات تضع خطط استعادة الأنظمة والبيانات يدويًا، مع توثيق إجراءات النسخ الاحتياطي ومواقع التشغيل البديلة وخطوات استعادة الخدمة.",
          url: "https://www.nist.gov/",
        },
      ],

      // 3.2 ما قبل الذكاء الاصطناعي
      beforeAI: [
        {
          title: "UNIX",
          year: 1973,
          note: "نظام تشغيل أساسي في تاريخ إدارة الخوادم، ويُستخدم في التعامل مع الملفات والعمليات والصلاحيات والشبكات.",
          url: "https://www.bell-labs.com/our-research/technologies/unix/",
        },
        {
          title: "C",
          year: 1972,
          note: "لغة برمجة منخفضة المستوى تُستخدم في تطوير أنظمة التشغيل والأدوات التي تتعامل مباشرة مع موارد الأجهزة.",
          url: "https://www.iso.org/standard/74528.html",
        },
        {
          title: "Linux",
          year: 1991,
          note: "نظام تشغيل مفتوح المصدر يُستخدم على نطاق واسع في الخوادم وبيئات Cloud Computing وتشغيل الخدمات والبنية التحتية.",
          url: "https://www.kernel.org/",
        },
        {
          title: "Ubuntu Server",
          year: 2004,
          note: "توزيعة Linux مخصصة للخوادم، تُستخدم لتشغيل التطبيقات وإدارة الخدمات والمستخدمين والصلاحيات والشبكات.",
          url: "https://ubuntu.com/server",
        },
        {
          title: "Apache HTTP Server",
          year: 1995,
          note: "خادم ويب لتشغيل المواقع والتطبيقات وإدارة Virtual Hosts وHTTP Requests.",
          url: "https://httpd.apache.org/",
        },
        {
          title: "Amazon Web Services (AWS)",
          year: 2006,
          note: "منصة Cloud Computing متكاملة لإدارة الخوادم والشبكات والتخزين وقواعد البيانات والخدمات السحابية.",
          url: "https://aws.amazon.com/",
        },
        {
          title: "AWS Management Console",
          year: 2006,
          note: "واجهة رسومية لإدارة خدمات وموارد AWS ومتابعة إعدادات البنية التحتية السحابية.",
          url: "https://console.aws.amazon.com/",
        },
        {
          title: "Microsoft Azure",
          year: 2010,
          note: "منصة لإدارة البنية التحتية السحابية والتطبيقات وقواعد البيانات وخدمات المؤسسات.",
          url: "https://azure.microsoft.com/",
        },
        {
          title: "Azure Portal",
          year: 2010,
          note: "واجهة مركزية لإدارة موارد وخدمات Microsoft Azure ومتابعة إعدادات الاشتراكات والموارد السحابية.",
          url: "https://portal.azure.com/",
        },
        {
          title: "Google Cloud Platform",
          year: 2008,
          note: "منصة سحابية لتشغيل التطبيقات وإدارة البيانات والشبكات والخدمات السحابية.",
          url: "https://cloud.google.com/",
        },
        {
          title: "Google Cloud Console",
          year: 2008,
          note: "واجهة رسومية لإدارة مشاريع وخدمات وموارد Google Cloud ومتابعة حالة البنية التحتية.",
          url: "https://console.cloud.google.com/",
        },
        {
          title: "Nginx",
          year: 2004,
          note: "Web Server يُستخدم لإدارة Reverse Proxy وLoad Balancing وتوزيع طلبات HTTP على الخدمات.",
          url: "https://nginx.org/",
        },
        {
          title: "Git",
          year: 2005,
          note: "نظام Version Control لإدارة إصدارات ملفات الإعدادات والأكواد وتتبع التعديلات والتعاون بين فرق البنية التحتية.",
          url: "https://git-scm.com/",
        },
        {
          title: "GitHub",
          year: 2008,
          note: "منصة لاستضافة مستودعات الأكواد وملفات Infrastructure as Code وإدارة Pull Requests والتعاون بين الفرق.",
          url: "https://github.com/",
        },
        {
          title: "CloudFormation",
          year: 2011,
          note: "خدمة AWS لإدارة البنية التحتية باستخدام Templates تصف الموارد السحابية المطلوبة وطريقة إنشائها وإدارتها.",
          url: "https://aws.amazon.com/cloudformation/",
        },
        {
          title: "Terraform",
          year: 2014,
          note: "أداة Infrastructure as Code لإنشاء وإدارة الموارد السحابية باستخدام ملفات Configuration قابلة للمراجعة وإعادة الاستخدام.",
          url: "https://developer.hashicorp.com/terraform",
        },
        {
          title: "Ansible",
          year: 2012,
          note: "أداة Automation لإعداد الخوادم وإدارة Configuration Management وتنفيذ المهام التشغيلية على مجموعة من الأجهزة.",
          url: "https://www.ansible.com/",
        },
        {
          title: "Docker",
          year: 2013,
          note: "منصة لإنشاء وتشغيل وإدارة Containers لتوحيد بيئات تشغيل التطبيقات وتسهيل نشرها.",
          url: "https://www.docker.com/",
        },
        {
          title: "Packer",
          year: 2013,
          note: "أداة لإنشاء Machine Images موحدة للخوادم والأنظمة، لتقليل الاختلاف بين بيئات التطوير والاختبار والإنتاج.",
          url: "https://developer.hashicorp.com/packer",
        },
        {
          title: "Vagrant",
          year: 2010,
          note: "أداة لإنشاء وإدارة بيئات تطوير افتراضية قابلة لإعادة الاستخدام، بهدف توحيد بيئات العمل بين المطورين.",
          url: "https://developer.hashicorp.com/vagrant",
        },
        {
          title: "Kubernetes",
          year: 2014,
          note: "منصة لإدارة وتشغيل وتوسيع التطبيقات المعتمدة على Containers، وإدارة Deployments وServices وScaling.",
          url: "https://kubernetes.io/",
        },
        {
          title: "Prometheus",
          year: 2012,
          note: "نظام Monitoring لجمع Metrics من الخوادم والتطبيقات والبنية التحتية، وإنشاء Alerts عند تجاوز حدود محددة.",
          url: "https://prometheus.io/",
        },
        {
          title: "Grafana",
          year: 2014,
          note: "منصة لإنشاء Dashboards لمراقبة أداء الأنظمة والموارد والخدمات السحابية وعرض Metrics من مصادر متعددة.",
          url: "https://grafana.com/",
        },
        {
          title: "AWS CLI",
          year: 2013,
          note: "واجهة Command Line لإدارة خدمات AWS وتنفيذ العمليات السحابية وأتمتة المهام التشغيلية.",
          url: "https://docs.aws.amazon.com/cli/",
        },
        {
          title: "Azure CLI",
          year: 2016,
          note: "أداة Command Line لإدارة موارد Azure وتنفيذ الأوامر وأتمتة العمليات السحابية.",
          url: "https://learn.microsoft.com/en-us/cli/azure/",
        },
        {
          title: "Google Cloud CLI",
          year: 2013,
          note: "أداة Command Line لإدارة خدمات Google Cloud وتنفيذ الأوامر والعمليات السحابية.",
          url: "https://cloud.google.com/cli",
        },
        {
          title: "Helm",
          year: 2015,
          note: "أداة لإدارة ونشر تطبيقات Kubernetes باستخدام Helm Charts وتنظيم إعدادات Deployment.",
          url: "https://helm.sh/",
        },
        {
          title: "Jenkins",
          year: 2011,
          note: "منصة Automation لتنفيذ عمليات CI/CD وبناء واختبار ونشر التطبيقات والبنية التحتية.",
          url: "https://www.jenkins.io/",
        },
        {
          title: "GitLab CI/CD",
          year: 2012,
          note: "أداة لإنشاء وإدارة Pipelines لأتمتة عمليات التطوير والاختبار والنشر وإدارة Infrastructure Changes.",
          url: "https://docs.gitlab.com/ci/",
        },
        {
          title: "AWS CloudWatch",
          year: 2009,
          note: "خدمة AWS لمراقبة موارد البنية التحتية وجمع Logs وMetrics وإنشاء Alerts ومتابعة أداء الخدمات.",
          url: "https://aws.amazon.com/cloudwatch/",
        },
        {
          title: "Cloudflare",
          year: 2009,
          note: "منصة لإدارة DNS وCDN وTraffic وCaching وحماية التطبيقات والخدمات من التهديدات والهجمات.",
          url: "https://www.cloudflare.com/",
        },
        {
          title: "Postman",
          year: 2012,
          note: "أداة لاختبار APIs والتحقق من التكامل بين الخدمات والتطبيقات السحابية وإرسال HTTP Requests.",
          url: "https://www.postman.com/",
        },
        {
          title: "Elastic Stack (ELK)",
          year: 2010,
          note: "مجموعة أدوات لجمع وتحليل وفهرسة سجلات الأنظمة والخدمات، وتسهيل اكتشاف المشكلات التشغيلية.",
          url: "https://www.elastic.co/elastic-stack",
        },
        {
          title: "AWS Trusted Advisor",
          year: 2013,
          note: "خدمة لمراجعة إعدادات AWS واكتشاف فرص تحسين الأمان والأداء والموثوقية والتكلفة.",
          url: "https://aws.amazon.com/premiumsupport/technology/trusted-advisor/",
        },
        {
          title: "AWS Cost Explorer",
          year: 2013,
          note: "أداة لتحليل تكاليف AWS ومتابعة استهلاك الموارد والإنفاق السحابي وتحديد اتجاهات التكلفة.",
          url: "https://aws.amazon.com/aws-cost-management/aws-cost-explorer/",
        },
        {
          title: "Docker Compose",
          year: 2014,
          note: "أداة لإدارة وتشغيل تطبيقات متعددة الخدمات مثل Backend وDatabase وRedis باستخدام ملف إعداد واحد.",
          url: "https://docs.docker.com/compose/",
        },
        {
          title: "OpenTelemetry",
          year: 2019,
          note: "معيار ومجموعة أدوات لجمع بيانات Observability مثل Traces وMetrics وLogs وتحليل أداء الخدمات.",
          url: "https://opentelemetry.io/",
        },
        {
          title: "GitHub Actions",
          year: 2018,
          note: "خدمة لأتمتة Workflows الخاصة بالاختبارات والبناء والنشر وإدارة البنية التحتية من خلال GitHub.",
          url: "https://github.com/features/actions",
        },
        {
          title: "Pulumi",
          year: 2017,
          note: "منصة Infrastructure as Code تتيح إدارة الموارد السحابية باستخدام لغات برمجة مثل TypeScript وPython وGo وC#.",
          url: "https://www.pulumi.com/",
        },
        {
          title: "Azure Monitor",
          year: 2018,
          note: "خدمة لمراقبة أداء وموثوقية موارد وخدمات Azure وتحليل Logs وMetrics والبيانات التشغيلية.",
          url: "https://azure.microsoft.com/en-us/products/monitor",
        },
        {
          title: "Google Cloud Monitoring",
          year: 2018,
          note: "خدمة لمراقبة موارد Google Cloud والتطبيقات وإعداد Alerts وتحليل مؤشرات الأداء.",
          url: "https://cloud.google.com/monitoring",
        },
        {
          title: "Infracost",
          year: 2019,
          note: "أداة لتقدير تكاليف البنية التحتية السحابية قبل تنفيذ تغييرات Terraform، ومساعدة الفرق على مراجعة أثر التغييرات على الميزانية.",
          url: "https://www.infracost.io/",
        },
        {
          title: "Trivy",
          year: 2019,
          note: "أداة Security Scanner لفحص صور Containers ومستودعات الأكواد وإعدادات Infrastructure as Code واكتشاف الثغرات والمخاطر.",
          url: "https://trivy.dev/",
        },
        {
          title: "Visual Studio Code",
          year: 2015,
          note: "محرر أكواد لكتابة ومراجعة ملفات Terraform وYAML وJSON وPython وShell Scripts وإدارة Extensions الخاصة بالبنية التحتية.",
          url: "https://code.visualstudio.com/",
        },
        {
          title: "Podman",
          year: 2018,
          note: "أداة لإدارة وتشغيل Containers وPods، وتوفر بديلًا متوافقًا مع كثير من استخدامات Docker.",
          url: "https://podman.io/",
        },
        {
          title: "OpenTofu",
          year: 2023,
          note: "أداة Infrastructure as Code مفتوحة المصدر ومتوافقة مع Terraform، تُستخدم لإدارة الموارد السحابية باستخدام Declarative Configuration.",
          url: "https://opentofu.org/",
        },
        {
          title: "Argo CD",
          year: 2018,
          note: "أداة GitOps لإدارة ونشر تطبيقات Kubernetes ومزامنة حالة الكلاستر مع الإعدادات المحفوظة في Git.",
          url: "https://argo-cd.readthedocs.io/",
        },
        {
          title: "Crossplane",
          year: 2018,
          note: "منصة Control Plane مبنية على Kubernetes لإدارة موارد البنية التحتية السحابية من خلال Kubernetes APIs.",
          url: "https://www.crossplane.io/",
        },
      ],

      // 3.3 الذكاء الاصطناعي
      ai: [
        {
          title: "ChatGPT",
          year: 2022,
          note: "مساعد AI يستخدمه مهندسو البنية التحتية لفهم Architecture Diagrams وشرح إعدادات Cloud وكتابة Scripts وتحليل Logs ومراجعة خطط Deployment. يجب مراجعة الأوامر والتغييرات قبل تنفيذها على Production.",
          url: "https://chatgpt.com/",
        },
        {
          title: "GitHub Copilot",
          year: 2022,
          note: "مساعد برمجي يستخدم داخل IDE لكتابة ومراجعة Terraform وYAML وPython وShell Scripts، وشرح إعدادات البنية التحتية والمساعدة في بناء CI/CD Pipelines.",
          url: "https://github.com/features/copilot",
        },
        {
          title: "Amazon Q Developer",
          year: 2023,
          note: "مساعد AI من AWS يساعد مهندسي Cloud وDevOps في فهم خدمات AWS وكتابة الأكواد وتحليل الأخطاء والتعامل مع البنية التحتية السحابية.",
          url: "https://aws.amazon.com/q/developer/",
        },
        {
          title: "Google Gemini",
          year: 2023,
          note: "مساعد AI لتحليل مستندات البنية التحتية وشرح إعدادات Cloud وكتابة Scripts ومراجعة حلول التشغيل والأتمتة.",
          url: "https://gemini.google.com/",
        },
        {
          title: "Claude",
          year: 2023,
          note: "نموذج AI يستخدم في تحليل Infrastructure Architecture وشرح Terraform وKubernetes Configurations ومراجعة Scripts وتفسير Logs والمساعدة في تحليل الأعطال.",
          url: "https://claude.ai/",
        },
        {
          title: "Cursor",
          year: 2023,
          note: "AI Code Editor يساعد مهندس البنية التحتية في فهم مستودعات Infrastructure as Code وتعديل ملفات Terraform وHelm وKubernetes وإجراء تغييرات متعددة الملفات.",
          url: "https://cursor.com/",
        },
        {
          title: "Windsurf",
          year: 2024,
          note: "بيئة تطوير مدعومة بالذكاء الاصطناعي تساعد في فهم مشروعات Infrastructure as Code وتعديل الملفات وتنفيذ مهام برمجية متعددة الخطوات.",
          url: "https://windsurf.com/",
        },
        {
          title: "Gemini Code Assist",
          year: 2024,
          note: "مساعد برمجي من Google يساعد في كتابة ومراجعة الأكواد وملفات Configuration وScripts، مع تكاملات مناسبة لبيئات Google Cloud.",
          url: "https://cloud.google.com/products/gemini/code-assist",
        },
        {
          title: "Microsoft Copilot for Azure",
          year: 2024,
          note: "مساعد AI داخل منظومة Azure يساعد مهندسي Cloud على فهم الموارد والخدمات واستكشاف المشكلات والحصول على إرشادات لإدارة البنية التحتية. يجب مراجعة التغييرات المقترحة قبل تطبيقها.",
          url: "https://learn.microsoft.com/en-us/azure/copilot/overview",
        },
        {
          title: "Datadog Bits AI",
          year: 2024,
          note: "مساعد AI ضمن منظومة Datadog يساعد فرق SRE وOperations في تحليل Observability Data وLogs وMetrics وTraces وفهم أسباب الأعطال ومتابعة الحوادث.",
          url: "https://www.datadoghq.com/product/bits-ai/",
        },
        {
          title: "Dynatrace Davis AI",
          year: 2017,
          note: "محرك AI ضمن منصة Dynatrace لتحليل بيانات Monitoring وربط الأحداث ومؤشرات الأداء والمساعدة في تحديد الأسباب الجذرية للمشكلات التشغيلية.",
          url: "https://www.dynatrace.com/platform/artificial-intelligence/",
        },
        {
          title: "PagerDuty AIOps",
          year: 2019,
          note: "مجموعة قدرات AI وAutomation لإدارة التنبيهات وتقليل Alert Noise وربط الأحداث المتشابهة ومساعدة فرق Incident Response في تحديد أولويات الأعطال.",
          url: "https://www.pagerduty.com/platform/aiops/",
        },
        {
          title: "Harness AI",
          year: 2023,
          note: "قدرات AI ضمن منصة Harness لدعم عمليات Software Delivery وCI/CD ومراجعة التغييرات وتحسين عمليات الاختبار والنشر.",
          url: "https://www.harness.io/",
        },
        {
          title: "Pulumi Neo",
          year: 2024,
          note: "مساعد وAgent متخصص في أعمال Infrastructure as Code، يساعد في فهم وإدارة موارد البنية التحتية وتنفيذ مهام Pulumi مع إمكانية مراجعة التغييرات.",
          url: "https://www.pulumi.com/neo/",
        },
        {
          title: "Claude Code",
          year: 2025,
          note: "Coding Agent يعمل من خلال Terminal وبيئة التطوير، ويمكنه قراءة مستودعات Terraform وAnsible وKubernetes، وتعديل ملفات البنية التحتية وتشغيل الاختبارات وتحليل أخطاء التنفيذ. لا ينبغي منحه صلاحيات Production غير مقيدة.",
          url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        },
        {
          title: "OpenAI Codex",
          year: 2025,
          note: "Coding Agent لتنفيذ مهام هندسة البرمجيات، مثل مراجعة Infrastructure Repositories وتعديل Scripts وConfiguration Files وتشغيل الاختبارات وإعداد تغييرات قابلة للمراجعة.",
          url: "https://openai.com/codex/",
        },
        {
          title: "Google Antigravity",
          year: 2025,
          note: "بيئة تطوير Agent-First من Google تسمح بتفويض مهام برمجية متعددة الخطوات إلى Agents، ويمكن الاستفادة منها في تطوير Scripts وإدارة ملفات البنية التحتية ضمن حدود الصلاحيات الممنوحة.",
          url: "https://antigravity.google/",
        },
        {
          title: "OpenCode",
          year: 2025,
          note: "Coding Agent مفتوح المصدر يعمل من خلال Terminal، ويدعم نماذج مختلفة لتنفيذ مهام مثل فهم Infrastructure Repositories وكتابة Scripts ومراجعة التغييرات.",
          url: "https://opencode.ai/",
        },
        {
          title: "Cline",
          year: 2024,
          note: "Coding Agent داخل VS Code يساعد في تعديل ملفات Terraform وYAML وPython وتشغيل أوامر Terminal، مع إمكانية طلب موافقة المطور قبل تنفيذ الأوامر والتغييرات.",
          url: "https://cline.bot/",
        },
        {
          title: "Amazon Q Developer for AWS Operations",
          year: 2024,
          note: "استخدام قدرات Amazon Q في فهم موارد AWS والمساعدة في استكشاف مشكلات التشغيل وتحليل إعدادات الخدمات وتقديم إرشادات حول إدارة الموارد السحابية.",
          url: "https://docs.aws.amazon.com/amazonq/latest/qdeveloper-ug/what-is.html",
        },
        {
          title: "Google Gemini Cloud Assist",
          year: 2024,
          note: "مساعد AI متخصص في Google Cloud، يساعد الفرق في استكشاف الموارد وتحليل البنية التحتية وتقديم إرشادات لتحسين التشغيل والأمان والتكلفة.",
          url: "https://cloud.google.com/products/gemini/cloud-assist",
        },
        {
          title: "MCP Servers for Cloud Infrastructure",
          year: 2024,
          note: "استخدام Model Context Protocol لربط AI Agents بأدوات Cloud وInfrastructure APIs، بحيث يستطيع الوكيل قراءة الموارد أو طلب تنفيذ عمليات محددة وفق صلاحيات وسياسات واضحة.",
          url: "https://modelcontextprotocol.io/",
        },
        {
          title: "StackGen Aiden",
          year: 2025,
          note: "منصة AI Agents لأعمال Platform Engineering وInfraOps، تساعد في تحويل طلبات البنية التحتية إلى Terraform أو OpenTofu، ومراجعة السياسات واكتشاف Infrastructure Drift وإدارة عمليات الإصلاح تحت ضوابط الحوكمة.",
          url: "https://stackgen.com/",
        },
        {
          title: "env0 AI",
          year: 2025,
          note: "قدرات AI لدعم إدارة Infrastructure as Code، ومساعدة الفرق في فهم Terraform وتخطيط التغييرات وإدارة عمليات Provisioning والحوكمة.",
          url: "https://www.env0.com/",
        },
        {
          title: "Kubernetes AI Assistants",
          year: 2025,
          note: "استخدام AI Assistants لفهم Kubernetes Manifests وتحليل Events وLogs ومساعدة مهندسي Platform Engineering في تشخيص مشكلات Pods وDeployments وCluster Configuration. يجب التحقق من الأوامر قبل تنفيذها.",
          url: "https://kubernetes.io/docs/",
        },
        {
          title: "AWS DevOps Agent",
          year: 2026,
          note: "Agent متخصص في عمليات DevOps يساعد في التحقيق في المشكلات التشغيلية وربط البيانات من مصادر المراقبة والأنظمة المختلفة وتسريع تحليل الأسباب الجذرية للحوادث.",
          url: "https://aws.amazon.com/",
        },
        {
          title: "Datadog Bits AI SRE",
          year: 2026,
          note: "قدرات Agentic AI لمساعدة فرق SRE في التحقيق في الحوادث وتحليل مؤشرات الأداء والـLogs والـTraces وربط الأدلة لتحديد أسباب المشكلات التشغيلية.",
          url: "https://www.datadoghq.com/product/bits-ai/",
        },

        {
          title: "Azure SRE Agent",
          year: 2025,
          url: "https://azure.microsoft.com/en-us/products/sre-agent",
          note: "وكيل AI متخصص في Site Reliability Engineering، يراقب التطبيقات وموارد Azure، ويحقق في الحوادث من خلال ربط Alerts وLogs وMetrics وDeployments، ويحدد الأسباب المحتملة ويقترح أو ينفذ إجراءات المعالجة وفق الصلاحيات والسياسات المحددة.",
        },
        {
          title: "K8sGPT",
          year: 2023,
          url: "https://k8sgpt.ai/",
          note: "أداة AI متخصصة في Kubernetes تعمل من خلال CLI أو Operator داخل Cluster، وتفحص Pods وNodes وDeployments وServices لاكتشاف المشكلات وشرح أسبابها بلغة واضحة واقتراح خطوات الإصلاح. تدعم ربط نماذج AI خارجية أو محلية، وتوفر Auto Remediation تجريبية لبعض الموارد.",
        },
        {
          title: "Robusta HolmesGPT",
          year: 2023,
          url: "https://holmesgpt.dev/",
          note: "وكيل AI متخصص في Kubernetes وSRE، يحقق في Alerts والحوادث من خلال فحص Cluster Resources وEvents وPod Logs وربطها بمصادر المراقبة مثل Prometheus وGrafana، ثم يقدم Root Cause Analysis ونتائج التحقيق لفريق التشغيل.",
        },
        {
          title: "Grafana Assistant",
          year: 2025,
          url: "https://grafana.com/docs/grafana-cloud/platform/grafana-assistant/introduction/",
          note: "وكيل AI مدمج في Grafana يتيح لمهندس Infrastructure وSRE الاستعلام باللغة الطبيعية عن Metrics وLogs وTraces وProfiles، وإنشاء Dashboards وQueries، وفهم حالة الخدمات وتشخيص مشكلات التشغيل من خلال بيانات المراقبة الفعلية.",
        },
        {
          title: "Grafana Assistant Investigations",
          year: 2026,
          url: "https://grafana.com/docs/grafana-cloud/platform/grafana-assistant/platform/investigation/",
          note: "قدرة Agentic متخصصة في التحقيق متعدد الخطوات في الحوادث التشغيلية، تربط Metrics وLogs وTraces وProfiles، وتختبر فرضيات أسباب الأعطال، وتجمع الأدلة وتصدر تقريرًا منظمًا بالنتائج والأسباب المحتملة وخطوات المتابعة.",
        },
        {
          title: "Grafana Assistant Watchers",
          year: 2026,
          url: "https://grafana.com/docs/grafana-cloud/platform/grafana-assistant/platform/watchers/",
          note: "وكلاء مراقبة مستمرون يعملون وفق جدول زمني لمتابعة صحة الخدمات ومؤشرات الأداء، ويحولون وصف المهندس باللغة الطبيعية إلى Checks وQueries فعلية، ثم يكتشفون التغيرات غير المعتادة ويرسلون التنبيهات عند الحاجة إلى التحقيق.",
        },
        {
          title: "New Relic Autopilot",
          year: 2025,
          url: "https://docs.newrelic.com/docs/agentic-ai/autopilot/overview/",
          note: "وكيل AI متخصص في Incident Management وSRE، يحلل Telemetry وMetrics وLogs وDistributed Traces، ويربط التغيرات التشغيلية بعمليات النشر والاعتماديات، ويساعد في Alert Triage وRoot Cause Analysis واقتراح إجراءات المعالجة التي يراجعها المهندس قبل تنفيذها.",
        },
        {
          title: "Dynatrace Domain-Specific Agents",
          year: 2026,
          url: "https://www.dynatrace.com/news/press-release/dynatrace-introduces-domain-specific-agents/",
          note: "مجموعة وكلاء AI متخصصة لدعم فرق SRE وDevelopment وSecurity، تعتمد على Dynatrace Intelligence لتحليل بيانات Observability الحية وفهم العلاقات بين الخدمات والتطبيقات، والتحقيق في المشكلات وتنفيذ إجراءات تشغيلية محكومة بالسياسات.",
        },
        {
          title: "Dynatrace SRE Agent",
          year: 2026,
          url: "https://www.dynatrace.com/news/press-release/dynatrace-introduces-domain-specific-agents/",
          note: "وكيل متخصص في Site Reliability Engineering، يستخدم بيانات Observability وTopology وDependencies للتحقيق في الأعطال وتحليل الأسباب الجذرية وتحديد نطاق التأثير، ودعم تنفيذ إجراءات المعالجة ضمن ضوابط التشغيل والحوكمة.",
        },
        {
          title: "StackGen Aiden OS",
          year: 2026,
          url: "https://stackgen.com/platform",
          note: "منصة Agentic Operations تجمع وكلاء AI لأعمال DevOps وPlatform Engineering وSRE، وتوفر Operational Context موحدًا من Infrastructure وKubernetes وCI/CD وObservability، مع Policy as Code وIdentity Controls وHuman Approvals وسجلات تدقيق لكل إجراء ينفذه الوكيل.",
        },
        {
          title: "StackGen Aiden for InfraOps",
          year: 2026,
          url: "https://stackgen.com/",
          note: "وكيل متخصص في Infrastructure Operations يحول طلبات إنشاء البنية التحتية المكتوبة باللغة الطبيعية إلى Terraform أو OpenTofu، ويستخدم Approved Modules وPolicies الخاصة بالمؤسسة، ويكتشف Infrastructure Drift ويساعد في تصحيحه مع مراجعة التغييرات وسجل تدقيق.",
        },
        {
          title: "StackGen Aiden for SRE",
          year: 2026,
          url: "https://stackgen.com/",
          note: "وكيل AI متخصص في Site Reliability Engineering، يفرز التنبيهات وفق SLOs وSeverity وBlast Radius، ويربط Metrics وLogs وTraces بالتغييرات وعمليات النشر، ويحقق في Root Causes ويقترح إجراءات Remediation تتطلب موافقة بشرية حسب إعدادات المؤسسة.",
        },
        {
          title: "StackGen Aiden for DevOps",
          year: 2026,
          url: "https://stackgen.com/platform",
          note: "وكيل متخصص في DevOps Workflows يساعد في تحليل CI/CD Pipelines وفهم تأثير تغييرات Infrastructure وApplication Deployments، والتحقق من السياسات والاعتماديات قبل تنفيذ المهام التشغيلية، مع تسجيل القرارات والإجراءات.",
        },
        {
          title: "Pulumi Agents",
          year: 2026,
          url: "https://www.pulumi.com/docs/ai/agents/",
          note: "منظومة AI Agents متخصصة في Infrastructure as Code، تتيح تفويض مهام مثل التحقيق في فشل Deployments والاستجابة للحوادث ومراجعة Dependency Upgrades وفحص Infrastructure Drift. تستخدم الوكلاء المستودعات والأدوات المتصلة، ويمكنها فتح Pull Requests لمراجعة التغييرات قبل نشرها.",
        },
        {
          title: "AWS Ops Agent",
          year: 2026,
          url: "https://aws.amazon.com/ops-agent/",
          note: "وكيل AI متطور لعمليات DevOps وSRE، يراجع مخاطر تغييرات الأكواد قبل النشر، ويحقق في الحوادث ويربط Telemetry وCode Changes وDeployment History عبر AWS وMulti-Cloud وOn-Premises، كما يسمح بإنشاء Custom Agents لتنفيذ مهام تشغيلية دورية أو استجابة للأحداث.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Deploy a Cloud Virtual Machine",
        url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/EC2_GetStarted.html",
        note: "إنشاء Virtual Machine على AWS EC2 وتجهيز نظام Linux وتثبيت Web Server وتشغيل تطبيق تجريبي.",
      },
      {
        id: "practice-2",
        title: "AWS VPC Network Architecture",
        url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
        note: "تصميم شبكة سحابية متكاملة باستخدام VPC وPublic Subnets وPrivate Subnets وRoute Tables وInternet Gateway.",
      },
      {
        id: "practice-3",
        title: "Cloud Storage Management",
        url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
        note: "إنشاء S3 Buckets وإدارة الملفات والصلاحيات وسياسات الوصول والتخزين.",
      },
      {
        id: "practice-4",
        title: "Cloud Database Deployment",
        url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Welcome.html",
        note: "إنشاء قاعدة بيانات RDS وربطها بتطبيق تجريبي وإعداد النسخ الاحتياطي ومراجعة إعدادات الاتصال.",
      },
      {
        id: "practice-5",
        title: "Load Balancer Configuration",
        url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html",
        note: "إعداد Application Load Balancer وتوزيع الطلبات على أكثر من EC2 Instance واختبار توزيع حركة المرور.",
      },
      {
        id: "practice-6",
        title: "Auto Scaling Implementation",
        url: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/what-is-amazon-ec2-auto-scaling.html",
        note: "إنشاء Auto Scaling Group وإعداد سياسات التوسع والتقليص حسب استخدام الموارد.",
      },
      {
        id: "practice-7",
        title: "Infrastructure as Code with Terraform",
        url: "https://developer.hashicorp.com/terraform/tutorials",
        note: "إنشاء وإدارة موارد AWS أو Azure باستخدام Terraform وتنظيم الملفات والمتغيرات وإدارة State.",
      },
      {
        id: "practice-8",
        title: "Configuration Management with Ansible",
        url: "https://docs.ansible.com/ansible/latest/getting_started/index.html",
        note: "إنشاء Ansible Playbooks لأتمتة إعداد Linux Servers وتثبيت البرامج وإدارة الإعدادات.",
      },
      {
        id: "practice-9",
        title: "Docker Container Deployment",
        url: "https://docs.docker.com/get-started/",
        note: "إنشاء Dockerfile وتحويل تطبيق إلى Container وتشغيله وإدارة Images وVolumes وNetworks.",
      },
      {
        id: "practice-10",
        title: "Kubernetes Cluster Deployment",
        url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
        note: "إنشاء بيئة Kubernetes تجريبية ونشر التطبيقات وإدارة Pods وDeployments وServices.",
      },
      {
        id: "practice-11",
        title: "CI/CD Pipeline Implementation",
        url: "https://docs.github.com/en/actions",
        note: "إنشاء GitHub Actions Workflow لتنفيذ Build وTesting وDeployment تلقائيًا عند تحديث الكود.",
      },
      {
        id: "practice-12",
        title: "Serverless Application Deployment",
        url: "https://docs.aws.amazon.com/lambda/latest/dg/welcome.html",
        note: "إنشاء تطبيق Serverless باستخدام AWS Lambda وربطه بـ API Gateway واختبار تنفيذ الوظائف.",
      },
      {
        id: "practice-13",
        title: "Cloud Monitoring Dashboard",
        url: "https://grafana.com/docs/grafana/latest/",
        note: "إنشاء Dashboard لمتابعة CPU وMemory وDisk Usage وNetwork Traffic باستخدام Prometheus وGrafana.",
      },
      {
        id: "practice-14",
        title: "Centralized Logging System",
        url: "https://www.elastic.co/guide/index.html",
        note: "إنشاء نظام مركزي لجمع وتحليل Logs من عدة Servers وتسهيل تتبع الأخطاء.",
      },
      {
        id: "practice-15",
        title: "Cloud Security Implementation",
        url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
        note: "إعداد IAM Users وRoles وPolicies وتطبيق Least Privilege ومراجعة صلاحيات الوصول.",
      },
      {
        id: "practice-16",
        title: "Cloud Backup and Recovery",
        url: "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html",
        note: "إنشاء سياسات Backup للموارد وقواعد البيانات وتجربة استعادة البيانات والتحقق من سلامتها.",
      },
      {
        id: "practice-17",
        title: "High Availability Architecture",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
        note: "تصميم تطبيق يعمل عبر أكثر من Availability Zone مع Load Balancing وآليات التعافي من الأعطال.",
      },
      {
        id: "practice-18",
        title: "Cloud Migration Project",
        url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-portfolio-assessment-guide/welcome.html",
        note: "إعداد خطة نقل تطبيق من بيئة Local أو On-Premises إلى Cloud مع تقييم الموارد والاعتماديات والمخاطر.",
      },
      {
        id: "practice-19",
        title: "DNS and Domain Configuration",
        url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/Welcome.html",
        note: "إعداد Domain وDNS Records وربط النطاق بخدمات الاستضافة السحابية واختبار Resolution.",
      },
      {
        id: "practice-20",
        title: "SSL/TLS Certificate Configuration",
        url: "https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html",
        note: "إعداد شهادات SSL/TLS وربطها بالخدمات السحابية وتفعيل HTTPS والتحقق من صلاحية الشهادات.",
      },
      {
        id: "practice-21",
        title: "Cloud Cost Optimization Project",
        url: "https://docs.aws.amazon.com/cost-management/latest/userguide/what-is-costmanagement.html",
        note: "تحليل استهلاك الموارد السحابية واكتشاف الموارد غير المستخدمة وتحديد فرص تقليل التكاليف.",
      },
      {
        id: "practice-22",
        title: "Multi-Cloud Infrastructure",
        url: "https://cloud.google.com/architecture",
        note: "تصميم مشروع تجريبي يوضح التعامل مع خدمات من أكثر من Cloud Provider ودراسة متطلبات التكامل والإدارة.",
      },
      {
        id: "practice-23",
        title: "Cloud Infrastructure Security Audit",
        url: "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html",
        note: "مراجعة إعدادات الأمان والصلاحيات والتشفير والشبكات واكتشاف الإعدادات غير الآمنة.",
      },
      {
        id: "practice-24",
        title: "Cloud Infrastructure Automation",
        url: "https://developer.hashicorp.com/terraform",
        note: "بناء مشروع متكامل ينشئ الشبكات والخوادم وقواعد البيانات تلقائيًا باستخدام Terraform.",
      },
      {
        id: "practice-25",
        title: "Azure Cloud Infrastructure Project",
        url: "https://learn.microsoft.com/en-us/azure/architecture/",
        note: "إنشاء بيئة Azure تشمل Virtual Network وVirtual Machines وStorage Account ومراقبة الموارد.",
      },
      {
        id: "practice-26",
        title: "Google Cloud Infrastructure Project",
        url: "https://cloud.google.com/docs",
        note: "نشر تطبيق على Google Cloud باستخدام Compute Engine وCloud Storage وCloud Monitoring.",
      },
      {
        id: "practice-27",
        title: "Cloud Disaster Recovery Simulation",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr.html",
        note: "محاكاة تعطل خدمة سحابية واختبار إجراءات الاستعادة وقياس Recovery Time Objective وRecovery Point Objective.",
      },
      {
        id: "practice-28",
        title: "Cloud Networking Troubleshooting Lab",
        url: "https://learn.microsoft.com/en-us/azure/network-watcher/network-watcher-overview",
        note: "تنفيذ تجارب على مشكلات الاتصال وRouting وDNS وFirewall باستخدام أدوات فحص الشبكات السحابية.",
      },
      {
        id: "practice-29",
        title: "Cloud Cost Monitoring Dashboard",
        url: "https://cloud.google.com/billing/docs",
        note: "إنشاء تقرير لمراقبة استهلاك الخدمات والتكاليف ومقارنة الاستخدام الفعلي بالميزانية المحددة.",
      },
      {
        id: "practice-30",
        title: "Complete Cloud Engineer Portfolio",
        url: "https://github.com/",
        note: "إنشاء Portfolio يحتوي على مشروعات AWS وAzure أو GCP وTerraform وDocker وMonitoring مع توثيق المعمارية وخطوات التنفيذ والنتائج.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Cloud Virtual Machine Connection Failure",
        url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html",
        note: "مراجعة حالة Instance وإعدادات الشبكة وSecurity Groups وNetwork ACLs ومفاتيح الاتصال وحالة نظام التشغيل.",
      },
      {
        id: "troubleshooting-2",
        title: "EC2 Instance Status Check Failure",
        url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html",
        note: "تحليل System Status Checks وInstance Status Checks ومراجعة مشكلات النظام والشبكة والموارد.",
      },
      {
        id: "troubleshooting-3",
        title: "High CPU Utilization",
        url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html",
        note: "تحليل العمليات التي تستهلك المعالج ومراجعة أحمال التطبيقات وإعدادات الموارد والتوسع التلقائي.",
      },
      {
        id: "troubleshooting-4",
        title: "High Memory Usage",
        url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Install-CloudWatch-Agent.html",
        note: "تحليل استهلاك الذاكرة ومراجعة العمليات والتطبيقات وتحديد تسريبات الذاكرة وتحسين توزيع الموارد.",
      },
      {
        id: "troubleshooting-5",
        title: "Disk Space Running Out",
        url: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recognize-expanded-volume-linux.html",
        note: "فحص استخدام Disk Space وملفات Logs والملفات المؤقتة ومراجعة حجم Storage وتوسيع المساحة عند الحاجة.",
      },
      {
        id: "troubleshooting-6",
        title: "VPC Network Connectivity Issues",
        url: "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-troubleshooting.html",
        note: "مراجعة Subnets وRoute Tables وSecurity Groups وNetwork ACLs وInternet Gateway وإعدادات الاتصال.",
      },
      {
        id: "troubleshooting-7",
        title: "DNS Resolution Failure",
        url: "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting.html",
        note: "مراجعة DNS Records وNameservers وTTL وإعدادات DNS Resolver والتحقق من صحة النطاق.",
      },
      {
        id: "troubleshooting-8",
        title: "Load Balancer Health Check Failure",
        url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
        note: "مراجعة Health Check Path وPort وTarget Status واستجابة التطبيق وإعدادات الشبكة.",
      },
      {
        id: "troubleshooting-9",
        title: "Auto Scaling Not Working",
        url: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/CHAP_Troubleshooting.html",
        note: "مراجعة Scaling Policies وCloudWatch Alarms وLaunch Templates والحدود المسموح بها للموارد.",
      },
      {
        id: "troubleshooting-10",
        title: "S3 Access Denied",
        url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html",
        note: "مراجعة IAM Policies وBucket Policies وObject Ownership وBlock Public Access وإعدادات التشفير.",
      },
      {
        id: "troubleshooting-11",
        title: "Database Connection Timeout",
        url: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html",
        note: "مراجعة Database Availability وSecurity Groups وConnection Strings وNetwork Routing واستهلاك الاتصالات.",
      },
      {
        id: "troubleshooting-12",
        title: "Terraform State Lock Error",
        url: "https://developer.hashicorp.com/terraform/language/state/locking",
        note: "مراجعة حالة State Lock والتأكد من عدم وجود عمليات Terraform متزامنة ومعالجة القفل وفق آلية التخزين المستخدمة.",
      },
      {
        id: "troubleshooting-13",
        title: "Terraform Resource Drift",
        url: "https://developer.hashicorp.com/terraform/tutorials/state/resource-drift",
        note: "مقارنة الحالة الفعلية للبنية التحتية مع Terraform State وتحليل التغييرات الخارجية قبل تنفيذ أي تعديل.",
      },
      {
        id: "troubleshooting-14",
        title: "Terraform Provider Authentication Failure",
        url: "https://developer.hashicorp.com/terraform/language/providers/configuration",
        note: "مراجعة إعدادات Provider وCredentials وIAM Permissions ومتغيرات البيئة وصلاحية بيانات المصادقة.",
      },
      {
        id: "troubleshooting-15",
        title: "Docker Container Exits Unexpectedly",
        url: "https://docs.docker.com/engine/containers/troubleshooting/",
        note: "تحليل Container Logs وExit Codes وEntrypoint وEnvironment Variables واستهلاك الموارد.",
      },
      {
        id: "troubleshooting-16",
        title: "Docker Image Build Failure",
        url: "https://docs.docker.com/build/",
        note: "مراجعة Dockerfile وBuild Context وDependencies وصلاحية الملفات ومشكلات تنزيل Images.",
      },
      {
        id: "troubleshooting-17",
        title: "Kubernetes Pod CrashLoopBackOff",
        url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/",
        note: "مراجعة Container Logs وEvents وReadiness وLiveness Probes وإعدادات الموارد واعتماديات التطبيق.",
      },
      {
        id: "troubleshooting-18",
        title: "Kubernetes Pod Pending",
        url: "https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/",
        note: "مراجعة Node Resources وScheduling Constraints وPersistent Volume Claims وTaints وTolerations.",
      },
      {
        id: "troubleshooting-19",
        title: "Kubernetes Service Connectivity Failure",
        url: "https://kubernetes.io/docs/concepts/services-networking/service/",
        note: "مراجعة Service Selectors وEndpoints وPorts وNetwork Policies وإعدادات DNS داخل Cluster.",
      },
      {
        id: "troubleshooting-20",
        title: "CI/CD Pipeline Failure",
        url: "https://docs.github.com/en/actions/how-tos/monitor-workflows",
        note: "تحليل Pipeline Logs ومراجعة Dependencies وEnvironment Variables وPermissions وخطوات Build وDeployment.",
      },
      {
        id: "troubleshooting-21",
        title: "Cloud Deployment Failure",
        url: "https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting.html",
        note: "مراجعة Deployment Logs وIAM Roles وإعدادات البيئة والاعتماديات وحالة الموارد قبل إعادة النشر.",
      },
      {
        id: "troubleshooting-22",
        title: "SSL Certificate Expiration",
        url: "https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting.html",
        note: "مراجعة صلاحية الشهادة وإعدادات التجديد التلقائي وربط الشهادة بالخدمة والتأكد من سلسلة الثقة.",
      },
      {
        id: "troubleshooting-23",
        title: "CloudWatch Monitoring Data Missing",
        url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/troubleshooting-CloudWatch-Agent.html",
        note: "مراجعة CloudWatch Agent وIAM Permissions وMetrics Configuration وNetwork Connectivity.",
      },
      {
        id: "troubleshooting-24",
        title: "Prometheus Targets Down",
        url: "https://prometheus.io/docs/prometheus/latest/configuration/configuration/",
        note: "مراجعة Scrape Configuration وTarget Availability وNetwork Connectivity وExporters.",
      },
      {
        id: "troubleshooting-25",
        title: "Grafana Dashboard Not Showing Data",
        url: "https://grafana.com/docs/grafana/latest/troubleshooting/",
        note: "مراجعة Data Sources وQueries وDashboard Variables واتصال Grafana بمصادر البيانات.",
      },
      {
        id: "troubleshooting-26",
        title: "Cloud Server 5xx Errors",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
        note: "تحليل Server Logs وApplication Errors وDatabase Connectivity وLoad Balancer Health ومراجعة موارد الخادم.",
      },
      {
        id: "troubleshooting-27",
        title: "Cloud Cost Spike",
        url: "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html",
        note: "تحليل التغير في استهلاك الخدمات ومراجعة الموارد الجديدة وحركة البيانات والتخزين والموارد غير المستخدمة.",
      },
      {
        id: "troubleshooting-28",
        title: "Cloud Backup Failure",
        url: "https://docs.aws.amazon.com/aws-backup/latest/devguide/troubleshooting.html",
        note: "مراجعة Backup Jobs وIAM Permissions وسياسات النسخ الاحتياطي ومساحة التخزين وحالة الموارد.",
      },
      {
        id: "troubleshooting-29",
        title: "Cloud Migration Application Failure",
        url: "https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-troubleshooting/welcome.html",
        note: "مراجعة Application Dependencies وDNS وDatabase Connectivity وEnvironment Variables والموارد بعد الانتقال.",
      },
      {
        id: "troubleshooting-30",
        title: "Cloud Service Availability Incident",
        url: "https://health.aws.amazon.com/health/status",
        note: "مراجعة حالة الخدمات السحابية ومناطق التوافر والتنبيهات وسجلات الحوادث وتحديد تأثير المشكلة على التطبيقات.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة حالة Cloud Infrastructure",
          url: "https://console.aws.amazon.com/",
          note: "متابعة حالة Virtual Machines وStorage وNetworking والخدمات السحابية والتأكد من أن الموارد تعمل بصورة طبيعية.",
        },
        {
          id: "junior-day-2",
          title: "متابعة Linux Servers",
          url: "https://ubuntu.com/server/docs",
          note: "فحص حالة الخوادم واستهلاك CPU وMemory وDisk Space ومراجعة العمليات والخدمات الأساسية.",
        },
        {
          id: "junior-day-3",
          title: "مراجعة Cloud Monitoring",
          url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
          note: "مراجعة Metrics وLogs والتنبيهات ومتابعة مؤشرات الأداء واكتشاف أي تغيرات غير طبيعية.",
        },
        {
          id: "junior-day-4",
          title: "إدارة Cloud Storage",
          url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html",
          note: "متابعة Storage Buckets والملفات والمساحات المستخدمة وصلاحيات الوصول وسياسات التخزين.",
        },
        {
          id: "junior-day-5",
          title: "مراجعة Cloud Networking",
          url: "https://docs.aws.amazon.com/vpc/latest/userguide/what-is-amazon-vpc.html",
          note: "فحص إعدادات VPC وSubnets وSecurity Groups وRoute Tables والتأكد من سلامة الاتصال بين الخدمات.",
        },
        {
          id: "junior-day-6",
          title: "متابعة Cloud Backup",
          url: "https://docs.aws.amazon.com/aws-backup/latest/devguide/whatisbackup.html",
          note: "مراجعة حالة عمليات النسخ الاحتياطي والتأكد من نجاح المهام المجدولة وتوثيق أي أخطاء.",
        },
        {
          id: "junior-day-7",
          title: "إدارة IAM Permissions",
          url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/introduction.html",
          note: "مراجعة صلاحيات المستخدمين والأدوار ومتابعة طلبات الوصول وفق السياسات المعتمدة.",
        },
        {
          id: "junior-day-8",
          title: "متابعة Docker Containers",
          url: "https://docs.docker.com/engine/containers/",
          note: "فحص حالة Containers ومراجعة Logs وImages والتأكد من استقرار التطبيقات.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة CI/CD Pipelines",
          url: "https://docs.github.com/en/actions",
          note: "متابعة نتائج Build وTesting وDeployment وتوثيق أي Pipeline Failures.",
        },
        {
          id: "junior-day-10",
          title: "تنفيذ Infrastructure Tasks",
          url: "https://developer.hashicorp.com/terraform",
          note: "تنفيذ مهام البنية التحتية البسيطة باستخدام Terraform ومراجعة التغييرات قبل تطبيقها وفق إجراءات الفريق.",
        },
        {
          id: "junior-day-11",
          title: "فحص DNS وSSL",
          url: "https://developers.cloudflare.com/dns/",
          note: "مراجعة إعدادات DNS وسجلات النطاقات وصلاحية شهادات SSL/TLS.",
        },
        {
          id: "junior-day-12",
          title: "إعداد Technical Documentation",
          url: "https://github.com/",
          note: "توثيق إعدادات الموارد والخوادم والخطوات التشغيلية والمشكلات التي تم التعامل معها.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "مراجعة Cloud Architecture",
          url: "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html",
          note: "تقييم البنية التحتية السحابية ومراجعة الاعتمادية والأمان والأداء والتكلفة وقابلية التوسع.",
        },
        {
          id: "senior-day-2",
          title: "تصميم Cloud Infrastructure",
          url: "https://cloud.google.com/architecture",
          note: "تصميم وتطوير المعماريات السحابية وتحديد الخدمات المناسبة ومتطلبات الشبكات والتخزين والحوسبة.",
        },
        {
          id: "senior-day-3",
          title: "إدارة Infrastructure as Code",
          url: "https://developer.hashicorp.com/terraform",
          note: "مراجعة Terraform Modules وState Management وإدارة البيئات السحابية وتوحيد عمليات إنشاء الموارد.",
        },
        {
          id: "senior-day-4",
          title: "إدارة Cloud Security",
          url: "https://docs.aws.amazon.com/securityhub/latest/userguide/what-is-securityhub.html",
          note: "مراجعة سياسات الأمان والصلاحيات والتشفير وإعدادات الشبكات ومتابعة المخاطر الأمنية.",
        },
        {
          id: "senior-day-5",
          title: "تحليل Cloud Cost Optimization",
          url: "https://aws.amazon.com/aws-cost-management/",
          note: "تحليل استهلاك الموارد والتكاليف ومراجعة فرص تحسين استخدام Compute وStorage وNetwork Services.",
        },
        {
          id: "senior-day-6",
          title: "إدارة High Availability",
          url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
          note: "مراجعة توزيع الموارد وAvailability Zones وLoad Balancing وAuto Scaling وخطط التعافي من الأعطال.",
        },
        {
          id: "senior-day-7",
          title: "مراجعة Kubernetes Infrastructure",
          url: "https://kubernetes.io/docs/concepts/overview/",
          note: "متابعة Cluster Health وNode Resources وWorkloads وNetworking وStorage ومراجعة استقرار التطبيقات.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Cloud Migration Projects",
          url: "https://aws.amazon.com/cloud-migration/",
          note: "التخطيط لنقل الأنظمة والتطبيقات إلى Cloud ومراجعة Dependencies وMigration Strategy ومخاطر الانتقال.",
        },
        {
          id: "senior-day-9",
          title: "إدارة Monitoring & Observability",
          url: "https://opentelemetry.io/docs/",
          note: "مراجعة أنظمة Metrics وLogs وTraces وتحسين Dashboards وAlerts لتسهيل اكتشاف المشكلات.",
        },
        {
          id: "senior-day-10",
          title: "قيادة Incident Management",
          url: "https://sre.google/workbook/incident-response/",
          note: "إدارة الحوادث التشغيلية وتنسيق جهود الفرق الفنية وتحليل Root Cause وتحديد إجراءات منع تكرار المشكلة.",
        },
        {
          id: "senior-day-11",
          title: "مراجعة Disaster Recovery Strategy",
          url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr.html",
          note: "مراجعة خطط الاستعادة واختبار Backup وRecovery وتقييم RTO وRPO وجاهزية الأنظمة.",
        },
        {
          id: "senior-day-12",
          title: "إدارة Cloud Networking Architecture",
          url: "https://learn.microsoft.com/en-us/azure/architecture/networking/",
          note: "مراجعة تصميم الشبكات السحابية والاتصال بين البيئات وLoad Balancing وDNS وNetwork Security.",
        },
        {
          id: "senior-day-13",
          title: "التنسيق مع DevOps وDevelopment Teams",
          url: "https://docs.github.com/en/actions",
          note: "مناقشة متطلبات التطبيقات وDeployment Architecture وCI/CD وتحسين التكامل بين فرق التطوير والتشغيل.",
        },
        {
          id: "senior-day-14",
          title: "مراجعة Cloud Infrastructure Deployment",
          url: "https://developer.hashicorp.com/terraform",
          note: "مراجعة خطط التغييرات وإعدادات الموارد قبل النشر والتحقق من سلامة البنية التحتية بعد التنفيذ.",
        },
        {
          id: "senior-day-15",
          title: "إدارة Multi-Cloud Environments",
          url: "https://cloud.google.com/architecture/framework",
          note: "إدارة وتقييم البيئات السحابية المتعددة ومراجعة التكامل والأمان والتكاليف والحوكمة.",
        },
        {
          id: "senior-day-16",
          title: "إعداد Cloud Infrastructure Roadmap",
          url: "https://aws.amazon.com/architecture/",
          note: "تحديد المشروعات المستقبلية وأولويات تطوير البنية التحتية والميزانيات والموارد المطلوبة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "Cloud Infrastructure Research",
          description:
            "البحث عن حلول وتقنيات البنية التحتية السحابية باستخدام أدوات الذكاء الاصطناعي، مع الرجوع إلى الوثائق الرسمية قبل اعتماد أي تغيير.",
          days: [
            {
              id: "ai-research-1",
              title: "Research Cloud Architecture Options",
              url: "https://aws.amazon.com/architecture/",
              note: "يستخدم ChatGPT أو Claude لمقارنة تصميمات Cloud Architecture مثل Multi-Tier Architecture وMicroservices وServerless، ثم يراجع التوصيات مع AWS Architecture Center قبل اختيار التصميم المناسب.",
            },
            {
              id: "ai-research-2",
              title: "Research AWS Services",
              url: "https://docs.aws.amazon.com/",
              note: "يستخدم Amazon Q Developer أو ChatGPT لفهم خدمات AWS مثل EC2 وS3 وVPC وRDS، ومقارنة استخداماتها ومتطلباتها، ثم يتحقق من التفاصيل من AWS Documentation.",
            },
            {
              id: "ai-research-3",
              title: "Research Infrastructure as Code Solutions",
              url: "https://developer.hashicorp.com/terraform/docs",
              note: "يستخدم Claude أو ChatGPT لمقارنة Terraform Modules وRemote State وWorkspaces وطرق إدارة البيئات المختلفة، ثم يراجع الحلول المقترحة مع Terraform Documentation.",
            },
            {
              id: "ai-research-4",
              title: "Research Kubernetes Troubleshooting",
              url: "https://docs.kubernetes.io/",
              note: "يستخدم ChatGPT أو Claude لفهم أسباب مشكلات Kubernetes مثل CrashLoopBackOff وImagePullBackOff وPending Pods، ويقارن خطوات التشخيص مع Kubernetes Documentation.",
            },
            {
              id: "ai-research-5",
              title: "Research Cloud Security Best Practices",
              url: "https://docs.aws.amazon.com/security/",
              note: "يستخدم Amazon Q Developer أو Claude لمراجعة أفضل ممارسات IAM وNetwork Security وEncryption وSecrets Management، ثم يتحقق من التوصيات وفق AWS Security Documentation.",
            },
          ],
        },

        analysis: {
          title: "Cloud Infrastructure Analysis",
          description:
            "تحليل أداء الموارد السحابية والتكاليف والسجلات ومشكلات التشغيل بمساعدة أدوات AI المتخصصة.",
          days: [
            {
              id: "ai-analysis-1",
              title: "Analyze Cloud Infrastructure Health",
              url: "https://aws.amazon.com/cloudwatch/",
              note: "يستخدم Amazon Q Developer لتحليل مؤشرات CloudWatch ومراجعة حالة موارد AWS، ويساعد ChatGPT في تفسير النتائج وتحديد احتمالات أسباب تراجع الأداء.",
            },
            {
              id: "ai-analysis-2",
              title: "Analyze Linux Server Logs",
              url: "https://ubuntu.com/server/docs",
              note: "يستخدم Claude أو ChatGPT لتحليل سجلات Linux مثل Syslog وJournalctl وNginx Logs بعد إزالة البيانات الحساسة، وتحديد الأخطاء المتكررة والأسباب المحتملة مع التحقق باستخدام أوامر النظام.",
            },
            {
              id: "ai-analysis-3",
              title: "Analyze Kubernetes Cluster Issues",
              url: "https://docs.k8sgpt.ai/",
              note: "يستخدم K8sGPT لفحص Kubernetes Cluster واكتشاف المشكلات في Pods وDeployments وServices، ويستعين بـ Claude لتفسير نتائج الفحص واقتراح خطوات المعالجة.",
            },
            {
              id: "ai-analysis-4",
              title: "Analyze Cloud Infrastructure Costs",
              url: "https://aws.amazon.com/aws-cost-management/",
              note: "يستخدم ChatGPT أو Claude لتحليل تقارير AWS Cost Explorer بعد تصديرها، وتصنيف المصروفات حسب الخدمات والموارد، واكتشاف فرص تقليل التكلفة دون التأثير على متطلبات الأداء.",
            },
            {
              id: "ai-analysis-5",
              title: "Analyze Infrastructure Security Findings",
              url: "https://docs.aws.amazon.com/securityhub/",
              note: "يستخدم Amazon Q Developer أو Claude لتفسير نتائج AWS Security Hub وIAM Access Analyzer، وتصنيف المخاطر وتحديد أولويات المعالجة، مع الرجوع إلى تفاصيل كل Finding قبل اتخاذ إجراء.",
            },
          ],
        },

        production: {
          title: "Cloud Infrastructure Production",
          description:
            "استخدام أدوات AI للمساعدة في إعداد Infrastructure as Code وكتابة Scripts وتحسين إعدادات البنية التحتية، مع مراجعة التغييرات قبل تطبيقها.",
          days: [
            {
              id: "ai-production-1",
              title: "Generate Terraform Infrastructure Code",
              url: "https://developer.hashicorp.com/terraform",
              note: "يستخدم Amazon Q Developer أو Claude Code لإنشاء Terraform Configurations وModules لموارد AWS مثل VPC وEC2 وS3، ثم يراجع الكود وينفذ terraform fmt وterraform validate وterraform plan قبل تطبيق التغييرات.",
            },
            {
              id: "ai-production-2",
              title: "Create Infrastructure Automation Scripts",
              url: "https://docs.python.org/3/",
              note: "يستخدم GitHub Copilot أو Cursor لإنشاء Python وBash Scripts لمهام مثل فحص الخوادم وجمع بيانات الموارد والتحقق من الخدمات، ثم يختبر السكربتات في بيئة غير إنتاجية.",
            },
            {
              id: "ai-production-3",
              title: "Prepare Docker and Kubernetes Configurations",
              url: "https://kubernetes.io/docs/home/",
              note: "يستخدم Claude Code أو GitHub Copilot لإعداد Dockerfiles وKubernetes Manifests وHelm Values، ثم يتحقق من صحة الإعدادات باستخدام Docker Build وkubectl وHelm قبل النشر.",
            },
            {
              id: "ai-production-4",
              title: "Improve CI/CD Pipeline Configuration",
              url: "https://docs.github.com/en/actions",
              note: "يستخدم GitHub Copilot أو Amazon Q Developer لإنشاء وتحسين GitHub Actions Workflows الخاصة بالاختبارات والبناء والنشر، ثم يراجع Permissions وSecrets وDeployment Conditions قبل اعتماد الـ Pipeline.",
            },
            {
              id: "ai-production-5",
              title: "Prepare Cloud Monitoring Configurations",
              url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
              note: "يستخدم Amazon Q Developer للمساعدة في إعداد CloudWatch Alarms وDashboards وMonitoring Configurations، ثم يختبر حدود التنبيه وطرق الإشعار على موارد تجريبية قبل تفعيلها.",
            },
          ],
        },

        automation: {
          title: "Cloud Infrastructure Automation",
          description:
            "ربط أدوات AI بمنصات Cloud وMonitoring وCI/CD لأتمتة المهام المتكررة وتجهيز تقارير التشغيل والتنبيهات.",
          days: [
            {
              id: "ai-automation-1",
              title: "Automate Cloud Alerts Classification",
              url: "https://n8n.io/",
              note: "يبني Workflow باستخدام n8n يستقبل CloudWatch Alarms عبر AWS SNS أو Webhooks، ثم يستخدم OpenAI API أو Anthropic API لتصنيف التنبيهات حسب الأولوية والخدمة المتأثرة وإرسال ملخص إلى Slack.",
            },
            {
              id: "ai-automation-2",
              title: "Automate Infrastructure Incident Reports",
              url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html",
              note: "يربط n8n بمصادر CloudWatch Logs وبيانات التنبيهات، ثم يستخدم Claude API أو OpenAI API لإعداد ملخص للحادث يتضمن وقت حدوثه والخدمات المتأثرة والأخطاء الظاهرة، ويرسله إلى قناة الفريق.",
            },
            {
              id: "ai-automation-3",
              title: "Automate Infrastructure Code Reviews",
              url: "https://docs.github.com/en/pull-requests",
              note: "يستخدم GitHub Actions لتشغيل Terraform Format وValidation وPlan عند إنشاء Pull Request، ويمكن إضافة CodeRabbit لمراجعة التغييرات واقتراح مشكلات محتملة قبل موافقة مهندس البنية التحتية.",
            },
            {
              id: "ai-automation-4",
              title: "Automate Kubernetes Diagnostics",
              url: "https://docs.k8sgpt.ai/",
              note: "يربط K8sGPT بعملية فحص دورية للـ Kubernetes Cluster، ويستخدم n8n لاستقبال نتائج التشخيص وإرسال الحالات التي تحتاج مراجعة بشرية إلى Slack أو نظام إدارة المهام.",
            },
            {
              id: "ai-automation-5",
              title: "Automate Cloud Operations Documentation",
              url: "https://docs.github.com/en/actions",
              note: "يستخدم GitHub Actions لمتابعة تغييرات Infrastructure Repository، ثم يرسل ملخص التغييرات إلى Claude API أو OpenAI API لتجهيز تحديثات Runbooks وTechnical Documentation، مع مراجعة المهندس قبل نشر التوثيق.",
            },
          ],
        },
        appBuilder: {
          title: "AI Cloud Infrastructure Builders",
          description:
            "استخدام أدوات AI لبناء وتجهيز Cloud Infrastructure من وصف المتطلبات، وتوليد Infrastructure as Code وإعداد الشبكات والخوادم والـ Containers والـ Deployment Environments، مع مراجعة الأمان والتكلفة والاعتمادية قبل تطبيق التغييرات.",
          days: [
            {
              id: "ai-app-builder-1",
              title: "Generate Cloud Infrastructure from Natural Language",
              url: "https://aws.amazon.com/q/developer/features/",
              note: "يستخدم مهندس Cloud أداة Amazon Q Developer لوصف البنية التحتية المطلوبة، مثل إنشاء VPC تحتوي على Public وPrivate Subnets وEC2 وLoad Balancer وRDS، ويطلب توليد Infrastructure as Code باستخدام AWS CloudFormation أو AWS CDK أو Terraform. يراجع Resource Dependencies وIAM Permissions وNetwork Rules قبل تنفيذ أي Deployment.",
            },
            {
              id: "ai-app-builder-2",
              title: "Build Multi-Cloud Infrastructure with AI",
              url: "https://www.pulumi.com/",
              note: "يستخدم المهندس Pulumi مع Coding Agents مثل Claude Code أو Cursor لبناء Infrastructure باستخدام TypeScript أو Python، مثل تجهيز AWS أو Azure أو Google Cloud Resources وربطها ببعضها. يراجع الكود الناتج ويستخدم Pulumi Preview لفهم التغييرات المتوقعة قبل تنفيذها، مع التأكد من إعداد Secrets وAccess Policies.",
            },
            {
              id: "ai-app-builder-3",
              title: "Generate Terraform Infrastructure Projects",
              url: "https://developer.hashicorp.com/terraform",
              note: "يستخدم المهندس Claude Code أو GitHub Copilot أو Amazon Q Developer لإنشاء Terraform Project من وصف البنية المطلوبة، بما يشمل Providers وVariables وModules وOutputs وRemote State Configuration. يراجع Terraform Files ويشغل terraform fmt وterraform validate وterraform plan للتأكد من الموارد التي ستُنشأ أو تُعدّل قبل تطبيقها.",
            },
            {
              id: "ai-app-builder-4",
              title: "Design and Generate AWS Cloud Architecture",
              url: "https://aws.amazon.com/architecture/",
              note: "يستخدم المهندس ChatGPT أو Claude لتحويل متطلبات المشروع إلى Cloud Architecture تشمل Compute وStorage وNetworking وDatabase وLoad Balancing وHigh Availability. يستعين بـ AWS Architecture Center لمراجعة التصميم، ثم يستخدم Amazon Q Developer أو AWS CDK لإنشاء Infrastructure Configuration قابلة للتنفيذ.",
            },
            {
              id: "ai-app-builder-5",
              title: "Build Serverless Cloud Infrastructure",
              url: "https://docs.aws.amazon.com/serverless-application-model/",
              note: "يستخدم المهندس Amazon Q Developer أو Claude Code لتوليد AWS SAM Templates تشمل AWS Lambda Functions وAPI Gateway وDynamoDB وIAM Roles، بهدف بناء Serverless Backend Infrastructure. يشغل SAM Local للاختبار، ويراجع Permissions وTimeouts وMemory Settings وEvent Triggers قبل النشر على AWS.",
            },
            {
              id: "ai-app-builder-6",
              title: "Generate Kubernetes Infrastructure",
              url: "https://kubernetes.io/docs/home/",
              note: "يستخدم المهندس Claude Code أو GitHub Copilot لتوليد Kubernetes Manifests وHelm Charts من وصف التطبيق، بما يشمل Deployments وServices وIngress وConfigMaps وSecrets وHorizontal Pod Autoscalers. يراجع Resource Requests وLimits وHealth Probes وNetwork Policies، ثم يتحقق من الملفات باستخدام kubectl وHelm قبل تطبيقها على Cluster.",
            },
            {
              id: "ai-app-builder-7",
              title: "Build Cloud Environments Automatically",
              url: "https://www.pulumi.com/product/",
              note: "يستخدم المهندس Pulumi مع Coding Agent لإنشاء بيئات Development وStaging وProduction من Infrastructure Templates قابلة لإعادة الاستخدام، مع تحديد الموارد والإعدادات المختلفة لكل بيئة. يراجع Environment Variables وSecrets وResource Limits وNetwork Isolation، ويتأكد من عدم مشاركة بيانات الإنتاج مع البيئات التجريبية.",
            },
            {
              id: "ai-app-builder-8",
              title: "Generate Cloud Networking Configuration",
              url: "https://docs.aws.amazon.com/vpc/",
              note: "يستخدم المهندس ChatGPT أو Amazon Q Developer لتوليد مسودات Network Infrastructure تشمل VPC وSubnets وRoute Tables وInternet Gateways وNAT Gateways وSecurity Groups وNetwork ACLs. يحول التصميم إلى Terraform أو CloudFormation، ويراجع CIDR Ranges وRouting Rules وPublic Exposure وNetwork Segmentation قبل التنفيذ.",
            },
            {
              id: "ai-app-builder-9",
              title: "Build Monitoring and Observability Infrastructure",
              url: "https://grafana.com/docs/",
              note: "يستخدم المهندس GitHub Copilot أو Claude Code لإعداد Monitoring Infrastructure تشمل Prometheus وGrafana وAlertmanager أو AWS CloudWatch، وتوليد Dashboards وAlert Rules وMetric Configurations بناءً على متطلبات التشغيل. يختبر التنبيهات باستخدام بيانات تجريبية ويتأكد من تغطية أهم مؤشرات الأداء والتوافر.",
            },
            {
              id: "ai-app-builder-10",
              title: "Generate Infrastructure Security and Compliance Policies",
              url: "https://www.pulumi.com/docs/",
              note: "يستخدم المهندس Claude Code أو GitHub Copilot لتوليد Security Policies وInfrastructure Validation Rules باستخدام أدوات مثل Open Policy Agent وCheckov وTrivy. يراجع قواعد منع Public Storage Access وOverly Permissive IAM وUnencrypted Resources، ثم يشغل الفحوصات على Infrastructure Code قبل السماح بعملية Deployment.",
            },
            {
              id: "ai-app-builder-11",
              title: "Generate Cloud Deployment Pipelines",
              url: "https://docs.github.com/en/actions",
              note: "يستخدم المهندس GitHub Copilot أو Claude Code لإنشاء CI/CD Pipeline تقوم بفحص Infrastructure Code وتشغيل Terraform Validation وSecurity Scanning وTerraform Plan، ثم تجهيز Deployment بعد موافقة المسؤول. يراجع Pipeline Permissions وSecrets وApproval Gates وRollback Strategy قبل ربطها ببيئة الإنتاج.",
            },
            {
              id: "ai-app-builder-12",
              title: "Build Self-Service Cloud Infrastructure Workflows",
              url: "https://www.pulumi.com/product/",
              note: "يستخدم المهندس Pulumi مع Pulumi Agents أو Coding Agents لبناء Workflows تسمح لفريق التطوير بطلب Infrastructure Resources مثل Database أو Storage أو Development Environment من خلال Templates محددة. يضبط المهندس Access Controls وPolicy Guardrails وApproval Steps بحيث لا يتم إنشاء موارد خارج حدود التكلفة والأمان المعتمدة.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "Single AI Agent Workflow",
          description:
            "Agent واحد يستقبل مهمة Cloud Infrastructure، ويستخدم الأدوات والصلاحيات المسموح بها للبحث والتحليل وتنفيذ خطوات محددة، مع إبقاء التغييرات الحساسة تحت موافقة المهندس.",
          days: [
            {
              id: "single-agent-1",
              title: "Investigate AWS Infrastructure Issues",
              url: "https://aws.amazon.com/q/developer/",
              note: "يستخدم Amazon Q Developer Agent لفحص سياق موارد AWS المتاحة له، والاستعلام عن حالة الخدمات وتحليل الأخطاء واقتراح خطوات المعالجة. يراجع المهندس التشخيص قبل تنفيذ أي تغيير على الموارد.",
            },
            {
              id: "single-agent-2",
              title: "Diagnose Kubernetes Cluster Problems",
              url: "https://docs.k8sgpt.ai/",
              note: "يستخدم K8sGPT مع Model Provider مثل OpenAI أو Amazon Bedrock لتحليل مشكلات Kubernetes وقراءة نتائج الفحص، ثم يجهز تقريرًا يتضمن الموارد المتأثرة وأسباب المشكلة المحتملة وخطوات الإصلاح.",
            },
            {
              id: "single-agent-3",
              title: "Generate and Validate Terraform Changes",
              url: "https://developer.hashicorp.com/terraform",
              note: "يستخدم Amazon Q Developer Agent أو Claude Code لقراءة Terraform Repository وإنشاء التعديلات المطلوبة، ثم تشغيل terraform fmt وterraform validate وterraform plan. لا ينفذ terraform apply إلا بعد موافقة المهندس.",
            },
            {
              id: "single-agent-4",
              title: "Investigate Cloud Monitoring Alerts",
              url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
              note: "يستخدم Agent مبنيًا على LangGraph أو Amazon Bedrock Agents لاستقبال CloudWatch Alarm، وجمع Metrics وLogs المرتبطة بها من خلال AWS APIs، ثم إعداد تقرير تشخيصي يوضح الاحتمالات والأدلة.",
            },
            {
              id: "single-agent-5",
              title: "Execute Approved Infrastructure Runbooks",
              url: "https://docs.aws.amazon.com/systems-manager/",
              note: "يستخدم Amazon Bedrock Agents أو LangGraph Agent لاستدعاء AWS Systems Manager Automation Runbooks المسموح بها، وتنفيذ خطوات التشغيل المعتمدة بعد التحقق من الصلاحيات وشروط التنفيذ وتسجيل النتائج.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Team Workflow",
          description:
            "فريق من Agents يتعاون في إدارة البنية التحتية السحابية؛ كل Agent مسؤول عن مرحلة متخصصة، بينما يتولى Supervisor تنسيق النتائج والتحقق من سلامة التنفيذ.",
          agents: {
            researchAgent: {
              title: "Cloud Research Agent",
              description:
                "مسؤول عن جمع المعلومات والوثائق الرسمية وفهم البنية التحتية والخدمات المرتبطة بالمهمة.",
              days: [
                {
                  id: "research-agent-1",
                  title: "Research Cloud Architecture",
                  url: "https://docs.aws.amazon.com/whitepapers/latest/aws-overview/introduction.html",
                  note: "يستخدم LangGraph Research Agent مع AWS Documentation Retrieval Tools للبحث عن تصميمات Cloud Architecture المناسبة، وجمع مراجع AWS الرسمية وتحديد الخدمات والاعتماديات المرتبطة بالمهمة.",
                },
                {
                  id: "research-agent-2",
                  title: "Research Infrastructure Dependencies",
                  url: "https://docs.aws.amazon.com/",
                  note: "يستخدم Agent متصلًا بـ AWS APIs وAWS Resource Explorer لجمع معلومات الموارد وعلاقاتها، مثل ارتباط EC2 بـ VPC وSubnets وSecurity Groups، ثم يقدم خريطة بالاعتماديات إلى Analysis Agent.",
                },
                {
                  id: "research-agent-3",
                  title: "Research Kubernetes Issues",
                  url: "https://docs.k8sgpt.ai/",
                  note: "يستخدم K8sGPT مع Kubernetes API Tools لفحص Cluster وجمع تفاصيل Pods وNodes وEvents والمشكلات المكتشفة، ثم يرسل نتائج الفحص إلى Analysis Agent.",
                },
                {
                  id: "research-agent-4",
                  title: "Research Cloud Security Requirements",
                  url: "https://docs.aws.amazon.com/security/",
                  note: "يستخدم Claude أو Amazon Bedrock مع AWS Security Documentation Retrieval لجمع متطلبات IAM وEncryption وNetwork Security ذات الصلة، وإرفاق المراجع الرسمية مع النتائج.",
                },
              ],
            },

            analysisAgent: {
              title: "Cloud Analysis Agent",
              description:
                "مسؤول عن تحليل البيانات والسجلات والتكاليف والمخاطر وتحديد السبب المحتمل للمشكلة قبل التنفيذ.",
              days: [
                {
                  id: "analysis-agent-1",
                  title: "Analyze Cloud Infrastructure Performance",
                  url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
                  note: "يستخدم Claude أو GPT مع CloudWatch Metrics APIs لتحليل استهلاك CPU وMemory وNetwork وDisk، ومقارنة المؤشرات بالفترات السابقة لتحديد التغيرات غير الطبيعية.",
                },
                {
                  id: "analysis-agent-2",
                  title: "Analyze Infrastructure Logs and Incidents",
                  url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html",
                  note: "يستخدم Amazon Bedrock أو OpenAI API مع CloudWatch Logs Insights لجمع السجلات المرتبطة بالحادث، وتجميع الأخطاء المتشابهة وتحليل التسلسل الزمني للأحداث وتقديم Root Cause Hypotheses.",
                },
                {
                  id: "analysis-agent-3",
                  title: "Analyze Kubernetes Cluster Health",
                  url: "https://docs.k8sgpt.ai/",
                  note: "يستخدم K8sGPT وKubernetes API Tools لتحليل نتائج فحص Cluster، ثم يستخدم Claude أو GPT لربط مشكلات Pods وNodes وNetworking وStorage وتحديد أولويات المعالجة.",
                },
                {
                  id: "analysis-agent-4",
                  title: "Analyze Cloud Cost and Security Risks",
                  url: "https://aws.amazon.com/aws-cost-management/",
                  note: "يستخدم Claude أو GPT لتحليل تقارير AWS Cost Explorer ونتائج AWS Security Hub، وتصنيف فرص تقليل التكلفة والمخاطر الأمنية حسب التأثير والأولوية، مع فصل كل نوع من التوصيات عن الآخر.",
                },
              ],
            },

            executionAgent: {
              title: "Cloud Execution Agent",
              description:
                "مسؤول عن تجهيز التغييرات وتنفيذ المهام التشغيلية المصرح بها باستخدام أدوات Cloud وInfrastructure as Code.",
              days: [
                {
                  id: "execution-agent-1",
                  title: "Implement Terraform Infrastructure Changes",
                  url: "https://developer.hashicorp.com/terraform",
                  note: "يستخدم Claude Code أو Amazon Q Developer Agent لتعديل Terraform Files وإنشاء الموارد أو تحديثها، ثم يشغل terraform fmt وterraform validate وterraform plan ويرسل الخطة إلى Supervisor للمراجعة قبل التطبيق.",
                },
                {
                  id: "execution-agent-2",
                  title: "Apply Approved AWS Infrastructure Updates",
                  url: "https://docs.aws.amazon.com/systems-manager/",
                  note: "يستخدم LangGraph Execution Agent مع AWS SDK وSystems Manager Automation لتنفيذ التغييرات التي حصلت على الموافقة فقط، مع تسجيل العمليات والتحقق من حالة الموارد بعد التنفيذ.",
                },
                {
                  id: "execution-agent-3",
                  title: "Repair Kubernetes Workloads",
                  url: "https://kubernetes.io/docs/reference/kubectl/",
                  note: "يستخدم Kubernetes API Tools أو kubectl لتنفيذ إجراءات إصلاح محددة مثل إعادة تشغيل Deployment أو تعديل إعدادات Workload، بعد استلام خطة الإصلاح المعتمدة من Supervisor والتحقق من صحة الحالة بعد التنفيذ.",
                },
                {
                  id: "execution-agent-4",
                  title: "Update CI/CD Infrastructure Pipelines",
                  url: "https://docs.github.com/en/actions",
                  note: "يستخدم Claude Code أو GitHub Copilot Agent لتعديل GitHub Actions Workflows وملفات Deployment، ثم ينشئ Branch وPull Request ويشغل الاختبارات المطلوبة قبل طلب المراجعة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Cloud Supervisor Agent",
              description:
                "مسؤول عن توزيع المهام ومراجعة الأدلة والتحقق من النتائج والتحكم في انتقال العمل من التشخيص إلى التنفيذ.",
              days: [
                {
                  id: "supervisor-agent-1",
                  title: "Coordinate Infrastructure Investigation",
                  url: "https://langchain-ai.github.io/langgraph/",
                  note: "يستخدم LangGraph لتنسيق Research Agent وAnalysis Agent، وتقسيم المشكلة إلى مهام مستقلة وتحديد البيانات المطلوبة من كل Agent، ثم تجميع النتائج في تقرير واحد.",
                },
                {
                  id: "supervisor-agent-2",
                  title: "Verify Research and Analysis Results",
                  url: "https://docs.aws.amazon.com/",
                  note: "يستخدم Claude أو GPT لمراجعة مخرجات Research Agent وAnalysis Agent، والتحقق من أن الاستنتاجات مدعومة بـ AWS Documentation وMetrics وLogs فعلية، وطلب أدلة إضافية عند وجود معلومات ناقصة.",
                },
                {
                  id: "supervisor-agent-3",
                  title: "Review Infrastructure Change Plans",
                  url: "https://developer.hashicorp.com/terraform/cli/commands/plan",
                  note: "يستخدم LangGraph Supervisor مع Terraform Plan Output لتحليل الموارد التي ستتم إضافتها أو تعديلها أو حذفها، ومقارنة التغييرات بالمهمة المطلوبة، ثم يوقف التنفيذ إذا ظهرت تغييرات غير متوقعة.",
                },
                {
                  id: "supervisor-agent-4",
                  title: "Validate Infrastructure Deployment",
                  url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
                  note: "يستخدم LangGraph Supervisor مع AWS APIs وCloudWatch للتحقق من حالة الموارد بعد النشر، ومقارنة Metrics وHealth Checks بالحالة المطلوبة، ثم يعيد المهمة إلى Execution Agent إذا فشل التحقق.",
                },
                {
                  id: "supervisor-agent-5",
                  title: "Manage Approval and Incident Escalation",
                  url: "https://docs.github.com/en/actions/managing-workflow-runs/reviewing-deployments",
                  note: "يستخدم LangGraph لإدارة مراحل الموافقة وتوثيق قرارات Agents، ويربط GitHub Actions ببيئة Deployment تتطلب موافقة بشرية قبل التغييرات الحساسة أو النشر إلى Production.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Cloud Engineer
     * ----------------------------------------------------- */

    skills: [
      "Cloud Computing Fundamentals",

      "Cloud Architecture",

      "AWS",

      "Microsoft Azure",

      "Google Cloud Platform (GCP)",

      "Linux Administration",

      "Windows Server Administration",

      "Networking Fundamentals",

      "TCP/IP & DNS",

      "Virtualization",

      "Cloud Networking",

      "VPC & Virtual Networks",

      "IAM & Access Management",

      "Cloud Security",

      "Identity Federation",

      "Encryption & Key Management",

      "Cloud Storage",

      "Object Storage",

      "Block & File Storage",

      "Cloud Databases",

      "Managed Database Services",

      "Compute Services",

      "Load Balancing",

      "Auto Scaling",

      "High Availability",

      "Disaster Recovery",

      "Backup & Recovery",

      "Infrastructure as Code (IaC)",

      "Terraform",

      "AWS CloudFormation",

      "Azure Bicep",

      "Docker",

      "Kubernetes",

      "Container Orchestration",

      "Serverless Computing",

      "CI/CD Fundamentals",

      "Git & GitHub",

      "Cloud Monitoring",

      "Logging & Observability",

      "Prometheus",

      "Grafana",

      "Cloud Cost Optimization",

      "FinOps Fundamentals",

      "Python Scripting",

      "Bash Scripting",

      "PowerShell",

      "Automation",

      "Troubleshooting",

      "Performance Optimization",

      "Cloud Migration",

      "Technical Documentation",

      "Problem Solving",

      "Cloud Architecture Design",

      "Scalability & Reliability",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Cloud Engineer
   * ===================================================== */

  const ui = {
    /* -----------------------------------------------------
     * ARABIC
     * --------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التكنولوجيا والبنية التحتية / الحوسبة السحابية",

      level: "الدور الوظيفي",

      title: "Cloud Engineer",

      arabicTitle: "مهندس الحوسبة السحابية",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية والمشكلات الشائعة ومؤشرات الأداء لبناء وإدارة البنية التحتية السحابية وتصميم الأنظمة القابلة للتوسع والتأمين.",

      /* Tabs */

      overview: "نظرة عامة",

      visual: "المصادر المرئية",

      knowledge: "المعرفة",

      tools: "الأدوات",

      practice: "التطبيق العملي",

      dayTab: "يوم في حياته",

      /* Overview */

      roleSummary: "ماذا يفعل؟",

      roleSummaryText:
        "يتولى تصميم وبناء وإدارة البنية التحتية السحابية باستخدام منصات مثل AWS وMicrosoft Azure وGoogle Cloud، ويعمل على تجهيز الخوادم والشبكات والتخزين وقواعد البيانات والخدمات السحابية، مع ضمان الأمان والتوافر العالي وقابلية التوسع وتحسين التكاليف والأداء. كما يتعاون مع فرق التطوير وDevOps وSecurity لتنفيذ وإدارة الأنظمة والخدمات.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تصميم وإدارة Cloud Architecture",

        "إدارة خدمات AWS وAzure وGoogle Cloud",

        "إعداد وإدارة الخوادم والأنظمة السحابية",

        "إدارة Cloud Networking وVirtual Networks",

        "إعداد IAM وإدارة الصلاحيات والهويات",

        "تأمين البنية التحتية السحابية وحماية البيانات",

        "إدارة Cloud Storage وقواعد البيانات",

        "تنفيذ Infrastructure as Code باستخدام Terraform",

        "إدارة Docker وKubernetes والخدمات الحاوية",

        "إعداد أنظمة High Availability وAuto Scaling",

        "إدارة النسخ الاحتياطي وDisaster Recovery",

        "مراقبة أداء الخدمات وتحليل Logs وMetrics",

        "تحسين استهلاك الموارد والتكاليف السحابية",

        "تنفيذ Cloud Migration وإدارة الانتقال للسحابة",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول وأمثلة عملية ليوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل، مع إمكانية إضافة مصادر ومهارات ومشروعات جديدة بسهولة.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في Cloud Computing وAWS وAzure وGoogle Cloud والبنية التحتية السحابية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Cloud Engineer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس الحوسبة السحابية حسب مستوى الخبرة، بداية من إدارة الموارد السحابية ومتابعة الأنظمة وصولًا إلى تصميم البنية التحتية وقيادة المشروعات السحابية.",

      junior: "Junior Cloud Engineer",

      senior: "Senior Cloud Engineer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة السحابية والأدوات والمشروعات العملية ومهارات إدارة البنية التحتية والأمان والمراقبة وتحسين التكاليف في مكان واحد.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    /* -----------------------------------------------------
     * ENGLISH
     * --------------------------------------------------- */

    en: {
      library: "Role library",

      close: "Close profile",

      crumb: "Technology & Infrastructure / Cloud Computing",

      level: "ROLE PROFILE",

      title: "Cloud Engineer",

      arabicTitle: "Cloud Infrastructure Engineer",

      intro:
        "A professional resource library covering learning materials, technical references, cloud tools, practical projects, troubleshooting guides, and performance metrics for designing, building, securing, and managing scalable cloud infrastructure.",

      /* Tabs */

      overview: "Overview",

      visual: "Visual sources",

      knowledge: "Knowledge",

      tools: "Tools",

      practice: "Practice",

      dayTab: "A day in the role",

      /* Overview */

      roleSummary: "What does this role do?",

      roleSummaryText:
        "Designs, builds, and manages cloud infrastructure using platforms such as AWS, Microsoft Azure, and Google Cloud. Responsible for provisioning cloud servers, networking, storage, databases, and cloud services while ensuring security, high availability, scalability, performance, and cost efficiency. Collaborates with development, DevOps, and security teams to deploy and maintain reliable cloud environments.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Cloud architecture design and management",

        "AWS, Azure, and Google Cloud services",

        "Cloud server and operating system administration",

        "Cloud networking and virtual networks",

        "Identity and Access Management (IAM)",

        "Cloud security and data protection",

        "Cloud storage and database management",

        "Infrastructure as Code using Terraform",

        "Docker, Kubernetes, and container management",

        "High availability and auto scaling",

        "Backup and disaster recovery",

        "Cloud monitoring, logging, and metrics",

        "Cloud cost optimization and resource management",

        "Cloud migration and infrastructure modernization",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, technical knowledge references, professional tools, practical projects, troubleshooting guides, and daily work examples by career level. All content is managed through a standalone JavaScript file that can be extended with additional resources and skills.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official documentation, expert channels, and professional communities covering Cloud Computing, AWS, Azure, Google Cloud, and cloud infrastructure engineering.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Cloud Engineer",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from managing cloud resources and monitoring infrastructure to designing scalable cloud architectures and leading cloud engineering projects.",

      junior: "Junior Cloud Engineer",

      senior: "Senior Cloud Engineer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines cloud computing knowledge, professional tools, practical projects, infrastructure management, security, monitoring, and cost optimization in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص Cloud Engineer داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[Cloud Engineer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-cloud-engineer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Cloud Engineer] Failed to register profile.");

    return;
  }

  console.info("[Cloud Engineer] Profile registered successfully.");
})();
