const departments = [
  {
    id: '01', icon: 'code', en: 'Technology & Engineering', ar: 'التكنولوجيا والهندسة',
    descAr: 'مسؤولة عن بناء المنتجات والأنظمة وتشغيلها تقنيًا.', descEn: 'Builds and operates the products, platforms, and systems behind the company.',
    career: 'Engineering Manager → Head of Engineering → VP of Engineering → CTO',
    groups: [
      { en: 'Software Development & Engineering', ar: 'تطوير وهندسة البرمجيات', roles: ['Frontend Developer', '3D Interactive Website developer','React Developer', 'Backend Developer', 'Full Stack Developer', 'Laravel Developer', 'WordPress Developer', 'CMS Developer', 'Shopify Developer', 'Salla Developer', 'Flutter Developer', 'Mobile App Developer'] },
      { en: 'Software Architecture', ar: 'معمارية البرمجيات', roles: ['Software Architect', 'Solution Architect', 'Enterprise Architect', 'System Analyst'] },
      { en: 'DevOps & Cloud', ar: 'ديف أوبس والحوسبة السحابية', roles: ['DevOps Engineer', 'Cloud Engineer', 'Mobile DevOps Engineer', 'Release Engineer'] },
      { en: 'Quality Assurance', ar: 'ضمان الجودة', roles: ['QA Engineer', 'Software Tester', 'SDET'] },
      { en: 'Technical Infrastructure', ar: 'البنية التحتية التقنية', roles: [] }
    ]
  },
  {
    id: '02', icon: 'cube', en: 'Product & Design', ar: 'المنتج والتصميم',
    descAr: 'تحدد المنتج الذي ستبيعه الشركة، ولماذا يحتاجه العميل، وكيف ستكون تجربته.', descEn: 'Shapes what the company offers, why customers need it, and how it feels to use.',
    career: 'Design Lead → Product Director / Design Director → CPO',
    groups: [
      { en: 'Product Management', ar: 'إدارة المنتجات', roles: ['Product Analyst', 'Product Owner', 'Product Manager', 'Technical Product Manager', 'Group Product Manager'] },
      { en: 'UI/UX Design', ar: 'تصميم تجربة وواجهة المستخدم', roles: ['UI Designer', 'UX Designer', 'UI/UX Designer', 'UX Researcher', 'Product Designer'] },
      { en: 'Creative & Visual Design', ar: 'التصميم الإبداعي والبصري', roles: ['Graphic Designer', 'Logo Designer', 'Brand Designer', 'Brand Identity Designer', 'Visual Designer'] },
      { en: '3D & Motion Design', ar: 'التصميم ثلاثي الأبعاد والموشن', roles: ['3D Designer', '3D Artist', 'Rigger', '3D Animator', 'Motion Graphic Designer'] }
    ]
  },
  {
    id: '03', icon: 'spark', en: 'AI & Data', ar: 'الذكاء الاصطناعي والبيانات',
    descAr: 'تستخدم البيانات والذكاء الاصطناعي لبناء منتجات أذكى وتحسين القرارات والعمليات.', descEn: 'Turns data and AI into smarter products, decisions, and operations.',
    career: 'AI Lead / Data Lead → Head of AI / Head of Data → Chief AI Officer / Chief Data Officer',
    groups: [
      { en: 'Artificial Intelligence', ar: 'الذكاء الاصطناعي', roles: ['AI Engineer', 'Machine Learning Engineer', 'LLM Engineer', 'AI Agent Developer', 'Prompt Engineer', 'AI Product Architect'] },
      { en: 'AI Automation', ar: 'أتمتة الذكاء الاصطناعي', roles: ['n8n Developer', 'Automation Specialist', 'AI Automation Consultant', 'AI Agents Developer'] },
      { en: 'Data Engineering', ar: 'هندسة البيانات', roles: ['Data Engineer', 'Data Architect', 'Analytics Engineer'] },
      { en: 'Data Analytics & BI', ar: 'تحليلات البيانات وذكاء الأعمال', roles: ['Data Analyst', 'Business Intelligence Analyst', 'Data Scientist', 'Research Analyst'] },
      { en: 'MLOps', ar: 'عمليات تعلم الآلة', roles: ['MLOps Engineer'] }
    ]
  },
  {
    id: '04', icon: 'megaphone', en: 'Marketing & Growth', ar: 'التسويق والنمو',
    descAr: 'تخلق الطلب على منتجات الشركة وتجذب العملاء وتحولهم إلى مشترين.', descEn: 'Creates demand, attracts the right customers, and helps convert interest into revenue.',
    career: 'Marketing Manager → Head of Marketing → Marketing Director → CMO / CGO',
    groups: [
      { en: 'Digital Marketing', ar: 'التسويق الرقمي', roles: ['Digital Marketing Specialist', 'Facebook Ads Specialist', 'Google Ads Specialist', 'Media Buyer'] },
      { en: 'SEO & Organic Growth', ar: 'تحسين محركات البحث والنمو العضوي', roles: ['SEO Specialist', 'Technical SEO Specialist', 'SEO Manager', 'SEO Content Strategist'] },
      { en: 'Content Marketing', ar: 'التسويق بالمحتوى', roles: ['Content Creator', 'Content Writer', 'SEO Content Writer', 'Copywriter', 'Content Strategist'] },
      { en: 'Social Media', ar: 'وسائل التواصل الاجتماعي', roles: ['Social Media Specialist', 'Social Media Manager'] },
      { en: 'Performance Marketing', ar: 'التسويق القائم على الأداء', roles: ['Performance Marketing Specialist', 'Performance Marketing Manager', 'Media Buying Manager', 'Media Planner'] },
      { en: 'Branding & Creative', ar: 'العلامة التجارية والإبداع', roles: ['Brand Strategist', 'Creative Strategist', 'Art Director', 'Creative Director'] },
      { en: 'Growth Marketing', ar: 'تسويق النمو', roles: ['Growth Hacker', 'Growth Manager', 'Growth Marketing Manager'] },
      { en: 'CRM & CRO', ar: 'إدارة علاقات العملاء وتحسين التحويل', roles: ['CRM Specialist', 'CRO Specialist', 'Email Marketing Specialist', 'Influencer Marketing Specialist'] }
    ]
  },
  {
    id: '05', icon: 'chart', en: 'Sales & Business Development', ar: 'المبيعات وتطوير الأعمال',
    descAr: 'مسؤولة عن الإيرادات، وإيجاد العملاء، وفتح الأسواق والشراكات الجديدة.', descEn: 'Grows revenue through customers, new markets, accounts, and partnerships.',
    career: 'Sales Manager → Sales Director → VP of Sales → CRO / CCO / CBO',
    groups: [
      { en: 'Sales', ar: 'المبيعات', roles: ['Sales Representative', 'Sales Executive', 'Sales Manager', 'Sales Director'] },
      { en: 'Business Development', ar: 'تطوير الأعمال', roles: ['Business Developer', 'Business Development Executive', 'Business Development Manager'] },
      { en: 'Account Management', ar: 'إدارة الحسابات', roles: ['Account Manager', 'Key Account Manager'] },
      { en: 'Partnerships', ar: 'الشراكات', roles: ['Partnerships Specialist', 'Partnerships Manager'] },
      { en: 'Technical Sales', ar: 'المبيعات التقنية', roles: ['Pre-Sales Consultant', 'Sales Engineer', 'Solution Consultant'] }
    ]
  },
  {
    id: '06', icon: 'gear', en: 'Operations', ar: 'العمليات والتشغيل',
    descAr: 'تجعل الشركة تعمل بكفاءة يوميًا، ضمن الوقت والميزانية والجودة المطلوبة.', descEn: 'Keeps day-to-day work running reliably, efficiently, and to the agreed standard.',
    career: 'Operations Manager → Head of Operations → Operations Director → COO',
    groups: [
      { en: 'Business Operations', ar: 'عمليات الأعمال', roles: ['Operations Specialist', 'Operations Analyst', 'Operations Manager'] },
      { en: 'Project Management', ar: 'إدارة المشاريع', roles: ['Project Coordinator', 'Project Manager', 'Program Manager', 'Portfolio Manager'] },
      { en: 'Agile & Delivery', ar: 'أجايل وتسليم المشاريع', roles: ['Scrum Master', 'Agile Coach'] },
      { en: 'PMO', ar: 'مكتب إدارة المشاريع', roles: ['PMO Specialist', 'PMO Manager'] },
      { en: 'E-commerce Operations', ar: 'عمليات التجارة الإلكترونية', roles: ['E-commerce Specialist', 'E-commerce Manager', 'Marketplace Manager'] },
      { en: 'Process Improvement', ar: 'تحسين العمليات', roles: ['Business Process Analyst', 'Process Improvement Specialist'] }
    ]
  },
  {
    id: '07', icon: 'coins', en: 'Finance & Accounting', ar: 'المالية والمحاسبة',
    descAr: 'تدير الأموال والتدفقات النقدية والميزانيات والربحية والالتزامات المالية.', descEn: 'Stewards company finances, cash flow, planning, profitability, and reporting.',
    career: 'Finance Manager → Financial Controller → Finance Director → CFO',
    groups: [
      { en: 'Accounting', ar: 'المحاسبة', roles: ['Junior Accountant', 'General Accountant', 'Senior Accountant', 'Accounting Manager'] },
      { en: 'Financial Planning & Analysis', ar: 'التخطيط والتحليل المالي', roles: ['Financial Analyst', 'FP&A Analyst', 'Financial Controller'] },
      { en: 'Treasury', ar: 'الخزينة', roles: ['Treasury Analyst', 'Treasury Manager'] },
      { en: 'Investment & Credit', ar: 'الاستثمار والائتمان', roles: ['Investment Analyst', 'Credit Analyst', 'Investment Manager'] }
    ]
  },
  {
    id: '08', icon: 'people', en: 'Human Resources', ar: 'الموارد البشرية',
    descAr: 'تستقطب الأشخاص المناسبين وتدير أداءهم وتطويرهم وتحافظ عليهم.', descEn: 'Finds, supports, develops, and retains the people who make the company work.',
    career: 'HR Manager → Head of HR → HR Director → CHRO',
    groups: [
      { en: 'Recruitment & Talent Acquisition', ar: 'التوظيف واستقطاب المواهب', roles: ['Recruitment Specialist', 'Talent Acquisition Specialist', 'Talent Acquisition Manager'] },
      { en: 'HR Operations', ar: 'عمليات الموارد البشرية', roles: ['HR Assistant', 'HR Specialist', 'HR Generalist'] },
      { en: 'People Management', ar: 'إدارة الأفراد', roles: ['HR Business Partner', 'HR Manager'] },
      { en: 'Learning & Development', ar: 'التعلم والتطوير', roles: ['Training Specialist', 'Learning & Development Manager'] },
      { en: 'Organizational Development', ar: 'التطوير التنظيمي', roles: ['Organizational Development Specialist', 'Organizational Development Manager'] }
    ]
  },
  {
    id: '09', icon: 'scales', en: 'Legal, Risk & Compliance', ar: 'القانونية والمخاطر والامتثال',
    descAr: 'تحمي الشركة قانونيًا، وتقلل المخاطر، وتدعم الالتزام بالقوانين والسياسات.', descEn: 'Protects the company, manages risk, and supports sound governance and compliance.',
    career: 'Legal Manager / Risk Manager → General Counsel / Chief Risk Officer / CCO',
    groups: [
      { en: 'Legal Affairs', ar: 'الشؤون القانونية', roles: ['Legal Assistant', 'Legal Specialist', 'Legal Counsel', 'Corporate Lawyer'] },
      { en: 'Risk Management', ar: 'إدارة المخاطر', roles: ['Risk Analyst', 'Operational Risk Manager', 'Financial Risk Manager', 'Enterprise Risk Manager', 'Credit Risk Manager', 'Market Risk Manager', 'Liquidity Risk Manager'] },
      { en: 'Governance & Compliance', ar: 'الحوكمة والامتثال', roles: ['Compliance Analyst', 'GRC Analyst', 'GRC Manager'] },
      { en: 'Information Security Governance', ar: 'حوكمة أمن المعلومات', roles: ['Information Security Manager', 'Security Governance Specialist'] }
    ]
  },
  {
    id: '10', icon: 'heart', en: 'Customer Success', ar: 'نجاح العملاء',
    descAr: 'تضمن استفادة العملاء من المنتج واستمرارهم في استخدامه وتجديد اشتراكاتهم.', descEn: 'Helps customers achieve value, stay engaged, and continue their relationship with the company.',
    career: 'Customer Success Manager → Head of Customer Success → Director of Customer Experience → Chief Customer Officer',
    groups: [
      { en: 'Customer Support', ar: 'دعم العملاء', roles: ['Customer Support Representative', 'Customer Service Specialist'] },
      { en: 'Customer Success', ar: 'نجاح العملاء', roles: ['Customer Success Associate', 'Customer Success Specialist', 'Customer Success Manager'] },
      { en: 'Customer Experience', ar: 'تجربة العملاء', roles: ['Customer Experience Specialist', 'Customer Experience Manager'] },
      { en: 'Account Retention', ar: 'الاحتفاظ بالحسابات', roles: ['Account Manager', 'Key Account Manager'] }
    ]
  },
  {
    id: '11', icon: 'chess', en: 'Strategy & Corporate Development', ar: 'الاستراتيجية وتطوير الشركة',
    descAr: 'تنظر إلى الشركة ككيان تجاري واستثماري، وتوجّه نموها وتطورها.', descEn: 'Guides the company as a business and investment, shaping where it goes next.',
    career: 'Strategy Manager → Head of Strategy → CSO',
    groups: [
      { en: 'Business Strategy', ar: 'استراتيجية الأعمال', roles: ['Business Analyst', 'Business Strategist', 'Strategy Analyst', 'Strategy Manager'] },
      { en: 'Corporate Development', ar: 'تطوير الشركات', roles: ['Corporate Development Analyst', 'Corporate Development Manager'] },
      { en: 'Innovation & Venture Building', ar: 'الابتكار وبناء المشروعات', roles: ['Innovation Specialist', 'Innovation Manager', 'Startup Consultant', 'Startup Venture Advisor', 'Venture Architect', 'Technology Venture Architect'] },
      { en: 'Investment & Partnerships Strategy', ar: 'استراتيجية الاستثمار والشراكات', roles: ['Investment Analyst', 'Investment Manager', 'Strategic Partnerships Manager'] }
    ]
  },
  {
    id: '12', icon: 'shield', en: 'IT & Security', ar: 'تقنية المعلومات والأمن',
    descAr: 'تدير التقنية التي تستخدمها الشركة داخليًا، وتحمي أنظمتها وبياناتها.', descEn: 'Runs the technology used inside the company and protects its systems and data.',
    career: 'IT Manager → Head of IT → CIO / CISO',
    groups: [
      { en: 'IT Support', ar: 'دعم تقنية المعلومات', roles: ['IT Support Specialist', 'Help Desk Technician', 'IT Administrator'] },
      { en: 'IT Infrastructure', ar: 'البنية التحتية لتقنية المعلومات', roles: ['Network Administrator', 'Systems Administrator', 'IT Infrastructure Manager'] },
      { en: 'Internal Cybersecurity', ar: 'الأمن السيبراني الداخلي', roles: ['Cybersecurity Specialist', 'SOC Analyst', 'Penetration Tester', 'Security Engineer', 'Security Architect'] },
      { en: 'IT Governance', ar: 'حوكمة تقنية المعلومات', roles: ['IT Governance Specialist', 'IT Manager'] }
    ]
  },
  {
    id: '13', icon: 'commercial', en: 'Commercial & Merchandising', ar: 'التجارية وإدارة المنتجات',
    descAr: 'تدير المنتجات المخصصة للبيع، وتحدد التشكيلة والأسعار والعروض والشروط التجارية لتحقيق المبيعات والربحية.',
    descEn: 'Manages products for resale, assortment, pricing, promotions, and commercial terms to drive sales and profitability.',
    career: 'Category Manager → Head of Commercial → Commercial Director → CCO',
    groups: [
      {
        en: 'Buying & Merchandising', ar: 'الشراء وإدارة البضائع',
        roles: ['Buyer', 'Senior Buyer', 'Buying Manager', 'Merchandiser', 'Merchandising Manager']
      },
      {
        en: 'Category Management', ar: 'إدارة فئات المنتجات',
        roles: ['Category Specialist', 'Category Analyst', 'Category Manager', 'Head of Category']
      },
      {
        en: 'Product Assortment & Planning', ar: 'تخطيط وتشكيلة المنتجات',
        roles: ['Assortment Planner', 'Merchandise Planner', 'Range Planner', 'Merchandise Planning Manager']
      },
      {
        en: 'Pricing & Promotions', ar: 'التسعير والعروض التجارية',
        roles: ['Pricing Analyst', 'Pricing Specialist', 'Pricing Manager', 'Promotions Specialist', 'Promotions Manager']
      },
      {
        en: 'Supplier Commercial Management', ar: 'الإدارة التجارية للموردين',
        roles: ['Supplier Relationship Manager', 'Commercial Negotiator', 'Vendor Commercial Manager']
      },
      {
        en: 'Commercial Analysis & Planning', ar: 'التحليل والتخطيط التجاري',
        roles: ['Commercial Analyst', 'Sales & Margin Analyst', 'Commercial Planning Specialist', 'Commercial Manager']
      }
    ]
  },
  {
    id: '14', icon: 'procurement', en: 'Procurement & Purchasing', ar: 'المشتريات والتوريدات',
    descAr: 'توفر احتياجات الشركة التشغيلية والتقنية والخدمية من خلال اختيار الموردين وتنفيذ عمليات الشراء ومتابعتها.',
    descEn: 'Sources and purchases the goods and services the business needs to operate, excluding merchandise bought for resale.',
    career: 'Procurement Specialist → Procurement Manager → Head of Procurement → CPO',
    groups: [
      {
        en: 'Indirect Procurement', ar: 'المشتريات غير المباشرة',
        roles: ['Procurement Specialist', 'Indirect Procurement Specialist', 'Purchasing Officer', 'Purchasing Manager']
      },
      {
        en: 'IT & Technology Procurement', ar: 'مشتريات تقنية المعلومات والتكنولوجيا',
        roles: ['IT Procurement Specialist', 'Technology Procurement Manager', 'Software & License Procurement Specialist']
      },
      {
        en: 'Facilities & Services Procurement', ar: 'مشتريات المرافق والخدمات',
        roles: ['Facilities Procurement Specialist', 'Services Procurement Specialist', 'Maintenance Procurement Specialist']
      },
      {
        en: 'Strategic Sourcing', ar: 'التوريد الاستراتيجي',
        roles: ['Sourcing Specialist', 'Strategic Sourcing Specialist', 'Sourcing Manager']
      },
      {
        en: 'Supplier & Contract Administration', ar: 'إدارة الموردين وإجراءات التعاقد',
        roles: ['Procurement Coordinator', 'Supplier Management Specialist', 'Procurement Contracts Specialist']
      },
      {
        en: 'Purchasing Operations', ar: 'عمليات الشراء',
        roles: ['Purchase Order Specialist', 'Purchasing Coordinator', 'Procurement Operations Analyst']
      }
    ]
  },
  {
    id: '15', icon: 'supplyChain', en: 'Supply Chain & Logistics', ar: 'سلاسل الإمداد واللوجستيات',
    descAr: 'تخطط وتدير تدفق المنتجات والمخزون من الموردين إلى المخازن والفروع والعملاء، مع ضمان التوافر وكفاءة التوزيع.',
    descEn: 'Plans and manages the flow of products and inventory from suppliers to warehouses, stores, and customers.',
    career: 'Supply Chain Manager → Head of Supply Chain → Supply Chain Director → CSCO',
    groups: [
      {
        en: 'Supply Chain Planning', ar: 'تخطيط سلاسل الإمداد',
        roles: ['Supply Chain Analyst', 'Supply Chain Planner', 'Supply Chain Planning Manager']
      },
      {
        en: 'Demand & Inventory Planning', ar: 'تخطيط الطلب والمخزون',
        roles: ['Demand Planner', 'Inventory Analyst', 'Inventory Planner', 'Inventory Manager']
      },
      {
        en: 'Warehouse Management', ar: 'إدارة المخازن والمستودعات',
        roles: ['Warehouse Supervisor', 'Warehouse Manager', 'Warehouse Operations Manager']
      },
      {
        en: 'Logistics & Transportation', ar: 'اللوجستيات والنقل',
        roles: ['Logistics Coordinator', 'Logistics Specialist', 'Transportation Manager', 'Logistics Manager']
      },
      {
        en: 'Distribution & Replenishment', ar: 'التوزيع وإعادة تزويد الفروع',
        roles: ['Distribution Specialist', 'Distribution Manager', 'Replenishment Planner', 'Replenishment Manager']
      },
      {
        en: 'Supply Chain Operations', ar: 'عمليات سلاسل الإمداد',
        roles: ['Supply Chain Operations Specialist', 'Supply Chain Operations Manager', 'Supply Chain Director']
      }
    ]
  }

];

