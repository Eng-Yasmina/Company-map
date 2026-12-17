(() => {
  "use strict";

  /* =========================================================
   * 1. Ai Engineer DATA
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
          title: "Google DeepMind",
          url: "https://www.youtube.com/@GoogleDeepMind",
          note: "أبحاث وشروحات الذكاء الاصطناعي والتعلم العميق والنماذج المتقدمة.",
        },
        {
          id: "source-yt-2",
          title: "OpenAI",
          url: "https://www.youtube.com/@OpenAI",
          note: "محتوى حول النماذج اللغوية الكبيرة وGenerative AI وتطبيقات الذكاء الاصطناعي.",
        },
        {
          id: "source-yt-3",
          title: "Andrej Karpathy",
          url: "https://www.youtube.com/@AndrejKarpathy",
          note: "شروحات متقدمة في Neural Networks وDeep Learning وبناء نماذج الذكاء الاصطناعي.",
        },
        {
          id: "source-yt-4",
          title: "Hugging Face",
          url: "https://www.youtube.com/@HuggingFace",
          note: "تعلم Transformers وLLMs وFine-tuning والنماذج مفتوحة المصدر.",
        },
        {
          id: "source-yt-5",
          title: "DeepLearning.AI",
          url: "https://www.youtube.com/@Deeplearningai",
          note: "دورات وشروحات عملية في Machine Learning وDeep Learning وGenerative AI.",
        },
        {
          id: "source-yt-6",
          title: "Stanford Online",
          url: "https://www.youtube.com/@stanfordonline",
          note: "محاضرات أكاديمية في الذكاء الاصطناعي والتعلم الآلي وعلوم الحاسب.",
        },
        {
          id: "source-yt-7",
          title: "Microsoft Developer",
          url: "https://www.youtube.com/@MicrosoftDeveloper",
          note: "تطبيقات AI Engineering وAzure AI وCopilot وتطوير حلول الذكاء الاصطناعي.",
        },
        {
          id: "source-yt-8",
          title: "IBM Technology",
          url: "https://www.youtube.com/@IBMTechnology",
          note: "شرح مفاهيم الذكاء الاصطناعي وLLMs وMLOps والبنية التقنية للأنظمة الذكية.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Hugging Face",
          url: "https://www.facebook.com/huggingface.co/",
          note: "متابعة النماذج المفتوحة المصدر وأخبار مجتمع الذكاء الاصطناعي.",
        },
        {
          id: "source-fb-2",
          title: "DeepLearning.AI",
          url: "https://www.facebook.com/DeepLearningAI/",
          note: "محتوى تعليمي وأخبار Machine Learning وGenerative AI.",
        },
        {
          id: "source-fb-3",
          title: "NVIDIA",
          url: "https://www.facebook.com/NVIDIA/",
          note: "متابعة تقنيات GPU وAI Computing وتطوير نماذج الذكاء الاصطناعي.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "OpenAI",
          url: "https://www.instagram.com/openai/",
          note: "متابعة تطورات النماذج والتطبيقات والمنتجات المعتمدة على AI.",
        },
        {
          id: "source-ig-2",
          title: "Hugging Face",
          url: "https://www.instagram.com/huggingface/",
          note: "محتوى عن النماذج المفتوحة المصدر وأدوات الذكاء الاصطناعي.",
        },
        {
          id: "source-ig-3",
          title: "NVIDIA",
          url: "https://www.instagram.com/nvidia/",
          note: "أخبار الحوسبة المتقدمة وتقنيات الذكاء الاصطناعي.",
        },
      ],

      tiktok: [],

      communities: [
        {
          id: "source-community-1",
          title: "Hugging Face Community",
          url: "https://discuss.huggingface.co/",
          note: "مجتمع متخصص في Transformers وDatasets وFine-tuning والنماذج المفتوحة.",
        },
        {
          id: "source-community-2",
          title: "Kaggle",
          url: "https://www.kaggle.com/",
          note: "مجتمع للمسابقات والمشروعات العملية وتحليل البيانات وبناء نماذج Machine Learning.",
        },
        {
          id: "source-community-3",
          title: "Reddit Machine Learning",
          url: "https://www.reddit.com/r/MachineLearning/",
          note: "مناقشات وأبحاث وأخبار وتقنيات التعلم الآلي.",
        },
        {
          id: "source-community-4",
          title: "Reddit Local LLaMA",
          url: "https://www.reddit.com/r/LocalLLaMA/",
          note: "مجتمع يهتم بتشغيل النماذج اللغوية محليًا وتحسينها واستخدامها.",
        },
        {
          id: "source-community-5",
          title: "Reddit Artificial Intelligence",
          url: "https://www.reddit.com/r/artificial/",
          note: "مناقشات حول تطبيقات الذكاء الاصطناعي وأحدث التطورات.",
        },
        {
          id: "source-community-6",
          title: "MLOps Community",
          url: "https://mlops.community/",
          note: "مجتمع متخصص في نشر نماذج Machine Learning ومراقبتها وإدارتها في بيئات الإنتاج.",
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
        title: "Artificial Intelligence Fundamentals",
        url: "https://www.ibm.com/think/topics/artificial-intelligence",
        note: "فهم أساسيات الذكاء الاصطناعي وأنواعه وتطبيقاته والفرق بين AI وMachine Learning وDeep Learning.",
      },
      {
        id: "knowledge-2",
        title: "Python for AI Engineering",
        url: "https://docs.python.org/3/tutorial/",
        note: "إتقان Python والبرمجة الكائنية وهياكل البيانات والتعامل مع المكتبات والملفات وAPIs.",
      },
      {
        id: "knowledge-3",
        title: "Mathematics for Machine Learning",
        url: "https://mml-book.github.io/",
        note: "الجبر الخطي والتفاضل والتكامل والاحتمالات والإحصاء كأساس لفهم خوارزميات الذكاء الاصطناعي.",
      },
      {
        id: "knowledge-4",
        title: "Machine Learning Fundamentals",
        url: "https://scikit-learn.org/stable/user_guide.html",
        note: "فهم Supervised Learning وUnsupervised Learning وReinforcement Learning وخوارزميات التدريب والتقييم.",
      },
      {
        id: "knowledge-5",
        title: "Deep Learning",
        url: "https://www.deeplearningbook.org/",
        note: "دراسة الشبكات العصبية وBackpropagation وOptimization وDeep Neural Networks.",
      },
      {
        id: "knowledge-6",
        title: "Neural Networks",
        url: "https://www.tensorflow.org/guide/keras",
        note: "فهم بنية الشبكات العصبية وطبقاتها وآليات التدريب وتحسين الأداء.",
      },
      {
        id: "knowledge-7",
        title: "PyTorch Fundamentals",
        url: "https://pytorch.org/tutorials/",
        note: "بناء وتدريب النماذج باستخدام Tensors وAutograd وNeural Networks وTraining Loops.",
      },
      {
        id: "knowledge-8",
        title: "TensorFlow & Keras",
        url: "https://www.tensorflow.org/guide",
        note: "استخدام TensorFlow وKeras لبناء نماذج التعلم العميق وتدريبها ونشرها.",
      },
      {
        id: "knowledge-9",
        title: "Natural Language Processing",
        url: "https://www.nltk.org/",
        note: "معالجة النصوص واللغة الطبيعية وتحليل الكلمات والجمل والتصنيف واستخراج المعلومات.",
      },
      {
        id: "knowledge-10",
        title: "Computer Vision",
        url: "https://opencv.org/",
        note: "تحليل الصور والفيديو والتعرف على العناصر والتصنيف واكتشاف الأجسام.",
      },
      {
        id: "knowledge-11",
        title: "Transformers Architecture",
        url: "https://arxiv.org/abs/1706.03762",
        note: "فهم Self-Attention وMulti-Head Attention وEncoder وDecoder والبنية الأساسية للنماذج الحديثة.",
      },
      {
        id: "knowledge-12",
        title: "Large Language Models (LLMs)",
        url: "https://huggingface.co/learn/llm-course/chapter1/1",
        note: "فهم بنية LLMs وآلية التدريب والتوليد وTokenization وContext Windows.",
      },
      {
        id: "knowledge-13",
        title: "Generative AI",
        url: "https://www.deeplearning.ai/",
        note: "فهم النماذج التوليدية وتطبيقاتها في إنتاج النصوص والصور والصوت والمحتوى.",
      },
      {
        id: "knowledge-14",
        title: "Prompt Engineering",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "تصميم التعليمات وتحسين مخرجات النماذج وتحديد السياق والقيود وصيغ الاستجابة.",
      },
      {
        id: "knowledge-15",
        title: "Retrieval-Augmented Generation (RAG)",
        url: "https://python.langchain.com/docs/concepts/rag/",
        note: "ربط النماذج اللغوية بمصادر بيانات خارجية لاسترجاع المعلومات وتحسين دقة الإجابات.",
      },
      {
        id: "knowledge-16",
        title: "Vector Databases & Embeddings",
        url: "https://www.pinecone.io/learn/vector-database/",
        note: "فهم Embeddings وVector Search وSimilarity Search وتخزين واسترجاع البيانات المتجهية.",
      },
      {
        id: "knowledge-17",
        title: "Fine-Tuning LLMs",
        url: "https://huggingface.co/docs/transformers/training",
        note: "تخصيص النماذج باستخدام بيانات التدريب وSupervised Fine-Tuning وتقنيات تحسين كفاءة التدريب.",
      },
      {
        id: "knowledge-18",
        title: "Model Quantization",
        url: "https://huggingface.co/docs/transformers/quantization/overview",
        note: "تقليل حجم النماذج واستهلاك الذاكرة وتحسين سرعة الاستدلال باستخدام تقنيات Quantization.",
      },
      {
        id: "knowledge-19",
        title: "AI Model Evaluation",
        url: "https://huggingface.co/docs/evaluate/index",
        note: "تقييم جودة النماذج باستخدام Metrics وBenchmarks وتحليل الدقة والانحياز والأداء.",
      },
      {
        id: "knowledge-20",
        title: "MLOps Fundamentals",
        url: "https://ml-ops.org/",
        note: "إدارة دورة حياة نماذج Machine Learning من التدريب والاختبار إلى النشر والمراقبة والتحديث.",
      },
      {
        id: "knowledge-21",
        title: "Model Deployment & Inference",
        url: "https://fastapi.tiangolo.com/",
        note: "تحويل النماذج إلى خدمات قابلة للاستخدام من خلال APIs وإدارة عمليات Inference.",
      },
      {
        id: "knowledge-22",
        title: "Docker for AI Applications",
        url: "https://docs.docker.com/",
        note: "إنشاء Containers لتشغيل تطبيقات AI وتوحيد بيئات التطوير والاختبار والإنتاج.",
      },
      {
        id: "knowledge-23",
        title: "Cloud AI Infrastructure",
        url: "https://cloud.google.com/vertex-ai/docs",
        note: "فهم البنية السحابية لتدريب النماذج وتشغيلها وإدارة موارد GPU وStorage.",
      },
      {
        id: "knowledge-24",
        title: "AI Agents",
        url: "https://platform.openai.com/docs/guides/agents",
        note: "فهم الأنظمة الوكيلة التي تستخدم النماذج والأدوات والذاكرة لتنفيذ مهام متعددة الخطوات.",
      },
      {
        id: "knowledge-25",
        title: "AI Security & Responsible AI",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
        note: "فهم مخاطر الذكاء الاصطناعي والخصوصية والأمان والتحيز والشفافية وResponsible AI.",
      },
      {
        id: "knowledge-26",
        title: "AI Data Engineering",
        url: "https://pandas.pydata.org/docs/",
        note: "جمع البيانات وتنظيفها وتحويلها والتحقق من جودتها وتجهيزها لتدريب النماذج.",
      },
      {
        id: "knowledge-27",
        title: "SQL & Database Fundamentals",
        url: "https://www.postgresql.org/docs/",
        note: "التعامل مع قواعد البيانات والاستعلامات وإدارة البيانات المطلوبة لتطبيقات الذكاء الاصطناعي.",
      },
      {
        id: "knowledge-28",
        title: "API Integration for AI",
        url: "https://fastapi.tiangolo.com/tutorial/",
        note: "تصميم REST APIs وربط النماذج والتطبيقات والخدمات الخارجية.",
      },
      {
        id: "knowledge-29",
        title: "AI Observability & Monitoring",
        url: "https://docs.evidentlyai.com/",
        note: "مراقبة أداء النماذج وجودة التنبؤات وData Drift وModel Drift ومعدلات الأخطاء.",
      },
      {
        id: "knowledge-30",
        title: "AI Engineering System Design",
        url: "https://martinfowler.com/articles/microservices.html",
        note: "تصميم أنظمة الذكاء الاصطناعي القابلة للتوسع والاعتمادية والتكامل مع التطبيقات والأنظمة الأخرى.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    tools: {
      beforeSoftware: [
        {
          id: "before-1",
          title: "Mathematical Modeling and Statistical Analysis",
          year: "قبل انتشار الحوسبة",
          url: "",
          note: "كان الباحثون والمهندسون يعتمدون على المعادلات الرياضية والإحصاء والاحتمالات لحل المشكلات وبناء النماذج النظرية، قبل تنفيذها باستخدام الحاسوب.",
        },
        {
          id: "before-2",
          title: "Manual Data Collection and Annotation",
          year: "قبل انتشار الحوسبة",
          url: "",
          note: "جمع البيانات وتصنيفها ومراجعتها يدويًا باستخدام الاستبيانات والسجلات والجداول الورقية، وهي عمليات ما زالت مهمة لفهم جودة البيانات المستخدمة في تدريب النماذج.",
        },
        {
          id: "before-3",
          title: "Research Papers and Scientific Journals",
          year: "القرن العشرين",
          url: "",
          note: "الاعتماد على الأبحاث العلمية والمراجع الأكاديمية لفهم الخوارزميات والنظريات الرياضية وطرق تدريب النماذج وتقييمها.",
        },
        {
          id: "before-4",
          title: "Manual Experiment Logs",
          year: "قبل انتشار أدوات MLOps",
          url: "",
          note: "تسجيل إعدادات التجارب ونتائجها وملاحظات التدريب يدويًا لمقارنة أداء النماذج ومعرفة تأثير تغيير البيانات أو الخوارزميات.",
        },
      ],

      beforeAI: [
        {
          id: "tool-1",
          title: "Python",
          year: 1991,
          url: "https://www.python.org/",
          note: "لغة البرمجة الأساسية في AI Engineering، تُستخدم لمعالجة البيانات وبناء التطبيقات وكتابة الخوارزميات والتعامل مع مكتبات Machine Learning وDeep Learning.",
        },
        {
          id: "tool-2",
          title: "PostgreSQL",
          year: 1996,
          url: "https://www.postgresql.org/",
          note: "قاعدة بيانات علائقية لتخزين بيانات التطبيقات والمستخدمين والنتائج. ويمكن استخدامها مع إضافات مثل pgvector لتخزين واسترجاع Embeddings.",
        },
        {
          id: "tool-3",
          title: "OpenCV",
          year: 2000,
          url: "https://opencv.org/",
          note: "مكتبة Computer Vision لمعالجة الصور والفيديو، واكتشاف الأجسام واستخراج الخصائص وتجهيز الصور قبل تمريرها إلى نماذج الرؤية الحاسوبية.",
        },
        {
          id: "tool-4",
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات الكود وتتبع التعديلات والعمل على Branches ومراجعة التغييرات أثناء تطوير مشروعات AI.",
        },
        {
          id: "tool-5",
          title: "NumPy",
          year: 2006,
          url: "https://numpy.org/",
          note: "تنفيذ العمليات الرياضية والحسابات العددية والتعامل مع المصفوفات متعددة الأبعاد، وهي أساس لكثير من عمليات معالجة البيانات والحسابات العلمية.",
        },
        {
          id: "tool-6",
          title: "Pandas",
          year: 2008,
          url: "https://pandas.pydata.org/",
          note: "تنظيف البيانات وتحليلها وتحويلها باستخدام DataFrames، ومعالجة القيم الناقصة والتكرارات وتجهيز البيانات قبل التدريب والتقييم.",
        },
        {
          id: "tool-7",
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة مستودعات الكود وإدارة Pull Requests ومراجعة التغييرات والتعاون مع فرق AI وSoftware Engineering.",
        },
        {
          id: "tool-8",
          title: "Redis",
          year: 2009,
          url: "https://redis.io/",
          note: "تخزين البيانات المؤقتة وإدارة Cache وQueues وبيانات الجلسات، لتقليل زمن الاستجابة وتحسين أداء خدمات وتطبيقات AI.",
        },
        {
          id: "tool-9",
          title: "Docker",
          year: 2013,
          url: "https://www.docker.com/",
          note: "تغليف تطبيقات AI واعتمادياتها داخل Containers لضمان تشغيلها في بيئات التطوير والاختبار والإنتاج بنفس الإعدادات.",
        },
        {
          id: "tool-10",
          title: "Jupyter Notebook",
          year: 2014,
          url: "https://jupyter.org/",
          note: "كتابة وتنفيذ Python بشكل تفاعلي، وتجربة الأكواد وتحليل البيانات ورسم النتائج وتوثيق خطوات التجارب داخل Notebooks.",
        },
        {
          id: "tool-11",
          title: "Kubernetes",
          year: 2014,
          url: "https://kubernetes.io/",
          note: "إدارة وتشغيل وتوسيع الخدمات داخل Containers، ومفيد عند نشر نماذج AI وخدمات Inference على نطاق كبير.",
        },
        {
          id: "tool-12",
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "محرر أكواد لتطوير تطبيقات Python وAI، مع دعم Debugging وGit والإضافات وإدارة ملفات المشروعات.",
        },
        {
          id: "tool-13",
          title: "FastAPI",
          year: 2018,
          url: "https://fastapi.tiangolo.com/",
          note: "بناء REST APIs باستخدام Python لتحويل النماذج إلى خدمات يمكن للتطبيقات الأخرى استدعاؤها، مع دعم التحقق من البيانات والتوثيق التلقائي للواجهات.",
        },
      ],

      ai: [
        {
          id: "ai-1",
          title: "Scikit-learn",
          year: 2007,
          url: "https://scikit-learn.org/",
          note: "مكتبة Machine Learning لتطبيق خوارزميات التصنيف والتنبؤ والتجميع، وتجهيز البيانات وتقسيمها وتقييم أداء النماذج التقليدية.",
        },
        {
          id: "ai-2",
          title: "TensorFlow",
          year: 2015,
          url: "https://www.tensorflow.org/",
          note: "إطار عمل لبناء وتدريب ونشر نماذج Machine Learning وDeep Learning، مع أدوات لدعم التدريب على GPU وتطبيقات الإنتاج.",
        },
        {
          id: "ai-3",
          title: "Keras",
          year: 2015,
          url: "https://keras.io/",
          note: "واجهة عالية المستوى لبناء وتدريب الشبكات العصبية، وتدعم حاليًا العمل مع TensorFlow وPyTorch وJAX من خلال Keras 3.",
        },
        {
          id: "ai-4",
          title: "Weights & Biases",
          year: 2017,
          url: "https://wandb.ai/",
          note: "تتبع تجارب Machine Learning وتسجيل Hyperparameters وMetrics ومقارنة نتائج التدريب ومشاركة التجارب مع الفريق.",
        },
        {
          id: "ai-5",
          title: "Google Colab",
          year: 2017,
          url: "https://colab.research.google.com/",
          note: "بيئة Jupyter Notebook سحابية لتطوير وتجربة نماذج AI باستخدام Python، مع إمكانية الاستفادة من موارد GPU وTPU حسب الخطة المتاحة.",
        },
        {
          id: "ai-6",
          title: "Amazon SageMaker",
          year: 2017,
          url: "https://aws.amazon.com/sagemaker/",
          note: "منصة AWS لبناء وتدريب ونشر وإدارة نماذج Machine Learning، وتشغيل Workflows الخاصة بتطوير النماذج على البنية السحابية.",
        },
        {
          id: "ai-7",
          title: "FAISS",
          year: 2017,
          url: "https://github.com/facebookresearch/faiss",
          note: "مكتبة للبحث السريع عن المتجهات المتشابهة، تُستخدم في بناء أنظمة Semantic Search وعمليات استرجاع المعلومات المعتمدة على Embeddings.",
        },
        {
          id: "ai-8",
          title: "DVC",
          year: 2017,
          url: "https://dvc.org/",
          note: "إدارة إصدارات Datasets وModel Artifacts وتتبع تغييرات البيانات والتجارب، بما يساعد على إعادة تنفيذ نتائج التدريب ومراجعتها.",
        },
        {
          id: "ai-9",
          title: "Hugging Face",
          year: 2018,
          url: "https://huggingface.co/",
          note: "منصة ومجتمع لنشر واستخدام نماذج Machine Learning وDatasets، مع مكتبات مثل Transformers وDatasets وPEFT لتطوير النماذج وتجربتها وFine-tuning.",
        },
        {
          id: "ai-10",
          title: "MLflow",
          year: 2018,
          url: "https://mlflow.org/",
          note: "إدارة دورة حياة نماذج Machine Learning، من تتبع التجارب وتسجيل النماذج إلى تقييمها وإدارة إصداراتها ونشرها.",
        },
        {
          id: "ai-11",
          title: "PyTorch",
          year: 2016,
          url: "https://pytorch.org/",
          note: "إطار عمل أساسي لبناء وتدريب الشبكات العصبية، وتنفيذ Deep Learning وFine-tuning للنماذج، مع دعم العمليات الحسابية على GPU.",
        },
        {
          id: "ai-12",
          title: "Pinecone",
          year: 2019,
          url: "https://www.pinecone.io/",
          note: "خدمة Vector Database لإدارة Embeddings والبحث الدلالي واسترجاع المعلومات، وتُستخدم في تطبيقات RAG.",
        },
        {
          id: "ai-13",
          title: "Evidently AI",
          year: 2020,
          url: "https://www.evidentlyai.com/",
          note: "تقييم ومراقبة جودة البيانات والنماذج، واكتشاف Data Drift وModel Drift ومتابعة مؤشرات الأداء بعد تشغيل النماذج.",
        },
        {
          id: "ai-14",
          title: "OpenAI API",
          year: 2020,
          url: "https://platform.openai.com/",
          note: "دمج نماذج OpenAI في التطبيقات من خلال APIs، لبناء حلول توليد النصوص وتحليل المحتوى والصور والصوت واستخدام الأدوات والوظائف المدعومة.",
        },
        {
          id: "ai-15",
          title: "Google Vertex AI",
          year: 2021,
          url: "https://cloud.google.com/vertex-ai",
          note: "منصة Google Cloud لتطوير وتدريب ونشر ومراقبة نماذج Machine Learning وتطبيقات Generative AI، مع إدارة النماذج والبيانات والتجارب.",
        },
        {
          id: "ai-16",
          title: "LangChain",
          year: 2022,
          url: "https://www.langchain.com/",
          note: "إطار عمل لبناء تطبيقات LLM وربط النماذج بالأدوات ومصادر البيانات وواجهات APIs، وتنظيم خطوات تنفيذ التطبيقات المعتمدة على النماذج اللغوية.",
        },
        {
          id: "ai-17",
          title: "LlamaIndex",
          year: 2022,
          url: "https://www.llamaindex.ai/",
          note: "إطار عمل لبناء تطبيقات تعتمد على بيانات خارجية، خصوصًا أنظمة RAG التي تربط LLM بالمستندات وقواعد البيانات ومصادر المعرفة.",
        },
        {
          id: "ai-18",
          title: "Chroma",
          year: 2022,
          url: "https://www.trychroma.com/",
          note: "قاعدة بيانات متجهية لتخزين Embeddings وإجراء عمليات Similarity Search، وتوصيل نتائج البحث بتطبيقات RAG.",
        },
        {
          id: "ai-19",
          title: "Anthropic API",
          year: 2023,
          url: "https://docs.anthropic.com/",
          note: "دمج نماذج Claude في التطبيقات، مع استخدام قدراتها في فهم النصوص وتحليل المستندات وتنفيذ المهام المعتمدة على الأدوات.",
        },
        {
          id: "ai-20",
          title: "Google AI Studio",
          year: 2023,
          url: "https://aistudio.google.com/",
          note: "تجربة نماذج Gemini واختبار Prompts وإعدادات التوليد، والحصول على بداية عملية لدمج النماذج في التطبيقات باستخدام Gemini API.",
        },
        {
          id: "ai-21",
          title: "Ollama",
          year: 2023,
          url: "https://ollama.com/",
          note: "تشغيل نماذج لغوية مفتوحة محليًا على الأجهزة أو الخوادم، وتجربة النماذج وربطها بتطبيقات AI دون الاعتماد الدائم على API سحابية.",
        },
        {
          id: "ai-22",
          title: "vLLM",
          year: 2023,
          url: "https://github.com/vllm-project/vllm",
          note: "محرك Serving لتشغيل النماذج اللغوية الكبيرة بكفاءة، وتحسين Throughput وإدارة طلبات Inference عند تقديم النماذج للمستخدمين.",
        },
        {
          id: "ai-23",
          title: "LiteLLM",
          year: 2023,
          url: "https://www.litellm.ai/",
          note: "توحيد الاتصال بعدد كبير من مزودي نماذج AI من خلال واجهة متوافقة مع OpenAI API، مع إدارة الطلبات والتكاليف ومراقبة الاستخدام.",
        },
        {
          id: "ai-24",
          title: "Ragas",
          year: 2023,
          url: "https://docs.ragas.io/",
          note: "تقييم جودة تطبيقات RAG وLLM باستخدام مؤشرات مثل جودة الاسترجاع ومدى اعتماد الإجابة على السياق ودقة الإجابة.",
        },
        {
          id: "ai-25",
          title: "Azure AI Foundry",
          year: 2024,
          url: "https://ai.azure.com/",
          note: "منصة Microsoft لبناء وإدارة وتقييم تطبيقات AI، واختيار النماذج وربطها بالبيانات والخدمات ونشرها على Azure.",
        },
        {
          id: "ai-26",
          title: "LangGraph",
          year: 2024,
          url: "https://www.langchain.com/langgraph",
          note: "إطار عمل لبناء تطبيقات وAI Agents تعتمد على Workflows ذات حالات وخطوات مترابطة، مع دعم التحكم في التنفيذ والذاكرة والتوقف والاستكمال.",
        },
        {
          id: "ai-27",
          title: "Arize Phoenix",
          year: 2024,
          url: "https://phoenix.arize.com/",
          note: "مراقبة وتتبع تطبيقات LLM وRAG من خلال Tracing وEvaluation، وتحليل خطوات التنفيذ ومصادر الأخطاء وجودة استجابات النماذج.",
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
        title: "Python for AI Engineering",
        url: "https://docs.python.org/3/tutorial/",
        note: "بناء مجموعة تطبيقات باستخدام Python للتعامل مع البيانات والملفات والوظائف البرمجية وAPIs.",
      },
      {
        id: "practice-2",
        title: "Exploratory Data Analysis",
        url: "https://pandas.pydata.org/docs/",
        note: "تحليل Dataset حقيقية باستخدام Pandas وNumPy واكتشاف القيم المفقودة والتوزيعات والأنماط.",
      },
      {
        id: "practice-3",
        title: "Machine Learning Classification Project",
        url: "https://scikit-learn.org/stable/supervised_learning.html",
        note: "بناء نموذج تصنيف للتنبؤ بسلوك العملاء أو احتمالية شراء منتج باستخدام Supervised Learning.",
      },
      {
        id: "practice-4",
        title: "Customer Churn Prediction",
        url: "https://www.kaggle.com/",
        note: "إنشاء نموذج يتوقع العملاء المحتمل مغادرتهم للخدمة باستخدام بيانات العملاء وتقييم دقة التنبؤات.",
      },
      {
        id: "practice-5",
        title: "Regression Prediction Model",
        url: "https://scikit-learn.org/stable/supervised_learning.html",
        note: "بناء نموذج يتوقع أسعار العقارات أو المبيعات باستخدام Regression Algorithms ومقارنة نتائج التقييم.",
      },
      {
        id: "practice-6",
        title: "Customer Segmentation",
        url: "https://scikit-learn.org/stable/modules/clustering.html",
        note: "تقسيم العملاء إلى مجموعات باستخدام K-Means وClustering وتحليل خصائص كل مجموعة.",
      },
      {
        id: "practice-7",
        title: "Deep Learning Image Classification",
        url: "https://pytorch.org/tutorials/",
        note: "بناء شبكة عصبية لتصنيف الصور إلى فئات مختلفة باستخدام PyTorch وتقييم أداء النموذج.",
      },
      {
        id: "practice-8",
        title: "Neural Network from Scratch",
        url: "https://github.com/karpathy/micrograd",
        note: "تنفيذ شبكة عصبية بسيطة لفهم Forward Propagation وBackpropagation وGradient Descent.",
      },
      {
        id: "practice-9",
        title: "Natural Language Processing Project",
        url: "https://www.nltk.org/",
        note: "بناء تطبيق لتحليل النصوص وتصنيفها واستخراج الكلمات المهمة والمعلومات باستخدام NLP.",
      },
      {
        id: "practice-10",
        title: "Sentiment Analysis System",
        url: "https://huggingface.co/docs/transformers/tasks/sequence_classification",
        note: "تطوير نموذج لتحليل آراء العملاء باللغة العربية والإنجليزية وتصنيفها إلى إيجابية وسلبية ومحايدة.",
      },
      {
        id: "practice-11",
        title: "Arabic NLP Model",
        url: "https://huggingface.co/models",
        note: "تجربة نماذج معالجة اللغة العربية لتنفيذ تصنيف النصوص وتحليل المشاعر واستخراج الكيانات.",
      },
      {
        id: "practice-12",
        title: "Computer Vision Object Detection",
        url: "https://docs.ultralytics.com/",
        note: "إنشاء تطبيق لاكتشاف العناصر داخل الصور والفيديو باستخدام تقنيات Object Detection.",
      },
      {
        id: "practice-13",
        title: "Image Recognition Application",
        url: "https://pytorch.org/vision/stable/index.html",
        note: "تطوير تطبيق يتعرف على محتويات الصور باستخدام نماذج Computer Vision المدربة مسبقًا.",
      },
      {
        id: "practice-14",
        title: "Transformer Architecture Implementation",
        url: "https://huggingface.co/learn/nlp-course/",
        note: "تطبيق نموذج Transformer مبسط وفهم Attention وTokenization وEncoder وDecoder.",
      },
      {
        id: "practice-15",
        title: "LLM API Integration",
        url: "https://platform.openai.com/docs/quickstart",
        note: "إنشاء تطبيق يستخدم LLM API لتوليد النصوص والإجابة عن الأسئلة وتنفيذ مهام لغوية.",
      },
      {
        id: "practice-16",
        title: "AI Customer Support Chatbot",
        url: "https://python.langchain.com/docs/",
        note: "تطوير Chatbot لخدمة العملاء باللغة العربية والإنجليزية مع إدارة المحادثات وسياق المستخدم.",
      },
      {
        id: "practice-17",
        title: "Retrieval-Augmented Generation (RAG)",
        url: "https://python.langchain.com/docs/concepts/rag/",
        note: "بناء نظام يجيب عن الأسئلة اعتمادًا على ملفات PDF والمستندات وقاعدة معرفة خاصة بالمشروع.",
      },
      {
        id: "practice-18",
        title: "Document Intelligence System",
        url: "https://platform.openai.com/docs/guides/pdf-files",
        note: "إنشاء تطبيق يستخرج المعلومات ويلخص المستندات والعقود والتقارير باستخدام نماذج AI.",
      },
      {
        id: "practice-19",
        title: "Vector Search Implementation",
        url: "https://www.trychroma.com/",
        note: "تحويل النصوص إلى Embeddings وتخزينها في Vector Database وتنفيذ عمليات Similarity Search.",
      },
      {
        id: "practice-20",
        title: "LLM Fine-Tuning Project",
        url: "https://huggingface.co/docs/transformers/training",
        note: "تخصيص نموذج لغوي لمهمة محددة باستخدام Dataset مناسبة ومقارنة أدائه قبل وبعد Fine-tuning.",
      },
      {
        id: "practice-21",
        title: "AI Model Evaluation",
        url: "https://huggingface.co/docs/evaluate/index",
        note: "تقييم النماذج باستخدام Accuracy وPrecision وRecall وF1 Score وقياس جودة المخرجات.",
      },
      {
        id: "practice-22",
        title: "Prompt Engineering Experiments",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "تصميم واختبار Prompts متعددة ومقارنة النتائج من حيث الدقة والاتساق والالتزام بالتعليمات.",
      },
      {
        id: "practice-23",
        title: "AI Agent Development",
        url: "https://platform.openai.com/docs/guides/agents",
        note: "بناء AI Agent يستخدم أدوات محددة لتنفيذ مهام متعددة الخطوات مع التحقق من النتائج.",
      },
      {
        id: "practice-24",
        title: "AI Recommendation System",
        url: "https://surprise.readthedocs.io/",
        note: "إنشاء نظام توصية للمنتجات أو الأفلام اعتمادًا على تفضيلات المستخدمين وسلوكهم.",
      },
      {
        id: "practice-25",
        title: "AI Model Deployment with FastAPI",
        url: "https://fastapi.tiangolo.com/",
        note: "تحويل نموذج Machine Learning إلى REST API واستقبال المدخلات وإرجاع التنبؤات.",
      },
      {
        id: "practice-26",
        title: "Dockerized AI Application",
        url: "https://docs.docker.com/",
        note: "تجهيز تطبيق AI داخل Docker Container وتوحيد بيئة التشغيل والاعتماديات.",
      },
      {
        id: "practice-27",
        title: "MLOps Experiment Tracking",
        url: "https://mlflow.org/docs/latest/index.html",
        note: "تسجيل تجارب التدريب والـ Parameters والـ Metrics ومقارنة إصدارات النماذج باستخدام MLflow.",
      },
      {
        id: "practice-28",
        title: "AI Model Monitoring Dashboard",
        url: "https://docs.evidentlyai.com/",
        note: "إنشاء لوحة لمراقبة جودة البيانات وأداء النموذج واكتشاف Data Drift وModel Drift.",
      },
      {
        id: "practice-29",
        title: "Cloud AI Deployment",
        url: "https://cloud.google.com/vertex-ai/docs",
        note: "نشر نموذج AI على منصة سحابية وإدارة موارد التشغيل والتوسع ومراقبة الخدمة.",
      },
      {
        id: "practice-30",
        title: "AI Engineering Portfolio Project",
        url: "https://github.com/",
        note: "تنفيذ مشروع متكامل يبدأ من جمع البيانات وتجهيزها وتدريب النموذج وتقييمه ثم نشره وتوثيق المشروع على GitHub.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Poor Model Accuracy",
        url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
        note: "مراجعة جودة البيانات والـ Features وتوزيع الفئات واختيار النموذج ومقارنة نتائج التدريب والاختبار.",
      },
      {
        id: "troubleshooting-2",
        title: "Overfitting",
        url: "https://www.tensorflow.org/tutorials/keras/overfit_and_underfit",
        note: "مراجعة الفرق بين Training Performance وValidation Performance واستخدام Regularization وDropout وData Augmentation عند الحاجة.",
      },
      {
        id: "troubleshooting-3",
        title: "Underfitting",
        url: "https://scikit-learn.org/stable/modules/learning_curve.html",
        note: "مراجعة تعقيد النموذج وجودة Features ومدة التدريب ومدى ملاءمة الخوارزمية للمشكلة.",
      },
      {
        id: "troubleshooting-4",
        title: "Data Leakage",
        url: "https://scikit-learn.org/stable/common_pitfalls.html",
        note: "التأكد من عدم تسرب معلومات من بيانات الاختبار إلى التدريب ومراجعة ترتيب Preprocessing وData Splitting.",
      },
      {
        id: "troubleshooting-5",
        title: "Missing or Invalid Data",
        url: "https://pandas.pydata.org/docs/user_guide/missing_data.html",
        note: "فحص القيم المفقودة والبيانات غير الصالحة وتحديد استراتيجية مناسبة للتنظيف أو التعويض.",
      },
      {
        id: "troubleshooting-6",
        title: "Imbalanced Dataset",
        url: "https://imbalanced-learn.org/stable/",
        note: "معالجة عدم توازن الفئات باستخدام Sampling مناسب وClass Weights واختيار Metrics ملائمة.",
      },
      {
        id: "troubleshooting-7",
        title: "Model Training Is Too Slow",
        url: "https://pytorch.org/tutorials/recipes/recipes/tuning_guide.html",
        note: "تحليل استهلاك الموارد وحجم البيانات وإعدادات Batch Size والاستفادة المناسبة من GPU وتحسين Data Loading.",
      },
      {
        id: "troubleshooting-8",
        title: "GPU Out of Memory",
        url: "https://pytorch.org/docs/stable/notes/cuda.html",
        note: "مراجعة حجم Batch Size وأبعاد البيانات واستهلاك الذاكرة وإدارة Tensors وتقنيات Memory Optimization.",
      },
      {
        id: "troubleshooting-9",
        title: "CUDA Compatibility Issues",
        url: "https://pytorch.org/get-started/locally/",
        note: "مراجعة توافق إصدار PyTorch وCUDA وتعريفات GPU وبيئة Python.",
      },
      {
        id: "troubleshooting-10",
        title: "Vanishing Gradients",
        url: "https://www.deeplearningbook.org/",
        note: "تحليل سلوك Gradients واختيار Activation Functions مناسبة ومراجعة بنية الشبكة وتقنيات Initialization.",
      },
      {
        id: "troubleshooting-11",
        title: "Exploding Gradients",
        url: "https://pytorch.org/docs/stable/generated/torch.nn.utils.clip_grad_norm_.html",
        note: "مراقبة قيم Gradients ومراجعة Learning Rate واستخدام Gradient Clipping عند الحاجة.",
      },
      {
        id: "troubleshooting-12",
        title: "NaN Loss During Training",
        url: "https://pytorch.org/docs/stable/notes/numerical_accuracy.html",
        note: "مراجعة البيانات والمدخلات والعمليات الرياضية وLearning Rate ودقة الحسابات العددية.",
      },
      {
        id: "troubleshooting-13",
        title: "LLM Hallucinations",
        url: "https://python.langchain.com/docs/concepts/rag/",
        note: "تحسين جودة السياق ومصادر المعرفة واسترجاع المستندات وإضافة آليات التحقق من الإجابات.",
      },
      {
        id: "troubleshooting-14",
        title: "RAG Retrieval Quality Issues",
        url: "https://docs.llamaindex.ai/",
        note: "مراجعة Document Chunking وEmbeddings وRetrieval Strategy وMetadata وجودة المستندات المسترجعة.",
      },
      {
        id: "troubleshooting-15",
        title: "Incorrect Embedding Results",
        url: "https://huggingface.co/docs/sentence-transformers/index",
        note: "مراجعة نموذج Embedding ونوع البيانات وطريقة المعالجة وحساب Similarity واختبار نتائج البحث.",
      },
      {
        id: "troubleshooting-16",
        title: "LLM Context Window Exceeded",
        url: "https://platform.openai.com/docs/guides/conversation-state",
        note: "مراجعة حجم السياق وتقليل المحتوى غير الضروري وتنظيم المحادثة واستخدام Summarization عند الحاجة.",
      },
      {
        id: "troubleshooting-17",
        title: "LLM API Rate Limit Errors",
        url: "https://platform.openai.com/docs/guides/rate-limits",
        note: "مراجعة حدود الاستخدام وإدارة الطلبات وتطبيق Retry Strategy مع Exponential Backoff.",
      },
      {
        id: "troubleshooting-18",
        title: "LLM API Timeout",
        url: "https://platform.openai.com/docs/guides/error-codes",
        note: "مراجعة زمن الاستجابة وحجم الطلبات وإعدادات Timeout والاتصال بالخدمة الخارجية.",
      },
      {
        id: "troubleshooting-19",
        title: "Prompt Inconsistency",
        url: "https://platform.openai.com/docs/guides/prompt-engineering",
        note: "مراجعة صياغة التعليمات والسياق والأمثلة وOutput Format وإنشاء اختبارات لمقارنة النتائج.",
      },
      {
        id: "troubleshooting-20",
        title: "Fine-Tuning Performance Degradation",
        url: "https://huggingface.co/docs/transformers/training",
        note: "مراجعة جودة Dataset وHyperparameters وTraining Configuration ومقارنة النموذج الأساسي بالنموذج المخصص.",
      },
      {
        id: "troubleshooting-21",
        title: "Model Inference Latency",
        url: "https://docs.vllm.ai/",
        note: "تحليل زمن الاستدلال وحجم النموذج واستهلاك الموارد وإعدادات Batching وCaching.",
      },
      {
        id: "troubleshooting-22",
        title: "Model Prediction Drift",
        url: "https://docs.evidentlyai.com/",
        note: "مقارنة البيانات الحالية ببيانات التدريب ومراقبة تغير التوزيعات وجودة التنبؤات.",
      },
      {
        id: "troubleshooting-23",
        title: "Data Pipeline Failure",
        url: "https://docs.prefect.io/",
        note: "مراجعة مراحل جمع البيانات وتحويلها والتحقق من نجاح كل مرحلة وتسجيل الأخطاء.",
      },
      {
        id: "troubleshooting-24",
        title: "Feature Mismatch Between Training and Inference",
        url: "https://scikit-learn.org/stable/common_pitfalls.html",
        note: "التأكد من تطبيق نفس خطوات Preprocessing وترتيب Features في التدريب والتشغيل الفعلي.",
      },
      {
        id: "troubleshooting-25",
        title: "FastAPI Model Serving Errors",
        url: "https://fastapi.tiangolo.com/tutorial/handling-errors/",
        note: "مراجعة Request Validation وResponse Schema وتحميل النموذج ومعالجة الاستثناءات.",
      },
      {
        id: "troubleshooting-26",
        title: "Docker AI Application Failure",
        url: "https://docs.docker.com/engine/containers/resource_constraints/",
        note: "مراجعة Dependencies وEnvironment Variables وContainer Logs وموارد التشغيل.",
      },
      {
        id: "troubleshooting-27",
        title: "MLflow Experiment Tracking Issues",
        url: "https://mlflow.org/docs/latest/ml/tracking/",
        note: "مراجعة إعدادات Tracking Server وتسجيل Parameters وMetrics ومواقع تخزين Artifacts.",
      },
      {
        id: "troubleshooting-28",
        title: "Model Deployment Failure",
        url: "https://cloud.google.com/vertex-ai/docs",
        note: "مراجعة ملفات النموذج والاعتماديات وموارد التشغيل وإعدادات Endpoint وصلاحيات الوصول.",
      },
      {
        id: "troubleshooting-29",
        title: "AI Security and Prompt Injection Risks",
        url: "https://genai.owasp.org/",
        note: "تقييم مخاطر مدخلات المستخدم غير الموثوقة وفصل التعليمات عن البيانات وتطبيق ضوابط الصلاحيات والتحقق من المخرجات.",
      },
      {
        id: "troubleshooting-30",
        title: "Production AI System Failure",
        url: "https://ml-ops.org/",
        note: "تحليل Logs وMetrics وTraces ومراجعة آخر التغييرات والاعتماديات وتوافر الخدمات وخطة الاستعادة.",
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
          title: "مراجعة وتجهيز البيانات",
          url: "https://pandas.pydata.org/docs/",
          note: "استلام Datasets وفحص أنواع البيانات والقيم المفقودة والتكرارات وتجهيز البيانات للتدريب.",
        },
        {
          id: "junior-day-2",
          title: "تنظيف البيانات Data Cleaning",
          url: "https://scikit-learn.org/stable/modules/preprocessing.html",
          note: "تنفيذ عمليات تنظيف البيانات ومعالجة القيم المفقودة وتوحيد الصيغ وتجهيز Features.",
        },
        {
          id: "junior-day-3",
          title: "تحليل البيانات الاستكشافي",
          url: "https://seaborn.pydata.org/",
          note: "إنشاء الرسوم البيانية وتحليل التوزيعات والعلاقات بين المتغيرات واكتشاف الأنماط.",
        },
        {
          id: "junior-day-4",
          title: "تنفيذ تجارب Machine Learning",
          url: "https://scikit-learn.org/stable/",
          note: "تجربة خوارزميات مختلفة على Dataset ومقارنة النتائج باستخدام Metrics مناسبة.",
        },
        {
          id: "junior-day-5",
          title: "تدريب نموذج أولي",
          url: "https://pytorch.org/tutorials/",
          note: "تنفيذ Training Pipeline ومتابعة Loss وAccuracy وتسجيل نتائج التجارب.",
        },
        {
          id: "junior-day-6",
          title: "اختبار وتقييم النماذج",
          url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
          note: "حساب Precision وRecall وF1 Score وتحليل الأخطاء ومراجعة نتائج النموذج.",
        },
        {
          id: "junior-day-7",
          title: "التعامل مع NLP",
          url: "https://huggingface.co/learn/nlp-course/",
          note: "تجهيز النصوص وتجربة Tokenization وتصنيف النصوص باستخدام نماذج جاهزة.",
        },
        {
          id: "junior-day-8",
          title: "تجربة LLM APIs",
          url: "https://platform.openai.com/docs/quickstart",
          note: "تنفيذ طلبات إلى LLM APIs واختبار Prompts ومعالجة الاستجابات داخل تطبيق Python.",
        },
        {
          id: "junior-day-9",
          title: "مراجعة نتائج Generative AI",
          url: "https://huggingface.co/",
          note: "اختبار النماذج التوليدية ومقارنة المخرجات والتحقق من جودة الإجابات والالتزام بالتعليمات.",
        },
        {
          id: "junior-day-10",
          title: "تطوير AI API بسيطة",
          url: "https://fastapi.tiangolo.com/",
          note: "إنشاء Endpoint يستقبل بيانات المستخدم ويرسلها إلى نموذج مدرب ثم يعيد نتيجة التنبؤ.",
        },
        {
          id: "junior-day-11",
          title: "متابعة تجارب التدريب",
          url: "https://wandb.ai/",
          note: "تسجيل نتائج التجارب ومقارنة Hyperparameters ومراجعة أداء النماذج المختلفة.",
        },
        {
          id: "junior-day-12",
          title: "مراجعة الأكواد والتوثيق",
          url: "https://github.com/",
          note: "تنظيم ملفات المشروع وكتابة Documentation ورفع التحديثات ومراجعة ملاحظات الفريق.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تحديد AI Solution Architecture",
          url: "https://cloud.google.com/architecture",
          note: "تصميم البنية التقنية لحلول الذكاء الاصطناعي وتحديد النماذج والخدمات وقواعد البيانات واحتياجات التشغيل.",
        },
        {
          id: "senior-day-2",
          title: "قيادة اختيار النماذج",
          url: "https://huggingface.co/models",
          note: "مقارنة النماذج من حيث الجودة والسرعة والتكلفة والموارد ومتطلبات المشروع قبل اعتماد النموذج المناسب.",
        },
        {
          id: "senior-day-3",
          title: "مراجعة Data Strategy",
          url: "https://pandas.pydata.org/docs/",
          note: "تقييم مصادر البيانات وجودتها وحقوق استخدامها واستراتيجية جمعها وتنظيفها وتجهيزها للنماذج.",
        },
        {
          id: "senior-day-4",
          title: "إدارة LLM وRAG Architecture",
          url: "https://python.langchain.com/docs/concepts/rag/",
          note: "مراجعة بنية الاسترجاع والتخزين المتجهي وChunking وEmbeddings وتحسين جودة الإجابات.",
        },
        {
          id: "senior-day-5",
          title: "الإشراف على Fine-Tuning",
          url: "https://huggingface.co/docs/transformers/training",
          note: "تحديد متطلبات تخصيص النماذج ومراجعة Dataset وإعدادات التدريب ونتائج التقييم.",
        },
        {
          id: "senior-day-6",
          title: "تحسين Model Performance",
          url: "https://pytorch.org/tutorials/recipes/recipes/tuning_guide.html",
          note: "تحليل الأداء واستهلاك GPU والذاكرة وزمن الاستدلال وتحديد فرص تحسين الكفاءة.",
        },
        {
          id: "senior-day-7",
          title: "إدارة AI Agents",
          url: "https://platform.openai.com/docs/guides/agents",
          note: "مراجعة تصميم Agents والأدوات المتاحة وآليات التحكم والتحقق من النتائج وإدارة المهام متعددة الخطوات.",
        },
        {
          id: "senior-day-8",
          title: "مراجعة AI Evaluation Framework",
          url: "https://huggingface.co/docs/evaluate/index",
          note: "تطوير معايير تقييم للنماذج تشمل الجودة والدقة والسرعة والتكلفة والسلامة ومراجعة نتائج الاختبارات.",
        },
        {
          id: "senior-day-9",
          title: "إدارة MLOps Pipeline",
          url: "https://mlflow.org/",
          note: "الإشراف على دورة حياة النماذج وإدارة التجارب والإصدارات وعمليات التدريب والنشر.",
        },
        {
          id: "senior-day-10",
          title: "مراجعة AI Production Deployment",
          url: "https://kubernetes.io/",
          note: "مراجعة نشر النماذج وخدمات Inference وقابلية التوسع وتوافر الخدمات والتكامل مع الأنظمة.",
        },
        {
          id: "senior-day-11",
          title: "تحليل Model Drift",
          url: "https://docs.evidentlyai.com/",
          note: "مراجعة تغير البيانات وأداء التنبؤات وتحديد الحاجة إلى إعادة التدريب أو تحديث النموذج.",
        },
        {
          id: "senior-day-12",
          title: "اجتماع مع فرق Backend وData Engineering",
          url: "https://github.com/",
          note: "مناقشة تكامل النماذج مع الأنظمة وقواعد البيانات وData Pipelines وتحديد المتطلبات الفنية.",
        },
        {
          id: "senior-day-13",
          title: "مراجعة AI Security & Governance",
          url: "https://www.nist.gov/itl/ai-risk-management-framework",
          note: "مراجعة الخصوصية والتحيز ومخاطر المخرجات وصلاحيات الوصول ومتطلبات Responsible AI.",
        },
        {
          id: "senior-day-14",
          title: "إدارة Cloud AI Infrastructure",
          url: "https://cloud.google.com/vertex-ai/docs",
          note: "تقييم موارد الحوسبة والتخزين وGPU وتكلفة تشغيل النماذج والخدمات السحابية.",
        },
        {
          id: "senior-day-15",
          title: "بناء AI Monitoring Dashboard",
          url: "https://docs.evidentlyai.com/",
          note: "متابعة جودة البيانات والنماذج وزمن الاستجابة والأخطاء وتكلفة الاستخدام ومؤشرات الأداء.",
        },
        {
          id: "senior-day-16",
          title: "تخطيط AI Engineering Roadmap",
          url: "https://ml-ops.org/",
          note: "تحديد أولويات مشروعات الذكاء الاصطناعي وتقدير الموارد والتكلفة والمخاطر ومتابعة التنفيذ مع الفرق المختلفة.",
        },
      ],
      aiAssisted: {
        research: {
          title: "AI-Assisted Research",
          description:
            "استخدام أدوات الذكاء الاصطناعي للبحث عن النماذج والأبحاث والمكتبات والحلول الهندسية، ومقارنة الاختيارات التقنية قبل تنفيذها.",
          days: [
            {
              id: "ai-research-1",
              title: "البحث عن أحدث AI Models",
              url: "https://huggingface.co/models",
              note: "يستخدم Hugging Face للبحث عن نماذج مناسبة للمهمة، ومراجعة Model Cards والـ Benchmarks ومتطلبات التشغيل والترخيص قبل اختيار النموذج.",
            },
            {
              id: "ai-research-2",
              title: "مراجعة الأبحاث العلمية",
              url: "https://arxiv.org/",
              note: "يستخدم أدوات البحث والمساعدة بالذكاء الاصطناعي لفهم أبحاث Machine Learning وDeep Learning وLLMs واستخراج الأفكار التي يمكن اختبارها عمليًا، مع الرجوع إلى الورقة الأصلية.",
            },
            {
              id: "ai-research-3",
              title: "مقارنة AI Frameworks",
              url: "https://www.paperswithcode.com/",
              note: "يقارن بين المكتبات والـ Frameworks المستخدمة في التدريب والاستدلال والتقييم، ويراجع النتائج المنشورة والأمثلة البرمجية قبل اعتماد التقنية.",
            },
            {
              id: "ai-research-4",
              title: "البحث عن حلول للأخطاء التقنية",
              url: "https://www.perplexity.ai/",
              note: "يستخدم البحث المدعوم بالذكاء الاصطناعي للوصول إلى حلول لمشكلات CUDA وPyTorch وTransformers وAPI Integration، ثم يتحقق من الحل بالرجوع إلى التوثيق الرسمي.",
            },
            {
              id: "ai-research-5",
              title: "تحليل متطلبات AI Project",
              url: "https://chatgpt.com/",
              note: "يحلل وصف المشروع ويستخرج المدخلات والمخرجات والقيود ومتطلبات البيانات والأداء والتكلفة، ويستخدم AI لمقارنة طرق التنفيذ المحتملة.",
            },
          ],
        },

        analysis: {
          title: "AI-Assisted Analysis",
          description:
            "استخدام AI في تحليل البيانات والتجارب ومخرجات النماذج واكتشاف الأخطاء، مع الاعتماد على القياسات الفعلية بدلًا من قبول استنتاجات النموذج دون تحقق.",
          days: [
            {
              id: "ai-analysis-1",
              title: "تحليل Training Results",
              url: "https://wandb.ai/",
              note: "يستخدم Weights & Biases مع مساعدات AI لفهم منحنيات Loss وAccuracy ومقارنة التجارب واكتشاف احتمالات Overfitting أو Underfitting.",
            },
            {
              id: "ai-analysis-2",
              title: "تحليل Model Errors",
              url: "https://scikit-learn.org/stable/modules/model_evaluation.html",
              note: "يستعين بـ AI لتجميع أنماط الأخطاء وشرح الحالات التي فشل فيها النموذج، ثم يتحقق من ذلك باستخدام Confusion Matrix وPrecision وRecall وError Analysis.",
            },
            {
              id: "ai-analysis-3",
              title: "تحليل جودة LLM Responses",
              url: "https://platform.openai.com/docs/guides/evals",
              note: "يستخدم LLM-as-a-Judge ضمن Evaluation Pipeline لمقارنة الإجابات بمعايير محددة مثل Relevance وCorrectness وGroundedness، مع مراجعة بشرية للعينات والنتائج.",
            },
            {
              id: "ai-analysis-4",
              title: "تحليل RAG Retrieval Quality",
              url: "https://docs.ragas.io/",
              note: "يستخدم أدوات تقييم RAG لتحليل جودة استرجاع المستندات ومدى استناد الإجابات إلى السياق المسترجع، وتحديد مشكلات Chunking وRetrieval.",
            },
            {
              id: "ai-analysis-5",
              title: "تحليل AI Performance & Cost",
              url: "https://www.langchain.com/langsmith",
              note: "يراجع Traces الخاصة بتنفيذ سلاسل LLM ويحلل زمن الاستجابة واستهلاك Tokens وتكلفة الطلبات ومراحل الفشل لتحديد نقاط التحسين.",
            },
          ],
        },

        production: {
          title: "AI-Assisted Production",
          description:
            "استخدام أدوات AI لتسريع كتابة الأكواد وبناء النماذج والتطبيقات وخدمات الذكاء الاصطناعي، مع اختبار الكود ومراجعة صحته قبل دمجه في المشروع.",
          days: [
            {
              id: "ai-production-1",
              title: "كتابة AI Engineering Code",
              url: "https://github.com/features/copilot",
              note: "يستخدم GitHub Copilot لاقتراح Python Code وكتابة Functions والتعامل مع PyTorch وPandas وTransformers، ثم يراجع الكود ويختبره قبل اعتماده.",
            },
            {
              id: "ai-production-2",
              title: "تطوير ML Pipelines",
              url: "https://cursor.com/",
              note: "يستخدم Cursor لفهم ملفات المشروع وتطوير Data Processing وFeature Engineering وTraining Pipelines، مع مراجعة التعديلات والتأكد من توافقها مع بنية المشروع.",
            },
            {
              id: "ai-production-3",
              title: "بناء LLM Applications",
              url: "https://platform.openai.com/docs/",
              note: "يستعين بـ AI في كتابة كود يتصل بنماذج LLM APIs، وينفذ Prompt Management وStructured Outputs وFunction Calling مع معالجة الأخطاء.",
            },
            {
              id: "ai-production-4",
              title: "تطوير RAG Systems",
              url: "https://python.langchain.com/docs/",
              note: "يستخدم مساعدات البرمجة لبناء Document Loaders وText Splitters وEmbeddings وVector Search وRetrieval Chains، ثم يختبر جودة الاسترجاع والإجابات.",
            },
            {
              id: "ai-production-5",
              title: "تطوير Model Training Code",
              url: "https://pytorch.org/",
              note: "يستخدم AI للمساعدة في كتابة وتعديل Training Loops وLoss Functions وData Loaders وإعدادات التدريب، مع التأكد من صحة التنفيذ والنتائج.",
            },
            {
              id: "ai-production-6",
              title: "تطوير AI Backend APIs",
              url: "https://fastapi.tiangolo.com/",
              note: "يستخدم مساعدات البرمجة لإنشاء FastAPI Endpoints تستقبل الطلبات وتتحقق من البيانات وتتصل بالنماذج وتعيد النتائج مع Error Handling مناسب.",
            },
            {
              id: "ai-production-7",
              title: "كتابة Model Tests",
              url: "https://docs.pytest.org/",
              note: "يستخدم AI لإنشاء Unit Tests وIntegration Tests لحالات استخدام النماذج والـ APIs، ثم يراجع تغطية الاختبارات ويضيف حالات Edge Cases.",
            },
            {
              id: "ai-production-8",
              title: "تطوير AI Deployment Configuration",
              url: "https://docs.docker.com/",
              note: "يستعين بالذكاء الاصطناعي في إعداد Dockerfiles وEnvironment Variables وDeployment Configurations لتشغيل خدمات النماذج في بيئات متشابهة.",
            },
          ],
        },

        automation: {
          title: "AI Workflow Automation",
          description:
            "ربط خدمات الذكاء الاصطناعي ومصادر البيانات وأدوات التطوير في Workflows تقلل الأعمال المتكررة وتسرّع دورة بناء وتشغيل النماذج.",
          days: [
            {
              id: "ai-automation-1",
              title: "أتمتة استقبال AI Project Requests",
              url: "https://n8n.io/",
              note: "يبني Workflow يستقبل طلبات تطوير AI من Forms أو Project Management Tools، ويستخدم LLM لاستخراج الهدف والمتطلبات والبيانات والقيود ثم يرسل ملخصًا للفريق.",
            },
            {
              id: "ai-automation-2",
              title: "أتمتة Data Preparation",
              url: "https://airflow.apache.org/",
              note: "ينظم Data Pipelines لجمع البيانات والتحقق منها وتنظيفها وتشغيل مهام التحضير بصورة مجدولة، مع استخدام AI للمساعدة في تفسير أخطاء التنفيذ وليس استبدال فحوصات جودة البيانات.",
            },
            {
              id: "ai-automation-3",
              title: "أتمتة Model Training Experiments",
              url: "https://mlflow.org/",
              note: "يربط عمليات التدريب بتسجيل Parameters وMetrics وArtifacts تلقائيًا، ويستخدم AI لتلخيص الفروق بين التجارب وإبراز النتائج التي تستحق المراجعة.",
            },
            {
              id: "ai-automation-4",
              title: "أتمتة Model Evaluation",
              url: "https://docs.evidentlyai.com/",
              note: "ينشئ Workflow يشغل اختبارات جودة البيانات وأداء النماذج بعد كل تحديث، ويرسل تقارير عند تجاوز حدود الأخطاء أو ظهور مؤشرات Data Drift.",
            },
            {
              id: "ai-automation-5",
              title: "أتمتة AI API Monitoring",
              url: "https://prometheus.io/docs/introduction/overview/",
              note: "يربط خدمات النماذج بمؤشرات Monitoring لمتابعة Requests وLatency وErrors واستهلاك الموارد، ويستخدم AI للمساعدة في تلخيص التنبيهات.",
            },
            {
              id: "ai-automation-6",
              title: "أتمتة Code Review Assistance",
              url: "https://github.com/features/actions",
              note: "يستخدم GitHub Actions لتشغيل Tests وLinting وCode Checks عند فتح Pull Requests، ويمكن إضافة AI Review كطبقة مساعدة لا تحل محل مراجعة المهندس.",
            },
            {
              id: "ai-automation-7",
              title: "أتمتة AI Incident Reports",
              url: "https://n8n.io/",
              note: "يربط Monitoring Alerts وLogs بأداة LLM لتجميع تفاصيل الأعطال وإعداد Incident Summary يحتوي على وقت المشكلة والخدمة المتأثرة والمؤشرات والأسباب المحتملة.",
            },
          ],
        },

        appBuilder: {
          title: "AI App Building",
          description:
            "استخدام أدوات AI لبناء نماذج أولية وتطبيقات عملية حول Machine Learning وLLMs، وتجربة الواجهات والتكاملات قبل تطوير النسخة الإنتاجية.",
          days: [
            {
              id: "ai-app-1",
              title: "بناء AI Demo Applications",
              url: "https://www.gradio.app/",
              note: "يستخدم Gradio لبناء واجهة تفاعلية سريعة تعرض مدخلات النموذج ومخرجاته وتسمح للفريق بتجربة AI Models دون تطوير Frontend كامل.",
            },
            {
              id: "ai-app-2",
              title: "إنشاء Machine Learning Interfaces",
              url: "https://streamlit.io/",
              note: "يبني تطبيقات تفاعلية لعرض Predictions وModel Metrics وData Visualizations، ويستخدم AI للمساعدة في تطوير الواجهة وربطها بكود Python.",
            },
            {
              id: "ai-app-3",
              title: "بناء LLM Applications",
              url: "https://www.langflow.org/",
              note: "يستخدم Langflow لبناء وتجربة LLM Workflows بصريًا، وربط النماذج ومصادر البيانات وأدوات الاسترجاع في تطبيق قابل للاختبار.",
            },
            {
              id: "ai-app-4",
              title: "إنشاء RAG Prototype",
              url: "https://www.dify.ai/",
              note: "يبني Prototype لتطبيق يسأل المستندات باستخدام Knowledge Base وRetrieval، ويختبر جودة الإجابات ومصادر المعلومات قبل الانتقال إلى تنفيذ مخصص.",
            },
            {
              id: "ai-app-5",
              title: "بناء AI Application Backend",
              url: "https://replit.com/",
              note: "يستخدم بيئة التطوير المدعومة بالذكاء الاصطناعي لإنشاء وتجربة Prototype لتطبيق متصل بـ LLM API، مع مراجعة الكود والأمان وإدارة مفاتيح API.",
            },
            {
              id: "ai-app-6",
              title: "نشر AI Model Demo",
              url: "https://huggingface.co/spaces",
              note: "ينشر Demo للنموذج باستخدام Hugging Face Spaces لعرض طريقة الاستخدام وتجربة المدخلات والمخرجات ومشاركة النموذج مع الفريق.",
            },
          ],
        },
      },

      aiAgent: {
        singleAgent: {
          title: "AI Engineering Single Agent",
          description:
            "وكيل ذكي يساعد AI Engineer في تنفيذ مهام هندسية مترابطة مثل البحث وكتابة الكود وتحليل التجارب ومراجعة النماذج، مع صلاحيات محددة ومراجعة بشرية قبل التغييرات المؤثرة.",
          days: [
            {
              id: "ai-agent-single-1",
              title: "AI Engineering Research Agent",
              url: "https://platform.openai.com/docs/guides/tools-web-search",
              note: "يستقبل وصف المشكلة ويبحث في التوثيق والأبحاث والمكتبات المناسبة، ثم يقدم مقارنة بين الحلول وروابط المصادر ومتطلبات التنفيذ.",
            },
            {
              id: "ai-agent-single-2",
              title: "AI Code Development Agent",
              url: "https://docs.anthropic.com/en/docs/claude-code/overview",
              note: "يفحص ملفات المشروع ويقترح تعديلات على Python وPyTorch وFastAPI وLLM Integrations، ويمكنه تنفيذ مهام تطوير محددة داخل بيئة العمل وفق الصلاحيات الممنوحة له.",
            },
            {
              id: "ai-agent-single-3",
              title: "Dataset Inspection Agent",
              url: "https://platform.openai.com/docs/guides/tools-code-interpreter",
              note: "يحلل Dataset باستخدام أدوات تنفيذ الكود، ويصدر تقريرًا عن أنواع البيانات والقيم المفقودة والتكرارات والتوزيعات ومشكلات الجودة المحتملة.",
            },
            {
              id: "ai-agent-single-4",
              title: "Model Evaluation Agent",
              url: "https://docs.langchain.com/langsmith/evaluation",
              note: "يشغل Evaluation Cases على النموذج ويجمع النتائج ويقارنها بالمعايير المحددة، ثم يوضح حالات الفشل والاختبارات التي تحتاج إلى مراجعة.",
            },
            {
              id: "ai-agent-single-5",
              title: "RAG Troubleshooting Agent",
              url: "https://docs.ragas.io/",
              note: "يفحص نتائج Retrieval وContext وGenerated Answers، ويحدد احتمالات مشكلات Chunking أو Embeddings أو Retrieval أو Prompting ويقترح تجارب للتحقق منها.",
            },
            {
              id: "ai-agent-single-6",
              title: "MLOps Monitoring Agent",
              url: "https://mlflow.org/docs/latest/",
              note: "يراجع تقارير التدريب والتقييم ومؤشرات التشغيل، ويلخص التغيرات غير المعتادة ويرفع تنبيهًا عند ظهور Drift أو تراجع الأداء.",
            },
            {
              id: "ai-agent-single-7",
              title: "AI Documentation Agent",
              url: "https://docs.github.com/en/copilot",
              note: "يقرأ الكود والـ Configuration المتاحين له ويجهز Documentation عن Architecture وModel Inputs وOutputs وAPI Usage وDeployment Steps، ثم يطلب مراجعة المهندس.",
            },
          ],
        },

        multiAgent: {
          title: "AI Engineering Multi-Agent System",
          description:
            "مجموعة Agents متخصصة تتعاون في دورة تطوير حلول الذكاء الاصطناعي، من فهم المشكلة والبيانات إلى تطوير النموذج واختباره ونشره ومراقبته. يتولى AI Engineer تحديد الصلاحيات ومراجعة القرارات والنتائج.",
          agents: {
            researchAgent: {
              title: "AI Research Agent",
              description:
                "مسؤول عن البحث التقني وجمع المعلومات ومقارنة النماذج والمكتبات والأبحاث قبل بدء التنفيذ.",
              days: [
                {
                  id: "ai-agent-research-1",
                  title: "البحث عن نماذج مناسبة",
                  url: "https://huggingface.co/models",
                  note: "يبحث عن Models مناسبة للمشكلة ويجمع معلومات الحجم والترخيص ومتطلبات التشغيل والـ Benchmarks المتاحة.",
                },
                {
                  id: "ai-agent-research-2",
                  title: "مقارنة الحلول الهندسية",
                  url: "https://arxiv.org/",
                  note: "يحلل الأوراق العلمية والمراجع التقنية ويقدم مقارنة بين الحلول الممكنة مع توضيح نقاط القوة والقيود.",
                },
              ],
            },

            dataAgent: {
              title: "AI Data Agent",
              description:
                "مسؤول عن فحص البيانات وتحليل جودتها وتجهيز تقارير Data Preparation قبل تدريب النماذج.",
              days: [
                {
                  id: "ai-agent-data-1",
                  title: "فحص Dataset",
                  url: "https://pandas.pydata.org/docs/",
                  note: "يحلل Schema وأنواع الأعمدة والقيم المفقودة والتكرارات والتوزيعات ويصدر Data Quality Report.",
                },
                {
                  id: "ai-agent-data-2",
                  title: "اقتراح Data Preprocessing",
                  url: "https://scikit-learn.org/stable/modules/preprocessing.html",
                  note: "يقترح طرق معالجة القيم المفقودة وتوحيد المقاييس وترميز المتغيرات، ويعرض تأثير الاختيارات المحتملة قبل تطبيقها.",
                },
              ],
            },

            modelDevelopmentAgent: {
              title: "Model Development Agent",
              description:
                "مسؤول عن المساعدة في تطوير نماذج Machine Learning وDeep Learning وتجهيز Training Experiments.",
              days: [
                {
                  id: "ai-agent-model-1",
                  title: "إنشاء Training Pipeline",
                  url: "https://pytorch.org/tutorials/",
                  note: "يجهز مسودة كود لتدريب النموذج تشمل Data Loaders وModel Architecture وLoss Function وOptimizer وTraining Loop.",
                },
                {
                  id: "ai-agent-model-2",
                  title: "اقتراح Hyperparameter Experiments",
                  url: "https://optuna.org/",
                  note: "يقترح تجارب لتغيير Hyperparameters وينظم نتائجها للمقارنة، مع الالتزام بحدود الموارد والوقت المحددة.",
                },
              ],
            },

            llmAgent: {
              title: "LLM & RAG Agent",
              description:
                "مسؤول عن تطوير مكونات تطبيقات LLM مثل Prompting وEmbeddings وRetrieval وRAG Pipelines.",
              days: [
                {
                  id: "ai-agent-llm-1",
                  title: "تطوير RAG Pipeline",
                  url: "https://python.langchain.com/docs/",
                  note: "يقترح إعداد Document Loaders وChunking وEmbeddings وVector Retrieval ويربط المكونات في Pipeline قابل للاختبار.",
                },
                {
                  id: "ai-agent-llm-2",
                  title: "تحسين Prompt & Retrieval",
                  url: "https://docs.ragas.io/",
                  note: "يحلل نتائج الاختبارات ويقترح تعديلات على Prompts وإعدادات Retrieval، ثم يقارن الأداء قبل التعديل وبعده.",
                },
              ],
            },

            evaluationAgent: {
              title: "AI Evaluation Agent",
              description:
                "مسؤول عن اختبار النماذج وقياس جودة المخرجات واكتشاف حالات الفشل قبل النشر.",
              days: [
                {
                  id: "ai-agent-evaluation-1",
                  title: "تشغيل Model Evaluation",
                  url: "https://huggingface.co/docs/evaluate/index",
                  note: "يشغل Metrics والاختبارات المحددة ويجمع النتائج في تقرير يوضح جودة النموذج ومواطن الضعف.",
                },
                {
                  id: "ai-agent-evaluation-2",
                  title: "اختبار LLM Safety",
                  url: "https://platform.openai.com/docs/guides/safety-best-practices",
                  note: "ينفذ Test Cases لاكتشاف المخرجات غير الملائمة ومحاولات Prompt Injection وتسريب البيانات، ويرفع الحالات التي تحتاج إلى مراجعة.",
                },
              ],
            },

            mlopsAgent: {
              title: "MLOps & Deployment Agent",
              description:
                "مسؤول عن المساعدة في تجهيز النماذج للتشغيل ومتابعة عمليات التدريب والنشر ومؤشرات الأداء.",
              days: [
                {
                  id: "ai-agent-mlops-1",
                  title: "تجهيز Model Deployment",
                  url: "https://docs.docker.com/",
                  note: "يقترح Docker Configuration وبيئة التشغيل والاعتماديات اللازمة لتشغيل النموذج، ويجهز خطوات النشر للمراجعة.",
                },
                {
                  id: "ai-agent-mlops-2",
                  title: "متابعة Model Monitoring",
                  url: "https://docs.evidentlyai.com/",
                  note: "يراقب مؤشرات جودة البيانات وأداء النموذج ويجمع التنبيهات والتغيرات غير الطبيعية في تقرير دوري.",
                },
              ],
            },

            supervisorAgent: {
              title: "AI Engineering Supervisor Agent",
              description:
                "ينسق العمل بين الوكلاء المتخصصين ويتابع المهام والاعتماديات ويجمع النتائج في تقرير موحد للمهندس المسؤول.",
              days: [
                {
                  id: "ai-agent-supervisor-1",
                  title: "توزيع AI Engineering Tasks",
                  url: "https://platform.openai.com/docs/guides/agents",
                  note: "يحلل متطلبات المشروع ويقسمها إلى مهام بحث وبيانات وتطوير وتقييم وتشغيل، ويوجه كل مهمة إلى Agent متخصص.",
                },
                {
                  id: "ai-agent-supervisor-2",
                  title: "مراجعة نتائج Agents",
                  url: "https://docs.langchain.com/oss/python/langgraph/overview",
                  note: "يجمع مخرجات الوكلاء ويتحقق من اكتمال المهام وتوافق النتائج، ويحدد التعارضات أو المعلومات الناقصة قبل عرضها على AI Engineer.",
                },
                {
                  id: "ai-agent-supervisor-3",
                  title: "إعداد AI Project Status Report",
                  url: "https://www.langchain.com/langsmith",
                  note: "ينشئ تقريرًا عن تقدم مراحل المشروع والتجارب الناجحة والفاشلة ومشكلات الجودة والتكلفة والمهام التي تحتاج إلى تدخل بشري.",
                },
              ],
            },
          },
        },
      },
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية لتخصص AI Engineer
     * ----------------------------------------------------- */

    skills: [
      "Artificial Intelligence Fundamentals",
      "Machine Learning",
      "Deep Learning",
      "Supervised Learning",
      "Unsupervised Learning",
      "Reinforcement Learning",
      "Neural Networks",
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Generative AI",
      "Large Language Models (LLMs)",
      "Prompt Engineering",
      "Retrieval-Augmented Generation (RAG)",
      "AI Agents",
      "Agentic AI Systems",
      "Transformer Architecture",
      "Vector Databases",
      "Embeddings",
      "Semantic Search",
      "Python Programming",
      "NumPy",
      "Pandas",
      "Scikit-learn",
      "PyTorch",
      "TensorFlow",
      "Hugging Face",
      "LangChain",
      "LlamaIndex",
      "OpenAI API",
      "Anthropic API",
      "Model Fine-Tuning",
      "Transfer Learning",
      "Model Evaluation",
      "Hyperparameter Optimization",
      "Data Preprocessing",
      "Feature Engineering",
      "SQL",
      "Data Analysis",
      "MLOps",
      "MLflow",
      "Model Deployment",
      "FastAPI",
      "Docker",
      "Kubernetes",
      "Cloud AI Services",
      "AWS SageMaker",
      "Google Vertex AI",
      "Azure AI",
      "AI Testing & Evaluation",
      "Responsible AI",
      "AI Security",
      "Model Monitoring",
      "Performance Optimization",
      "API Integration",
      "Git & GitHub",
      "Problem Solving",
      "AI System Architecture",
    ],
  };

  /* =======================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص AI Engineer
   * ===================================================== */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "الذكاء الاصطناعي / هندسة الذكاء الاصطناعي",

      level: "الدور الوظيفي",

      title: "AI Engineer",

      arabicTitle: "مهندس الذكاء الاصطناعي",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشروعات العملية والمشكلات والحلول ومؤشرات الأداء اللازمة لبناء وتطوير ونشر أنظمة الذكاء الاصطناعي وتطبيقات التعلم الآلي والذكاء الاصطناعي التوليدي.",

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
        "يقوم مهندس الذكاء الاصطناعي بتصميم وتطوير وتنفيذ أنظمة وتطبيقات تعتمد على تقنيات الذكاء الاصطناعي والتعلم الآلي والتعلم العميق. يعمل على تجهيز البيانات وتدريب النماذج وتقييم أدائها وتحسينها ونشرها داخل التطبيقات والأنظمة الفعلية، كما يطور حلول Generative AI وLarge Language Models وAI Agents وRAG بالتعاون مع فرق البرمجة والبيانات والمنتجات.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير نماذج Machine Learning وDeep Learning",

        "بناء تطبيقات الذكاء الاصطناعي التوليدي Generative AI",

        "تطوير تطبيقات Large Language Models (LLMs)",

        "تصميم أنظمة Retrieval-Augmented Generation (RAG)",

        "بناء AI Agents والأنظمة متعددة الوكلاء",

        "معالجة البيانات وتحضيرها وتطوير Features",

        "تدريب النماذج وتحسين Hyperparameters",

        "تقييم النماذج وقياس الدقة والأداء",

        "تطوير تطبيقات NLP وComputer Vision",

        "نشر النماذج باستخدام APIs وCloud Services",

        "إدارة عمليات MLOps ومراقبة النماذج",

        "تحسين سرعة وكفاءة وتكلفة أنظمة الذكاء الاصطناعي",

        "تطبيق معايير Responsible AI وأمان النماذج",

        "التكامل بين أنظمة AI والتطبيقات وقواعد البيانات",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات احترافية ومشروعات تطبيقية ومشكلات وحلول ومؤشرات أداء، بالإضافة إلى أمثلة يوم العمل حسب المستوى الوظيفي من Junior إلى Senior. جميع البيانات منظمة داخل ملف JavaScript مستقل وقابل للتوسع.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية والمصادر الرسمية والمجتمعات المتخصصة في Artificial Intelligence وMachine Learning وDeep Learning وGenerative AI وLLMs.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة AI Engineer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمهندس الذكاء الاصطناعي حسب مستوى الخبرة، بداية من تجهيز البيانات وتجربة النماذج وحتى تصميم الأنظمة الذكية وقيادة مشروعات AI المتقدمة.",

      junior: "Junior AI Engineer",

      senior: "Senior AI Engineer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة النظرية والمهارات البرمجية والأدوات والمشروعات التطبيقية والمشكلات التقنية ومؤشرات الأداء وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Artificial Intelligence / AI Engineering",

      level: "ROLE PROFILE",

      title: "AI Engineer",

      arabicTitle: "Artificial Intelligence Engineer",

      intro:
        "A professional resource library covering learning materials, technical references, AI development tools, practical projects, troubleshooting, and performance metrics for building, developing, deploying, and maintaining intelligent systems and AI-powered applications.",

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
        "An AI Engineer designs, develops, and deploys intelligent systems and applications powered by artificial intelligence, machine learning, and deep learning. The role involves preparing data, training and evaluating models, optimizing performance, and integrating AI capabilities into production applications. AI Engineers also build Generative AI solutions, Large Language Model applications, RAG pipelines, and AI Agents while collaborating with software engineering, data, and product teams.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Machine Learning and Deep Learning development",

        "Generative AI application development",

        "Large Language Models (LLMs) implementation",

        "Retrieval-Augmented Generation (RAG) systems",

        "AI Agents and multi-agent systems",

        "Data preprocessing and feature engineering",

        "Model training and hyperparameter optimization",

        "Model evaluation and performance benchmarking",

        "Natural Language Processing and Computer Vision",

        "AI model deployment using APIs and cloud services",

        "MLOps pipelines and model monitoring",

        "AI system performance and cost optimization",

        "Responsible AI and model security",

        "Integration of AI systems with applications and databases",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual learning resources, official references, professional tools, practical projects, troubleshooting guides, performance metrics, and daily work examples by career level, from Junior to Senior. All content is managed through a standalone and expandable JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore educational channels, official documentation, and professional communities covering Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, and Large Language Models.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of an AI Engineer",

      dayIntro:
        "Explore the daily responsibilities and practical tasks of an AI Engineer at different experience levels, from data preparation and model experimentation to designing intelligent systems and leading advanced AI projects.",

      junior: "Junior AI Engineer",

      senior: "Senior AI Engineer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines theoretical knowledge, programming skills, professional tools, practical projects, technical troubleshooting, performance metrics, and daily work examples in one place.",

      tabList: "Role profile sections",

      savingNote:
        "This content is defined in the JavaScript file, not saved in browser storage.",
    },
  };

  /* =======================================================
   * 3. REGISTER PROFILE WITH CENTRAL ENGINE
   * تسجيل التخصص داخل المحرك المركزي
   * ===================================================== */

  if (
    !window.RoleProfiles ||
    typeof window.RoleProfiles.register !== "function"
  ) {
    console.error(
      "[AI Engineer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "03-ai-engineer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[AI Engineer] Failed to register profile.");

    return;
  }

  console.info("[AI Engineer] Profile registered successfully.");
})();
