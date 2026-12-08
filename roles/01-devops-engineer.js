(() => {
  "use strict";

  /* =========================================================
   * 1. DevOps Engineer DATA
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
          title: "TechWorld with Nana",
          url: "https://www.youtube.com/@TechWorldwithNana",
          note: "شروحات عملية في DevOps وDocker وKubernetes وCI/CD وCloud Computing وInfrastructure as Code.",
        },
        {
          id: "source-yt-2",
          title: "KodeKloud",
          url: "https://www.youtube.com/@KodeKloud",
          note: "تدريبات وشروحات عملية في Linux وKubernetes وDocker وTerraform وDevOps.",
        },
        {
          id: "source-yt-3",
          title: "AWS",
          url: "https://www.youtube.com/@amazonwebservices",
          note: "محتوى رسمي حول AWS Cloud وCloud Architecture وInfrastructure وDevOps Services.",
        },
        {
          id: "source-yt-4",
          title: "Google Cloud Tech",
          url: "https://www.youtube.com/@googlecloudtech",
          note: "شروحات Google Cloud وKubernetes وCloud Infrastructure وDevOps Engineering.",
        },
        {
          id: "source-yt-5",
          title: "Microsoft Azure",
          url: "https://www.youtube.com/@MicrosoftAzure",
          note: "تعلم Azure DevOps وCloud Computing وInfrastructure Management وCI/CD.",
        },
        {
          id: "source-yt-6",
          title: "Docker",
          url: "https://www.youtube.com/@DockerIo",
          note: "شروحات رسمية حول Containers وDocker Images وContainerization.",
        },
        {
          id: "source-yt-7",
          title: "Kubernetes",
          url: "https://www.youtube.com/@KubernetesCommunity",
          note: "محتوى متخصص حول Kubernetes وContainer Orchestration وإدارة التطبيقات.",
        },
        {
          id: "source-yt-8",
          title: "HashiCorp",
          url: "https://www.youtube.com/@HashiCorp",
          note: "تعلم Terraform وVault وInfrastructure as Code وإدارة البنية التحتية.",
        },
        {
          id: "source-yt-9",
          title: "freeCodeCamp",
          url: "https://www.youtube.com/@freecodecamp",
          note: "دورات طويلة ومجانية في Linux وNetworking وPython وDocker وKubernetes وCloud.",
        },
        {
          id: "source-yt-10",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شرح مفاهيم Cloud Computing وDevOps وMicroservices وContainers وCybersecurity.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Docker",
          url: "https://www.facebook.com/Docker/",
          note: "متابعة أخبار Docker وتقنيات Containerization.",
        },
        {
          id: "source-fb-2",
          title: "AWS",
          url: "https://www.facebook.com/amazonwebservices/",
          note: "متابعة أخبار AWS والخدمات السحابية والتحديثات التقنية.",
        },
        {
          id: "source-fb-3",
          title: "Kubernetes",
          url: "https://www.facebook.com/kubernetesio/",
          note: "متابعة أخبار Kubernetes والمجتمع والتحديثات.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Docker",
          url: "https://www.instagram.com/docker/",
          note: "محتوى تعليمي وأخبار حول Docker وContainers.",
        },
        {
          id: "source-ig-2",
          title: "AWS",
          url: "https://www.instagram.com/amazonwebservices/",
          note: "متابعة المحتوى التعليمي وأخبار Cloud Computing.",
        },
        {
          id: "source-ig-3",
          title: "HashiCorp",
          url: "https://www.instagram.com/hashicorp/",
          note: "متابعة محتوى Terraform وCloud Infrastructure.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "DevOps Reddit",
          url: "https://www.reddit.com/r/devops/",
          note: "مجتمع لمناقشة تجارب DevOps وأدوات التشغيل والبنية التحتية.",
        },
        {
          id: "source-community-2",
          title: "Kubernetes Reddit",
          url: "https://www.reddit.com/r/kubernetes/",
          note: "مناقشات متخصصة حول Kubernetes وContainer Orchestration.",
        },
        {
          id: "source-community-3",
          title: "Docker Community",
          url: "https://www.reddit.com/r/docker/",
          note: "مناقشة Docker وContainers والمشكلات العملية.",
        },
        {
          id: "source-community-4",
          title: "AWS Reddit",
          url: "https://www.reddit.com/r/aws/",
          note: "مجتمع لمناقشة خدمات AWS والتصميم السحابي والتطبيقات العملية.",
        },
        {
          id: "source-community-5",
          title: "DevOps Stack Exchange",
          url: "https://devops.stackexchange.com/",
          note: "أسئلة وإجابات تقنية حول DevOps وAutomation وInfrastructure.",
        },
        {
          id: "source-community-6",
          title: "CNCF Community",
          url: "https://www.cncf.io/community/",
          note: "مجتمع Cloud Native Computing Foundation لمتابعة المشاريع والممارسات الحديثة.",
        },
        {
          id: "source-community-7",
          title: "HashiCorp Discuss",
          url: "https://discuss.hashicorp.com/",
          note: "مناقشات متخصصة حول Terraform وVault ومنتجات HashiCorp.",
        },
        {
          id: "source-community-8",
          title: "GitHub Community",
          url: "https://github.com/orgs/community/discussions",
          note: "مناقشة تطوير البرمجيات وGitHub Actions وAutomation والمشروعات مفتوحة المصدر.",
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
        title: "DevOps Fundamentals",
        url: "https://learn.microsoft.com/en-us/devops/what-is-devops",
        note: "فهم فلسفة DevOps وثقافة التعاون بين فرق Development وOperations وأتمتة دورة تطوير البرمجيات.",
      },
      {
        id: "knowledge-2",
        title: "Linux Fundamentals",
        url: "https://www.linux.org/",
        note: "أساسيات Linux وأنظمة التشغيل وإدارة الملفات والمستخدمين والصلاحيات والعمليات.",
      },
      {
        id: "knowledge-3",
        title: "Linux Command Line",
        url: "https://ubuntu.com/tutorials/command-line-for-beginners",
        note: "استخدام Terminal وShell وتنفيذ أوامر إدارة النظام والملفات والعمليات.",
      },
      {
        id: "knowledge-4",
        title: "Networking Fundamentals",
        url: "https://www.cloudflare.com/learning/network-layer/what-is-a-computer-network/",
        note: "فهم أساسيات الشبكات وIP وDNS وTCP وUDP وHTTP وHTTPS وPorts وRouting.",
      },
      {
        id: "knowledge-5",
        title: "DNS Management",
        url: "https://www.cloudflare.com/learning/dns/what-is-dns/",
        note: "فهم Domain Name System وسجلات A وAAAA وCNAME وMX وTXT وآلية ترجمة أسماء النطاقات.",
      },
      {
        id: "knowledge-6",
        title: "Git Version Control",
        url: "https://git-scm.com/doc",
        note: "إدارة إصدارات الأكواد باستخدام Git وفهم Branches وCommits وMerging وRebasing.",
      },
      {
        id: "knowledge-7",
        title: "GitHub & Collaboration",
        url: "https://docs.github.com/en",
        note: "إدارة المستودعات البرمجية وPull Requests وCode Reviews والتعاون بين فرق التطوير.",
      },
      {
        id: "knowledge-8",
        title: "Shell Scripting",
        url: "https://www.gnu.org/software/bash/manual/",
        note: "كتابة Bash Scripts لأتمتة المهام المتكررة وإدارة الملفات والخدمات والعمليات.",
      },
      {
        id: "knowledge-9",
        title: "Python for DevOps",
        url: "https://docs.python.org/3/tutorial/",
        note: "استخدام Python في Automation وAPI Integration ومعالجة البيانات وإدارة المهام التشغيلية.",
      },
      {
        id: "knowledge-10",
        title: "CI/CD Fundamentals",
        url: "https://docs.github.com/en/actions/about-github-actions/understanding-github-actions",
        note: "فهم Continuous Integration وContinuous Delivery وContinuous Deployment وأتمتة Build وTest وDeployment.",
      },
      {
        id: "knowledge-11",
        title: "Docker Fundamentals",
        url: "https://docs.docker.com/get-started/",
        note: "فهم Containers وImages وDockerfiles وVolumes وNetworks وإدارة التطبيقات داخل الحاويات.",
      },
      {
        id: "knowledge-12",
        title: "Containerization",
        url: "https://kubernetes.io/docs/concepts/containers/",
        note: "فهم مفهوم Containerization وعزل التطبيقات واعتمادياتها وتسهيل تشغيلها في بيئات مختلفة.",
      },
      {
        id: "knowledge-13",
        title: "Kubernetes Fundamentals",
        url: "https://kubernetes.io/docs/concepts/overview/",
        note: "فهم Container Orchestration وإدارة Pods وDeployments وServices وNamespaces.",
      },
      {
        id: "knowledge-14",
        title: "Infrastructure as Code (IaC)",
        url: "https://developer.hashicorp.com/terraform/intro",
        note: "إدارة البنية التحتية باستخدام ملفات تعريفية قابلة للإصدار والمراجعة والأتمتة.",
      },
      {
        id: "knowledge-15",
        title: "Terraform",
        url: "https://developer.hashicorp.com/terraform/docs",
        note: "إنشاء وإدارة موارد Cloud Infrastructure باستخدام Declarative Configuration.",
      },
      {
        id: "knowledge-16",
        title: "Cloud Computing Fundamentals",
        url: "https://cloud.google.com/learn/what-is-cloud-computing",
        note: "فهم IaaS وPaaS وSaaS والخدمات السحابية والتوسع والمرونة وإدارة الموارد.",
      },
      {
        id: "knowledge-17",
        title: "AWS Cloud Fundamentals",
        url: "https://docs.aws.amazon.com/",
        note: "التعرف على خدمات AWS مثل EC2 وS3 وIAM وVPC وRDS وCloudWatch.",
      },
      {
        id: "knowledge-18",
        title: "Microsoft Azure Fundamentals",
        url: "https://learn.microsoft.com/en-us/azure/",
        note: "فهم خدمات Azure وإدارة الموارد والشبكات والتطبيقات والبنية التحتية السحابية.",
      },
      {
        id: "knowledge-19",
        title: "Google Cloud Platform",
        url: "https://cloud.google.com/docs",
        note: "التعرف على خدمات Google Cloud وإدارة Compute وStorage وNetworking وKubernetes.",
      },
      {
        id: "knowledge-20",
        title: "Configuration Management",
        url: "https://docs.ansible.com/",
        note: "إدارة إعدادات الخوادم والأنظمة وأتمتة عمليات التهيئة باستخدام Configuration Management.",
      },
      {
        id: "knowledge-21",
        title: "Monitoring & Observability",
        url: "https://opentelemetry.io/docs/",
        note: "فهم Monitoring وLogging وTracing وMetrics لمتابعة صحة الأنظمة والتطبيقات.",
      },
      {
        id: "knowledge-22",
        title: "Prometheus Monitoring",
        url: "https://prometheus.io/docs/introduction/overview/",
        note: "جمع المقاييس التشغيلية ومراقبة أداء الخوادم والتطبيقات والبنية التحتية.",
      },
      {
        id: "knowledge-23",
        title: "Grafana & Visualization",
        url: "https://grafana.com/docs/",
        note: "إنشاء Dashboards لعرض Metrics ومتابعة أداء الأنظمة والخدمات.",
      },
      {
        id: "knowledge-24",
        title: "Centralized Logging",
        url: "https://www.elastic.co/guide/index.html",
        note: "جمع وتحليل سجلات التطبيقات والخوادم باستخدام أنظمة Logging مركزية.",
      },
      {
        id: "knowledge-25",
        title: "Reverse Proxy & Load Balancing",
        url: "https://nginx.org/en/docs/",
        note: "فهم Reverse Proxy وLoad Balancing وتوزيع طلبات المستخدمين بين الخوادم.",
      },
      {
        id: "knowledge-26",
        title: "Web Servers",
        url: "https://httpd.apache.org/docs/",
        note: "فهم إعداد وإدارة Web Servers مثل Nginx وApache وآلية استقبال طلبات HTTP.",
      },
      {
        id: "knowledge-27",
        title: "Microservices Architecture",
        url: "https://microservices.io/",
        note: "فهم تصميم التطبيقات باستخدام خدمات مستقلة والتواصل بينها وإدارة اعتمادياتها.",
      },
      {
        id: "knowledge-28",
        title: "Serverless Computing",
        url: "https://www.serverless.com/framework/docs",
        note: "فهم تشغيل التطبيقات والوظائف السحابية دون إدارة الخوادم بشكل مباشر.",
      },
      {
        id: "knowledge-29",
        title: "Cloud Security Fundamentals",
        url: "https://cloudsecurityalliance.org/",
        note: "فهم مبادئ حماية البيئات السحابية وإدارة الصلاحيات والتشفير وتأمين البيانات.",
      },
      {
        id: "knowledge-30",
        title: "Secrets Management",
        url: "https://developer.hashicorp.com/vault/docs",
        note: "إدارة كلمات المرور ومفاتيح API والشهادات والأسرار المستخدمة في الأنظمة والتطبيقات.",
      },
      {
        id: "knowledge-31",
        title: "DevSecOps",
        url: "https://owasp.org/",
        note: "دمج ممارسات الأمن في دورة تطوير البرمجيات وعمليات CI/CD.",
      },
      {
        id: "knowledge-32",
        title: "Site Reliability Engineering (SRE)",
        url: "https://sre.google/sre-book/table-of-contents/",
        note: "فهم إدارة موثوقية الأنظمة وSLI وSLO وSLA وError Budgets.",
      },
      {
        id: "knowledge-33",
        title: "High Availability & Fault Tolerance",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
        note: "تصميم الأنظمة لتقليل التوقف وتحمل الأعطال واستمرار تقديم الخدمات.",
      },
      {
        id: "knowledge-34",
        title: "Backup & Disaster Recovery",
        url: "https://learn.microsoft.com/en-us/azure/backup/",
        note: "فهم استراتيجيات النسخ الاحتياطي واستعادة البيانات والتعافي من الكوارث.",
      },
      {
        id: "knowledge-35",
        title: "Database Administration Fundamentals",
        url: "https://www.postgresql.org/docs/",
        note: "أساسيات إدارة قواعد البيانات والاتصالات والنسخ الاحتياطي ومراقبة الأداء.",
      },
      {
        id: "knowledge-36",
        title: "API & Web Services",
        url: "https://swagger.io/docs/",
        note: "فهم REST APIs وHTTP Requests وAuthentication وAPI Documentation والتكامل بين الخدمات.",
      },
      {
        id: "knowledge-37",
        title: "GitOps",
        url: "https://opengitops.dev/",
        note: "إدارة البنية التحتية ونشر التطبيقات من خلال Git باعتباره مصدر الحقيقة للإعدادات.",
      },
      {
        id: "knowledge-38",
        title: "Helm & Kubernetes Packages",
        url: "https://helm.sh/docs/",
        note: "إدارة ونشر تطبيقات Kubernetes باستخدام Helm Charts وTemplates.",
      },
      {
        id: "knowledge-39",
        title: "Service Mesh",
        url: "https://istio.io/latest/docs/",
        note: "فهم إدارة الاتصال بين الخدمات ومراقبته وتأمينه داخل بيئات Microservices.",
      },
      {
        id: "knowledge-40",
        title: "FinOps & Cloud Cost Optimization",
        url: "https://www.finops.org/introduction/what-is-finops/",
        note: "تحليل تكاليف الخدمات السحابية وتحسين استخدام الموارد وموازنة التكلفة والأداء.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: [
      {
        id: "tool-1",
        title: "Linux",
        url: "https://ubuntu.com/",
        note: "نظام تشغيل أساسي لإدارة الخوادم والعمليات والخدمات والبيئات التشغيلية.",
      },
      {
        id: "tool-2",
        title: "Git",
        url: "https://git-scm.com/",
        note: "إدارة إصدارات الأكواد ومتابعة التغييرات والعمل على Branches.",
      },
      {
        id: "tool-3",
        title: "GitHub",
        url: "https://github.com/",
        note: "استضافة مستودعات الأكواد والتعاون وإدارة Pull Requests وGitHub Actions.",
      },
      {
        id: "tool-4",
        title: "GitLab",
        url: "https://about.gitlab.com/",
        note: "منصة متكاملة لإدارة الأكواد وCI/CD وDevSecOps ومراقبة دورة حياة التطبيقات.",
      },
      {
        id: "tool-5",
        title: "Jenkins",
        url: "https://www.jenkins.io/",
        note: "أتمتة عمليات Build وTesting وDeployment من خلال Pipelines.",
      },
      {
        id: "tool-6",
        title: "GitHub Actions",
        url: "https://github.com/features/actions",
        note: "إنشاء Workflows لأتمتة الاختبارات والبناء والنشر وربطها بمستودعات GitHub.",
      },
      {
        id: "tool-7",
        title: "Docker",
        url: "https://www.docker.com/",
        note: "إنشاء وإدارة Containers وImages وتشغيل التطبيقات داخل بيئات معزولة.",
      },
      {
        id: "tool-8",
        title: "Docker Compose",
        url: "https://docs.docker.com/compose/",
        note: "تشغيل وإدارة تطبيقات متعددة الحاويات باستخدام ملفات YAML.",
      },
      {
        id: "tool-9",
        title: "Kubernetes",
        url: "https://kubernetes.io/",
        note: "إدارة وتوزيع التطبيقات داخل Containers وتنظيم عمليات التشغيل والتوسع.",
      },
      {
        id: "tool-10",
        title: "Helm",
        url: "https://helm.sh/",
        note: "إدارة ونشر تطبيقات Kubernetes باستخدام Charts.",
      },
      {
        id: "tool-11",
        title: "Terraform",
        url: "https://www.terraform.io/",
        note: "إنشاء وإدارة البنية التحتية السحابية باستخدام Infrastructure as Code.",
      },
      {
        id: "tool-12",
        title: "Ansible",
        url: "https://www.ansible.com/",
        note: "أتمتة إعداد الخوادم وإدارة Configuration Management.",
      },
      {
        id: "tool-13",
        title: "AWS",
        url: "https://aws.amazon.com/",
        note: "منصة Cloud Computing لتشغيل الخوادم وإدارة التخزين والشبكات والخدمات السحابية.",
      },
      {
        id: "tool-14",
        title: "Microsoft Azure",
        url: "https://azure.microsoft.com/",
        note: "إدارة البنية التحتية والتطبيقات والخدمات السحابية باستخدام Microsoft Azure.",
      },
      {
        id: "tool-15",
        title: "Google Cloud Platform",
        url: "https://cloud.google.com/",
        note: "تشغيل وإدارة التطبيقات والبنية التحتية والخدمات السحابية.",
      },
      {
        id: "tool-16",
        title: "Prometheus",
        url: "https://prometheus.io/",
        note: "جمع Metrics ومراقبة أداء الأنظمة والخوادم والتطبيقات.",
      },
      {
        id: "tool-17",
        title: "Grafana",
        url: "https://grafana.com/",
        note: "إنشاء لوحات مراقبة وتحليل وعرض البيانات التشغيلية.",
      },
      {
        id: "tool-18",
        title: "ELK Stack",
        url: "https://www.elastic.co/elastic-stack",
        note: "جمع وتحليل والبحث في Logs باستخدام Elasticsearch وLogstash وKibana.",
      },
      {
        id: "tool-19",
        title: "OpenTelemetry",
        url: "https://opentelemetry.io/",
        note: "جمع وإدارة بيانات Observability مثل Traces وMetrics وLogs.",
      },
      {
        id: "tool-20",
        title: "Nginx",
        url: "https://nginx.org/",
        note: "إدارة Web Server وReverse Proxy وLoad Balancing.",
      },
      {
        id: "tool-21",
        title: "Apache HTTP Server",
        url: "https://httpd.apache.org/",
        note: "تشغيل وإدارة Web Servers واستضافة تطبيقات الويب.",
      },
      {
        id: "tool-22",
        title: "HashiCorp Vault",
        url: "https://www.hashicorp.com/products/vault",
        note: "إدارة الأسرار ومفاتيح API وCredentials والشهادات الرقمية.",
      },
      {
        id: "tool-23",
        title: "SonarQube",
        url: "https://www.sonarsource.com/products/sonarqube/",
        note: "تحليل جودة الأكواد واكتشاف المشكلات البرمجية ودمج Code Quality Checks في CI/CD.",
      },
      {
        id: "tool-24",
        title: "Trivy",
        url: "https://trivy.dev/",
        note: "فحص Images والاعتماديات وملفات الإعدادات بحثًا عن ثغرات ومشكلات أمنية.",
      },
      {
        id: "tool-25",
        title: "OWASP ZAP",
        url: "https://www.zaproxy.org/",
        note: "اختبار أمان تطبيقات الويب ودمج فحوصات أمنية مناسبة في دورة التطوير.",
      },
      {
        id: "tool-26",
        title: "Vagrant",
        url: "https://developer.hashicorp.com/vagrant",
        note: "إنشاء وإدارة بيئات تطوير افتراضية قابلة لإعادة الاستخدام.",
      },
      {
        id: "tool-27",
        title: "Packer",
        url: "https://developer.hashicorp.com/packer",
        note: "إنشاء Machine Images موحدة لتسهيل تجهيز بيئات التشغيل.",
      },
      {
        id: "tool-28",
        title: "Argo CD",
        url: "https://argo-cd.readthedocs.io/",
        note: "تنفيذ GitOps وإدارة عمليات نشر التطبيقات على Kubernetes.",
      },
      {
        id: "tool-29",
        title: "Flux CD",
        url: "https://fluxcd.io/",
        note: "أتمتة نشر التطبيقات وإدارة إعدادات Kubernetes باستخدام GitOps.",
      },
      {
        id: "tool-30",
        title: "Istio",
        url: "https://istio.io/",
        note: "إدارة الاتصال والمراقبة والأمان بين الخدمات في بيئات Microservices.",
      },
      {
        id: "tool-31",
        title: "Cloudflare",
        url: "https://www.cloudflare.com/",
        note: "إدارة DNS وCDN وCaching وحماية التطبيقات وتحسين الأداء.",
      },
      {
        id: "tool-32",
        title: "Postman",
        url: "https://www.postman.com/",
        note: "اختبار REST APIs وإدارة الطلبات والتكامل بين الخدمات.",
      },
      {
        id: "tool-33",
        title: "Python",
        url: "https://www.python.org/",
        note: "كتابة Scripts لأتمتة المهام وإدارة الأنظمة والتعامل مع APIs.",
      },
      {
        id: "tool-34",
        title: "Visual Studio Code",
        url: "https://code.visualstudio.com/",
        note: "كتابة وتحرير Scripts وConfiguration Files وInfrastructure as Code.",
      },
      {
        id: "tool-35",
        title: "AWS CloudWatch",
        url: "https://aws.amazon.com/cloudwatch/",
        note: "مراقبة موارد AWS وجمع Logs وMetrics وإنشاء Alerts.",
      },
      {
        id: "tool-36",
        title: "AWS CloudFormation",
        url: "https://aws.amazon.com/cloudformation/",
        note: "إدارة موارد AWS باستخدام Infrastructure as Code.",
      },
      {
        id: "tool-37",
        title: "Azure DevOps",
        url: "https://azure.microsoft.com/en-us/products/devops",
        note: "إدارة المشاريع البرمجية وRepositories وPipelines وTesting وDeployment.",
      },
      {
        id: "tool-38",
        title: "Google Cloud Build",
        url: "https://cloud.google.com/build",
        note: "أتمتة عمليات Build وTesting وDeployment للتطبيقات على Google Cloud.",
      },
      {
        id: "tool-39",
        title: "Loki",
        url: "https://grafana.com/oss/loki/",
        note: "تجميع وإدارة Logs وربطها مع Grafana لمراقبة الأنظمة.",
      },
      {
        id: "tool-40",
        title: "PagerDuty",
        url: "https://www.pagerduty.com/",
        note: "إدارة التنبيهات والحوادث التشغيلية وتنظيم الاستجابة لمشكلات الخدمات.",
      },
    ],

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [
      {
        id: "practice-1",
        title: "Linux Server Administration",
        url: "https://ubuntu.com/server/docs",
        note: "إعداد وإدارة Linux Servers والتعامل مع المستخدمين والصلاحيات والملفات والخدمات والعمليات ومراقبة موارد السيرفر.",
      },
      {
        id: "practice-2",
        title: "Linux Shell Scripting",
        url: "https://www.gnu.org/software/bash/manual/",
        note: "كتابة Bash Scripts لأتمتة المهام المتكررة وإدارة الملفات والنسخ الاحتياطي ومراقبة الخدمات.",
      },
      {
        id: "practice-3",
        title: "Git & GitHub Workflow",
        url: "https://docs.github.com/en/get-started",
        note: "تطبيق Git Branching وPull Requests وCode Reviews وإدارة الإصدارات والتعاون مع فرق التطوير.",
      },
      {
        id: "practice-4",
        title: "Docker Containerization",
        url: "https://docs.docker.com/get-started/",
        note: "إنشاء Docker Images وContainers وتشغيل التطبيقات داخل بيئات معزولة باستخدام Dockerfile وDocker Compose.",
      },
      {
        id: "practice-5",
        title: "Docker Compose Project",
        url: "https://docs.docker.com/compose/",
        note: "إنشاء بيئة تطبيق متكاملة تضم Frontend وBackend وDatabase وربط الخدمات وإدارة الشبكات والتخزين.",
      },
      {
        id: "practice-6",
        title: "CI/CD Pipeline Implementation",
        url: "https://docs.github.com/en/actions",
        note: "إنشاء Pipeline باستخدام GitHub Actions لتنفيذ Build وTesting وDeployment تلقائيًا عند تحديث الكود.",
      },
      {
        id: "practice-7",
        title: "Jenkins Automation",
        url: "https://www.jenkins.io/doc/",
        note: "إعداد Jenkins Pipeline لأتمتة عمليات بناء التطبيقات واختبارها ونشرها.",
      },
      {
        id: "practice-8",
        title: "Cloud Infrastructure Deployment",
        url: "https://aws.amazon.com/getting-started/",
        note: "نشر تطبيق على AWS وإعداد Compute وStorage وNetworking وإدارة الموارد السحابية.",
      },
      {
        id: "practice-9",
        title: "Infrastructure as Code",
        url: "https://developer.hashicorp.com/terraform/docs",
        note: "إنشاء وإدارة البنية التحتية باستخدام Terraform وكتابة ملفات Configuration قابلة لإعادة الاستخدام.",
      },
      {
        id: "practice-10",
        title: "Kubernetes Deployment",
        url: "https://kubernetes.io/docs/tutorials/",
        note: "نشر التطبيقات باستخدام Kubernetes وإدارة Pods وDeployments وServices وConfigMaps.",
      },
      {
        id: "practice-11",
        title: "Kubernetes Cluster Management",
        url: "https://kubernetes.io/docs/concepts/cluster-administration/",
        note: "إدارة Kubernetes Clusters ومراجعة الموارد والصلاحيات والتحديثات والتوسع ومتابعة حالة التطبيقات.",
      },
      {
        id: "practice-12",
        title: "Nginx Web Server Configuration",
        url: "https://nginx.org/en/docs/",
        note: "إعداد Nginx كـ Web Server وReverse Proxy وإدارة Virtual Hosts وSSL وLoad Balancing.",
      },
      {
        id: "practice-13",
        title: "Load Balancing Implementation",
        url: "https://docs.nginx.com/nginx/admin-guide/load-balancer/http-load-balancer/",
        note: "توزيع طلبات المستخدمين على عدة Application Servers وتحسين توفر التطبيق وأدائه.",
      },
      {
        id: "practice-14",
        title: "Monitoring with Prometheus",
        url: "https://prometheus.io/docs/introduction/overview/",
        note: "إعداد Prometheus لجمع Metrics ومراقبة استهلاك الموارد وأداء التطبيقات والخدمات.",
      },
      {
        id: "practice-15",
        title: "Grafana Monitoring Dashboard",
        url: "https://grafana.com/docs/grafana/latest/",
        note: "إنشاء Dashboards لمتابعة CPU وMemory وDisk Usage وNetwork Traffic وأداء الخدمات.",
      },
      {
        id: "practice-16",
        title: "Centralized Logging with ELK",
        url: "https://www.elastic.co/guide/index.html",
        note: "تجميع وتحليل Logs باستخدام Elasticsearch وLogstash وKibana لتسهيل اكتشاف الأخطاء.",
      },
      {
        id: "practice-17",
        title: "Cloud Infrastructure Monitoring",
        url: "https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/WhatIsCloudWatch.html",
        note: "إعداد CloudWatch لمراقبة موارد AWS وإنشاء Metrics وAlarms ومتابعة أداء الخدمات.",
      },
      {
        id: "practice-18",
        title: "Automated Backup & Recovery",
        url: "https://docs.aws.amazon.com/aws-backup/",
        note: "إنشاء سياسات نسخ احتياطي دورية واختبار استعادة البيانات والتأكد من سلامة النسخ.",
      },
      {
        id: "practice-19",
        title: "Infrastructure Security Hardening",
        url: "https://ubuntu.com/security",
        note: "تحسين إعدادات أمان Linux Servers وإدارة التحديثات والصلاحيات وSSH Firewall وفق أفضل الممارسات.",
      },
      {
        id: "practice-20",
        title: "SSL/TLS Configuration",
        url: "https://letsencrypt.org/getting-started/",
        note: "إعداد شهادات SSL/TLS وتجديدها تلقائيًا وتأمين الاتصالات بين المستخدمين والخوادم.",
      },
      {
        id: "practice-21",
        title: "AWS Infrastructure Automation",
        url: "https://docs.aws.amazon.com/cli/latest/userguide/cli-chap-welcome.html",
        note: "استخدام AWS CLI لأتمتة إدارة الموارد السحابية وتنفيذ المهام الإدارية المتكررة.",
      },
      {
        id: "practice-22",
        title: "Ansible Configuration Management",
        url: "https://docs.ansible.com/ansible/latest/getting_started/",
        note: "إنشاء Ansible Playbooks لإعداد السيرفرات وتثبيت البرامج وتوحيد إعدادات البيئات.",
      },
      {
        id: "practice-23",
        title: "Infrastructure Scaling",
        url: "https://docs.aws.amazon.com/autoscaling/",
        note: "تطبيق Auto Scaling للتعامل مع تغير أحجام الزيارات والطلبات وتحسين استغلال الموارد.",
      },
      {
        id: "practice-24",
        title: "Database Deployment & Management",
        url: "https://www.postgresql.org/docs/",
        note: "إعداد قواعد البيانات وربطها بالتطبيقات وإدارة الاتصالات والنسخ الاحتياطي ومراقبة الأداء.",
      },
      {
        id: "practice-25",
        title: "DevOps Workflow Automation",
        url: "https://www.python.org/doc/",
        note: "كتابة Python Scripts لأتمتة مهام إدارة السيرفرات ومعالجة البيانات ومراقبة الخدمات.",
      },
      {
        id: "practice-26",
        title: "Container Registry Management",
        url: "https://docs.docker.com/docker-hub/",
        note: "إدارة Docker Images ورفعها إلى Container Registry وتنظيم الإصدارات المستخدمة في بيئات التشغيل.",
      },
      {
        id: "practice-27",
        title: "Application Performance Monitoring",
        url: "https://opentelemetry.io/docs/",
        note: "تطبيق Observability باستخدام Metrics وLogs وTraces لتتبع أداء التطبيقات واكتشاف نقاط الاختناق.",
      },
      {
        id: "practice-28",
        title: "Disaster Recovery Planning",
        url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
        note: "إعداد خطة Disaster Recovery وتحديد Recovery Time Objective وRecovery Point Objective واختبار استعادة الخدمات.",
      },
      {
        id: "practice-29",
        title: "Multi-Environment Deployment",
        url: "https://docs.github.com/en/actions/deployment/about-deployments/deploying-with-github-actions",
        note: "إعداد بيئات Development وStaging وProduction وتنظيم عمليات النشر والاختبار بينها.",
      },
      {
        id: "practice-30",
        title: "Complete DevOps Portfolio Project",
        url: "https://github.com/",
        note: "تنفيذ مشروع متكامل يبدأ من إدارة الكود وينتهي بالنشر باستخدام Docker وCI/CD وCloud Infrastructure وMonitoring وInfrastructure as Code، مع توثيق المشروع على GitHub.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Server Unavailability",
        url: "https://ubuntu.com/server/docs",
        note: "فحص حالة السيرفر واستهلاك الموارد والخدمات وسجلات النظام وتحديد سبب عدم استجابة الخادم.",
      },
      {
        id: "troubleshooting-2",
        title: "High CPU Usage",
        url: "https://man7.org/linux/man-pages/man1/top.1.html",
        note: "تحليل العمليات التي تستهلك CPU ومراجعة Application Logs والمهام الخلفية وتحديد أسباب الضغط.",
      },
      {
        id: "troubleshooting-3",
        title: "High Memory Usage",
        url: "https://man7.org/linux/man-pages/man1/free.1.html",
        note: "تحليل استهلاك RAM واكتشاف Memory Leaks والعمليات غير الضرورية ومراجعة إعدادات التطبيقات.",
      },
      {
        id: "troubleshooting-4",
        title: "Disk Space Running Out",
        url: "https://man7.org/linux/man-pages/man1/df.1.html",
        note: "تحليل مساحة التخزين وتحديد الملفات الكبيرة ومراجعة Logs والملفات المؤقتة وسياسات الاحتفاظ بالبيانات.",
      },
      {
        id: "troubleshooting-5",
        title: "Docker Container Fails to Start",
        url: "https://docs.docker.com/engine/containers/start-containers-automatically/",
        note: "مراجعة Container Logs وDockerfile وEnvironment Variables وPort Configuration والاعتماديات.",
      },
      {
        id: "troubleshooting-6",
        title: "Docker Image Build Failure",
        url: "https://docs.docker.com/build/",
        note: "مراجعة Build Logs وDependencies وDockerfile وBuild Context ومشكلات تحميل الحزم.",
      },
      {
        id: "troubleshooting-7",
        title: "Container Networking Issues",
        url: "https://docs.docker.com/engine/network/",
        note: "مراجعة Docker Networks وPort Mapping وDNS وإعدادات الاتصال بين Containers.",
      },
      {
        id: "troubleshooting-8",
        title: "CI/CD Pipeline Failure",
        url: "https://docs.github.com/en/actions",
        note: "تحليل Pipeline Logs ومراجعة Dependencies وEnvironment Variables وPermissions وخطوات Build وTesting.",
      },
      {
        id: "troubleshooting-9",
        title: "Jenkins Build Errors",
        url: "https://www.jenkins.io/doc/book/troubleshooting/",
        note: "مراجعة Jenkins Console Output وPipeline Configuration وPlugins وAgent Availability.",
      },
      {
        id: "troubleshooting-10",
        title: "Kubernetes Pod CrashLoopBackOff",
        url: "https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/",
        note: "تحليل Pod Events وContainer Logs وHealth Checks وResource Limits وأسباب إعادة تشغيل الحاويات.",
      },
      {
        id: "troubleshooting-11",
        title: "Kubernetes ImagePullBackOff",
        url: "https://kubernetes.io/docs/concepts/containers/images/",
        note: "مراجعة Image Name وTag وRegistry Access وImage Pull Secrets وتوفر الصورة المطلوبة.",
      },
      {
        id: "troubleshooting-12",
        title: "Kubernetes Service Connectivity",
        url: "https://kubernetes.io/docs/concepts/services-networking/service/",
        note: "مراجعة Service Selectors وEndpoints وPorts وDNS وإعدادات الشبكة بين الخدمات.",
      },
      {
        id: "troubleshooting-13",
        title: "Application Deployment Failure",
        url: "https://kubernetes.io/docs/concepts/workloads/controllers/deployment/",
        note: "مراجعة Deployment Status وReplica Availability وApplication Logs وConfiguration والاعتماديات.",
      },
      {
        id: "troubleshooting-14",
        title: "Nginx 502 Bad Gateway",
        url: "https://nginx.org/en/docs/http/ngx_http_proxy_module.html",
        note: "مراجعة اتصال Nginx بخادم التطبيق وUpstream Configuration وحالة Backend Services.",
      },
      {
        id: "troubleshooting-15",
        title: "Nginx 504 Gateway Timeout",
        url: "https://nginx.org/en/docs/http/ngx_http_proxy_module.html",
        note: "تحليل زمن استجابة Backend ومهلات الاتصال وأداء قواعد البيانات وإعدادات Proxy Timeout.",
      },
      {
        id: "troubleshooting-16",
        title: "SSL Certificate Expiration",
        url: "https://letsencrypt.org/docs/",
        note: "مراجعة صلاحية شهادة SSL وسلسلة الشهادات وإعدادات التجديد التلقائي وHTTPS.",
      },
      {
        id: "troubleshooting-17",
        title: "DNS Resolution Failure",
        url: "https://www.cloudflare.com/learning/dns/what-is-dns/",
        note: "مراجعة DNS Records وNameservers وTTL ومشكلات انتشار تغييرات DNS.",
      },
      {
        id: "troubleshooting-18",
        title: "Slow Application Response",
        url: "https://opentelemetry.io/docs/",
        note: "تحليل Application Metrics وDistributed Traces وDatabase Queries وNetwork Latency لتحديد مصدر البطء.",
      },
      {
        id: "troubleshooting-19",
        title: "Database Connection Failure",
        url: "https://www.postgresql.org/docs/current/client-interfaces.html",
        note: "مراجعة Database Availability وConnection Strings وCredentials وNetwork Connectivity وحدود الاتصالات.",
      },
      {
        id: "troubleshooting-20",
        title: "Database Performance Issues",
        url: "https://www.postgresql.org/docs/current/performance-tips.html",
        note: "تحليل Query Performance وDatabase Locks واستهلاك الموارد والفهارس بالتنسيق مع فريق Backend.",
      },
      {
        id: "troubleshooting-21",
        title: "Cloud Service Availability Issues",
        url: "https://health.aws.amazon.com/health/status",
        note: "مراجعة حالة خدمات Cloud Provider والموارد المستخدمة والقيود التشغيلية ومناطق التوفر.",
      },
      {
        id: "troubleshooting-22",
        title: "AWS IAM Permission Errors",
        url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot.html",
        note: "مراجعة IAM Policies وRoles وResource Permissions وتحديد الصلاحيات المطلوبة وفق مبدأ Least Privilege.",
      },
      {
        id: "troubleshooting-23",
        title: "Terraform State Errors",
        url: "https://developer.hashicorp.com/terraform/language/state",
        note: "مراجعة Terraform State وBackend Configuration وResource Changes وحالات تعارض إدارة البنية التحتية.",
      },
      {
        id: "troubleshooting-24",
        title: "Ansible Playbook Failure",
        url: "https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_intro.html",
        note: "مراجعة Playbook Syntax وInventory وVariables وSSH Connectivity وTask Execution Results.",
      },
      {
        id: "troubleshooting-25",
        title: "Monitoring Alerts Not Triggering",
        url: "https://prometheus.io/docs/alerting/latest/overview/",
        note: "مراجعة Alert Rules وMetrics Collection وPrometheus Targets وإعدادات Alertmanager.",
      },
      {
        id: "troubleshooting-26",
        title: "Missing Application Logs",
        url: "https://www.elastic.co/guide/en/ecs/current/ecs-reference.html",
        note: "مراجعة Log Collection Agents وLog Shipping وParsing وStorage Permissions وإعدادات الاحتفاظ بالسجلات.",
      },
      {
        id: "troubleshooting-27",
        title: "Load Balancer Health Check Failure",
        url: "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
        note: "مراجعة Health Check Paths وResponse Codes وTarget Availability وإعدادات الاتصال بالخوادم.",
      },
      {
        id: "troubleshooting-28",
        title: "Unexpected Application Downtime",
        url: "https://sre.google/sre-book/monitoring-distributed-systems/",
        note: "تحليل Monitoring Data وDeployment History وInfrastructure Events وتحديد السبب الجذري للمشكلة.",
      },
      {
        id: "troubleshooting-29",
        title: "Failed Backup Restoration",
        url: "https://docs.aws.amazon.com/aws-backup/latest/devguide/restore-testing.html",
        note: "مراجعة سلامة ملفات النسخ الاحتياطي وصلاحيات الاستعادة والاعتماديات واختبار إجراءات Recovery.",
      },
      {
        id: "troubleshooting-30",
        title: "Production Deployment Regression",
        url: "https://sre.google/sre-book/release-engineering/",
        note: "مراجعة التغييرات الأخيرة وDeployment Logs وApplication Metrics وتقييم إمكانية Rollback وفق خطة استعادة معتمدة.",
      },
    ],

    /* -------------------------------------------------------
     * A DAY IN THE ROLE
     * أمثلة يوم العمل حسب المستوى الوظيفي
     * ----------------------------------------------------- */

    days: {
      junior: [
        {
          id: "junior-day-1",
          title: "مراجعة حالة Linux Servers",
          url: "https://ubuntu.com/server/docs",
          note: "فحص حالة السيرفرات ومراجعة CPU وRAM وDisk Usage والتأكد من عمل الخدمات الأساسية.",
        },
        {
          id: "junior-day-2",
          title: "متابعة Git Repositories",
          url: "https://git-scm.com/doc",
          note: "مراجعة التحديثات وBranches وPull Requests والتأكد من تنظيم الكود وإصدارات المشروع.",
        },
        {
          id: "junior-day-3",
          title: "إدارة Docker Containers",
          url: "https://docs.docker.com/",
          note: "متابعة حالة Containers ومراجعة Logs والتأكد من تشغيل الخدمات داخل بيئات Docker بصورة صحيحة.",
        },
        {
          id: "junior-day-4",
          title: "متابعة CI/CD Pipelines",
          url: "https://docs.github.com/en/actions",
          note: "مراجعة نتائج Build وTesting وDeployment ومتابعة المهام الفاشلة بالتنسيق مع فريق التطوير.",
        },
        {
          id: "junior-day-5",
          title: "مراجعة Application Logs",
          url: "https://www.elastic.co/guide/index.html",
          note: "فحص سجلات التطبيقات والسيرفرات والبحث عن الأخطاء والرسائل التحذيرية وإعداد تقارير بالمشكلات.",
        },
        {
          id: "junior-day-6",
          title: "متابعة Monitoring Dashboards",
          url: "https://grafana.com/docs/grafana/latest/",
          note: "مراجعة لوحات Grafana ومتابعة استهلاك الموارد وأداء التطبيقات والتنبيهات.",
        },
        {
          id: "junior-day-7",
          title: "إدارة Server Updates",
          url: "https://ubuntu.com/security/notices",
          note: "متابعة التحديثات الأمنية وتحديثات الحزم والتنسيق لتنفيذها وفق إجراءات الصيانة المعتمدة.",
        },
        {
          id: "junior-day-8",
          title: "مراجعة Backup Status",
          url: "https://docs.aws.amazon.com/aws-backup/",
          note: "التأكد من نجاح عمليات النسخ الاحتياطي ومراجعة تقارير التنفيذ ومتابعة أي عمليات فاشلة.",
        },
        {
          id: "junior-day-9",
          title: "فحص Network Connectivity",
          url: "https://www.cloudflare.com/learning/network-layer/what-is-a-computer-network/",
          note: "مراجعة الاتصال بين الخدمات والسيرفرات ومتابعة DNS وNetwork Configuration.",
        },
        {
          id: "junior-day-10",
          title: "إدارة Deployment Tasks",
          url: "https://docs.github.com/en/actions/deployment",
          note: "المساعدة في تجهيز ونشر تحديثات التطبيقات على بيئات Development وStaging وفق تعليمات الفريق.",
        },
        {
          id: "junior-day-11",
          title: "مراجعة Nginx Configuration",
          url: "https://nginx.org/en/docs/",
          note: "فحص إعدادات Nginx ومراجعة Reverse Proxy وVirtual Hosts وسجلات الوصول والأخطاء.",
        },
        {
          id: "junior-day-12",
          title: "توثيق العمليات التقنية",
          url: "https://www.atlassian.com/software/confluence",
          note: "توثيق إعدادات السيرفرات وخطوات النشر والمشكلات المتكررة وإجراءات التشغيل داخل الفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "مراجعة البنية التحتية بالكامل",
          url: "https://aws.amazon.com/architecture/",
          note: "تقييم Infrastructure Architecture وAvailability وScalability وSecurity وتحديد فرص تحسين البيئة التقنية.",
        },
        {
          id: "senior-day-2",
          title: "إدارة DevOps Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "تحديد أولويات مشروعات الأتمتة والبنية التحتية وCI/CD ومتابعة تنفيذها مع فرق التطوير والتشغيل.",
        },
        {
          id: "senior-day-3",
          title: "تصميم CI/CD Architecture",
          url: "https://docs.github.com/en/actions",
          note: "تصميم وتطوير Pipelines قابلة للتوسع مع إضافة مراحل الاختبار والمراجعة الأمنية والنشر.",
        },
        {
          id: "senior-day-4",
          title: "إدارة Cloud Infrastructure",
          url: "https://docs.aws.amazon.com/",
          note: "مراجعة موارد AWS وNetworking وCompute وStorage وIAM وتحسين الاعتمادية والتكلفة.",
        },
        {
          id: "senior-day-5",
          title: "إدارة Infrastructure as Code",
          url: "https://developer.hashicorp.com/terraform/docs",
          note: "مراجعة Terraform Modules وState Management وتوحيد إعدادات البنية التحتية بين البيئات.",
        },
        {
          id: "senior-day-6",
          title: "إدارة Kubernetes Clusters",
          url: "https://kubernetes.io/docs/concepts/cluster-administration/",
          note: "مراجعة Cluster Health وWorkloads وResource Allocation وNetworking وسياسات التشغيل.",
        },
        {
          id: "senior-day-7",
          title: "مراجعة Observability Strategy",
          url: "https://opentelemetry.io/docs/",
          note: "تقييم استراتيجية Monitoring وLogging وTracing وتحسين قدرة الفرق على اكتشاف المشكلات وتحليلها.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Production Deployments",
          url: "https://sre.google/sre-book/release-engineering/",
          note: "الإشراف على عمليات النشر ومراجعة Release Plans وDeployment Risks وRollback Procedures.",
        },
        {
          id: "senior-day-9",
          title: "تحليل Production Incidents",
          url: "https://sre.google/sre-book/managing-incidents/",
          note: "قيادة التعامل مع الأعطال الإنتاجية وتنسيق جهود الفرق وتحليل Root Cause وإعداد Postmortem.",
        },
        {
          id: "senior-day-10",
          title: "تحسين Cloud Cost Optimization",
          url: "https://docs.aws.amazon.com/cost-management/",
          note: "تحليل استهلاك الموارد السحابية ومراجعة تكلفة الخدمات وتحديد فرص تحسين الإنفاق دون التأثير على الاعتمادية.",
        },
        {
          id: "senior-day-11",
          title: "مراجعة Infrastructure Security",
          url: "https://docs.aws.amazon.com/security/",
          note: "مراجعة IAM وNetwork Security وSecrets Management وSecurity Policies بالتعاون مع فرق الأمن.",
        },
        {
          id: "senior-day-12",
          title: "تحسين High Availability",
          url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/welcome.html",
          note: "تقييم Single Points of Failure وتصميم حلول لتحسين التوفر واستمرارية الخدمات.",
        },
        {
          id: "senior-day-13",
          title: "إدارة Disaster Recovery",
          url: "https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery.html",
          note: "مراجعة خطط استعادة الخدمات وتحديد RTO وRPO وتنظيم اختبارات Recovery الدورية.",
        },
        {
          id: "senior-day-14",
          title: "قيادة DevOps Automation",
          url: "https://www.ansible.com/",
          note: "تحديد العمليات اليدوية القابلة للأتمتة وتطوير حلول باستخدام Ansible وPython وTerraform.",
        },
        {
          id: "senior-day-15",
          title: "التعاون مع فرق Development",
          url: "https://dora.dev/",
          note: "مراجعة احتياجات فرق التطوير وتحسين Developer Experience وتقليل زمن بناء واختبار ونشر التطبيقات.",
        },
        {
          id: "senior-day-16",
          title: "إعداد وتقارير DevOps KPIs",
          url: "https://dora.dev/guides/dora-metrics/",
          note: "متابعة Deployment Frequency وLead Time for Changes وChange Failure Rate وFailed Deployment Recovery Time وتحليل فرص التحسين.",
        },
      ],
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص Social Media Manager
     * ----------------------------------------------------- */

    skills: [
      "Linux System Administration",
      "Linux Server Management",
      "Bash Scripting",
      "Shell Scripting",
      "Python Automation",
      "Git & GitHub",
      "Version Control",
      "Docker",
      "Docker Compose",
      "Containerization",
      "Kubernetes",
      "Container Orchestration",
      "CI/CD Pipelines",
      "Jenkins",
      "GitHub Actions",
      "GitLab CI/CD",
      "AWS Cloud Services",
      "Microsoft Azure",
      "Google Cloud Platform (GCP)",
      "Cloud Infrastructure Management",
      "Infrastructure as Code (IaC)",
      "Terraform",
      "Ansible",
      "Configuration Management",
      "Infrastructure Automation",
      "Nginx",
      "Apache Web Server",
      "Load Balancing",
      "Networking Fundamentals",
      "DNS Management",
      "TCP/IP",
      "Firewall Configuration",
      "SSL/TLS Management",
      "Prometheus",
      "Grafana",
      "Monitoring & Alerting",
      "Centralized Logging",
      "ELK Stack",
      "OpenTelemetry",
      "Application Performance Monitoring",
      "Database Administration Fundamentals",
      "PostgreSQL",
      "MySQL",
      "Cloud Security",
      "IAM & Access Management",
      "Secrets Management",
      "Backup & Recovery",
      "Disaster Recovery",
      "High Availability",
      "Auto Scaling",
      "Cloud Cost Optimization",
      "Infrastructure Troubleshooting",
      "Incident Management",
      "Root Cause Analysis",
      "Production Deployment",
      "Release Management",
      "Microservices Architecture",
      "API Integration",
      "DevSecOps",
      "Site Reliability Engineering (SRE)",
      "Infrastructure Architecture",
      "Technical Documentation",
      "Developer Collaboration",
      "Problem Solving",
      "DevOps Strategy",
      "System Reliability",
      "Performance Optimization",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Social Media Manager
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "التكنولوجيا والهندسة / البنية التحتية والتشغيل",

      level: "الدور الوظيفي",

      title: "DevOps Engineer",

      arabicTitle: "مهندس DevOps والبنية التحتية والتشغيل",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات الاحترافية والمشروعات التطبيقية ومشكلات التشغيل وحلولها لفهم وإدارة دورة حياة التطبيقات والبنية التحتية وأتمتة عمليات التطوير والنشر والتشغيل.",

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
        "يتولى مهندس DevOps تحسين التعاون بين فرق التطوير والتشغيل من خلال أتمتة عمليات بناء التطبيقات واختبارها ونشرها وإدارة البنية التحتية والخوادم والبيئات السحابية. يعمل على إنشاء وإدارة CI/CD Pipelines واستخدام أدوات مثل Docker وKubernetes وTerraform، مع مراقبة أداء الأنظمة وتحسين الأمان والاعتمادية وقابلية التوسع وتقليل الأعطال ووقت التوقف.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "إدارة Linux Servers وأنظمة التشغيل",

        "إدارة Cloud Infrastructure باستخدام AWS وAzure وGCP",

        "أتمتة عمليات Build وTesting وDeployment",

        "إنشاء وإدارة CI/CD Pipelines",

        "استخدام Docker وContainerization",

        "إدارة Kubernetes وContainer Orchestration",

        "تطبيق Infrastructure as Code باستخدام Terraform وAnsible",

        "إدارة Networking وDNS وLoad Balancing",

        "مراقبة الأنظمة باستخدام Prometheus وGrafana",

        "إدارة Logs وMonitoring وAlerting",

        "تحسين Cloud Security وAccess Management",

        "إدارة Backup وDisaster Recovery",

        "تحسين High Availability وScalability",

        "تحليل الأعطال وإدارة Production Incidents",

        "تحسين أداء البنية التحتية وتقليل تكاليف التشغيل",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات تشغيل وحلول تقنية وأمثلة عملية ليوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابلة للتوسع والتحديث.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على المصادر الرسمية وقنوات الخبراء والمجتمعات المتخصصة في DevOps وCloud Computing وLinux وContainerization وCI/CD وCloud Infrastructure.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة DevOps Engineer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس DevOps حسب مستوى الخبرة، بداية من متابعة السيرفرات وإدارة عمليات النشر وحتى تصميم البنية التحتية وقيادة استراتيجية الأتمتة والاعتمادية.",

      junior: "Junior DevOps Engineer",

      senior: "Senior DevOps Engineer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية والأدوات الاحترافية والمشروعات العملية ومشكلات التشغيل وحلولها وأمثلة يوم العمل في مكان واحد.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    /* -------------------------------------------------------
     * ENGLISH
     * ----------------------------------------------------- */

    en: {
      library: "Role library",

      close: "Close profile",

      crumb: "Technology & Engineering / Infrastructure & Operations",

      level: "ROLE PROFILE",

      title: "DevOps Engineer",

      arabicTitle: "DevOps & Infrastructure Engineer",

      intro:
        "A professional resource library covering learning materials, technical references, professional tools, practical projects, troubleshooting guides, and operational workflows for managing application lifecycles, infrastructure, and automated software delivery.",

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
        "A DevOps Engineer improves collaboration between development and operations teams by automating application building, testing, deployment, and infrastructure management. The role involves designing CI/CD pipelines, managing cloud environments and servers, implementing containerization with Docker and Kubernetes, and automating infrastructure using Terraform and Ansible. DevOps Engineers also focus on system monitoring, security, reliability, scalability, incident management, and operational efficiency.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Linux server administration and system management",

        "Cloud infrastructure management using AWS, Azure, and GCP",

        "Build, testing, and deployment automation",

        "CI/CD pipeline design and management",

        "Docker and containerization",

        "Kubernetes and container orchestration",

        "Infrastructure as Code using Terraform and Ansible",

        "Networking, DNS, and load balancing",

        "Infrastructure monitoring with Prometheus and Grafana",

        "Centralized logging, monitoring, and alerting",

        "Cloud security and access management",

        "Backup and disaster recovery management",

        "High availability and infrastructure scalability",

        "Incident management and root cause analysis",

        "Infrastructure performance and cloud cost optimization",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, educational channels, knowledge references, professional tools, practical projects, troubleshooting guides, technical solutions, and daily work examples by career level. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official resources, expert channels, and professional communities covering DevOps, Cloud Computing, Linux, Containerization, CI/CD, and Cloud Infrastructure.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a DevOps Engineer",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from server monitoring and deployment management to infrastructure architecture, automation leadership, and system reliability.",

      junior: "Junior DevOps Engineer",

      senior: "Senior DevOps Engineer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines technical knowledge, professional tools, practical projects, troubleshooting solutions, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =========================================================
   * REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل تخصص DevOps Engineer داخل المحرك المركزي
   * ======================================================= */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[DevOps Engineer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-devops-engineer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[DevOps Engineer] Failed to register profile.");

    return;
  }

  console.info("[DevOps Engineer] Profile registered successfully.");
})();