const entrepreneurshipRoles = [
  'Creative Entrepreneur', 'Solopreneur', 'Street Food Entrepreneur', 'Shop Owner / Store Owner',
  'Real Estate Investor', 'Investor', 'Angel Investor', 'Micro-SaaS Founder', 'SaaS Founder',
  'Entrepreneur', 'Startup Founder', 'Co-Founder', 'Business Owner', 'Startup Consultant',
  'Startup Venture Advisor', 'Venture Architect', 'Technology Venture Architect', 'Business Group Owner', 'Group Chairman'
];

const iconMarkup = {
  code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/></svg>',
  cube: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5M16.5 5.5l-9 5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3ZM19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/><circle cx="5" cy="19" r="1.3"/></svg>',
  megaphone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 15-6v14L3 13v-2ZM18 9c2 0 3 1.3 3 3s-1 3-3 3M6 14l2 6h4l-2.8-5.2"/></svg>',
  chart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20h18M5 17l5-5 3 3 6-8M15 7h4v4M6 20v-4M11 20v-6M16 20v-5M21 20V8"/></svg>',
  gear: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/><path d="m19.4 13.5 1.2.9-1.2 2.1-1.5-.5a7.8 7.8 0 0 1-1.3.8l-.3 1.6h-2.5l-.5-1.5a7.5 7.5 0 0 1-1.5 0l-.7 1.4-2.3-.8.1-1.6a7.8 7.8 0 0 1-1.1-1.1l-1.6.2-.8-2.3 1.4-.8a7.5 7.5 0 0 1 0-1.5l-1.3-.9.9-2.2 1.6.2a7.8 7.8 0 0 1 1.1-1l-.1-1.6 2.3-.8.7 1.4a7.5 7.5 0 0 1 1.5 0l.5-1.5h2.5l.3 1.6c.5.2.9.5 1.3.8l1.5-.5 1.2 2.1-1.2.9c.1.5.1 1 0 1.5Z" transform="translate(-1 -1) scale(.96)"/></svg>',
  coins: '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="10" cy="6" rx="7" ry="3"/><path d="M3 6v10c0 1.7 3.1 3 7 3M17 9c2.2.5 4 1.5 4 2.7v7c0 1.3-2.7 2.4-6 2.4s-6-1.1-6-2.4v-7c0-1.3 2.7-2.4 6-2.4M3 11c0 1.7 3.1 3 7 3M3 16c0 1.7 3.1 3 7 3M9 12c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4"/></svg>',
  people: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 19c.3-3 2.4-5 6-5s5.7 2 6 5M17 8a2.5 2.5 0 1 1 0 5M17 15c2.4.2 3.7 1.5 4 4M18.5 4.5v5M16 7h5"/></svg>',
  scales: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v17M7 21h10M5 7h14M12 4 5 7l-3 7h6l-3-7M12 4l7 3 3 7h-6l3-7M7 7v1M17 7v1"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 8.7c0 5.1-8.5 10-8.5 10s-8.5-4.9-8.5-10A4.7 4.7 0 0 1 12 6.2a4.7 4.7 0 0 1 8.5 2.5Z"/><path d="M5 12h4l2-3 2.3 6 1.8-3H19"/></svg>',
  chess: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21h12M7 18h10l-1-3H8l-1 3ZM8 15l2-3-2-2 3-6 4 1-1 4 3 3-2 3M10 6l4 2M4 21h16"/></svg>',
  shield: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 3v5c0 5.1-3.5 8.3-8 10-4.5-1.7-8-4.9-8-10V6l8-3Z"/><path d="m8.5 12 2.2 2.2 4.8-5M17.5 16.5v4M16 18h3"/></svg>',
  commercial: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18l-2-5H5L3 9Z"/><path d="M4 9v11h16V9M9 20v-6h6v6M3 9c0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0 0 2 3 2 3 0"/></svg>',
  procurement: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11h10.9l2-8H6"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/><path d="M10 9h6M13 6v6"/></svg>',
  supplyChain: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="18" cy="19" r="1.5"/><path d="M6 10h5M6 13h5"/></svg>'

};

