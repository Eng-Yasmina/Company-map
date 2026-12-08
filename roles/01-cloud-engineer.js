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

    tools: [
      {
        id: "tool-1",
        title: "Amazon Web Services (AWS)",
        url: "https://aws.amazon.com/",
        note: "منصة سحابية متكاملة لإدارة الخوادم والشبكات والتخزين وقواعد البيانات والخدمات السحابية.",
      },
      {
        id: "tool-2",
        title: "Microsoft Azure",
        url: "https://azure.microsoft.com/",
        note: "منصة لإدارة البنية التحتية السحابية والتطبيقات وقواعد البيانات وخدمات المؤسسات.",
      },
      {
        id: "tool-3",
        title: "Google Cloud Platform",
        url: "https://cloud.google.com/",
        note: "منصة سحابية لتشغيل التطبيقات وإدارة البيانات والشبكات والخدمات السحابية.",
      },
      {
        id: "tool-4",
        title: "AWS Management Console",
        url: "https://console.aws.amazon.com/",
        note: "واجهة إدارة خدمات وموارد AWS ومتابعة إعدادات البنية التحتية.",
      },
      {
        id: "tool-5",
        title: "Azure Portal",
        url: "https://portal.azure.com/",
        note: "إدارة موارد وخدمات Microsoft Azure من خلال واجهة مركزية.",
      },
      {
        id: "tool-6",
        title: "Google Cloud Console",
        url: "https://console.cloud.google.com/",
        note: "إدارة مشاريع وخدمات وموارد Google Cloud.",
      },
      {
        id: "tool-7",
        title: "Terraform",
        url: "https://developer.hashicorp.com/terraform",
        note: "إنشاء وإدارة البنية التحتية السحابية باستخدام Infrastructure as Code.",
      },
      {
        id: "tool-8",
        title: "Ansible",
        url: "https://www.ansible.com/",
        note: "أتمتة إعداد الخوادم وإدارة التكوينات والمهام التشغيلية.",
      },
      {
        id: "tool-9",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "إنشاء وتشغيل وإدارة Containers لتوحيد بيئات تشغيل التطبيقات.",
      },
      {
        id: "tool-10",
        title: "Kubernetes",
        url: "https://kubernetes.io/",
        note: "إدارة وتشغيل وتوسيع التطبيقات المعتمدة على Containers.",
      },
      {
        id: "tool-11",
        title: "Helm",
        url: "https://helm.sh/",
        note: "إدارة ونشر تطبيقات Kubernetes باستخدام Helm Charts.",
      },
      {
        id: "tool-12",
        title: "AWS CLI",
        url: "https://docs.aws.amazon.com/cli/",
        note: "إدارة خدمات AWS وتنفيذ العمليات السحابية من خلال سطر الأوامر.",
      },
      {
        id: "tool-13",
        title: "Azure CLI",
        url: "https://learn.microsoft.com/en-us/cli/azure/",
        note: "إدارة موارد Azure وأتمتة العمليات من خلال Command Line.",
      },
      {
        id: "tool-14",
        title: "Google Cloud CLI",
        url: "https://cloud.google.com/cli",
        note: "إدارة خدمات Google Cloud وتنفيذ الأوامر والعمليات السحابية.",
      },
      {
        id: "tool-15",
        title: "Linux",
        url: "https://www.linux.org/",
        note: "إدارة أنظمة التشغيل والخوادم والملفات والصلاحيات والعمليات.",
      },
      {
        id: "tool-16",
        title: "Ubuntu Server",
        url: "https://ubuntu.com/server",
        note: "نظام تشغيل لإدارة وتشغيل الخوادم والتطبيقات والبنية التحتية.",
      },
      {
        id: "tool-17",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات ملفات الإعدادات والأكواد والتعاون في مشروعات البنية التحتية.",
      },
      {
        id: "tool-18",
        title: "GitHub",
        url: "https://github.com/",
        note: "إدارة الأكواد ومستودعات Infrastructure as Code والتعاون بين الفرق.",
      },
      {
        id: "tool-19",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "إنشاء Workflows لأتمتة الاختبارات والبناء والنشر وإدارة البنية التحتية.",
      },
      {
        id: "tool-20",
        title: "Jenkins",
        url: "https://www.jenkins.io/",
        note: "أتمتة عمليات CI/CD وبناء واختبار ونشر التطبيقات.",
      },
      {
        id: "tool-21",
        title: "GitLab CI/CD",
        url: "https://docs.gitlab.com/ci/",
        note: "إنشاء وإدارة Pipelines لأتمتة عمليات التطوير والاختبار والنشر.",
      },
      {
        id: "tool-22",
        title: "Prometheus",
        url: "https://prometheus.io/",
        note: "جمع ومراقبة Metrics الخاصة بالخوادم والتطبيقات والبنية التحتية.",
      },
      {
        id: "tool-23",
        title: "Grafana",
        url: "https://grafana.com/",
        note: "إنشاء Dashboards لمراقبة أداء الأنظمة والموارد والخدمات السحابية.",
      },
      {
        id: "tool-24",
        title: "AWS CloudWatch",
        url: "https://aws.amazon.com/cloudwatch/",
        note: "مراقبة موارد AWS وجمع Logs وMetrics وإعداد التنبيهات.",
      },
      {
        id: "tool-25",
        title: "Azure Monitor",
        url: "https://azure.microsoft.com/en-us/products/monitor",
        note: "مراقبة أداء وموثوقية موارد وخدمات Azure وتحليل البيانات التشغيلية.",
      },
      {
        id: "tool-26",
        title: "Google Cloud Monitoring",
        url: "https://cloud.google.com/monitoring",
        note: "مراقبة موارد Google Cloud والتطبيقات وإعداد التنبيهات.",
      },
      {
        id: "tool-27",
        title: "Elastic Stack (ELK)",
        url: "https://www.elastic.co/elastic-stack",
        note: "جمع وتحليل وفهرسة سجلات الأنظمة والخدمات وتسهيل اكتشاف المشكلات.",
      },
      {
        id: "tool-28",
        title: "OpenTelemetry",
        url: "https://opentelemetry.io/",
        note: "جمع وإدارة بيانات Observability مثل Traces وMetrics وLogs.",
      },
      {
        id: "tool-29",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        note: "إدارة DNS وCDN وTraffic وCaching وحماية التطبيقات والخدمات.",
      },
      {
        id: "tool-30",
        title: "Nginx",
        url: "https://nginx.org/",
        note: "إدارة Web Server وReverse Proxy وLoad Balancing.",
      },
      {
        id: "tool-31",
        title: "Apache HTTP Server",
        url: "https://httpd.apache.org/",
        note: "تشغيل وإدارة خوادم الويب وإعداد Virtual Hosts.",
      },
      {
        id: "tool-32",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار APIs والتكامل بين الخدمات والتطبيقات السحابية.",
      },
      {
        id: "tool-33",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "كتابة ومراجعة ملفات Terraform وYAML وJSON وPython وShell Scripts.",
      },
      {
        id: "tool-34",
        title: "Packer",
        url: "https://developer.hashicorp.com/packer",
        note: "إنشاء صور موحدة للأنظمة والخوادم لتسهيل عمليات النشر.",
      },
      {
        id: "tool-35",
        title: "Vagrant",
        url: "https://developer.hashicorp.com/vagrant",
        note: "إنشاء وإدارة بيئات تطوير افتراضية قابلة لإعادة الاستخدام.",
      },
      {
        id: "tool-36",
        title: "Pulumi",
        url: "https://www.pulumi.com/",
        note: "إدارة البنية التحتية السحابية باستخدام لغات البرمجة وInfrastructure as Code.",
      },
      {
        id: "tool-37",
        title: "AWS Trusted Advisor",
        url: "https://aws.amazon.com/premiumsupport/technology/trusted-advisor/",
        note: "مراجعة إعدادات AWS واكتشاف فرص تحسين الأمان والأداء والتكلفة.",
      },
      {
        id: "tool-38",
        title: "AWS Cost Explorer",
        url: "https://aws.amazon.com/aws-cost-management/aws-cost-explorer/",
        note: "تحليل تكاليف AWS ومتابعة استهلاك الموارد والإنفاق السحابي.",
      },
      {
        id: "tool-39",
        title: "Infracost",
        url: "https://www.infracost.io/",
        note: "تقدير تكاليف البنية التحتية السحابية قبل تنفيذ تغييرات Terraform.",
      },
      {
        id: "tool-40",
        title: "Trivy",
        url: "https://trivy.dev/",
        note: "فحص صور Containers ومستودعات الأكواد وإعدادات Infrastructure as Code لاكتشاف المخاطر الأمنية.",
      },
    ],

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
