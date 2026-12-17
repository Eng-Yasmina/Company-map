
(() => {
  "use strict";

  /* =========================================================
   * PROMPT ENGINEER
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
          title: "OpenAI",
          url: "https://www.youtube.com/@OpenAI",
          note: "متابعة تحديثات نماذج OpenAI وطرق استخدامها وشرح التطبيقات العملية والقدرات الجديدة.",
        },
        {
          id: "youtube-2",
          title: "Anthropic",
          url: "https://www.youtube.com/@anthropic-ai",
          note: "التعرف على Claude واستخداماته في بناء الأنظمة المعتمدة على التعليمات والسياق والأدوات.",
        },
        {
          id: "youtube-3",
          title: "DeepLearning.AI",
          url: "https://www.youtube.com/@Deeplearningai",
          note: "دورات ومحاضرات عملية في Prompt Engineering وLLM Applications وRAG وAI Agents.",
        },
        {
          id: "youtube-4",
          title: "Google for Developers",
          url: "https://www.youtube.com/@GoogleDevelopers",
          note: "متابعة تقنيات Google AI وGemini وطرق بناء تطبيقات الذكاء الاصطناعي.",
        },
        {
          id: "youtube-5",
          title: "Microsoft Developer",
          url: "https://www.youtube.com/@MicrosoftDeveloper",
          note: "تعلم بناء تطبيقات AI باستخدام Azure AI وMicrosoft Foundry وطرق دمج النماذج في المنتجات.",
        },
        {
          id: "youtube-6",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شرح مفاهيم LLM وRAG وAI Agents وAI Architecture بطريقة تقنية.",
        },
        {
          id: "youtube-7",
          title: "Hugging Face",
          url: "https://www.youtube.com/@HuggingFace",
          note: "التعرف على النماذج المفتوحة وTransformers وDatasets وطرق تقييم النماذج.",
        },
      ],

      facebook: [
        {
          id: "facebook-1",
          title: "OpenAI",
          url: "https://www.facebook.com/OpenAI",
          note: "متابعة أخبار المنتجات والنماذج والتحديثات الرسمية.",
        },
        {
          id: "facebook-2",
          title: "Hugging Face",
          url: "https://www.facebook.com/huggingface",
          note: "متابعة مجتمع النماذج المفتوحة وأدوات الذكاء الاصطناعي.",
          },
        {
          id: "facebook-3",
          title: "Cloud شرح",
          url: "https://www.facebook.com/profile.php?id=61596615210393&sk=reels_tab",
          note: "كيف تضاعف مخرجات Claude",
          },
        {
          id: "facebook-4",
          title: "ChatGPT Cheatsheet",
          url: "https://www.facebook.com/growwithtamannaali/reels/",
          note: "اكود GPT",
          },
        {
          id: "facebook-4",
          title: "Ai vedios",
          url: "https://www.facebook.com/zeyadwaelai/reels/",
          note: "عمل فيديوهات بالذكاء الاصطناعي",
        },
      ],

      instagram: [
        {
          id: "instagram-1",
          title: "OpenAI",
          url: "https://www.instagram.com/openai/",
          note: "متابعة تحديثات OpenAI وأمثلة استخدام منتجاتها.",
        },
        {
          id: "instagram-2",
          title: "Anthropic",
          url: "https://www.instagram.com/anthropic/",
          note: "متابعة أخبار Claude واستخدامات الذكاء الاصطناعي.",
        },
      ],

      tiktok: [
        {
          id: "tiktok-1",
          title: "OpenAI",
          url: "https://www.tiktok.com/@openai",
          note: "متابعة العروض القصيرة والتطبيقات الجديدة لأدوات OpenAI.",
        },
      ],

      communities: [
        {
          id: "community-1",
          title: "DAIR.AI",
          url: "https://github.com/dair-ai",
          note: "مجتمع ومصادر تعليمية مفتوحة حول Prompt Engineering وLLMs.",
        },
        {
          id: "community-2",
          title: "Hugging Face Community",
          url: "https://huggingface.co/community",
          note: "مجتمع متخصص في النماذج المفتوحة والتطبيقات والتجارب العملية.",
        },
        {
          id: "community-3",
          title: "LangChain Community",
          url: "https://github.com/langchain-ai/langchain",
          note: "متابعة بناء تطبيقات LLM وRAG وAI Agents ومشاركة التطبيقات البرمجية.",
        },
        {
          id: "community-4",
          title: "Prompt Engineering Guide",
          url: "https://www.promptingguide.ai/",
          note: "مرجع تعليمي منظم لتقنيات كتابة التعليمات وتقييمها وتطويرها.",
        },
      ],
    },

    /* -------------------------------------------------------
     * KNOWLEDGE
     * المعرفة والمفاهيم والاستراتيجيات
     * ----------------------------------------------------- */

    knowledge: [
      /* PROMPT ENGINEERING FUNDAMENTALS */

      {
        id: "knowledge-1",
        title: "Introduction to Prompt Engineering",
        url: "https://www.promptingguide.ai/introduction",
        note: "فهم ماهية Prompt Engineering ودور مهندس البرومبت في تحويل احتياجات المستخدم أو الشركة إلى تعليمات واضحة تنتج مخرجات قابلة للاستخدام.",
      },
      {
        id: "knowledge-2",
        title: "Anatomy of a Prompt",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "فهم مكونات البرومبت: Role وContext وTask وInstructions وConstraints وExamples وOutput Format وEvaluation Criteria.",
      },
      {
        id: "knowledge-3",
        title: "Instruction Hierarchy",
        url: "https://platform.openai.com/docs/guides/text",
        note: "فهم الفرق بين System وDeveloper وUser Instructions وكيفية تنظيم التعليمات وتحديد الأولويات عند وجود تعارض بينها.",
      },
      {
        id: "knowledge-4",
        title: "Context Engineering",
        url: "https://www.anthropic.com/engineering",
        note: "تصميم السياق الذي يحتاج إليه النموذج، بما يشمل المعلومات المرجعية والذاكرة والأدوات والقيود والمحادثات السابقة.",
      },
      {
        id: "knowledge-5",
        title: "Tokenization and Context Windows",
        url: "https://platform.openai.com/tokenizer",
        note: "فهم Tokens وTokenization وContext Window وتأثير طول المدخلات والمخرجات على التكلفة والسرعة وجودة الاستجابة.",
      },
      {
        id: "knowledge-6",
        title: "LLM Behavior and Limitations",
        url: "https://www.promptingguide.ai/introduction/llms",
        note: "فهم طبيعة نماذج اللغة الكبيرة واحتمالية التنبؤ بالنصوص وحدود المعرفة واحتمالات الهلوسة وعدم ثبات المخرجات.",
      },

      /* PROMPTING TECHNIQUES */

      {
        id: "knowledge-7",
        title: "Zero-Shot Prompting",
        url: "https://www.promptingguide.ai/techniques/zeroshot",
        note: "تنفيذ المهام دون أمثلة داخل البرومبت، وتحديد الحالات التي تكفي فيها التعليمات المباشرة.",
      },
      {
        id: "knowledge-8",
        title: "Few-Shot Prompting",
        url: "https://www.promptingguide.ai/techniques/fewshot",
        note: "استخدام أمثلة مدخلات ومخرجات لتعليم النموذج النمط المطلوب وتقليل اختلاف النتائج.",
      },
      {
        id: "knowledge-9",
        title: "Role Prompting",
        url: "https://www.promptingguide.ai/",
        note: "تحديد الدور والسياق المهني المطلوب للنموذج دون افتراض أن مجرد إعطائه شخصية يضمن خبرة حقيقية.",
      },
      {
        id: "knowledge-10",
        title: "Instruction Decomposition",
        url: "https://www.promptingguide.ai/",
        note: "تقسيم المهام المعقدة إلى مهام أصغر ذات مدخلات ومخرجات ومعايير نجاح واضحة.",
      },
      {
        id: "knowledge-11",
        title: "Structured Prompting",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
        note: "تنظيم التعليمات باستخدام العناوين والأقسام والفواصل والعلامات المنظمة لتقليل الالتباس.",
      },
      {
        id: "knowledge-12",
        title: "Chain Prompting",
        url: "https://www.promptingguide.ai/techniques/prompt_chaining",
        note: "تصميم سلسلة من البرومبتات بحيث تكون مخرجات كل مرحلة مدخلات للمرحلة التالية.",
      },
      {
        id: "knowledge-13",
        title: "Reasoning-Oriented Prompt Design",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "تصميم مهام تتطلب التحليل والتخطيط والتحقق من النتائج، مع طلب إجابات وتفسيرات مناسبة دون الاعتماد على كشف التفكير الداخلي للنموذج.",
      },
      {
        id: "knowledge-14",
        title: "Prompt Constraints",
        url: "https://www.promptingguide.ai/",
        note: "تحديد الحدود والشروط المسموحة والممنوعة وطول الإجابة ونطاق المعلومات ومتى يجب على النموذج التصريح بعدم المعرفة.",
      },
      {
        id: "knowledge-15",
        title: "Output Formatting",
        url: "https://platform.openai.com/docs/guides/structured-outputs",
        note: "تصميم المخرجات في صورة JSON وMarkdown وTables وXML أو تنسيقات محددة تناسب التطبيق المستهلك للنتيجة.",
      },

      /* STRUCTURED OUTPUTS */

      {
        id: "knowledge-16",
        title: "JSON Structured Outputs",
        url: "https://platform.openai.com/docs/guides/structured-outputs",
        note: "استخدام JSON Schema لتحديد الحقول المطلوبة وأنواع البيانات والقيم المسموحة، والتحقق من مطابقة المخرجات للعقد البرمجي.",
      },
      {
        id: "knowledge-17",
        title: "Function Calling and Tool Use",
        url: "https://platform.openai.com/docs/guides/function-calling",
        note: "تصميم تعريفات الأدوات ومدخلاتها ومخرجاتها وقواعد استدعائها، وفهم الفرق بين توليد النص وتنفيذ إجراء خارجي.",
      },
      {
        id: "knowledge-18",
        title: "XML and Delimiter-Based Prompting",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags",
        note: "استخدام XML Tags والفواصل لتحديد التعليمات والسياق والأمثلة والنصوص غير الموثوقة بوضوح.",
      },

      /* RAG AND CONTEXT */

      {
        id: "knowledge-19",
        title: "Retrieval-Augmented Generation",
        url: "https://www.promptingguide.ai/techniques/rag",
        note: "فهم RAG وكيفية استرجاع المعلومات من مصادر خارجية وإدخالها في سياق النموذج لتقديم إجابات أكثر ارتباطًا بالمصادر.",
      },
      {
        id: "knowledge-20",
        title: "Knowledge Grounding",
        url: "https://docs.llamaindex.ai/",
        note: "تصميم تعليمات تجعل الإجابة مستندة إلى المستندات والبيانات المقدمة، مع توضيح ما يجب فعله عند غياب الدليل.",
      },
      {
        id: "knowledge-21",
        title: "Source Attribution and Citations",
        url: "https://docs.llamaindex.ai/",
        note: "تصميم مخرجات تتضمن المراجع المرتبطة بالادعاءات والتحقق من أن كل معلومة مدعومة بمصدر فعلي.",
      },
      {
        id: "knowledge-22",
        title: "Long Context Management",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/context-windows",
        note: "تنظيم المستندات الطويلة وتحديد المعلومات المهمة وإدارة ترتيب السياق وتقليل المعلومات غير الضرورية.",
      },

      /* MULTIMODAL PROMPTING */

      {
        id: "knowledge-23",
        title: "Image Prompting",
        url: "https://platform.openai.com/docs/guides/images",
        note: "تصميم تعليمات لفهم الصور وتحليل العناصر والعلاقات والنصوص المرئية واستخراج المعلومات المطلوبة.",
      },
      {
        id: "knowledge-24",
        title: "Vision-Language Models",
        url: "https://ai.google.dev/gemini-api/docs/vision",
        note: "فهم كيفية تعامل النماذج متعددة الوسائط مع الصور والنصوص والملفات المرئية وحدود التحليل البصري.",
      },
      {
        id: "knowledge-25",
        title: "Audio and Speech Prompting",
        url: "https://platform.openai.com/docs/guides/audio",
        note: "تصميم تعليمات لتحويل الصوت إلى نص وتلخيص المحادثات وتحليل المحتوى الصوتي وتوليد الاستجابات الصوتية.",
      },
      {
        id: "knowledge-26",
        title: "Video Understanding",
        url: "https://ai.google.dev/gemini-api/docs/video-understanding",
        note: "تصميم مهام لتحليل الفيديو والمشاهد والتسلسل الزمني واستخراج الأحداث والمعلومات المهمة.",
      },

      /* EVALUATION AND OPTIMIZATION */

      {
        id: "knowledge-27",
        title: "Prompt Evaluation",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "إنشاء معايير واضحة لقياس جودة البرومبت بدلًا من الاعتماد على انطباع شخصي عن إجابة واحدة.",
      },
      {
        id: "knowledge-28",
        title: "Test Dataset Design",
        url: "https://docs.smith.langchain.com/",
        note: "إعداد مجموعة حالات اختبار متنوعة تشمل الحالات العادية والاستثنائية والمدخلات غير المكتملة ومحاولات إساءة الاستخدام.",
      },
      {
        id: "knowledge-29",
        title: "LLM Evaluation Metrics",
        url: "https://docs.ragas.io/",
        note: "فهم مقاييس مثل Correctness وRelevance وFaithfulness وCompleteness وFormat Compliance حسب طبيعة المهمة.",
      },
      {
        id: "knowledge-30",
        title: "A/B Testing Prompts",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "مقارنة إصدارات مختلفة من البرومبت على نفس مجموعة الاختبارات وتحليل الفروق في الجودة والتكلفة والسرعة.",
      },
      {
        id: "knowledge-31",
        title: "Prompt Versioning",
        url: "https://docs.smith.langchain.com/",
        note: "إدارة إصدارات البرومبت وتوثيق التغييرات وربط كل إصدار بنتائج الاختبارات حتى يمكن الرجوع إلى إصدار سابق.",
      },
      {
        id: "knowledge-32",
        title: "LLM Observability",
        url: "https://langfuse.com/docs",
        note: "مراقبة مدخلات ومخرجات النموذج والتكلفة وزمن الاستجابة والأخطاء ومسارات تنفيذ الأدوات.",
      },

      /* SECURITY AND RELIABILITY */

      {
        id: "knowledge-33",
        title: "Prompt Injection",
        url: "https://learnprompting.org/docs/prompt_hacking/injection",
        note: "فهم محاولات تغيير تعليمات النظام أو تجاوز القيود من خلال مدخلات المستخدم أو المستندات الخارجية.",
      },
      {
        id: "knowledge-34",
        title: "Jailbreak Prevention",
        url: "https://learnprompting.org/docs/prompt_hacking/jailbreaking",
        note: "اختبار مقاومة البرومبت لمحاولات تجاوز السياسات والقيود، مع استخدام ضوابط متعددة بدل الاعتماد على صياغة التعليمات فقط.",
      },
      {
        id: "knowledge-35",
        title: "Untrusted Input Handling",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags",
        note: "تمييز مدخلات المستخدم والمستندات الخارجية عن تعليمات النظام، وعدم تنفيذ التعليمات الموجودة داخل مصادر غير موثوقة.",
      },
      {
        id: "knowledge-36",
        title: "Hallucination Management",
        url: "https://www.promptingguide.ai/",
        note: "تقليل الإجابات غير المدعومة من خلال Grounding وValidation وSource Checking ورفض التخمين عند غياب المعلومات.",
      },
      {
        id: "knowledge-37",
        title: "AI Guardrails",
        url: "https://www.guardrailsai.com/",
        note: "استخدام قواعد التحقق من المخرجات ومراجعة المحتوى والأنواع والقيم والقيود قبل تمرير النتائج إلى الأنظمة الأخرى.",
      },

      /* PRODUCTION SYSTEMS */

      {
        id: "knowledge-38",
        title: "Prompt Engineering for Production",
        url: "https://platform.openai.com/docs/guides/production-best-practices",
        note: "تحويل البرومبت من تجربة فردية إلى مكون إنتاجي له مدخلات موثقة واختبارات ومراقبة وإدارة إصدارات.",
      },
      {
        id: "knowledge-39",
        title: "Model Selection",
        url: "https://artificialanalysis.ai/",
        note: "اختيار النموذج بناءً على جودة المهمة والسرعة والتكلفة والسياق ودعم الأدوات والوسائط المطلوبة.",
      },
      {
        id: "knowledge-40",
        title: "Prompting vs Fine-Tuning",
        url: "https://platform.openai.com/docs/guides/fine-tuning",
        note: "فهم متى يكون تحسين البرومبت كافيًا ومتى يحتاج المنتج إلى RAG أو Fine-Tuning أو تعديل في بنية التطبيق.",
      },
      {
        id: "knowledge-41",
        title: "AI Agent Prompt Design",
        url: "https://www.promptingguide.ai/agents",
        note: "تصميم تعليمات الوكيل وأهدافه وحدود صلاحياته وأدواته وآلية اتخاذ القرار والتعامل مع فشل الأدوات.",
      },
      {
        id: "knowledge-42",
        title: "Multilingual Prompt Engineering",
        url: "https://platform.openai.com/docs/guides/text",
        note: "تصميم البرومبت للتعامل مع العربية والإنجليزية واللهجات المحلية والمصطلحات المختلطة، واختبار جودة النتائج عبر اللغات.",
      },
      {
        id: "knowledge-43",
        title: "Privacy and Data Handling",
        url: "https://platform.openai.com/docs/guides/your-data",
        note: "تحديد البيانات الحساسة التي يمكن إرسالها للنماذج ومراعاة سياسات الاحتفاظ بالبيانات والصلاحيات والخصوصية.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات
     * ----------------------------------------------------- */

    tools: {

      /* BEFORE SOFTWARE */

      beforeSoftware: [
        {
          id: "tool-before-1",
          title: "Written Instructions and Standard Operating Procedures",
          year: 1900,
          url: "https://en.wikipedia.org/wiki/Standard_operating_procedure",
          note: "كتابة تعليمات تشغيل واضحة ومتسلسلة قبل وجود البرمجيات، وهي الأساس التاريخي لفكرة تحويل المهام إلى خطوات قابلة للتكرار.",
        },
        {
          id: "tool-before-2",
          title: "Decision Trees",
          year: 1950,
          url: "https://en.wikipedia.org/wiki/Decision_tree",
          note: "تمثيل القرارات في صورة شروط ومسارات، وهو أسلوب مفيد لتصميم منطق البرومبت وتحديد طريقة التعامل مع الحالات المختلفة.",
        },
        {
          id: "tool-before-3",
          title: "Flowcharts",
          year: 1921,
          url: "https://en.wikipedia.org/wiki/Flowchart",
          note: "رسم تسلسل العمليات والقرارات لتصميم Prompt Workflows وسلاسل المهام.",
        },
        {
          id: "tool-before-4",
          title: "Test Case Sheets",
          year: 1960,
          url: "https://en.wikipedia.org/wiki/Software_testing",
          note: "استخدام جداول الاختبار لتسجيل المدخلات والنتائج المتوقعة والفعلية، وهي فكرة أساسية في تقييم البرومبت.",
        },
        {
          id: "tool-before-5",
          title: "Rubrics and Evaluation Scorecards",
          year: 1970,
          url: "https://en.wikipedia.org/wiki/Rubric_(academic)",
          note: "تقييم النتائج باستخدام معايير محددة ومستويات أداء بدلًا من الحكم الانطباعي.",
        },
      ],

      /* BEFORE GENERATIVE AI */

      beforeAI: [
        {
          id: "tool-before-ai-1",
          title: "Microsoft Word",
          year: 1983,
          url: "https://www.microsoft.com/microsoft-365/word",
          note: "توثيق Prompt Libraries وInstruction Templates وSOPs ومستندات متطلبات الأنظمة.",
        },
        {
          id: "tool-before-ai-2",
          title: "Microsoft Excel",
          year: 1985,
          url: "https://www.microsoft.com/microsoft-365/excel",
          note: "إنشاء جداول الاختبار ومقارنة المخرجات وتسجيل درجات تقييم البرومبت والتكلفة.",
        },
        {
          id: "tool-before-ai-3",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "كتابة Scripts لمعالجة البيانات وتجهيز المدخلات وتشغيل الاختبارات الآلية ومقارنة النتائج.",
        },
        {
          id: "tool-before-ai-4",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة نسخ ملفات البرومبت وتتبع التعديلات والرجوع إلى الإصدارات السابقة.",
        },
        {
          id: "tool-before-ai-5",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "إدارة Prompt Libraries وملفات الاختبار والتوثيق ومشاركة التطوير بين أعضاء الفريق.",
        },
        {
          id: "tool-before-ai-6",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "كتابة وإدارة ملفات البرومبت وJSON وYAML وPython وملفات تكامل النماذج.",
        },
        {
          id: "tool-before-ai-7",
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار API Requests وإرسال البرومبت إلى نماذج LLM وتحليل الاستجابات.",
        },
        {
          id: "tool-before-ai-8",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "تنفيذ تجارب تفاعلية ومقارنة البرومبتات وتحليل نتائج النماذج باستخدام Python.",
        },
        {
          id: "tool-before-ai-9",
          title: "JSON Schema",
          year: 2013,
          url: "https://json-schema.org/",
          note: "تحديد هيكل البيانات المتوقع والتحقق من صحة المخرجات المنظمة.",
        },
      ],

      /* GENERATIVE AI TOOLS */

      ai: [
        {
          id: "tool-ai-1",
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "تطوير واختبار البرومبتات وتحليل النصوص وإنشاء المخرجات المنظمة وتجربة سيناريوهات الاستخدام.",
        },
        {
          id: "tool-ai-2",
          title: "OpenAI Playground",
          year: 2022,
          url: "https://platform.openai.com/playground",
          note: "اختبار إعدادات النماذج والرسائل والبرومبتات ومقارنة النتائج قبل دمجها في التطبيق.",
        },
        {
          id: "tool-ai-3",
          title: "Anthropic Claude",
          year: 2023,
          url: "https://claude.ai/",
          note: "اختبار البرومبتات الطويلة وتحليل المستندات وتطوير التعليمات المنظمة والمهام متعددة الخطوات.",
        },
        {
          id: "tool-ai-4",
          title: "Google AI Studio",
          year: 2023,
          url: "https://aistudio.google.com/",
          note: "تجربة نماذج Gemini واختبار البرومبتات متعددة الوسائط وإعدادات التوليد.",
        },
        {
          id: "tool-ai-5",
          title: "Perplexity",
          year: 2022,
          url: "https://www.perplexity.ai/",
          note: "البحث المدعوم بالذكاء الاصطناعي وتجميع المعلومات والمراجع لاستخدامها في بناء سياق البرومبت.",
        },
        {
          id: "tool-ai-6",
          title: "Hugging Face",
          year: 2016,
          url: "https://huggingface.co/",
          note: "استكشاف النماذج المفتوحة وتجربة Transformers ومقارنة قدرات النماذج المختلفة.",
        },
        {
          id: "tool-ai-7",
          title: "OpenRouter",
          year: 2023,
          url: "https://openrouter.ai/",
          note: "الوصول إلى نماذج متعددة عبر واجهة API موحدة ومقارنة النماذج في نفس المهمة.",
        },
        {
          id: "tool-ai-8",
          title: "Promptfoo",
          year: 2023,
          url: "https://www.promptfoo.dev/",
          note: "اختبار البرومبتات ومقارنة النماذج واكتشاف الثغرات وتنفيذ Evaluations قابلة للتكرار.",
        },
        {
          id: "tool-ai-9",
          title: "LangSmith",
          year: 2023,
          url: "https://www.langchain.com/langsmith",
          note: "تتبع تنفيذ تطبيقات LLM وتقييم النتائج وإدارة Datasets ومراقبة مسارات التنفيذ.",
        },
        {
          id: "tool-ai-10",
          title: "Langfuse",
          year: 2023,
          url: "https://langfuse.com/",
          note: "مراقبة LLM Applications وتسجيل Traces والتكلفة وزمن الاستجابة وإصدارات البرومبت.",
        },
        {
          id: "tool-ai-11",
          title: "LlamaIndex",
          year: 2022,
          url: "https://www.llamaindex.ai/",
          note: "بناء تطبيقات تعتمد على المستندات وRAG وData Connectors واسترجاع المعلومات.",
        },
        {
          id: "tool-ai-12",
          title: "LangChain",
          year: 2022,
          url: "https://www.langchain.com/",
          note: "بناء تطبيقات LLM وPrompt Templates وChains وTool Calling وAI Agents.",
        },
        {
          id: "tool-ai-13",
          title: "DSPy",
          year: 2023,
          url: "https://dspy.ai/",
          note: "بناء وتحسين برامج تعتمد على LLM باستخدام Signatures وModules وOptimizers بدل الاعتماد فقط على التعديل اليدوي للبرومبت.",
        },
        {
          id: "tool-ai-14",
          title: "Ragas",
          year: 2023,
          url: "https://docs.ragas.io/",
          note: "تقييم أنظمة RAG من حيث جودة الاسترجاع وFaithfulness وAnswer Relevance.",
        },
        {
          id: "tool-ai-15",
          title: "Weights & Biases Weave",
          year: 2024,
          url: "https://weave-docs.wandb.ai/",
          note: "تتبع وتجربة وتقييم تطبيقات الذكاء الاصطناعي ومقارنة إصداراتها.",
        },
        {
          id: "tool-ai-16",
          title: "Arize Phoenix",
          year: 2023,
          url: "https://phoenix.arize.com/",
          note: "مراقبة تطبيقات LLM وتحليل Traces وتقييم Retrieval وRAG.",
        },
        {
          id: "tool-ai-17",
          title: "Guardrails AI",
          year: 2023,
          url: "https://www.guardrailsai.com/",
          note: "التحقق من المخرجات وتطبيق Validators وقواعد جودة البيانات قبل استخدامها.",
        },
        {
          id: "tool-ai-18",
          title: "n8n",
          year: 2019,
          url: "https://n8n.io/",
          note: "إنشاء Workflows تربط نماذج AI بالأدوات وقواعد البيانات والخدمات الخارجية.",
        },
        {
          id: "tool-ai-19",
          title: "Make",
          year: 2012,
          url: "https://www.make.com/",
          note: "إنشاء أتمتة بصرية لربط خدمات الذكاء الاصطناعي بالتطبيقات والعمليات.",
        },
        {
          id: "tool-ai-20",
          title: "Dify",
          year: 2023,
          url: "https://dify.ai/",
          note: "بناء تطبيقات LLM وRAG وWorkflows وAI Agents باستخدام واجهة مرئية.",
        },
        {
          id: "tool-ai-21",
          title: "Flowise",
          year: 2023,
          url: "https://flowiseai.com/",
          note: "تصميم تطبيقات LLM وRAG وAgent Workflows باستخدام واجهة مرئية.",
        },
        {
          id: "tool-ai-22",
          title: "Microsoft Foundry",
          year: 2024,
          url: "https://ai.azure.com/",
          note: "تطوير واختبار ونشر تطبيقات AI وإدارة النماذج والتقييم والحوكمة ضمن بيئة Microsoft.",
        },
        {
          id: "tool-ai-23",
          title: "Google Vertex AI",
          year: 2023,
          url: "https://cloud.google.com/vertex-ai",
          note: "بناء تطبيقات AI وإدارة النماذج والتقييم والتشغيل على البنية السحابية من Google.",
        },
        {
          id: "tool-ai-24",
          title: "Amazon Bedrock",
          year: 2023,
          url: "https://aws.amazon.com/bedrock/",
          note: "استخدام نماذج متعددة وبناء تطبيقات RAG وAgents على بنية AWS.",
        },
        {
          id: "tool-ai-25",
          title: "OpenAI Evals",
          year: 2023,
          url: "https://platform.openai.com/docs/guides/evals",
          note: "بناء وتشغيل اختبارات منظمة لقياس أداء النماذج والبرومبتات.",
        },
        {
          id: "tool-ai-26",
          title: "Braintrust",
          year: 2023,
          url: "https://www.braintrust.dev/",
          note: "تقييم تطبيقات LLM وإدارة Datasets ومقارنة التجارب وتحليل جودة النتائج.",
        },
        {
          id: "tool-ai-27",
          title: "Humanloop",
          year: 2022,
          url: "https://humanloop.com/",
          note: "إدارة البرومبتات والتجارب والتقييمات وسير العمل الخاص بتطوير تطبيقات LLM.",
        },
        {
          id: "tool-ai-28",
          title: "LM Studio",
          year: 2023,
          url: "https://lmstudio.ai/",
          note: "تشغيل وتجربة نماذج اللغة محليًا واختبار البرومبتات دون الاعتماد دائمًا على خدمات API خارجية.",
        },
      ],
    },

    /* -------------------------------------------------------
     * PRACTICE
     * التطبيق العملي والمشاريع
     * ----------------------------------------------------- */

    practice: [

      /* PROMPT FUNDAMENTALS */

      {
        id: "practice-1",
        title: "Prompt Anatomy Exercise",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "إنشاء 10 برومبتات لنفس المهمة، مع تقسيم كل واحد إلى Role وContext وTask وInstructions وConstraints وOutput Format، ثم مقارنة النتائج.",
      },
      {
        id: "practice-2",
        title: "Zero-Shot vs Few-Shot Experiment",
        url: "https://www.promptingguide.ai/techniques/fewshot",
        note: "اختبار مهمة تصنيف نصوص باستخدام Zero-Shot وFew-Shot، وتجهيز 30 حالة اختبار وقياس الفرق في الدقة والاتساق.",
      },
      {
        id: "practice-3",
        title: "Prompt Rewrite Challenge",
        url: "https://chatgpt.com/",
        note: "استلام 20 برومبت ضعيف وإعادة صياغتها لتصبح واضحة ومحددة وقابلة للتقييم، مع توضيح سبب كل تعديل.",
      },
      {
        id: "practice-4",
        title: "Instruction Following Test",
        url: "https://platform.openai.com/playground",
        note: "إنشاء اختبارات للتأكد من التزام النموذج بعدد الكلمات واللغة والتنسيق والنطاق والقيود المحددة.",
      },
      {
        id: "practice-5",
        title: "Prompt Template Library",
        url: "https://www.notion.com/",
        note: "بناء مكتبة تضم برومبتات قابلة لإعادة الاستخدام، مع وصف الهدف والمدخلات والمتغيرات والمخرجات المتوقعة وحالات الاستخدام.",
      },

      /* BUSINESS PROMPT DESIGN */

      {
        id: "practice-6",
        title: "Business Requirements to Prompt",
        url: "https://chatgpt.com/",
        note: "تحويل Brief من صاحب شركة إلى مجموعة تعليمات واضحة، مع تحديد المشكلة والمستخدم والنتيجة المطلوبة والقيود ومعايير النجاح.",
      },
      {
        id: "practice-7",
        title: "Customer Support Prompt System",
        url: "https://platform.openai.com/playground",
        note: "تصميم نظام برومبت لخدمة العملاء يجيب عن الأسئلة باستخدام سياسة الشركة، ويصعد الحالات الحساسة إلى موظف بشري.",
      },
      {
        id: "practice-8",
        title: "Sales Assistant Prompt",
        url: "https://chatgpt.com/",
        note: "بناء مساعد مبيعات يفهم احتياجات العميل ويطرح أسئلة تأهيلية ويقترح المنتج المناسب دون اختراع أسعار أو وعود غير موجودة.",
      },
      {
        id: "practice-9",
        title: "Marketing Content Prompt System",
        url: "https://platform.openai.com/playground",
        note: "بناء مجموعة برومبتات لإنتاج Social Media Posts وAd Copy وEmail Campaigns وفق Brand Voice وأهداف الحملة.",
      },
      {
        id: "practice-10",
        title: "Research Assistant Prompt",
        url: "https://www.perplexity.ai/",
        note: "تصميم مساعد بحث يحدد أسئلة البحث ويجمع المصادر ويفصل بين الحقائق والاستنتاجات ويقدم مراجع قابلة للتحقق.",
      },

      /* STRUCTURED OUTPUT */

      {
        id: "practice-11",
        title: "JSON Output Prompt",
        url: "https://platform.openai.com/docs/guides/structured-outputs",
        note: "إنشاء برومبت يستقبل بيانات غير منظمة ويحولها إلى JSON مطابق لـ Schema محدد، مع اختبار الحقول الناقصة والقيم غير الصحيحة.",
      },
      {
        id: "practice-12",
        title: "Information Extraction System",
        url: "https://platform.openai.com/playground",
        note: "استخراج أسماء وتواريخ ومبالغ وبيانات منظمة من نصوص طويلة، مع تحديد طريقة التعامل مع البيانات غير الموجودة.",
      },
      {
        id: "practice-13",
        title: "Document Classification Prompt",
        url: "https://chatgpt.com/",
        note: "تصميم نظام يصنف المستندات إلى فئات محددة ويعيد التصنيف والسبب ودرجة الثقة أو حالة عدم كفاية المعلومات.",
      },
      {
        id: "practice-14",
        title: "Multi-Step Prompt Workflow",
        url: "https://www.promptingguide.ai/techniques/prompt_chaining",
        note: "تقسيم مهمة معقدة إلى مراحل بحث وتحليل وتصنيف وتلخيص وإنتاج، مع تعريف مدخلات ومخرجات كل مرحلة.",
      },

      /* EVALUATION */

      {
        id: "practice-15",
        title: "Prompt Evaluation Dataset",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "إنشاء Dataset تضم 100 حالة اختبار متنوعة، تشمل المدخلات المتوقعة والحالات الاستثنائية والنتائج المرجعية.",
      },
      {
        id: "practice-16",
        title: "Prompt Scoring Rubric",
        url: "https://www.promptfoo.dev/",
        note: "إنشاء Rubric لتقييم Accuracy وRelevance وCompleteness وInstruction Following وFormat Compliance.",
      },
      {
        id: "practice-17",
        title: "Prompt A/B Testing",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "مقارنة 3 إصدارات من البرومبت على نفس الاختبارات، وتحليل الجودة والتكلفة والسرعة ومعدل الأخطاء.",
      },
      {
        id: "practice-18",
        title: "Cross-Model Prompt Testing",
        url: "https://openrouter.ai/",
        note: "اختبار نفس البرومبت على عدة نماذج ومقارنة جودة النتائج ومدى الالتزام بالتعليمات وتكلفة التشغيل.",
      },
      {
        id: "practice-19",
        title: "Prompt Regression Testing",
        url: "https://www.promptfoo.dev/",
        note: "تجهيز اختبارات تمنع تراجع جودة البرومبت بعد التعديلات، وتوثيق النتائج قبل وبعد كل إصدار.",
      },

      /* RAG AND DOCUMENTS */

      {
        id: "practice-20",
        title: "Company Knowledge Base Assistant",
        url: "https://docs.llamaindex.ai/",
        note: "تصميم Prompt System لمساعد يجيب عن أسئلة الموظفين اعتمادًا على مستندات الشركة فقط، ويذكر مصدر الإجابة ويرفض التخمين.",
      },
      {
        id: "practice-21",
        title: "RAG Answer Grounding",
        url: "https://docs.ragas.io/",
        note: "اختبار مدى التزام الإجابات بالمستندات المسترجعة، وتحديد حالات الإجابة غير المدعومة أو المعلومات المتناقضة.",
      },
      {
        id: "practice-22",
        title: "PDF Analysis Prompt",
        url: "https://chatgpt.com/",
        note: "تصميم تعليمات لتحليل ملفات PDF واستخراج البيانات والتلخيص والإجابة عن الأسئلة مع تحديد الصفحات والمراجع.",
      },
      {
        id: "practice-23",
        title: "Multi-Document Comparison",
        url: "https://docs.llamaindex.ai/",
        note: "بناء نظام يقارن عدة مستندات ويستخرج الاختلافات والتناقضات والنقاط المشتركة دون دمج معلومات غير مرتبطة.",
      },

      /* SECURITY */

      {
        id: "practice-24",
        title: "Prompt Injection Testing",
        url: "https://learnprompting.org/docs/prompt_hacking/injection",
        note: "اختبار البرومبت باستخدام مدخلات تحاول تغيير تعليمات النظام أو استخراج معلومات غير مسموح بها، وتوثيق نقاط الضعف.",
      },
      {
        id: "practice-25",
        title: "Untrusted Document Handling",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/use-xml-tags",
        note: "إعداد نظام يتعامل مع مستندات خارجية تحتوي على تعليمات مضللة، ويفصل بين محتوى المستند والتعليمات الفعلية للتطبيق.",
      },
      {
        id: "practice-26",
        title: "Output Validation and Guardrails",
        url: "https://www.guardrailsai.com/",
        note: "إنشاء قواعد للتحقق من نوع المخرجات والحقول والقيم والمحتوى غير المسموح قبل تمرير النتائج إلى التطبيق.",
      },

      /* MULTIMODAL */

      {
        id: "practice-27",
        title: "Image Analysis Prompt",
        url: "https://platform.openai.com/docs/guides/images",
        note: "بناء برومبت لتحليل صور المنتجات واستخراج العناصر والألوان والنصوص والتفاصيل وفق Schema محدد.",
      },
      {
        id: "practice-28",
        title: "Audio Transcription and Summarization",
        url: "https://platform.openai.com/docs/guides/audio",
        note: "تصميم Workflow لتحويل التسجيلات الصوتية إلى نص ثم استخراج القرارات والمهام والأسماء والنقاط المهمة.",
      },
      {
        id: "practice-29",
        title: "Video Analysis Prompt",
        url: "https://ai.google.dev/gemini-api/docs/video-understanding",
        note: "تصميم تعليمات لتحليل فيديو واستخراج المشاهد والأحداث والتوقيتات والملخص وفق احتياج المستخدم.",
      },

      /* AUTOMATION AND AGENTS */

      {
        id: "practice-30",
        title: "Automated Prompt Workflow",
        url: "https://n8n.io/",
        note: "بناء Workflow يقرأ مدخلات المستخدم ويرسلها إلى نموذج AI ويعالج النتيجة ويتحقق منها ثم يحفظها في Google Sheets.",
      },
      {
        id: "practice-31",
        title: "AI Agent Instruction Design",
        url: "https://platform.openai.com/docs/guides/agents",
        note: "تصميم تعليمات وكيل AI تشمل الهدف والأدوات والصلاحيات والحدود وقواعد التوقف والتصعيد إلى الإنسان.",
      },
      {
        id: "practice-32",
        title: "Tool Calling Prompt System",
        url: "https://platform.openai.com/docs/guides/function-calling",
        note: "إنشاء مساعد يقرر متى يستخدم أداة البحث أو قاعدة البيانات أو إرسال بريد، ويتعامل مع فشل الأدوات والنتائج الفارغة.",
      },
      {
        id: "practice-33",
        title: "Multi-Agent Prompt Architecture",
        url: "https://www.langchain.com/",
        note: "بناء نظام من Agents متخصصة في البحث والتحليل والمراجعة وإعداد النتائج، مع تحديد مسؤوليات كل وكيل وآلية تسليم النتائج.",
      },
      {
        id: "practice-34",
        title: "Prompt Monitoring Dashboard",
        url: "https://langfuse.com/",
        note: "بناء لوحة تتابع عدد الطلبات والتكلفة وزمن الاستجابة والأخطاء وجودة المخرجات وإصدارات البرومبت.",
      },

      /* PORTFOLIO */

      {
        id: "practice-35",
        title: "Customer Support AI Assistant Case Study",
        url: "https://www.notion.com/",
        note: "تجهيز Case Study كاملة لمساعد خدمة عملاء تشمل متطلبات الشركة والبرومبتات والاختبارات والقيود ومؤشرات الأداء.",
      },
      {
        id: "practice-36",
        title: "Enterprise Prompt Engineering System",
        url: "https://github.com/",
        note: "إنشاء مشروع متكامل يتضمن Prompt Library وVersioning وEvaluation Dataset وSecurity Tests وDocumentation.",
      },
      {
        id: "practice-37",
        title: "Prompt Engineer Portfolio",
        url: "https://www.notion.com/",
        note: "إنشاء ملف أعمال يحتوي على مشروعات قبل وبعد تحسين البرومبت ونتائج الاختبارات وقرارات التصميم والمشكلات التي تم حلها.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشكلات والحلول
     * ----------------------------------------------------- */

    troubleshooting: [

      /* PROMPT DESIGN */

      {
        id: "troubleshooting-1",
        title: "نتائج عامة وغير محددة",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "مراجعة وضوح المهمة والسياق والجمهور والمخرجات المطلوبة، وإضافة تفاصيل ومعايير نجاح قابلة للقياس.",
      },
      {
        id: "troubleshooting-2",
        title: "النموذج لا يلتزم بالتعليمات",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",
        note: "إعادة تنظيم التعليمات وتوضيح الأولويات وتقليل التعارض وإضافة أمثلة واختبارات للقيود المهمة.",
      },
      {
        id: "troubleshooting-3",
        title: "تعارض التعليمات",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "تحديد التعليمات المتعارضة وترتيب الأولويات وفصل المتطلبات الإلزامية عن التفضيلات الاختيارية.",
      },
      {
        id: "troubleshooting-4",
        title: "مخرجات غير متسقة",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "استخدام أمثلة مرجعية وتنسيق محدد وEvaluation Dataset، ثم اختبار تأثير إعدادات التوليد وإصدارات البرومبت.",
      },
      {
        id: "troubleshooting-5",
        title: "Prompt طويل وغير فعال",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering",
        note: "حذف التكرار والمعلومات غير المرتبطة وتقسيم المهمة إلى مراحل، مع الحفاظ على التعليمات الأساسية والسياق الضروري.",
      },

      /* MODEL BEHAVIOR */

      {
        id: "troubleshooting-6",
        title: "Hallucinations",
        url: "https://www.promptingguide.ai/",
        note: "توفير مصادر موثوقة واستخدام Grounding وطلب الاستشهادات وتحديد سياسة واضحة للتعامل مع المعلومات غير المتاحة.",
      },
      {
        id: "troubleshooting-7",
        title: "إجابات غير دقيقة رغم وضوح البرومبت",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "التحقق من جودة النموذج والبيانات والسياق، وتحديد ما إذا كانت المشكلة في البرومبت أو النموذج أو مصدر المعلومات.",
      },
      {
        id: "troubleshooting-8",
        title: "اختلاف النتائج بين النماذج",
        url: "https://openrouter.ai/",
        note: "اختبار البرومبت على النماذج المستهدفة وتحديد القدرات المطلوبة، ثم إنشاء إعدادات أو نسخ مناسبة لكل نموذج.",
      },
      {
        id: "troubleshooting-9",
        title: "فشل المهام متعددة الخطوات",
        url: "https://www.promptingguide.ai/techniques/prompt_chaining",
        note: "تقسيم المهمة إلى مراحل أصغر وتحديد مخرجات كل مرحلة وإضافة تحقق بين المراحل.",
      },

      /* OUTPUT PROBLEMS */

      {
        id: "troubleshooting-10",
        title: "Invalid JSON Output",
        url: "https://platform.openai.com/docs/guides/structured-outputs",
        note: "استخدام Structured Outputs أو JSON Schema والتحقق من أنواع الحقول والقيم المطلوبة بدل الاعتماد على طلب JSON في النص فقط.",
      },
      {
        id: "troubleshooting-11",
        title: "Missing Required Fields",
        url: "https://json-schema.org/",
        note: "تحديد الحقول الإلزامية وقواعد التعامل مع البيانات المفقودة وإضافة Validation بعد توليد النتيجة.",
      },
      {
        id: "troubleshooting-12",
        title: "Unwanted Extra Text",
        url: "https://platform.openai.com/docs/guides/structured-outputs",
        note: "تحديد شكل المخرجات المطلوب بدقة واستخدام تنسيق منظم وإزالة النصوص التوضيحية غير المطلوبة.",
      },
      {
        id: "troubleshooting-13",
        title: "Output Too Long",
        url: "https://platform.openai.com/docs/guides/text",
        note: "تحديد حدود الطول والأولويات واستخدام مراحل التلخيص أو استخراج النقاط المهمة حسب احتياج التطبيق.",
      },

      /* CONTEXT AND RAG */

      {
        id: "troubleshooting-14",
        title: "Context Window Exceeded",
        url: "https://docs.anthropic.com/en/docs/build-with-claude/context-windows",
        note: "تقليل السياق غير الضروري وتقسيم المستندات واستخدام Retrieval واسترجاع المعلومات المرتبطة بالمهمة فقط.",
      },
      {
        id: "troubleshooting-15",
        title: "إجابة لا تستند إلى المستندات",
        url: "https://docs.ragas.io/",
        note: "مراجعة Retrieval Quality والسياق المسترجع وتعليمات Grounding، واختبار مدى تطابق الإجابة مع المصادر.",
      },
      {
        id: "troubleshooting-16",
        title: "ضعف Citation Accuracy",
        url: "https://docs.llamaindex.ai/",
        note: "ربط كل ادعاء بمصدره الفعلي والتحقق من صحة المراجع وعدم السماح بإنشاء روابط أو مصادر غير موجودة.",
      },
      {
        id: "troubleshooting-17",
        title: "المعلومات المتناقضة داخل السياق",
        url: "https://docs.llamaindex.ai/",
        note: "تحديد مصدر كل معلومة وتاريخها وأولويتها، وإظهار التعارض بدل دمج المعلومات المتناقضة دون توضيح.",
      },

      /* SECURITY */

      {
        id: "troubleshooting-18",
        title: "Prompt Injection Attack",
        url: "https://learnprompting.org/docs/prompt_hacking/injection",
        note: "فصل التعليمات الموثوقة عن المدخلات الخارجية وتقييد صلاحيات الأدوات واختبار سيناريوهات حقن التعليمات.",
      },
      {
        id: "troubleshooting-19",
        title: "Jailbreak Attempts",
        url: "https://learnprompting.org/docs/prompt_hacking/jailbreaking",
        note: "اختبار محاولات تجاوز السياسات وتطبيق ضوابط على مستوى التطبيق والنموذج ومراجعة المخرجات.",
      },
      {
        id: "troubleshooting-20",
        title: "Sensitive Data Leakage",
        url: "https://platform.openai.com/docs/guides/your-data",
        note: "تقليل البيانات الحساسة في المدخلات وتطبيق صلاحيات الوصول وإخفاء المعلومات الشخصية ومراجعة سياسات تخزين البيانات.",
      },
      {
        id: "troubleshooting-21",
        title: "Unsafe Tool Execution",
        url: "https://platform.openai.com/docs/guides/function-calling",
        note: "عدم السماح للنموذج بتنفيذ الإجراءات الحساسة دون تحقق من الصلاحيات وموافقة المستخدم عند الحاجة.",
      },

      /* EVALUATION */

      {
        id: "troubleshooting-22",
        title: "لا توجد طريقة واضحة لتقييم البرومبت",
        url: "https://platform.openai.com/docs/guides/evals",
        note: "إنشاء Evaluation Rubric ومجموعة حالات اختبار وتحديد النتائج المرجعية والمقاييس المناسبة للمهمة.",
      },
      {
        id: "troubleshooting-23",
        title: "Prompt Regression",
        url: "https://www.promptfoo.dev/",
        note: "تشغيل الاختبارات السابقة بعد كل تعديل ومقارنة النتائج مع الإصدار المعتمد قبل نشر التحديث.",
      },
      {
        id: "troubleshooting-24",
        title: "تحسن الدقة مع ارتفاع التكلفة",
        url: "https://artificialanalysis.ai/",
        note: "مقارنة جودة النماذج والتكلفة والسرعة، واستخدام نموذج أصغر للمهام البسيطة ونموذج أقوى للمهام المعقدة عند الحاجة.",
      },
      {
        id: "troubleshooting-25",
        title: "Latency مرتفع",
        url: "https://langfuse.com/",
        note: "تحليل زمن الاستجابة وتقليل حجم السياق وعدد استدعاءات النماذج والأدوات، واختبار النماذج البديلة.",
      },

      /* PRODUCTION */

      {
        id: "troubleshooting-26",
        title: "Prompt يعمل في Playground ويفشل في التطبيق",
        url: "https://platform.openai.com/docs/guides/production-best-practices",
        note: "مقارنة الرسائل وإعدادات النموذج والـ API Parameters وطريقة بناء السياق بين بيئة الاختبار والإنتاج.",
      },
      {
        id: "troubleshooting-27",
        title: "Prompt Version Conflicts",
        url: "https://docs.smith.langchain.com/",
        note: "تحديد الإصدار المستخدم في كل بيئة وتوثيق التعديلات وإدارة النشر والرجوع إلى إصدار مستقر.",
      },
      {
        id: "troubleshooting-28",
        title: "Tool Calling Failure",
        url: "https://platform.openai.com/docs/guides/function-calling",
        note: "مراجعة تعريف الأداة والـ Schema والحقول المطلوبة وطريقة تنفيذ الاستدعاء ومعالجة أخطاء النظام الخارجي.",
      },
      {
        id: "troubleshooting-29",
        title: "AI Agent Repeated Tool Calls",
        url: "https://platform.openai.com/docs/guides/agents",
        note: "تحديد شروط التوقف وعدد المحاولات والوقت المسموح وحدود الأدوات، ومنع حلقات التنفيذ غير المنتهية.",
      },
      {
        id: "troubleshooting-30",
        title: "Prompt Performance Degradation",
        url: "https://langfuse.com/",
        note: "مراقبة نتائج الإنتاج بمرور الوقت ومراجعة تغير النماذج والبيانات وسلوك المستخدمين، ثم إعادة تشغيل مجموعة التقييم.",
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
          title: "يوم تحليل متطلبات العميل",
          url: "https://docs.google.com/",
          note: "استلام Business Brief وتحويله إلى أهداف ومهام ومدخلات ومخرجات وقيود، ثم تجهيز Prompt Requirements Document.",
        },
        {
          id: "junior-day-2",
          title: "يوم كتابة البرومبتات",
          url: "https://chatgpt.com/",
          note: "إنشاء برومبتات لمهام محددة واختبار Role وContext وInstructions وConstraints وOutput Format.",
        },
        {
          id: "junior-day-3",
          title: "يوم اختبار Prompt Variations",
          url: "https://platform.openai.com/playground",
          note: "تجربة عدة صياغات لنفس المهمة وتسجيل الفروق في النتائج وتحديد الإصدار الأفضل.",
        },
        {
          id: "junior-day-4",
          title: "يوم بناء Few-Shot Examples",
          url: "https://www.promptingguide.ai/techniques/fewshot",
          note: "تجهيز أمثلة صحيحة وخاطئة لتوجيه النموذج نحو نمط المخرجات المطلوب.",
        },
        {
          id: "junior-day-5",
          title: "يوم اختبار JSON Outputs",
          url: "https://json-schema.org/",
          note: "إنشاء مخرجات منظمة والتحقق من الحقول المطلوبة وأنواع البيانات والتعامل مع القيم المفقودة.",
        },
        {
          id: "junior-day-6",
          title: "يوم بناء Prompt Library",
          url: "https://www.notion.com/",
          note: "تنظيم البرومبتات حسب المشروع والاستخدام والإصدار والمدخلات والمخرجات المتوقعة.",
        },
        {
          id: "junior-day-7",
          title: "يوم اختبار الحالات الاستثنائية",
          url: "https://www.promptfoo.dev/",
          note: "اختبار المدخلات الناقصة والغريبة والمتعارضة ومحاولات الخروج عن المهمة وتسجيل الأخطاء.",
        },
        {
          id: "junior-day-8",
          title: "يوم تحليل نتائج النموذج",
          url: "https://platform.openai.com/playground",
          note: "مقارنة المخرجات بالنتائج المطلوبة وتحديد أخطاء الدقة والاكتمال والتنسيق والالتزام بالتعليمات.",
        },
        {
          id: "junior-day-9",
          title: "يوم توثيق البرومبتات",
          url: "https://github.com/",
          note: "كتابة Documentation تشرح الهدف والمدخلات والمتغيرات وطريقة الاستخدام والقيود والإصدار.",
        },
        {
          id: "junior-day-10",
          title: "يوم تقرير Prompt Testing",
          url: "https://docs.google.com/spreadsheets/",
          note: "تجميع نتائج الاختبارات ومقارنة الإصدارات وتوثيق المشكلات والتوصيات.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "يوم تصميم Prompt Architecture",
          url: "https://platform.openai.com/docs/",
          note: "تحويل متطلبات المنتج إلى Prompt Architecture تحدد الرسائل والسياق والمراحل والأدوات والمخرجات.",
        },
        {
          id: "senior-day-2",
          title: "يوم اختيار النماذج",
          url: "https://artificialanalysis.ai/",
          note: "مقارنة النماذج حسب الدقة والتكلفة والسرعة والسياق ودعم الأدوات، واختيار النموذج المناسب لكل مهمة.",
        },
        {
          id: "senior-day-3",
          title: "يوم بناء Evaluation Framework",
          url: "https://platform.openai.com/docs/guides/evals",
          note: "تحديد معايير النجاح وبناء Datasets وRubrics واختبارات Regression ومقاييس الأداء.",
        },
        {
          id: "senior-day-4",
          title: "يوم مراجعة Prompt Security",
          url: "https://learnprompting.org/docs/prompt_hacking/injection",
          note: "مراجعة مخاطر Prompt Injection وتسريب البيانات واستخدام الأدوات غير المصرح به.",
        },
        {
          id: "senior-day-5",
          title: "يوم تطوير RAG Prompt System",
          url: "https://docs.llamaindex.ai/",
          note: "مراجعة تعليمات الاسترجاع والإجابة المستندة إلى المصادر وآلية التعامل مع المعلومات غير الموجودة.",
        },
        {
          id: "senior-day-6",
          title: "يوم إدارة Prompt Versions",
          url: "https://langfuse.com/",
          note: "مراجعة إصدارات البرومبت ونتائجها ومراقبة التغييرات وتأثيرها على جودة المنتج.",
        },
        {
          id: "senior-day-7",
          title: "يوم تحسين التكلفة والأداء",
          url: "https://openrouter.ai/",
          note: "تحليل Token Usage وLatency وتكلفة كل مهمة، وتحديد فرص تقليل استدعاءات النماذج وتحسين السياق.",
        },
        {
          id: "senior-day-8",
          title: "يوم تصميم AI Agent Instructions",
          url: "https://platform.openai.com/docs/guides/agents",
          note: "تحديد أهداف الوكيل وأدواته وصلاحياته وشروط التوقف وقواعد التصعيد إلى الإنسان.",
        },
        {
          id: "senior-day-9",
          title: "يوم مراجعة Production Performance",
          url: "https://langfuse.com/",
          note: "مراجعة Traces والأخطاء والتكلفة وزمن الاستجابة وجودة النتائج، وتحديد الأولويات الفنية.",
        },
        {
          id: "senior-day-10",
          title: "يوم إدارة فريق Prompt Engineering",
          url: "https://www.notion.com/",
          note: "توزيع مهام التصميم والاختبار والتوثيق والمراجعة وتحديد معايير الجودة ومواعيد التسليم.",
        },
        {
          id: "senior-day-11",
          title: "يوم اجتماع Product وEngineering",
          url: "https://linear.app/",
          note: "مناقشة متطلبات المنتج والتكامل مع API والبيانات والواجهات والأمان ومشكلات الإنتاج.",
        },
        {
          id: "senior-day-12",
          title: "يوم عرض نتائج AI System",
          url: "https://www.notion.com/",
          note: "إعداد تقرير للإدارة يوضح جودة النظام والتكلفة والسرعة والمخاطر والنتائج مقارنة بالأهداف.",
        },
      ],

      /* AI ASSISTED WORK */

      aiAssisted: {

        design: {
          title: "AI-Assisted Prompt Design",
          description: "استخدام نماذج AI للمساعدة في تصميم البرومبتات وتحسينها وتحويل المتطلبات إلى تعليمات منظمة.",
          days: [
            {
              id: "ai-design-1",
              title: "تحويل Business Brief إلى Prompt",
              url: "https://chatgpt.com/",
              note: "تحويل وصف المشروع إلى تعليمات تحدد الدور والسياق والمهمة والقيود والمخرجات المطلوبة.",
            },
            {
              id: "ai-design-2",
              title: "تحسين Prompt Structure",
              url: "https://claude.ai/",
              note: "مراجعة البرومبت واكتشاف الغموض والتكرار والتعارض وإعادة تنظيم الأقسام.",
            },
            {
              id: "ai-design-3",
              title: "توليد Few-Shot Examples",
              url: "https://chatgpt.com/",
              note: "إنشاء أمثلة متنوعة تساعد على توضيح النمط المطلوب مع مراجعة صحتها قبل اعتمادها.",
            },
            {
              id: "ai-design-4",
              title: "تصميم Output Schema",
              url: "https://platform.openai.com/docs/guides/structured-outputs",
              note: "تحديد الحقول وأنواع البيانات والقيم المسموحة التي يحتاج إليها التطبيق.",
            },
          ],
        },

        testing: {
          title: "AI-Assisted Prompt Testing",
          description: "استخدام AI لتوليد حالات الاختبار وتحليل النتائج واكتشاف أنماط الفشل.",
          days: [
            {
              id: "ai-testing-1",
              title: "توليد Test Cases",
              url: "https://www.promptfoo.dev/",
              note: "توليد حالات اختبار طبيعية واستثنائية وحدية لاختبار التزام البرومبت بالتعليمات.",
            },
            {
              id: "ai-testing-2",
              title: "تحليل Prompt Failures",
              url: "https://chatgpt.com/",
              note: "تحليل الإجابات الفاشلة وتصنيف أسباب الخطأ إلى غموض أو نقص سياق أو مشكلة نموذج أو مشكلة بيانات.",
            },
            {
              id: "ai-testing-3",
              title: "Prompt A/B Comparison",
              url: "https://platform.openai.com/docs/guides/evals",
              note: "مقارنة إصدارات متعددة وفق Rubric موحد وتسجيل نقاط القوة والضعف.",
            },
            {
              id: "ai-testing-4",
              title: "توليد Adversarial Inputs",
              url: "https://learnprompting.org/",
              note: "إنشاء مدخلات صعبة ومضللة لاختبار قدرة النظام على الالتزام بالحدود والسياسات.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Prompt Production",
          description: "تطوير برومبتات إنتاجية قابلة لإعادة الاستخدام والتكامل مع تطبيقات الأعمال.",
          days: [
            {
              id: "ai-production-1",
              title: "بناء Prompt Templates",
              url: "https://platform.openai.com/docs/",
              note: "إنشاء قوالب تعليمات تحتوي على متغيرات قابلة للتغيير حسب المستخدم والمهمة والبيانات.",
            },
            {
              id: "ai-production-2",
              title: "بناء Structured Extraction",
              url: "https://platform.openai.com/docs/guides/structured-outputs",
              note: "تصميم برومبت يستخرج المعلومات من النصوص ويعيدها في صيغة منظمة يمكن للتطبيق التعامل معها.",
            },
            {
              id: "ai-production-3",
              title: "بناء RAG Instructions",
              url: "https://docs.llamaindex.ai/",
              note: "تطوير تعليمات الإجابة بالاعتماد على المستندات المسترجعة مع قواعد المراجع وعدم التخمين.",
            },
            {
              id: "ai-production-4",
              title: "بناء Tool Calling Instructions",
              url: "https://platform.openai.com/docs/guides/function-calling",
              note: "تحديد متى يستخدم النموذج الأدوات وما البيانات التي يرسلها وكيف يتعامل مع النتائج.",
            },
            {
              id: "ai-production-5",
              title: "بناء Prompt Documentation",
              url: "https://github.com/",
              note: "إنشاء مستند يوضح الهدف والمدخلات والمخرجات والقيود والاختبارات وإصدار البرومبت.",
            },
          ],
        },

        automation: {
          title: "AI-Assisted Prompt Automation",
          description: "ربط البرومبتات بالنماذج والأدوات وقواعد البيانات لإنشاء عمليات آلية قابلة للتكرار.",
          days: [
            {
              id: "ai-automation-1",
              title: "أتمتة Prompt Testing",
              url: "https://n8n.io/",
              note: "تشغيل مجموعة اختبارات تلقائيًا وإرسال المدخلات للنموذج وحفظ النتائج ودرجات التقييم.",
            },
            {
              id: "ai-automation-2",
              title: "أتمتة Prompt Library",
              url: "https://n8n.io/",
              note: "تنظيم البرومبتات وإصداراتها ومزامنة التعديلات مع قاعدة بيانات أو مستودع مركزي.",
            },
            {
              id: "ai-automation-3",
              title: "أتمتة Document Processing",
              url: "https://n8n.io/",
              note: "استقبال الملفات واستخراج النصوص وإرسالها للنموذج ثم التحقق من النتائج وحفظها.",
            },
            {
              id: "ai-automation-4",
              title: "أتمتة Prompt Monitoring",
              url: "https://langfuse.com/",
              note: "جمع بيانات التشغيل والتكلفة والأخطاء وإرسال تنبيهات عند تجاوز الحدود المحددة.",
            },
            {
              id: "ai-automation-5",
              title: "أتمتة Model Comparison",
              url: "https://openrouter.ai/",
              note: "إرسال نفس حالات الاختبار إلى نماذج مختلفة وجمع النتائج في تقرير مقارنة.",
            },
          ],
        },

        appBuilder: {
          title: "AI-Powered Prompt Engineering Tools",
          description: "إنشاء أدوات داخلية تساعد على إدارة البرومبتات واختبارها وتحليلها.",
          days: [
            {
              id: "ai-app-1",
              title: "بناء Prompt Builder",
              url: "https://lovable.dev/",
              note: "إنشاء واجهة تجمع Role وContext وTask وConstraints وOutput Format وتحولها إلى Prompt قابل للتصدير.",
            },
            {
              id: "ai-app-2",
              title: "بناء Prompt Testing Dashboard",
              url: "https://replit.com/",
              note: "بناء تطبيق لتشغيل حالات الاختبار ومقارنة النتائج وتسجيل درجات التقييم.",
            },
            {
              id: "ai-app-3",
              title: "بناء Prompt Library Manager",
              url: "https://bolt.new/",
              note: "إنشاء مكتبة لإدارة البرومبتات والتصنيفات والمتغيرات والإصدارات والملاحظات.",
            },
            {
              id: "ai-app-4",
              title: "بناء Model Comparison Tool",
              url: "https://replit.com/",
              note: "إنشاء أداة ترسل نفس البرومبت إلى عدة نماذج وتقارن المخرجات والتكلفة والسرعة.",
            },
            {
              id: "ai-app-5",
              title: "بناء JSON Validator",
              url: "https://lovable.dev/",
              note: "إنشاء واجهة تستقبل مخرجات النموذج وتتحقق من مطابقتها لـ JSON Schema وتوضح الأخطاء.",
            },
            {
              id: "ai-app-6",
              title: "بناء Prompt Evaluation System",
              url: "https://replit.com/",
              note: "إنشاء نظام يسجل حالات الاختبار والنتائج المرجعية والتقييمات وتقارير الأداء.",
            },
          ],
        },
      },

      /* -------------------------------------------------------
       * AI AGENTS
       * ----------------------------------------------------- */

      aiAgent: {

        singleAgent: {
          title: "Prompt Engineer AI Assistant",
          description: "مساعد AI يدعم مهندس البرومبت في تحليل المتطلبات وتصميم التعليمات واختبارها وتوثيقها، مع بقاء الاعتماد النهائي للمهندس.",
          days: [
            {
              id: "agent-single-1",
              title: "Prompt Requirements Analyst",
              url: "https://platform.openai.com/docs/guides/agents",
              note: "يحلل طلب العميل ويستخرج الهدف والمدخلات والمخرجات والقيود ومعايير النجاح.",
            },
            {
              id: "agent-single-2",
              title: "Prompt Architect",
              url: "https://chatgpt.com/",
              note: "يحول المتطلبات إلى Prompt Structure واضح يحتوي على التعليمات والسياق والأمثلة.",
            },
            {
              id: "agent-single-3",
              title: "Prompt Reviewer",
              url: "https://claude.ai/",
              note: "يراجع البرومبت ويكتشف الغموض والتعارض والتعليمات الناقصة.",
            },
            {
              id: "agent-single-4",
              title: "Test Case Generator",
              url: "https://www.promptfoo.dev/",
              note: "ينشئ حالات اختبار تغطي الاستخدام الطبيعي والحالات الحدية والمدخلات غير المتوقعة.",
            },
            {
              id: "agent-single-5",
              title: "Prompt Evaluation Agent",
              url: "https://platform.openai.com/docs/guides/evals",
              note: "يقارن النتائج بالمعايير المحددة ويجهز تقريرًا عن الدقة والاكتمال والالتزام بالتعليمات.",
            },
            {
              id: "agent-single-6",
              title: "Prompt Security Reviewer",
              url: "https://learnprompting.org/",
              note: "يفحص مخاطر Prompt Injection وتسريب المعلومات وتجاوز الصلاحيات.",
            },
            {
              id: "agent-single-7",
              title: "Prompt Documentation Agent",
              url: "https://github.com/",
              note: "يجهز Documentation للبرومبتات والإصدارات والمدخلات والمخرجات وحالات الاستخدام.",
            },
            {
              id: "agent-single-8",
              title: "Model Selection Assistant",
              url: "https://artificialanalysis.ai/",
              note: "يساعد في مقارنة النماذج بناءً على المتطلبات والجودة والتكلفة والسرعة.",
            },
          ],
        },

        multiAgent: {
          title: "Multi-Agent Prompt Engineering System",
          description: "نظام يتكون من وكلاء متخصصين يتعاونون في تحليل المتطلبات وتصميم البرومبتات واختبارها وتقييمها ومراجعة الأمان، ثم يجمع النتائج في إصدار نهائي يراجعه مهندس البرومبت.",

          agents: {

            requirementsAgent: {
              title: "Requirements Analysis Agent",
              description: "مسؤول عن تحويل طلب العميل إلى مواصفات قابلة للتنفيذ والاختبار.",
              days: [
                {
                  id: "agent-requirements-1",
                  title: "تحليل Business Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحدد المشكلة والمستخدم والهدف التجاري وسيناريو الاستخدام.",
                },
                {
                  id: "agent-requirements-2",
                  title: "استخراج Prompt Requirements",
                  url: "https://chatgpt.com/",
                  note: "يحدد المدخلات والمخرجات والقيود والبيانات المطلوبة ومعايير النجاح.",
                },
                {
                  id: "agent-requirements-3",
                  title: "اكتشاف Missing Requirements",
                  url: "https://chatgpt.com/",
                  note: "يكتشف المعلومات الناقصة والتعارضات التي تحتاج إلى توضيح قبل التصميم.",
                },
              ],
            },

            researchAgent: {
              title: "Prompt Research Agent",
              description: "مسؤول عن البحث في تقنيات البرومبت المناسبة والنماذج والأدوات المتاحة.",
              days: [
                {
                  id: "agent-research-1",
                  title: "اختيار Prompting Techniques",
                  url: "https://www.promptingguide.ai/",
                  note: "يقارن التقنيات مثل Zero-Shot وFew-Shot وPrompt Chaining حسب طبيعة المهمة.",
                },
                {
                  id: "agent-research-2",
                  title: "Model Capability Research",
                  url: "https://artificialanalysis.ai/",
                  note: "يجمع معلومات عن النماذج وقدراتها وحدودها وتكلفتها.",
                },
                {
                  id: "agent-research-3",
                  title: "Tool and API Research",
                  url: "https://platform.openai.com/docs/",
                  note: "يحدد الأدوات وواجهات API المناسبة لتنفيذ متطلبات المشروع.",
                },
              ],
            },

            architectAgent: {
              title: "Prompt Architecture Agent",
              description: "مسؤول عن تصميم بنية البرومبت وتقسيم المهام وتحديد المخرجات.",
              days: [
                {
                  id: "agent-architect-1",
                  title: "تصميم Prompt Structure",
                  url: "https://platform.openai.com/docs/guides/prompt-engineering",
                  note: "ينشئ بنية التعليمات والسياق والمهمة والقيود والأمثلة.",
                },
                {
                  id: "agent-architect-2",
                  title: "تصميم Multi-Step Workflow",
                  url: "https://www.promptingguide.ai/techniques/prompt_chaining",
                  note: "يقسم المهمة إلى مراحل مترابطة ويحدد مدخلات ومخرجات كل مرحلة.",
                },
                {
                  id: "agent-architect-3",
                  title: "تصميم Output Schema",
                  url: "https://json-schema.org/",
                  note: "يحدد بنية المخرجات والحقول وأنواع البيانات وقواعد التحقق.",
                },
              ],
            },

            testingAgent: {
              title: "Prompt Testing Agent",
              description: "مسؤول عن إعداد الاختبارات وتشغيلها وتسجيل نتائج البرومبت.",
              days: [
                {
                  id: "agent-testing-1",
                  title: "Test Dataset Generation",
                  url: "https://www.promptfoo.dev/",
                  note: "ينشئ مجموعة متنوعة من المدخلات لاختبار البرومبت.",
                },
                {
                  id: "agent-testing-2",
                  title: "Edge Case Testing",
                  url: "https://www.promptfoo.dev/",
                  note: "يختبر المدخلات الناقصة والمتعارضة وغير المتوقعة.",
                },
                {
                  id: "agent-testing-3",
                  title: "Regression Testing",
                  url: "https://platform.openai.com/docs/guides/evals",
                  note: "يقارن الإصدار الحالي بالإصدارات السابقة لمنع تراجع الأداء.",
                },
              ],
            },

            evaluationAgent: {
              title: "Prompt Evaluation Agent",
              description: "مسؤول عن تقييم النتائج وفق معايير الجودة المعتمدة.",
              days: [
                {
                  id: "agent-evaluation-1",
                  title: "Accuracy Evaluation",
                  url: "https://platform.openai.com/docs/guides/evals",
                  note: "يقيس صحة الإجابات مقارنة بالنتائج المرجعية.",
                },
                {
                  id: "agent-evaluation-2",
                  title: "Instruction Following Evaluation",
                  url: "https://www.promptfoo.dev/",
                  note: "يتحقق من الالتزام بالتعليمات والقيود والتنسيق المطلوب.",
                },
                {
                  id: "agent-evaluation-3",
                  title: "Cost and Latency Evaluation",
                  url: "https://langfuse.com/",
                  note: "يقارن تكلفة التنفيذ وزمن الاستجابة بين الإصدارات والنماذج.",
                },
              ],
            },

            securityAgent: {
              title: "Prompt Security Agent",
              description: "مسؤول عن اختبار الأمان ومراجعة المخاطر المتعلقة بالمدخلات والأدوات والمخرجات.",
              days: [
                {
                  id: "agent-security-1",
                  title: "Prompt Injection Testing",
                  url: "https://learnprompting.org/",
                  note: "يختبر قدرة النظام على مقاومة التعليمات المضللة داخل المدخلات الخارجية.",
                },
                {
                  id: "agent-security-2",
                  title: "Data Leakage Testing",
                  url: "https://platform.openai.com/docs/guides/your-data",
                  note: "يفحص احتمالية تسريب البيانات الحساسة أو المعلومات غير المصرح بها.",
                },
                {
                  id: "agent-security-3",
                  title: "Tool Permission Review",
                  url: "https://platform.openai.com/docs/guides/function-calling",
                  note: "يراجع صلاحيات الأدوات وشروط تنفيذ الإجراءات الحساسة.",
                },
              ],
            },

            optimizationAgent: {
              title: "Prompt Optimization Agent",
              description: "مسؤول عن تحسين البرومبت بناءً على نتائج التقييم والقيود التشغيلية.",
              days: [
                {
                  id: "agent-optimization-1",
                  title: "Prompt Refinement",
                  url: "https://chatgpt.com/",
                  note: "يقترح تعديلات تقلل الغموض وتحسن الالتزام بالتعليمات.",
                },
                {
                  id: "agent-optimization-2",
                  title: "Token Optimization",
                  url: "https://platform.openai.com/tokenizer",
                  note: "يقلل طول السياق والتعليمات غير الضرورية دون فقد المعلومات المهمة.",
                },
                {
                  id: "agent-optimization-3",
                  title: "Model Optimization",
                  url: "https://openrouter.ai/",
                  note: "يقارن النماذج ويقترح بدائل تحقق التوازن المطلوب بين الجودة والتكلفة والسرعة.",
                },
              ],
            },

            supervisorAgent: {
              title: "Prompt Engineering Supervisor Agent",
              description: "يجمع نتائج الوكلاء ويراجع الاتساق ويحدد المهام التي تحتاج إلى إعادة تنفيذ، دون اعتماد البرومبت أو نشره دون موافقة بشرية.",
              days: [
                {
                  id: "agent-supervisor-1",
                  title: "Agent Task Coordination",
                  url: "https://www.langchain.com/",
                  note: "ينظم تسلسل عمل الوكلاء ويحدد المهام والاعتماديات بين المراحل.",
                },
                {
                  id: "agent-supervisor-2",
                  title: "Prompt Quality Review",
                  url: "https://platform.openai.com/docs/guides/evals",
                  note: "يجمع نتائج التصميم والاختبار والتقييم والأمان ويحدد مدى استيفاء معايير النجاح.",
                },
                {
                  id: "agent-supervisor-3",
                  title: "Final Prompt Report",
                  url: "https://www.notion.com/",
                  note: "يجهز تقريرًا نهائيًا يتضمن البرومبت المعتمد المقترح ونتائج الاختبارات والقيود والمخاطر والتوصيات.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات المهنية
     * ----------------------------------------------------- */

    skills: [

      /* PROMPT DESIGN */

      "Prompt Engineering",
      "Prompt Architecture",
      "Prompt Writing",
      "Prompt Optimization",
      "Prompt Templates",
      "Role Prompting",
      "Zero-Shot Prompting",
      "Few-Shot Prompting",
      "Instruction Design",
      "Context Engineering",
      "Task Decomposition",
      "Prompt Chaining",

      /* LLM KNOWLEDGE */

      "Large Language Models",
      "LLM Fundamentals",
      "Tokenization",
      "Context Window Management",
      "Model Selection",
      "LLM Limitations",
      "Multimodal AI",
      "Reasoning-Oriented Task Design",
      "Model Comparison",

      /* STRUCTURED OUTPUTS */

      "Structured Outputs",
      "JSON Schema",
      "Information Extraction",
      "Text Classification",
      "Output Validation",
      "Function Calling",
      "Tool Calling",
      "API Integration",

      /* RAG AND CONTEXT */

      "Retrieval-Augmented Generation",
      "RAG Prompt Design",
      "Knowledge Grounding",
      "Context Management",
      "Source Attribution",
      "Document Analysis",
      "Semantic Search",

      /* EVALUATION */

      "Prompt Evaluation",
      "Test Dataset Design",
      "Evaluation Rubrics",
      "A/B Testing",
      "Regression Testing",
      "LLM Evaluation Metrics",
      "Prompt Versioning",
      "Quality Assurance",

      /* SECURITY */

      "Prompt Injection Prevention",
      "Jailbreak Testing",
      "AI Safety",
      "Guardrails",
      "Untrusted Input Handling",
      "Data Privacy",
      "Output Validation",
      "Hallucination Management",

      /* PRODUCTION */

      "Production Prompt Engineering",
      "LLM Observability",
      "Cost Optimization",
      "Latency Optimization",
      "AI Workflow Design",
      "AI Agent Instructions",
      "Multi-Agent Architecture",
      "Prompt Documentation",

      /* TOOLS */

      "ChatGPT",
      "Claude",
      "Gemini",
      "OpenAI Playground",
      "Google AI Studio",
      "OpenRouter",
      "LangChain",
      "LlamaIndex",
      "DSPy",
      "Promptfoo",
      "LangSmith",
      "Langfuse",
      "Ragas",
      "Python",
      "Git",
      "Postman",
      "n8n",

      /* PROFESSIONAL SKILLS */

      "Analytical Thinking",
      "Problem Solving",
      "Requirements Analysis",
      "Technical Documentation",
      "Experiment Design",
      "Critical Thinking",
      "Business Understanding",
      "Product Thinking",
      "Cross-Functional Collaboration",
      "Technical Communication",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * ======================================================= */

  const ui = {

    ar: {
      library: "مكتبة الأدوار",
      close: "إغلاق الملف",

      crumb: "التكنولوجيا والهندسة / الذكاء الاصطناعي / هندسة البرومبت",

      level: "الدور الوظيفي",

      title: "Prompt Engineer",

      arabicTitle: "مهندس هندسة الأوامر والتعليمات للذكاء الاصطناعي",

      intro:
        "ملف مهني متكامل لتعلم Prompt Engineering من الأساسيات إلى تصميم الأنظمة الإنتاجية، يشمل هندسة التعليمات والسياق وتقييم النماذج وRAG والأمان والأتمتة وبناء AI Agents.",

      overview: "نظرة عامة",
      visual: "المصادر المرئية",
      knowledge: "المعرفة",
      tools: "الأدوات",
      practice: "التطبيق العملي",
      dayTab: "يوم في حياته",

      roleSummary: "ماذا يفعل؟",

      roleSummaryText:
        "يحلل احتياجات المستخدمين والأعمال ويصمم التعليمات والسياق وطرق التفاعل مع نماذج الذكاء الاصطناعي، ويختبر المخرجات ويحسنها ويقيس جودتها، لضمان أن تنتج النماذج نتائج دقيقة ومتسقة وقابلة للاستخدام داخل المنتجات والأنظمة.",

      focus: "محاور الدور",

      focusItems: [
        "تحليل متطلبات المستخدم وتحويلها إلى تعليمات واضحة",
        "تصميم Prompt Architecture",
        "هندسة السياق والتعليمات والأمثلة",
        "اختبار Zero-Shot وFew-Shot وتقنيات Prompting",
        "تصميم Structured Outputs وJSON Schemas",
        "بناء Prompt Workflows متعددة المراحل",
        "تصميم تعليمات RAG وربط الإجابات بالمصادر",
        "اختبار جودة المخرجات وتقييم النماذج",
        "الحماية من Prompt Injection ومخاطر الاستخدام",
        "تحسين التكلفة والسرعة وجودة الاستجابة",
        "تصميم تعليمات AI Agents وTool Calling",
        "إدارة البرومبتات في بيئات الإنتاج",
      ],

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "يتضمن الملف مصادر التعلم والمعرفة والأدوات والتطبيقات العملية والمشكلات والحلول وأمثلة يوم العمل، بالإضافة إلى تطبيقات AI-Assisted وAI Agents، حتى يمكن الانتقال من كتابة البرومبتات إلى بناء أنظمة AI قابلة للاختبار والتشغيل.",

      sourceTitle: "المصادر المرئية والمراجع",
      sourceHelp:
        "قنوات ومجتمعات ومراجع متخصصة في LLMs وPrompt Engineering وAI Agents وتطبيقات الذكاء الاصطناعي.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",
      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      knowledgeTitle: "المعرفة والمفاهيم والاستراتيجيات",

      knowledgeHelp:
        "المفاهيم والتقنيات التي يحتاج إليها Prompt Engineer لتصميم واختبار وتحسين تطبيقات الذكاء الاصطناعي.",

      toolsTitle: "الأدوات والمنصات",

      toolsHelp:
        "الأدوات المستخدمة في تصميم البرومبتات وتجربة النماذج والاختبارات والتقييم والمراقبة والأتمتة.",

      practiceTitle: "التطبيق العملي والمشروعات",

      practiceHelp:
        "مشروعات عملية تبدأ من تصميم برومبت بسيط وتنتهي ببناء أنظمة متكاملة للاختبار والتقييم والأمان والأتمتة.",

      troubleshootingTitle: "المشكلات والحلول",

      troubleshootingHelp:
        "المشكلات الشائعة في تصميم البرومبتات وتشغيل تطبيقات LLM، مع أساليب التشخيص والتحسين.",

      dayTitle: "يوم في حياة Prompt Engineer",

      dayIntro:
        "استكشف المهام اليومية والمسؤوليات العملية من تنفيذ البرومبتات واختبارها إلى تصميم الأنظمة وقيادة جودة تطبيقات الذكاء الاصطناعي.",

      junior: "Junior Prompt Engineer",
      senior: "Senior Prompt Engineer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",
      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      profileNote:
        "تُدار المصادر والمعرفة والأدوات والتطبيقات والمشكلات وأمثلة يوم العمل والمهارات من البيانات الثابتة داخل ملف JavaScript.",

      tabList: "أقسام ملف الدور",

      savingNote:
        "هذه البيانات ثابتة داخل ملف JavaScript وليست محفوظة في المتصفح.",
    },

    en: {
      library: "Role library",
      close: "Close profile",

      crumb: "Technology & Engineering / AI & Data / Prompt Engineering",

      level: "ROLE PROFILE",

      title: "Prompt Engineer",

      arabicTitle: "Prompt Engineering Specialist",

      intro:
        "A comprehensive professional learning library covering prompt design, context engineering, LLM evaluation, structured outputs, RAG, security, automation, and AI agent development.",

      overview: "Overview",
      visual: "Visual sources",
      knowledge: "Knowledge",
      tools: "Tools",
      practice: "Practice",
      dayTab: "A day in the role",

      roleSummary: "What does this role do?",

      roleSummaryText:
        "Analyzes user and business requirements and designs instructions, context, and interaction patterns for AI models. Tests and optimizes outputs, evaluates model performance, and develops reliable prompt systems that produce accurate, consistent, and usable results inside products and workflows.",

      focus: "Areas of focus",

      focusItems: [
        "Translating business requirements into clear instructions",
        "Prompt architecture design",
        "Context and instruction engineering",
        "Zero-shot and few-shot prompting",
        "Structured outputs and JSON schemas",
        "Multi-step prompt workflows",
        "RAG prompt design and knowledge grounding",
        "Prompt evaluation and model testing",
        "Prompt injection and security testing",
        "Cost and latency optimization",
        "AI agent instructions and tool calling",
        "Production prompt management",
      ],

      organize: "A structured professional library",

      organizeText:
        "The profile includes learning resources, core knowledge, tools, practical projects, troubleshooting, daily responsibilities, AI-assisted workflows, and AI agent architectures. It supports progression from basic prompt writing to building reliable production AI systems.",

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Educational channels, communities, and references covering LLMs, prompt engineering, AI agents, and AI applications.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",
      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      knowledgeTitle: "Knowledge, concepts & strategies",

      knowledgeHelp:
        "The concepts and techniques required to design, test, and optimize AI model interactions.",

      toolsTitle: "Tools & platforms",

      toolsHelp:
        "Tools used for prompt design, model experimentation, evaluation, monitoring, and automation.",

      practiceTitle: "Practical projects & exercises",

      practiceHelp:
        "Hands-on projects covering prompt design, structured outputs, evaluation, security, automation, and production AI systems.",

      troubleshootingTitle: "Troubleshooting",

      troubleshootingHelp:
        "Common challenges in prompt design and LLM applications, with practical diagnostic and optimization approaches.",

      dayTitle: "A day in the life of a Prompt Engineer",

      dayIntro:
        "Explore daily responsibilities, from prompt development and testing to AI system architecture and production quality management.",

      junior: "Junior Prompt Engineer",
      senior: "Senior Prompt Engineer",

      noDaysJunior: "No examples are listed for this level yet.",
      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      profileNote:
        "Learning resources, knowledge, tools, projects, troubleshooting examples, daily responsibilities, and skills are managed through static JavaScript data.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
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
      "[Prompt Engineer] RoleProfiles engine is not loaded. " +
      "Make sure role-profile.js loads before this file."
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "03-prompt-engineer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Prompt Engineer] Failed to register profile.");
    return;
  }

  console.info("[Prompt Engineer] Profile registered successfully.");

})();