const copy = {
  ar: {
    skip: 'تجاوز إلى المحتوى', navHome: 'الرئيسية', navDepartments: 'الهيكل التنظيمي', navEntrepreneurship: 'ريادة الأعمال', navAbout: 'عن المكتبة',
    headerCta: 'استكشف الهيكل', heroEyebrow: 'دليل عملي لبناء الشركات', heroTitle: 'الهيكل التنظيمي من منظور صاحب الشركة',
    heroDescription: 'خريطة واضحة تربط الإدارات والتخصصات بالأدوار التي تبني الشركة وتديرها وتنمّيها.',
    exploreDepartments: 'استكشف الإدارات', exploreEntrepreneurship: 'اكتشفي مسار ريادة الأعمال',
    factDepartments: 'إدارة رئيسية', factPath: 'مسار ريادة الأعمال', factSpecialties: 'تخصصات وأدوار متفرعة', leadershipRoot: 'قمة الهيكل', orgMap: 'من القيادة إلى فرق العمل',
    departmentsKicker: 'خريطة الشركة', departmentsTitle: 'الإدارات والتخصصات', departmentsDescription: 'اختاري إدارة لعرض التخصصات والمسميات الوظيفية المرتبطة بها.',
    searchPlaceholder: 'ابحثي عن إدارة أو تخصص...', emptySearch: 'لا توجد نتائج مطابقة. جرّبي كلمة بحث أخرى.', panelKicker: 'داخل الإدارة', panelLoading: 'التخصصات الفرعية',
    panelHint: 'اختاري إحدى الإدارات لاستعراض التخصصات.', panelFooter: 'تصفّحي المسارات داخل كل فريق', specialtyLabel: 'تخصص فرعي', specialtiesLabel: 'تخصصات فرعية',
    roleLabel: 'مسمى وظيفي', rolesLabel: 'مسميات وظيفية', noRoles: 'تختلف المسميات التفصيلية حسب حجم الشركة وطبيعة الفريق.', careerLabel: 'مسار قيادي محتمل', noPanelResults: 'لا توجد تخصصات تطابق بحثك داخل هذه الإدارة.',
    ventureLabel: 'مسار مستقل', ventureDescription: 'مسار لأصحاب الأفكار والمشروعات؛ من أول خطوة إلى بناء مجموعة شركات.', ventureRolesTitle: 'الأدوار في هذا المسار',
    venturePathTag: 'من الفكرة إلى المشروع', ventureCta: 'اكتشفي المسار', ventureCtaClose: 'إخفاء الأدوار', ventureCount: '19 دورًا',
    flexibilityNote: 'هذا نموذج هيكلي مقترح، وليس شرطًا أن تضم كل شركة 15 مديرًا أو 15 إدارة منفصلة. في الشركات الناشئة قد يجمع شخص واحد عدة وظائف، وقد تندمج بعض الإدارات.',
    footerNote: 'خريطة أوضح لبناء شركات أكثر توازنًا.', backTop: 'العودة للأعلى', searchAll: 'ابحثي في الإدارات والتخصصات والمسميات'
  },
  en: {
    skip: 'Skip to content', navHome: 'Home', navDepartments: 'Structure', navEntrepreneurship: 'Entrepreneurship', navAbout: 'About',
    headerCta: 'Explore structure', heroEyebrow: 'A practical guide to building companies', heroTitle: 'Company structure, from the owner’s perspective',
    heroDescription: 'A clear map connecting departments and specialties to the roles that build, run, and grow a company.',
    exploreDepartments: 'Explore departments', exploreEntrepreneurship: 'Explore entrepreneurship',
    factDepartments: 'core departments', factPath: 'entrepreneurship path', factSpecialties: 'specialties & roles', leadershipRoot: 'Leadership root', orgMap: 'From leadership to teams',
    departmentsKicker: 'Company map', departmentsTitle: 'Departments & specialties', departmentsDescription: 'Choose a department to explore its specialties and related roles.',
    searchPlaceholder: 'Search departments or specialties...', emptySearch: 'No matches found. Try a different search.', panelKicker: 'IN THIS DEPARTMENT', panelLoading: 'Specialties',
    panelHint: 'Choose a department to explore its specialties.', panelFooter: 'Explore the paths inside each team', specialtyLabel: 'specialty', specialtiesLabel: 'specialties',
    roleLabel: 'role', rolesLabel: 'roles', noRoles: 'Detailed titles vary by company size and team structure.', careerLabel: 'A possible leadership path', noPanelResults: 'No specialties in this department match your search.',
    ventureLabel: 'Independent pathway', ventureDescription: 'A path for builders and founders—from the first step to a portfolio of ventures.', ventureRolesTitle: 'Roles in this pathway',
    venturePathTag: 'From idea to enterprise', ventureCta: 'Explore pathway', ventureCtaClose: 'Hide roles', ventureCount: '19 roles',
    flexibilityNote: 'This is a suggested organizational model, not a requirement for every company to have 15 managers or 15 separate departments. In a startup, one person may hold several functions and some departments may be combined.',
    footerNote: 'A clearer map for building more balanced companies.', backTop: 'Back to top', searchAll: 'Search departments, specialties and roles'
  }
};

let currentLanguage = 'ar';
let activeDepartmentId = '03';
let searchTerm = '';
const departmentTabs = document.getElementById('departmentTabs');
const panelContent = document.getElementById('panelContent');
const panelIndex = document.getElementById('panelIndex');
const specialtyPanel = document.getElementById('specialtyPanel');
const searchInput = document.getElementById('departmentSearch');
const resultCount = document.getElementById('resultCount');
const emptySearch = document.getElementById('emptySearch');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mainNav = document.getElementById('mainNav');
const ventureToggle = document.getElementById('ventureToggle');
const venturePreview = document.getElementById('venturePreview');
const ventureRoles = document.getElementById('ventureRoles');

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
function getRoleProfileId(departmentId, role) {
  if (departmentId === '04' && role === 'Media Buyer') return 'media-buyer';
  const slug = role.toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return `${departmentId}-${slug}`;
}
const t = (key) => copy[currentLanguage][key] || copy.ar[key] || key;
const isEnglish = () => currentLanguage === 'en';

function getSearchableText(department) {
  return [department.en, department.ar, department.descEn, department.descAr, department.career,
    ...department.groups.flatMap((group) => [group.en, group.ar, ...group.roles])]
    .join(' ').toLocaleLowerCase();
}

function visibleDepartments() {
  const term = searchTerm.trim().toLocaleLowerCase();
  if (!term) return departments;
  return departments.filter((department) => getSearchableText(department).includes(term));
}

function renderDepartmentTabs() {
  const visible = visibleDepartments();
  if (visible.length && !visible.some((department) => department.id === activeDepartmentId)) {
    activeDepartmentId = visible[0].id;
  }
  if (!visible.length) activeDepartmentId = '';

  departmentTabs.innerHTML = visible.map((department) => {
    const active = department.id === activeDepartmentId;
    const englishNames = `<span class="department-name-en" lang="en" dir="ltr">${escapeHTML(department.en)}</span><span class="department-name-ar" lang="ar" dir="rtl">${escapeHTML(department.ar)}</span>`;
    const localizedNames = isEnglish()
      ? `<span class="department-name-en" lang="en" dir="ltr">${escapeHTML(department.en)}</span><span class="department-name-ar" lang="ar" dir="rtl">${escapeHTML(department.ar)}</span>`
      : englishNames;
    return `<button class="department-card${active ? ' is-active' : ''}" id="department-tab-${department.id}" type="button" role="tab" aria-selected="${active}" aria-controls="specialtyPanel" tabindex="${active ? '0' : '-1'}" data-department-id="${department.id}">
      <span class="department-icon">${iconMarkup[department.icon]}</span>
      <span class="department-copy"><span class="department-number">${department.id}</span>${localizedNames}</span>
      <span class="card-chevron" aria-hidden="true">›</span>
    </button>`;
  }).join('');

  resultCount.textContent = isEnglish() ? `${visible.length} ${visible.length === 1 ? 'department' : 'departments'}` : `${visible.length} إدارة`;
  emptySearch.hidden = visible.length > 0;
  renderPanel();
}

function groupMatches(group, term) {
  const lower = term.toLocaleLowerCase();
  return group.en.toLocaleLowerCase().includes(lower) || group.ar.includes(term) || group.roles.some((role) => role.toLocaleLowerCase().includes(lower));
}

function renderGroup(group, roleSubset = group.roles, departmentId = '') {
  const heading = isEnglish()
    ? `<span>${escapeHTML(group.en)}</span><span class="group-title-en" lang="ar" dir="rtl">${escapeHTML(group.ar)}</span>`
    : `<span>${escapeHTML(group.ar)}</span><span class="group-title-en" lang="en" dir="ltr">${escapeHTML(group.en)}</span>`;
  const emptyMessage = `<p class="group-empty">${escapeHTML(t('noRoles'))}</p>`;
  const roles = roleSubset.length
    ? `<div class="role-list">${roleSubset.map((role) => `<button class="role-chip role-chip-button" type="button" aria-haspopup="dialog" lang="en" dir="ltr" data-open-role-profile="${escapeHTML(getRoleProfileId(departmentId, role))}">${escapeHTML(role)}<span aria-hidden="true">↗</span></button>`).join('')}</div>`
    : emptyMessage;
  return `<section class="specialty-group"><h4 class="group-title"><span>${heading}</span><span class="group-size">${roleSubset.length || '—'}</span></h4>${roles}</section>`;
}

function renderPanel() {
  const department = departments.find((entry) => entry.id === activeDepartmentId);
  if (!department) {
    panelIndex.textContent = '—';
    specialtyPanel.setAttribute('aria-labelledby', 'departmentsTitle');
    panelContent.innerHTML = `<p class="panel-no-results">${escapeHTML(t('noPanelResults'))}</p>`;
    return;
  }

  panelIndex.textContent = department.id;
  specialtyPanel.setAttribute('aria-labelledby', `department-tab-${department.id}`);
  const term = searchTerm.trim();
  const filteredGroups = term ? department.groups.filter((group) => groupMatches(group, term)) : department.groups;
  const groupsToRender = filteredGroups.length ? filteredGroups : department.groups;
  const totalRoles = groupsToRender.reduce((count, group) => count + group.roles.length, 0);
  const roleLabel = totalRoles === 1 ? t('roleLabel') : t('rolesLabel');
  const desc = isEnglish() ? department.descEn : department.descAr;
  const departmentTitle = isEnglish()
    ? `<h3 class="panel-dept-title">${escapeHTML(department.en)}</h3><span class="panel-dept-en" lang="ar" dir="rtl">${escapeHTML(department.ar)}</span>`
    : `<h3 class="panel-dept-title">${escapeHTML(department.ar)}</h3><span class="panel-dept-en" lang="en" dir="ltr">${escapeHTML(department.en)}</span>`;

  const groupMarkup = groupsToRender.map((group) => {
    const matchingRoles = term ? group.roles.filter((role) => role.toLocaleLowerCase().includes(term.toLocaleLowerCase())) : group.roles;
    const hasDirectRoleHit = matchingRoles.length > 0;
    const hasGroupHit = group.en.toLocaleLowerCase().includes(term.toLocaleLowerCase()) || group.ar.includes(term);
    const rolesToShow = term && (hasDirectRoleHit || hasGroupHit) ? (hasDirectRoleHit ? matchingRoles : group.roles) : group.roles;
    return renderGroup(group, rolesToShow, department.id);
  }).join('');

  panelContent.innerHTML = `${departmentTitle}<p class="panel-description">${escapeHTML(desc)}</p><span class="specialty-count">${groupsToRender.length} ${escapeHTML(groupsToRender.length === 1 ? t('specialtyLabel') : t('specialtiesLabel'))} · ${totalRoles} ${escapeHTML(roleLabel)}</span>${groupMarkup}<div class="career-path"><span class="career-label">${escapeHTML(t('careerLabel'))}</span><span class="career-text" dir="auto">${escapeHTML(department.career)}</span></div>`;
}

function renderEntrepreneurship() {
  const preview = entrepreneurshipRoles.slice(0, 5);
  venturePreview.innerHTML = preview.map((role) => `<button class="venture-preview-chip venture-preview-button" type="button" aria-haspopup="dialog" lang="en" dir="ltr" data-open-role-profile="${escapeHTML(getRoleProfileId('venture', role))}">${escapeHTML(role)}<span aria-hidden="true">↗</span></button>`).join('');
  document.getElementById('ventureRoleGrid').innerHTML = entrepreneurshipRoles.map((role) => `<button class="venture-role venture-role-button" type="button" aria-haspopup="dialog" lang="en" dir="ltr" data-open-role-profile="${escapeHTML(getRoleProfileId('venture', role))}">${escapeHTML(role)}<span aria-hidden="true">↗</span></button>`).join('');
}

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.dataset.language = language;
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (copy[language][key]) element.textContent = copy[language][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (copy[language][key]) element.placeholder = copy[language][key];
  });
  document.querySelectorAll('[data-lang-option]').forEach((element) => {
    element.classList.toggle('is-active', element.dataset.langOption === language);
  });
  document.getElementById('languageToggle').setAttribute('aria-label', language === 'ar' ? 'Switch language to English' : 'غيّري اللغة إلى العربية');
  document.getElementById('mobileMenuToggle').setAttribute('aria-label', language === 'ar' ? 'فتح القائمة' : 'Open navigation');
  document.getElementById('departmentTabs').setAttribute('aria-label', language === 'ar' ? 'الإدارات التنظيمية' : 'Organization departments');
  document.getElementById('departmentSearch').setAttribute('aria-label', copy[language].searchAll);
  ventureToggle.querySelector('[data-i18n]')?.replaceChildren(document.createTextNode(ventureRoles.hidden ? t('ventureCta') : t('ventureCtaClose')));
  renderDepartmentTabs();
  window.dispatchEvent(new CustomEvent('role-profile-language-change', { detail: { language } }));
}

function activateDepartment(id, focus = false) {
  if (!departments.some((department) => department.id === id)) return;
  activeDepartmentId = id;
  renderDepartmentTabs();
  if (focus) document.getElementById(`department-tab-${id}`)?.focus();
}

departmentTabs.addEventListener('click', (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) activateDepartment(tab.dataset.departmentId);
});

panelContent.addEventListener('click', (event) => {
  const profileTrigger = event.target.closest('[data-open-role-profile]');
  if (!profileTrigger) return;
  window.dispatchEvent(new CustomEvent('open-role-profile', { detail: { role: profileTrigger.dataset.openRoleProfile } }));
});

ventureRoles.addEventListener('click', (event) => {
  const profileTrigger = event.target.closest('[data-open-role-profile]');
  if (!profileTrigger) return;
  window.dispatchEvent(new CustomEvent('open-role-profile', { detail: { role: profileTrigger.dataset.openRoleProfile } }));
});

venturePreview.addEventListener('click', (event) => {
  const profileTrigger = event.target.closest('[data-open-role-profile]');
  if (!profileTrigger) return;
  window.dispatchEvent(new CustomEvent('open-role-profile', { detail: { role: profileTrigger.dataset.openRoleProfile } }));
});

departmentTabs.addEventListener('keydown', (event) => {
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
  if (!keys.includes(event.key)) return;
  const tabs = [...departmentTabs.querySelectorAll('[role="tab"]')];
  if (!tabs.length) return;
  const index = tabs.indexOf(document.activeElement);
  if (index < 0) return;
  event.preventDefault();
  let next = index;
  if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = tabs.length - 1;
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index + tabs.length - 1) % tabs.length;
  else next = (index + 1) % tabs.length;
  activateDepartment(tabs[next].dataset.departmentId, true);
});

searchInput.addEventListener('input', () => {
  searchTerm = searchInput.value.trim();
  renderDepartmentTabs();
});

document.getElementById('languageToggle').addEventListener('click', () => applyLanguage(isEnglish() ? 'ar' : 'en'));

mobileMenuToggle.addEventListener('click', () => {
  const open = mobileMenuToggle.getAttribute('aria-expanded') !== 'true';
  mobileMenuToggle.setAttribute('aria-expanded', String(open));
  mainNav.classList.toggle('is-open', open);
});

mainNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    mainNav.classList.remove('is-open');
    mobileMenuToggle.setAttribute('aria-expanded', 'false');
  }
});

ventureToggle.addEventListener('click', () => {
  const expanded = ventureToggle.getAttribute('aria-expanded') !== 'true';
  ventureToggle.setAttribute('aria-expanded', String(expanded));
  ventureRoles.hidden = !expanded;
  ventureToggle.querySelector('[data-i18n]').textContent = expanded ? t('ventureCtaClose') : t('ventureCta');
  if (expanded) ventureRoles.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

document.addEventListener('keydown', (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
});

renderEntrepreneurship();
renderDepartmentTabs();
