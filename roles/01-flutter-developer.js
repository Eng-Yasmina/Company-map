(() => {
  "use strict";

  /* =========================================================
   * 1. Flutter Developer DATA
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
          title: "Flutter",
          url: "https://www.youtube.com/@flutterdev",
          note: "القناة الرسمية لـ Flutter، وتضم شروحات وإعلانات ومؤتمرات وتحديثات إطار العمل.",
        },
        {
          id: "source-yt-2",
          title: "Flutter Forward",
          url: "https://www.youtube.com/@flutterdev",
          note: "محتوى حول تطورات Flutter ومستقبل تطوير التطبيقات متعددة المنصات.",
        },
        {
          id: "source-yt-3",
          title: "Reso Coder",
          url: "https://www.youtube.com/@ResoCoder",
          note: "شروحات عملية في Flutter وDart وClean Architecture وإدارة الحالة.",
        },
        {
          id: "source-yt-4",
          title: "Code With Andrea",
          url: "https://www.youtube.com/@CodeWithAndrea",
          note: "دروس متقدمة في Flutter وFirebase وRiverpod وبناء تطبيقات احترافية.",
        },
        {
          id: "source-yt-5",
          title: "Fireship",
          url: "https://www.youtube.com/@Fireship",
          note: "شروحات سريعة حول Flutter وDart وتطوير التطبيقات والتقنيات الحديثة.",
        },
        {
          id: "source-yt-6",
          title: "Very Good Ventures",
          url: "https://www.youtube.com/@VeryGoodVentures",
          note: "محتوى متخصص في هندسة تطبيقات Flutter والاختبارات وجودة الكود.",
        },
        {
          id: "source-yt-7",
          title: "Flutter Mapp",
          url: "https://www.youtube.com/@FlutterMapp",
          note: "تطبيقات عملية وتصميم واجهات المستخدم باستخدام Flutter.",
        },
        {
          id: "source-yt-8",
          title: "The Flutter Way",
          url: "https://www.youtube.com/@TheFlutterWay",
          note: "بناء واجهات Flutter احترافية وتطبيق تصميمات UI من نماذج عملية.",
        },
      ],

      facebook: [
        {
          id: "source-fb-1",
          title: "Flutter",
          url: "https://www.facebook.com/FlutterDev/",
          note: "متابعة أخبار Flutter والتحديثات والمحتوى الرسمي.",
        },
        {
          id: "source-fb-2",
          title: "Dart",
          url: "https://www.facebook.com/dartlang/",
          note: "متابعة أخبار لغة Dart وخصائصها وتحديثاتها.",
        },
      ],

      instagram: [
        {
          id: "source-ig-1",
          title: "Flutter",
          url: "https://www.instagram.com/flutterdev/",
          note: "محتوى مرئي حول Flutter والمشروعات والتحديثات.",
        },
        {
          id: "source-ig-2",
          title: "Dart",
          url: "https://www.instagram.com/dart.dev/",
          note: "محتوى تعليمي وأخبار لغة Dart.",
        },
        {
          id: "source-ig-3",
          title: "Very Good Ventures",
          url: "https://www.instagram.com/verygoodventures/",
          note: "محتوى حول تطوير تطبيقات Flutter والهندسة البرمجية.",
        },
      ],

      tiktok: [
        {
          id: "source-tt-1",
          title: "Flutter",
          url: "https://www.tiktok.com/@flutterdev",
          note: "مقاطع قصيرة حول Flutter وميزات تطوير التطبيقات.",
        },
      ],

      communities: [
        {
          id: "source-community-1",
          title: "Flutter Community",
          url: "https://flutter.dev/community",
          note: "المجتمع الرسمي والموارد الخاصة بمطوري Flutter حول العالم.",
        },
        {
          id: "source-community-2",
          title: "Flutter GitHub Discussions",
          url: "https://github.com/flutter/flutter/discussions",
          note: "مناقشة المشكلات والتحديثات والتجارب المتعلقة بإطار Flutter.",
        },
        {
          id: "source-community-3",
          title: "Flutter Reddit",
          url: "https://www.reddit.com/r/FlutterDev/",
          note: "مجتمع لمشاركة الخبرات والمشروعات ومناقشة مشكلات Flutter.",
        },
        {
          id: "source-community-4",
          title: "Dart Reddit",
          url: "https://www.reddit.com/r/dartlang/",
          note: "مناقشات حول لغة Dart واستخداماتها وأفضل ممارساتها.",
        },
        {
          id: "source-community-5",
          title: "Stack Overflow Flutter",
          url: "https://stackoverflow.com/questions/tagged/flutter",
          note: "حل المشكلات البرمجية ومناقشة الأخطاء والتحديات التقنية.",
        },
        {
          id: "source-community-6",
          title: "Flutter Discord",
          url: "https://discord.com/invite/flutter",
          note: "التواصل مع مطوري Flutter ومشاركة الخبرات والأسئلة التقنية.",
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
        title: "Flutter Fundamentals",
        url: "https://docs.flutter.dev/get-started/fundamentals",
        note: "فهم أساسيات Flutter وطريقة عمل إطار العمل وبناء تطبيقات متعددة المنصات باستخدام قاعدة كود واحدة.",
      },

      {
        id: "knowledge-2",
        title: "Dart Programming Language",
        url: "https://dart.dev/language",
        note: "تعلم لغة Dart من المتغيرات والدوال والكلاسات إلى البرمجة الكائنية والميزات المتقدمة.",
      },

      {
        id: "knowledge-3",
        title: "Dart Object-Oriented Programming",
        url: "https://dart.dev/language/classes",
        note: "فهم Classes وObjects وInheritance وEncapsulation وPolymorphism في Dart.",
      },

      {
        id: "knowledge-4",
        title: "Asynchronous Programming",
        url: "https://dart.dev/language/async",
        note: "التعامل مع Future وasync وawait وStream لتنفيذ العمليات غير المتزامنة.",
      },

      {
        id: "knowledge-5",
        title: "Null Safety",
        url: "https://dart.dev/null-safety",
        note: "فهم Null Safety وNullable Types وNon-nullable Types وتقليل أخطاء القيم الفارغة.",
      },

      {
        id: "knowledge-6",
        title: "Flutter Widgets",
        url: "https://docs.flutter.dev/ui/widgets",
        note: "فهم نظام Widgets وكيفية بناء واجهات المستخدم باستخدام StatelessWidget وStatefulWidget.",
      },

      {
        id: "knowledge-7",
        title: "Widget Lifecycle",
        url: "https://api.flutter.dev/flutter/widgets/State-class.html",
        note: "فهم دورة حياة StatefulWidget ودوال initState وbuild وdispose وغيرها.",
      },

      {
        id: "knowledge-8",
        title: "State Management",
        url: "https://docs.flutter.dev/data-and-backend/state-mgmt",
        note: "فهم مفهوم إدارة الحالة واختيار الأسلوب المناسب لإدارة بيانات التطبيق وتحديث الواجهات.",
      },

      {
        id: "knowledge-9",
        title: "Provider",
        url: "https://pub.dev/packages/provider",
        note: "إدارة حالة التطبيق ومشاركة البيانات بين Widgets باستخدام Provider.",
      },

      {
        id: "knowledge-10",
        title: "Riverpod",
        url: "https://riverpod.dev/",
        note: "إدارة الحالة والاعتماديات بطريقة مرنة وقابلة للاختبار باستخدام Riverpod.",
      },

      {
        id: "knowledge-11",
        title: "BLoC Architecture",
        url: "https://bloclibrary.dev/",
        note: "فصل منطق التطبيق عن واجهة المستخدم باستخدام Events وStates وBLoC.",
      },

      {
        id: "knowledge-12",
        title: "Clean Architecture",
        url: "https://docs.flutter.dev/app-architecture",
        note: "تنظيم التطبيق إلى طبقات مستقلة وتحسين قابلية الصيانة والاختبار والتوسع.",
      },

      {
        id: "knowledge-13",
        title: "Flutter App Architecture",
        url: "https://docs.flutter.dev/app-architecture/guide",
        note: "فهم أفضل الممارسات لبناء تطبيقات Flutter منظمة وقابلة للتوسع.",
      },

      {
        id: "knowledge-14",
        title: "Navigation & Routing",
        url: "https://docs.flutter.dev/ui/navigation",
        note: "إدارة التنقل بين الشاشات وتمرير البيانات واستخدام Navigation وRouting.",
      },

      {
        id: "knowledge-15",
        title: "GoRouter",
        url: "https://pub.dev/packages/go_router",
        note: "تنفيذ التنقل وإدارة المسارات العادية والمتداخلة والروابط العميقة.",
      },

      {
        id: "knowledge-16",
        title: "Responsive & Adaptive UI",
        url: "https://docs.flutter.dev/ui/adaptive-responsive",
        note: "تصميم واجهات تتكيف مع أحجام الشاشات المختلفة والهواتف والأجهزة اللوحية والويب.",
      },

      {
        id: "knowledge-17",
        title: "Material Design",
        url: "https://m3.material.io/",
        note: "فهم مبادئ Material Design وتطبيق مكونات واجهات المستخدم في Flutter.",
      },

      {
        id: "knowledge-18",
        title: "Cupertino Design",
        url: "https://api.flutter.dev/flutter/cupertino/cupertino-library.html",
        note: "إنشاء واجهات مستخدم تحاكي أسلوب تصميم تطبيقات Apple باستخدام Cupertino Widgets.",
      },

      {
        id: "knowledge-19",
        title: "REST API Integration",
        url: "https://docs.flutter.dev/cookbook/networking",
        note: "التعامل مع REST APIs وإرسال واستقبال البيانات باستخدام HTTP وJSON.",
      },

      {
        id: "knowledge-20",
        title: "JSON Serialization",
        url: "https://docs.flutter.dev/data-and-backend/serialization/json",
        note: "تحويل بيانات JSON إلى Objects في Dart والعكس باستخدام Serialization.",
      },

      {
        id: "knowledge-21",
        title: "Firebase for Flutter",
        url: "https://firebase.google.com/docs/flutter/setup",
        note: "ربط تطبيقات Flutter بخدمات Firebase المختلفة مثل Authentication وFirestore وStorage.",
      },

      {
        id: "knowledge-22",
        title: "Firebase Authentication",
        url: "https://firebase.google.com/docs/auth/flutter/start",
        note: "تنفيذ تسجيل الدخول وإنشاء الحسابات وإدارة هوية المستخدمين.",
      },

      {
        id: "knowledge-23",
        title: "Cloud Firestore",
        url: "https://firebase.google.com/docs/firestore",
        note: "تخزين البيانات ومزامنتها باستخدام قاعدة بيانات NoSQL سحابية.",
      },

      {
        id: "knowledge-24",
        title: "Local Database & Storage",
        url: "https://docs.flutter.dev/cookbook/persistence",
        note: "تخزين البيانات محليًا باستخدام SharedPreferences وSQLite وحلول التخزين المناسبة.",
      },

      {
        id: "knowledge-25",
        title: "SQLite & Drift",
        url: "https://drift.simonbinder.eu/",
        note: "إدارة قواعد البيانات المحلية والاستعلامات والعلاقات باستخدام SQLite وDrift.",
      },

      {
        id: "knowledge-26",
        title: "Flutter Animations",
        url: "https://docs.flutter.dev/ui/animations",
        note: "إنشاء الحركات والانتقالات باستخدام AnimationController وTween وImplicit Animations.",
      },

      {
        id: "knowledge-27",
        title: "Custom Painting",
        url: "https://api.flutter.dev/flutter/rendering/CustomPainter-class.html",
        note: "إنشاء رسومات وأشكال مخصصة داخل التطبيق باستخدام CustomPainter وCanvas.",
      },

      {
        id: "knowledge-28",
        title: "Platform Channels",
        url: "https://docs.flutter.dev/platform-integration/platform-channels",
        note: "التواصل بين Flutter والكود الأصلي لمنصات Android وiOS باستخدام Platform Channels.",
      },

      {
        id: "knowledge-29",
        title: "Native Platform Integration",
        url: "https://docs.flutter.dev/platform-integration",
        note: "دمج وظائف الأجهزة والخدمات الأصلية مثل الكاميرا والموقع والإشعارات.",
      },

      {
        id: "knowledge-30",
        title: "Push Notifications",
        url: "https://firebase.google.com/docs/cloud-messaging/flutter/client",
        note: "تنفيذ الإشعارات الفورية باستخدام Firebase Cloud Messaging.",
      },

      {
        id: "knowledge-31",
        title: "Authentication & Authorization",
        url: "https://firebase.google.com/docs/auth",
        note: "فهم آليات المصادقة والتحقق من الهوية وإدارة صلاحيات الوصول.",
      },

      {
        id: "knowledge-32",
        title: "Unit Testing",
        url: "https://docs.flutter.dev/cookbook/testing/unit/introduction",
        note: "اختبار الدوال والكلاسات ومنطق التطبيق باستخدام Unit Tests.",
      },

      {
        id: "knowledge-33",
        title: "Widget Testing",
        url: "https://docs.flutter.dev/cookbook/testing/widget/introduction",
        note: "اختبار Widgets وواجهات المستخدم والتفاعلات باستخدام Widget Tests.",
      },

      {
        id: "knowledge-34",
        title: "Integration Testing",
        url: "https://docs.flutter.dev/cookbook/testing/integration/introduction",
        note: "اختبار تدفقات التطبيق الكاملة والتفاعل بين مكوناته باستخدام Integration Tests.",
      },

      {
        id: "knowledge-35",
        title: "Flutter Performance Optimization",
        url: "https://docs.flutter.dev/perf",
        note: "تحليل الأداء وتقليل استهلاك الذاكرة وتحسين سرعة عرض الواجهات.",
      },

      {
        id: "knowledge-36",
        title: "Memory Management",
        url: "https://dart.dev/tools/dart-devtools",
        note: "تحليل استهلاك الذاكرة واكتشاف Memory Leaks وإدارة الموارد بصورة صحيحة.",
      },

      {
        id: "knowledge-37",
        title: "App Security",
        url: "https://docs.flutter.dev/security",
        note: "فهم أساسيات تأمين تطبيقات Flutter وحماية البيانات والاتصالات وإدارة الأسرار.",
      },

      {
        id: "knowledge-38",
        title: "Deep Linking",
        url: "https://docs.flutter.dev/ui/navigation/deep-linking",
        note: "تنفيذ الروابط العميقة التي تفتح شاشات محددة داخل التطبيق.",
      },

      {
        id: "knowledge-39",
        title: "Internationalization & Localization",
        url: "https://docs.flutter.dev/ui/internationalization",
        note: "دعم اللغات المتعددة وتنسيق التواريخ والعملات وتطبيق اتجاه RTL للغة العربية.",
      },

      {
        id: "knowledge-40",
        title: "Accessibility",
        url: "https://docs.flutter.dev/ui/accessibility-and-internationalization/accessibility",
        note: "تحسين إمكانية الوصول ودعم قارئات الشاشة والتباين والتنقل داخل التطبيق.",
      },

      {
        id: "knowledge-41",
        title: "App Deployment",
        url: "https://docs.flutter.dev/deployment",
        note: "تجهيز تطبيقات Flutter للنشر على Google Play وApple App Store والويب.",
      },

      {
        id: "knowledge-42",
        title: "CI/CD for Flutter",
        url: "https://docs.flutter.dev/deployment/cd",
        note: "أتمتة عمليات البناء والاختبار والنشر باستخدام أنظمة Continuous Integration وContinuous Delivery.",
      },

      {
        id: "knowledge-43",
        title: "Git & Version Control",
        url: "https://git-scm.com/doc",
        note: "إدارة إصدارات الكود والفروع وعمليات الدمج والتعاون داخل فرق التطوير.",
      },

      {
        id: "knowledge-44",
        title: "Flutter Web Development",
        url: "https://docs.flutter.dev/platform-integration/web",
        note: "بناء تطبيقات ويب باستخدام Flutter وفهم خصائص الأداء والتوافق مع المتصفحات.",
      },

      {
        id: "knowledge-45",
        title: "Flutter Desktop Development",
        url: "https://docs.flutter.dev/platform-integration/desktop",
        note: "تطوير تطبيقات سطح المكتب لأنظمة Windows وmacOS وLinux.",
      },

      {
        id: "knowledge-46",
        title: "Package Development",
        url: "https://docs.flutter.dev/packages-and-plugins/developing-packages",
        note: "إنشاء Packages وPlugins قابلة لإعادة الاستخدام ونشرها على pub.dev.",
      },

      {
        id: "knowledge-47",
        title: "Dependency Injection",
        url: "https://pub.dev/packages/get_it",
        note: "إدارة الاعتماديات وفصل المكونات وتحسين قابلية الاختبار والصيانة.",
      },

      {
        id: "knowledge-48",
        title: "Design Patterns in Flutter",
        url: "https://refactoring.guru/design-patterns",
        note: "فهم وتطبيق أنماط التصميم مثل Repository وFactory وSingleton وObserver.",
      },

      {
        id: "knowledge-49",
        title: "Flutter AI Integration",
        url: "https://firebase.google.com/docs/ai-logic",
        note: "دمج خدمات الذكاء الاصطناعي والنماذج التوليدية داخل تطبيقات Flutter.",
      },

      {
        id: "knowledge-50",
        title: "App Architecture at Scale",
        url: "https://docs.flutter.dev/app-architecture",
        note: "تصميم تطبيقات كبيرة متعددة الفرق والمكونات مع الاهتمام بقابلية التوسع والصيانة والاختبار.",
      },
    ],

    /* -------------------------------------------------------
     * TOOLS
     * الأدوات والمنصات التقنية
     * ----------------------------------------------------- */

    // tools: [
    //   {
    //     id: "tool-1",
    //     title: "Flutter SDK",
    //     url: "https://docs.flutter.dev/get-started/install",
    //     note: "إطار العمل الأساسي لبناء تطبيقات Android وiOS والويب وسطح المكتب.",
    //   },

    //   {
    //     id: "tool-2",
    //     title: "Dart SDK",
    //     url: "https://dart.dev/get-dart",
    //     note: "الأدوات الرسمية لتطوير وتشغيل واختبار تطبيقات Dart.",
    //   },

    //   {
    //     id: "tool-3",
    //     title: "Android Studio",
    //     url: "https://developer.android.com/studio",
    //     note: "بيئة تطوير متكاملة لبرمجة تطبيقات Android وتشغيل محاكيات الأجهزة وإدارة SDK.",
    //   },

    //   {
    //     id: "tool-4",
    //     title: "Visual Studio Code",
    //     url: "https://code.visualstudio.com/",
    //     note: "محرر أكواد خفيف يدعم Flutter وDart والإضافات البرمجية.",
    //   },

    //   {
    //     id: "tool-5",
    //     title: "IntelliJ IDEA",
    //     url: "https://www.jetbrains.com/idea/",
    //     note: "بيئة تطوير تدعم Dart وFlutter وتوفر أدوات متقدمة لتحرير الكود وتصحيح الأخطاء.",
    //   },

    //   {
    //     id: "tool-6",
    //     title: "Flutter DevTools",
    //     url: "https://docs.flutter.dev/tools/devtools",
    //     note: "تحليل الأداء والذاكرة والشبكة وفحص Widgets وتصحيح الأخطاء.",
    //   },

    //   {
    //     id: "tool-7",
    //     title: "Dart DevTools",
    //     url: "https://dart.dev/tools/dart-devtools",
    //     note: "مجموعة أدوات لتحليل تطبيقات Dart ومراقبة الأداء والذاكرة.",
    //   },

    //   {
    //     id: "tool-8",
    //     title: "Flutter Inspector",
    //     url: "https://docs.flutter.dev/tools/devtools/inspector",
    //     note: "فحص شجرة Widgets وتحليل تخطيط الواجهات واكتشاف مشكلات التصميم.",
    //   },

    //   {
    //     id: "tool-9",
    //     title: "Android Emulator",
    //     url: "https://developer.android.com/studio/run/emulator",
    //     note: "تشغيل واختبار تطبيقات Flutter على أجهزة Android افتراضية.",
    //   },

    //   {
    //     id: "tool-10",
    //     title: "iOS Simulator",
    //     url: "https://developer.apple.com/documentation/xcode/running-your-app-in-simulator-or-on-a-device",
    //     note: "تشغيل واختبار تطبيقات Flutter على بيئات iOS الافتراضية باستخدام Xcode.",
    //   },

    //   {
    //     id: "tool-11",
    //     title: "Firebase",
    //     url: "https://firebase.google.com/",
    //     note: "منصة تقدم خدمات Authentication وFirestore وStorage وAnalytics والإشعارات.",
    //   },

    //   {
    //     id: "tool-12",
    //     title: "Firebase Console",
    //     url: "https://console.firebase.google.com/",
    //     note: "إدارة مشروعات Firebase وقواعد البيانات والمستخدمين والخدمات المرتبطة بالتطبيق.",
    //   },

    //   {
    //     id: "tool-13",
    //     title: "Postman",
    //     url: "https://www.postman.com/",
    //     note: "اختبار REST APIs وفحص الطلبات والاستجابات وإدارة Collections.",
    //   },

    //   {
    //     id: "tool-14",
    //     title: "Dio",
    //     url: "https://pub.dev/packages/dio",
    //     note: "مكتبة Dart لإرسال HTTP Requests والتعامل مع APIs وInterceptors.",
    //   },

    //   {
    //     id: "tool-15",
    //     title: "HTTP Package",
    //     url: "https://pub.dev/packages/http",
    //     note: "مكتبة رسمية للتعامل مع HTTP Requests داخل تطبيقات Dart وFlutter.",
    //   },

    //   {
    //     id: "tool-16",
    //     title: "Riverpod",
    //     url: "https://riverpod.dev/",
    //     note: "إدارة الحالة والاعتماديات داخل تطبيقات Flutter.",
    //   },

    //   {
    //     id: "tool-17",
    //     title: "Bloc",
    //     url: "https://bloclibrary.dev/",
    //     note: "إدارة حالة التطبيق وفصل Business Logic عن واجهات المستخدم.",
    //   },

    //   {
    //     id: "tool-18",
    //     title: "Provider",
    //     url: "https://pub.dev/packages/provider",
    //     note: "إدارة ومشاركة الحالة والبيانات بين Widgets.",
    //   },

    //   {
    //     id: "tool-19",
    //     title: "GetX",
    //     url: "https://pub.dev/packages/get",
    //     note: "إدارة الحالة والتنقل والاعتماديات داخل تطبيقات Flutter.",
    //   },

    //   {
    //     id: "tool-20",
    //     title: "GoRouter",
    //     url: "https://pub.dev/packages/go_router",
    //     note: "إدارة التنقل والمسارات والروابط العميقة داخل التطبيقات.",
    //   },

    //   {
    //     id: "tool-21",
    //     title: "Freezed",
    //     url: "https://pub.dev/packages/freezed",
    //     note: "إنشاء Immutable Classes وUnion Types وتقليل الكود المتكرر.",
    //   },

    //   {
    //     id: "tool-22",
    //     title: "Dart Code Generation",
    //     url: "https://pub.dev/packages/build_runner",
    //     note: "تشغيل أدوات توليد الكود تلقائيًا لمكتبات Dart وFlutter.",
    //   },

    //   {
    //     id: "tool-23",
    //     title: "JSON Serializable",
    //     url: "https://pub.dev/packages/json_serializable",
    //     note: "توليد كود تحويل JSON إلى Dart Objects والعكس.",
    //   },

    //   {
    //     id: "tool-24",
    //     title: "Drift",
    //     url: "https://drift.simonbinder.eu/",
    //     note: "إدارة قواعد بيانات SQLite محليًا باستخدام Dart.",
    //   },

    //   {
    //     id: "tool-25",
    //     title: "Hive",
    //     url: "https://pub.dev/packages/hive",
    //     note: "تخزين البيانات محليًا بطريقة سريعة داخل تطبيقات Flutter.",
    //   },

    //   {
    //     id: "tool-26",
    //     title: "Shared Preferences",
    //     url: "https://pub.dev/packages/shared_preferences",
    //     note: "حفظ الإعدادات والقيم البسيطة محليًا داخل التطبيق.",
    //   },

    //   {
    //     id: "tool-27",
    //     title: "Flutter Secure Storage",
    //     url: "https://pub.dev/packages/flutter_secure_storage",
    //     note: "تخزين البيانات الحساسة باستخدام آليات التخزين الآمن المتاحة على المنصات.",
    //   },

    //   {
    //     id: "tool-28",
    //     title: "Figma",
    //     url: "https://www.figma.com/",
    //     note: "تصميم واجهات المستخدم والنماذج الأولية وتسليم التصميمات لفريق Flutter.",
    //   },

    //   {
    //     id: "tool-29",
    //     title: "FlutterFlow",
    //     url: "https://flutterflow.io/",
    //     note: "منصة Low-Code لبناء تطبيقات Flutter بصريًا مع إمكانية تصدير الكود.",
    //   },

    //   {
    //     id: "tool-30",
    //     title: "Git",
    //     url: "https://git-scm.com/",
    //     note: "إدارة إصدارات الكود ومتابعة التعديلات والتعاون بين المطورين.",
    //   },

    //   {
    //     id: "tool-31",
    //     title: "GitHub",
    //     url: "https://github.com/",
    //     note: "استضافة المشروعات وإدارة Pull Requests ومراجعة الكود والتعاون البرمجي.",
    //   },

    //   {
    //     id: "tool-32",
    //     title: "GitLab",
    //     url: "https://about.gitlab.com/",
    //     note: "إدارة المستودعات البرمجية وعمليات CI/CD ومشروعات التطوير.",
    //   },

    //   {
    //     id: "tool-33",
    //     title: "GitHub Actions",
    //     url: "https://github.com/features/actions",
    //     note: "أتمتة الاختبارات وعمليات Build وDeployment لتطبيقات Flutter.",
    //   },

    //   {
    //     id: "tool-34",
    //     title: "Codemagic",
    //     url: "https://codemagic.io/",
    //     note: "منصة CI/CD متخصصة في بناء واختبار ونشر تطبيقات Flutter.",
    //   },

    //   {
    //     id: "tool-35",
    //     title: "Fastlane",
    //     url: "https://fastlane.tools/",
    //     note: "أتمتة عمليات توقيع التطبيقات وتجهيز الإصدارات ورفعها إلى متاجر التطبيقات.",
    //   },

    //   {
    //     id: "tool-36",
    //     title: "App Store Connect",
    //     url: "https://appstoreconnect.apple.com/",
    //     note: "إدارة تطبيقات iOS والإصدارات والاختبارات والنشر على App Store.",
    //   },

    //   {
    //     id: "tool-37",
    //     title: "Google Play Console",
    //     url: "https://play.google.com/console/",
    //     note: "إدارة تطبيقات Android واختبارها ونشرها ومتابعة أدائها.",
    //   },

    //   {
    //     id: "tool-38",
    //     title: "Sentry",
    //     url: "https://sentry.io/",
    //     note: "مراقبة أخطاء التطبيقات وتتبع الاستثناءات وتحليل الأعطال.",
    //   },

    //   {
    //     id: "tool-39",
    //     title: "Firebase Crashlytics",
    //     url: "https://firebase.google.com/products/crashlytics",
    //     note: "اكتشاف أعطال التطبيقات وتحليل أسبابها ومتابعة استقرار الإصدارات.",
    //   },

    //   {
    //     id: "tool-40",
    //     title: "Firebase Analytics",
    //     url: "https://firebase.google.com/products/analytics",
    //     note: "تحليل استخدام التطبيق وسلوك المستخدمين والأحداث والتحويلات.",
    //   },

    //   {
    //     id: "tool-41",
    //     title: "Charles Proxy",
    //     url: "https://www.charlesproxy.com/",
    //     note: "فحص وتحليل اتصالات الشبكة وطلبات HTTP وHTTPS أثناء تطوير التطبيقات.",
    //   },

    //   {
    //     id: "tool-42",
    //     title: "Wireshark",
    //     url: "https://www.wireshark.org/",
    //     note: "تحليل حركة الشبكة وتشخيص مشكلات الاتصال والبروتوكولات.",
    //   },

    //   {
    //     id: "tool-43",
    //     title: "Maestro",
    //     url: "https://maestro.mobile.dev/",
    //     note: "أتمتة اختبارات واجهات وتدفقات تطبيقات الموبايل.",
    //   },

    //   {
    //     id: "tool-44",
    //     title: "Patrol",
    //     url: "https://patrol.leancode.co/",
    //     note: "اختبار تطبيقات Flutter من خلال اختبارات التكامل والتفاعل مع عناصر الواجهة.",
    //   },

    //   {
    //     id: "tool-45",
    //     title: "Mockito",
    //     url: "https://pub.dev/packages/mockito",
    //     note: "إنشاء Mock Objects لاختبار مكونات التطبيق بصورة مستقلة.",
    //   },

    //   {
    //     id: "tool-46",
    //     title: "Flutter Lints",
    //     url: "https://pub.dev/packages/flutter_lints",
    //     note: "تطبيق قواعد تحليل الكود وتحسين جودته وتقليل الأخطاء البرمجية.",
    //   },

    //   {
    //     id: "tool-47",
    //     title: "Dart Formatter",
    //     url: "https://dart.dev/tools/dart-format",
    //     note: "تنسيق كود Dart تلقائيًا للحفاظ على أسلوب كتابة موحد.",
    //   },

    //   {
    //     id: "tool-48",
    //     title: "Pub.dev",
    //     url: "https://pub.dev/",
    //     note: "البحث عن مكتبات وحزم Dart وFlutter وتقييمها وإدارة الاعتماديات.",
    //   },

    //   {
    //     id: "tool-49",
    //     title: "Shorebird",
    //     url: "https://shorebird.dev/",
    //     note: "إدارة تحديثات كود Flutter وإصلاحات التطبيقات من خلال آلية Code Push وفق سياسات المنصات.",
    //   },

    //   {
    //     id: "tool-50",
    //     title: "Android Studio Profiler",
    //     url: "https://developer.android.com/studio/profile",
    //     note: "تحليل أداء تطبيقات Android واستهلاك CPU والذاكرة والشبكة والطاقة.",
    //   },
    // ],
    tools: {
      beforeSoftware: [
        {
          title: "Paper-Based Mobile App Wireframing",
          period: "1980s–2000s",
          year: 1980,
          url: "https://www.nngroup.com/articles/paper-prototyping/",
          note: "قبل انتشار أدوات التصميم الرقمية، كان يتم رسم شاشات التطبيقات وتدفقات الاستخدام يدويًا على الورق، وتجربة ترتيب العناصر والتنقل بين الشاشات مع المستخدمين قبل بدء البرمجة.",
        },
        {
          title: "Native Platform-Specific Development",
          period: "2000s–2010s",
          year: 2000,
          url: "https://developer.apple.com/documentation/",
          note: "كان تطوير تطبيقات الموبايل يعتمد على بناء تطبيق منفصل لكل منصة باستخدام لغاتها وأدواتها الأصلية، مثل Objective-C وJava، مع إعادة تنفيذ الواجهات والمنطق والاختبارات لكل نظام.",
        },
        {
          title: "Manual Device Testing",
          period: "2000s–2010s",
          year: 2005,
          url: "https://developer.android.com/studio/test",
          note: "كان المطور يثبت التطبيق ويختبره يدويًا على أجهزة فعلية مختلفة، ويتحقق من أحجام الشاشات والأداء والاتصال والأذونات وسلوك التطبيق في ظروف الاستخدام المختلفة.",
        },
        {
          title: "Manual App Release and Distribution",
          period: "2000s–2010s",
          year: 2008,
          url: "https://developer.apple.com/app-store-connect/",
          note: "كانت تجهيزات الإصدارات تتطلب بناء ملفات التطبيق وتوقيعها وتجهيز الشهادات ورفعها إلى متاجر التطبيقات ومتابعة المراجعة والنشر يدويًا، مع توثيق نسخ الإصدارات وملاحظات التحديث.",
        },
      ],

      beforeAI: [
        {
          title: "IntelliJ IDEA",
          year: 2001,
          url: "https://www.jetbrains.com/idea/",
          note: "بيئة تطوير متكاملة تدعم Dart وFlutter من خلال الإضافات المناسبة، وتوفر أدوات متقدمة لتحرير الكود وتصحيح الأخطاء وإدارة المشروعات.",
        },
        {
          title: "Android Studio",
          year: 2013,
          url: "https://developer.android.com/studio",
          note: "بيئة تطوير متكاملة لبرمجة تطبيقات Android وتشغيل محاكيات الأجهزة وإدارة SDK وتصحيح الأخطاء وتحليل أداء التطبيقات.",
        },
        {
          title: "Git",
          year: 2005,
          url: "https://git-scm.com/",
          note: "إدارة إصدارات الكود ومتابعة التعديلات والتعاون بين المطورين والعمل على Branches ومراجعة التغييرات.",
        },
        {
          title: "GitHub",
          year: 2008,
          url: "https://github.com/",
          note: "استضافة المشروعات وإدارة Pull Requests ومراجعة الكود والتعاون البرمجي وتتبع المشكلات.",
        },
        {
          title: "Firebase",
          year: 2011,
          url: "https://firebase.google.com/",
          note: "منصة تقدم خدمات Authentication وFirestore وStorage وAnalytics والإشعارات، وتساعد في بناء الخدمات الخلفية المرتبطة بتطبيقات Flutter.",
        },
        {
          title: "Dart SDK",
          year: 2011,
          url: "https://dart.dev/get-dart",
          note: "الأدوات الرسمية لتطوير وتشغيل واختبار تطبيقات Dart، وتشمل Compiler وAnalyzer وFormatter وأدوات إدارة الحزم.",
        },
        {
          title: "Postman",
          year: 2012,
          url: "https://www.postman.com/",
          note: "اختبار REST APIs وفحص الطلبات والاستجابات وإدارة Collections والتحقق من التكامل بين التطبيق والخدمات الخلفية.",
        },
        {
          title: "Android Emulator",
          year: 2012,
          url: "https://developer.android.com/studio/run/emulator",
          note: "تشغيل واختبار تطبيقات Flutter على أجهزة Android افتراضية بأحجام وإصدارات مختلفة دون الحاجة إلى جهاز فعلي لكل حالة اختبار.",
        },
        {
          title: "Firebase Console",
          year: 2011,
          url: "https://console.firebase.google.com/",
          note: "إدارة مشروعات Firebase وقواعد البيانات والمستخدمين والخدمات المرتبطة بالتطبيق ومتابعة إعداداتها واستخدامها.",
        },
        {
          title: "Dart DevTools",
          year: 2018,
          url: "https://dart.dev/tools/dart-devtools",
          note: "مجموعة أدوات لتحليل تطبيقات Dart ومراقبة الأداء والذاكرة وفحص تنفيذ الكود أثناء التطوير.",
        },
        {
          title: "Flutter SDK",
          year: 2017,
          url: "https://docs.flutter.dev/get-started/install",
          note: "إطار العمل الأساسي لبناء تطبيقات Android وiOS والويب وسطح المكتب باستخدام قاعدة كود مشتركة.",
        },
        {
          title: "Visual Studio Code",
          year: 2015,
          url: "https://code.visualstudio.com/",
          note: "محرر أكواد خفيف يدعم Flutter وDart من خلال الإضافات البرمجية وأدوات Debugging وإدارة المشروعات.",
        },
        {
          title: "iOS Simulator",
          year: 2008,
          url: "https://developer.apple.com/documentation/xcode/running-your-app-in-simulator-or-on-a-device",
          note: "تشغيل واختبار تطبيقات Flutter على بيئات iOS الافتراضية باستخدام Xcode، مع تجربة أحجام الأجهزة وإصدارات النظام المختلفة.",
        },
        {
          title: "Firebase Analytics",
          year: 2014,
          url: "https://firebase.google.com/products/analytics",
          note: "تحليل استخدام التطبيق وسلوك المستخدمين والأحداث والتحويلات لفهم التفاعل مع الميزات وتحسين تجربة الاستخدام.",
        },
        {
          title: "Figma",
          year: 2016,
          url: "https://www.figma.com/",
          note: "تصميم واجهات المستخدم والنماذج الأولية وتحديد Design System وتسليم التصميمات والمكونات لفريق Flutter.",
        },
        {
          title: "Dart Formatter",
          year: 2017,
          url: "https://dart.dev/tools/dart-format",
          note: "تنسيق كود Dart تلقائيًا للحفاظ على أسلوب كتابة موحد وتحسين قابلية قراءة الكود ومراجعته.",
        },
        {
          title: "Pub.dev",
          year: 2017,
          url: "https://pub.dev/",
          note: "البحث عن مكتبات وحزم Dart وFlutter وتقييمها وإدارة الاعتماديات المستخدمة في التطبيق.",
        },
        {
          title: "Dio",
          year: 2017,
          url: "https://pub.dev/packages/dio",
          note: "مكتبة Dart لإرسال HTTP Requests والتعامل مع APIs وInterceptors وإدارة الأخطاء ورفع وتنزيل الملفات.",
        },
        {
          title: "HTTP Package",
          year: 2017,
          url: "https://pub.dev/packages/http",
          note: "مكتبة للتعامل مع HTTP Requests داخل تطبيقات Dart وFlutter وإرسال الطلبات واستقبال البيانات من الخدمات الخلفية.",
        },
        {
          title: "Provider",
          year: 2018,
          url: "https://pub.dev/packages/provider",
          note: "إدارة ومشاركة الحالة والبيانات بين Widgets وتنظيم تحديث واجهات المستخدم عند تغير البيانات.",
        },
        {
          title: "Flutter DevTools",
          year: 2018,
          url: "https://docs.flutter.dev/tools/devtools",
          note: "تحليل الأداء والذاكرة والشبكة وفحص Widgets وتصحيح الأخطاء ومراقبة سلوك التطبيق أثناء التشغيل.",
        },
        {
          title: "Flutter Inspector",
          year: 2018,
          url: "https://docs.flutter.dev/tools/devtools/inspector",
          note: "فحص شجرة Widgets وتحليل تخطيط الواجهات واكتشاف مشكلات التصميم والمسافات والأحجام وتركيب العناصر.",
        },
        {
          title: "Shared Preferences",
          year: 2018,
          url: "https://pub.dev/packages/shared_preferences",
          note: "حفظ الإعدادات والقيم البسيطة محليًا داخل التطبيق، مثل تفضيلات المستخدم وحالة بعض الإعدادات.",
        },
        {
          title: "Bloc",
          year: 2018,
          url: "https://bloclibrary.dev/",
          note: "إدارة حالة التطبيق وفصل Business Logic عن واجهات المستخدم من خلال Events وStates لتسهيل الاختبار والصيانة.",
        },
        {
          title: "Firebase Crashlytics",
          year: 2018,
          url: "https://firebase.google.com/products/crashlytics",
          note: "اكتشاف أعطال التطبيقات وتحليل أسبابها ومتابعة استقرار الإصدارات وتحديد المشكلات التي تؤثر على المستخدمين.",
        },
        {
          title: "GitLab",
          year: 2011,
          url: "https://about.gitlab.com/",
          note: "إدارة المستودعات البرمجية وعمليات CI/CD ومشروعات التطوير ومراجعة التغييرات.",
        },
        {
          title: "GitHub Actions",
          year: 2018,
          url: "https://github.com/features/actions",
          note: "أتمتة الاختبارات وعمليات Build وDeployment لتطبيقات Flutter وربطها بمستودعات GitHub.",
        },
        {
          title: "Codemagic",
          year: 2018,
          url: "https://codemagic.io/",
          note: "منصة CI/CD متخصصة في بناء واختبار ونشر تطبيقات Flutter وتجهيز إصدارات Android وiOS.",
        },
        {
          title: "GetX",
          year: 2019,
          url: "https://pub.dev/packages/get",
          note: "إدارة الحالة والتنقل والاعتماديات داخل تطبيقات Flutter من خلال مجموعة أدوات موحدة.",
        },
        {
          title: "Riverpod",
          year: 2019,
          url: "https://riverpod.dev/",
          note: "إدارة الحالة والاعتماديات داخل تطبيقات Flutter، مع دعم فصل منطق التطبيق عن واجهات المستخدم وتسهيل الاختبارات.",
        },
        {
          title: "Fastlane",
          year: 2015,
          url: "https://fastlane.tools/",
          note: "أتمتة عمليات توقيع التطبيقات وتجهيز الإصدارات ورفعها إلى متاجر التطبيقات وتنفيذ خطوات النشر المتكررة.",
        },
        {
          title: "GoRouter",
          year: 2021,
          url: "https://pub.dev/packages/go_router",
          note: "إدارة التنقل والمسارات والروابط العميقة داخل التطبيقات وتنظيم الانتقال بين الشاشات.",
        },
        {
          title: "Freezed",
          year: 2020,
          url: "https://pub.dev/packages/freezed",
          note: "إنشاء Immutable Classes وUnion Types وتقليل الكود المتكرر وتحسين تنظيم نماذج البيانات.",
        },
        {
          title: "Dart Code Generation",
          year: 2018,
          url: "https://pub.dev/packages/build_runner",
          note: "تشغيل أدوات توليد الكود تلقائيًا لمكتبات Dart وFlutter، مثل توليد ملفات النماذج والـSerialization.",
        },
        {
          title: "JSON Serializable",
          year: 2017,
          url: "https://pub.dev/packages/json_serializable",
          note: "توليد كود تحويل JSON إلى Dart Objects والعكس، لتسهيل التعامل مع البيانات القادمة من APIs.",
        },
        {
          title: "Drift",
          year: 2019,
          url: "https://drift.simonbinder.eu/",
          note: "إدارة قواعد بيانات SQLite محليًا باستخدام Dart، مع دعم الاستعلامات ومراقبة تغير البيانات.",
        },
        {
          title: "Hive",
          year: 2019,
          url: "https://pub.dev/packages/hive",
          note: "تخزين البيانات محليًا بطريقة سريعة داخل تطبيقات Flutter، مع إمكانية حفظ واسترجاع البيانات دون اتصال بالإنترنت.",
        },
        {
          title: "Flutter Secure Storage",
          year: 2019,
          url: "https://pub.dev/packages/flutter_secure_storage",
          note: "تخزين البيانات الحساسة باستخدام آليات التخزين الآمن المتاحة على المنصات، مثل مفاتيح الوصول والبيانات السرية.",
        },
        {
          title: "FlutterFlow",
          year: 2021,
          url: "https://flutterflow.io/",
          note: "منصة Low-Code لبناء تطبيقات Flutter بصريًا مع إمكانية تصدير الكود وربط الواجهات بالخدمات وقواعد البيانات.",
        },
        {
          title: "Sentry",
          year: 2015,
          url: "https://sentry.io/",
          note: "مراقبة أخطاء التطبيقات وتتبع الاستثناءات وتحليل الأعطال ومتابعة المشكلات التي تظهر في بيئة الإنتاج.",
        },
        {
          title: "Charles Proxy",
          year: 2002,
          url: "https://www.charlesproxy.com/",
          note: "فحص وتحليل اتصالات الشبكة وطلبات HTTP وHTTPS أثناء تطوير التطبيقات، وتشخيص مشكلات التكامل والاتصال.",
        },
        {
          title: "Wireshark",
          year: 1998,
          url: "https://www.wireshark.org/",
          note: "تحليل حركة الشبكة وتشخيص مشكلات الاتصال والبروتوكولات وفحص الاتصالات بين التطبيق والخدمات الخارجية.",
        },
        {
          title: "Maestro",
          year: 2022,
          url: "https://maestro.mobile.dev/",
          note: "أتمتة اختبارات واجهات وتدفقات تطبيقات الموبايل، مثل تسجيل الدخول والتنقل وإتمام العمليات الأساسية.",
        },
        {
          title: "Patrol",
          year: 2022,
          url: "https://patrol.leancode.co/",
          note: "اختبار تطبيقات Flutter من خلال اختبارات التكامل والتفاعل مع عناصر الواجهة والتحقق من سلوك التطبيق على الأجهزة.",
        },
        {
          title: "Mockito",
          year: 2017,
          url: "https://pub.dev/packages/mockito",
          note: "إنشاء Mock Objects لاختبار مكونات التطبيق بصورة مستقلة ومحاكاة الخدمات والاعتماديات الخارجية.",
        },
        {
          title: "Flutter Lints",
          year: 2021,
          url: "https://pub.dev/packages/flutter_lints",
          note: "تطبيق قواعد تحليل الكود وتحسين جودته وتقليل الأخطاء البرمجية والحفاظ على أسلوب كتابة موحد.",
        },
        {
          title: "App Store Connect",
          year: 2018,
          url: "https://appstoreconnect.apple.com/",
          note: "إدارة تطبيقات iOS والإصدارات والاختبارات والنشر على App Store ومتابعة مؤشرات التطبيق.",
        },
        {
          title: "Google Play Console",
          year: 2012,
          url: "https://play.google.com/console/",
          note: "إدارة تطبيقات Android واختبارها ونشرها ومتابعة أدائها ومراجعة تقارير الأعطال والتقييمات.",
        },
        {
          title: "Android Studio Profiler",
          year: 2017,
          url: "https://developer.android.com/studio/profile",
          note: "تحليل أداء تطبيقات Android واستهلاك CPU والذاكرة والشبكة والطاقة لتحديد الاختناقات وتحسين الأداء.",
        },
        {
          title: "Shorebird",
          year: 2023,
          url: "https://shorebird.dev/",
          note: "إدارة تحديثات كود Flutter وإصلاحات التطبيقات من خلال آلية Code Push وفق سياسات المنصات ومتطلبات متاجر التطبيقات.",
        },
      ],

      ai: [
        {
          title: "GitHub Copilot",
          year: 2021,
          url: "https://github.com/features/copilot",
          note: "مساعد برمجي داخل بيئات التطوير يساعد في كتابة Dart وFlutter، وإكمال الكود، وإنشاء الاختبارات، وشرح الملفات، ومراجعة التعديلات وتنفيذ مهام تطوير متعددة الخطوات.",
        },
        {
          title: "ChatGPT",
          year: 2022,
          url: "https://chatgpt.com/",
          note: "مساعد عام لمطور Flutter في تحويل متطلبات التطبيق إلى خطة تنفيذ، وتخطيط Architecture، وشرح Dart وWidgets، وكتابة أمثلة للكود، وتحليل الأخطاء واقتراح الاختبارات وتحسينات الأداء.",
        },
        {
          title: "Cursor",
          year: 2023,
          url: "https://cursor.com/",
          note: "محرر أكواد مدعوم بالذكاء الاصطناعي يساعد مطور Flutter على فهم المشروع بالكامل، وتعديل عدة ملفات مترابطة، وإعادة هيكلة الكود، وبناء Features وتحليل الأخطاء.",
        },
        {
          title: "Gemini Code Assist",
          year: 2024,
          url: "https://codeassist.google/",
          note: "مساعد برمجي من Google يعمل داخل بيئات التطوير، ويساعد في كتابة Dart وFlutter وشرح الأكواد وتحليل الأخطاء وتوليد الاختبارات.",
        },
        {
          title: "Claude Code",
          year: 2025,
          url: "https://www.anthropic.com/claude-code",
          note: "Coding Agent يعمل من Terminal وبيئة التطوير، ويمكنه تحليل مشروع Flutter وتعديل ملفات Dart وتشغيل الاختبارات وأوامر التحليل وإصلاح الأخطاء وتنفيذ مهام تطوير متعددة الخطوات.",
        },
        {
          title: "OpenAI Codex",
          year: 2025,
          url: "https://openai.com/codex/",
          note: "وكيل برمجي يساعد في تنفيذ مهام تطوير Flutter داخل بيئة عمل، مثل بناء Features وتعديل ملفات Dart وتشغيل الاختبارات وتحليل الأخطاء وتجهيز تغييرات قابلة للمراجعة.",
        },
        {
          title: "Google Antigravity",
          year: 2025,
          url: "https://antigravity.google/",
          note: "منصة Agentic Development من Google تساعد المطور على تفويض مهام تطوير Flutter إلى وكلاء AI، مثل بناء الشاشات وتعديل الكود وتشغيل الاختبارات والتحقق من النتائج.",
        },
        {
          title: "FlutterGo",
          year: 2026,
          url: "https://fluttergo.ai/",
          note: "منصة Prompt-to-Flutter App Builder تنشئ تطبيقات Android وiOS من وصف نصي. يصف المستخدم فكرة التطبيق والشاشات والوظائف المطلوبة، فيخطط AI للتطبيق وينشئ شاشاته وكود Flutter وDart الحقيقي، ثم يشغله في Preview ويفحص الكود ويصلح الأخطاء، مع إمكانية تعديل المشروع وتصديره ونشره.",
        },
        {
          title: "Nowa",
          year: 2026,
          url: "https://nowa.dev/",
          note: "منصة AI Flutter App Builder تحول فكرة التطبيق إلى شاشات ومنطق وبيانات فعلية باستخدام Flutter وDart. يمكن بناء التطبيق بالبرومبت، ثم تعديل الواجهات بصريًا أو بالمحادثة، وتشغيله على Android وiOS وتصدير كود Flutter كامل لمتابعة التطوير خارجيًا.",
        },
        {
          title: "Sparkles Build",
          year: 2026,
          url: "https://sparkles.build/",
          note: "منصة Prompt-to-App متخصصة في إنشاء تطبيقات موبايل Native باستخدام Flutter. تحول وصف الفكرة إلى مشروع Android وiOS، وتتيح معاينة التطبيق وتطويره بالمحادثة وتعديل الكود ثم تجهيزه للنشر على Google Play وApp Store.",
        },
        {
          title: "FlutterFlow AI App Builder",
          year: 2026,
          url: "https://flutterflow.io/ai",
          note: "منصة لبناء تطبيقات Flutter من وصف نصي باللغة الطبيعية. يصف المستخدم فكرة التطبيق والشاشات والوظائف والتصميم المطلوب، فينشئ AI نسخة أولية من التطبيق، ويمكن متابعة تعديلها بالمحادثة ومراجعة الشاشات والتغييرات قبل اعتمادها داخل المشروع.",
        },
        {
          title: "FlutterFlow Designer",
          year: 2026,
          url: "https://www.flutterflow.io/studio/ai",
          note: "أداة AI لتوليد تصميمات تطبيقات متعددة الشاشات من Prompt، مع تنظيم الصفحات والتنقل والـTheme. يمكن تعديل التصميمات بصريًا ثم نقلها إلى بيئة FlutterFlow لاستكمال تطوير التطبيق.",
        },
        {
          title: "Dart and Flutter MCP Server",
          year: 2026,
          url: "https://docs.flutter.dev/ai",
          note: "خادم MCP يربط مساعدات البرمجة بمشروع Flutter وDart، ويتيح لها استخدام أدوات التحليل وتشخيص الأخطاء وتشغيل الاختبارات وفحص حالة التطبيق والتعامل مع أدوات التطوير الرسمية.",
        },
        {
          title: "Flutter Agent Skills",
          year: 2026,
          url: "https://docs.flutter.dev/ai",
          note: "مهارات وإرشادات مخصصة لوكلاء AI تساعدهم على اتباع ممارسات Flutter وDart، مثل بناء Responsive Layouts وإدارة الحالة وكتابة Widget Tests وتحسين إمكانية الوصول.",
        },
        {
          title: "Flutter Accessibility Agent",
          year: 2026,
          url: "https://docs.flutter.dev/ai",
          note: "وكيل متخصص يساعد في مراجعة إمكانية الوصول داخل تطبيقات Flutter، واكتشاف مشكلات الواجهات واقتراح إصلاحات تتعلق بالتباين والتنقل وتجربة المستخدم.",
        },
        {
          title: "Firebase AI Logic",
          year: 2025,
          url: "https://firebase.google.com/products/ai",
          note: "مجموعة أدوات لدمج قدرات نماذج الذكاء الاصطناعي داخل تطبيقات Flutter من خلال Firebase، مثل المحادثة وتوليد المحتوى وتحليل الصور، مع إدارة الاتصال بالنماذج من داخل التطبيق.",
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
        title: "Build Your First Flutter Application",
        url: "https://docs.flutter.dev/get-started/codelab",
        note: "إنشاء تطبيق Flutter بسيط باستخدام Dart والتعرف على Widgets وScaffolds وLayouts وإدارة الملفات.",
      },
      {
        id: "practice-2",
        title: "Responsive UI Development",
        url: "https://docs.flutter.dev/ui/adaptive-responsive",
        note: "تصميم واجهات متجاوبة تعمل على الهواتف والأجهزة اللوحية والشاشات المختلفة.",
      },
      {
        id: "practice-3",
        title: "Flutter Navigation Project",
        url: "https://docs.flutter.dev/ui/navigation",
        note: "تنفيذ التنقل بين الشاشات باستخدام Navigator وRoutes وتمرير البيانات بين الصفحات.",
      },
      {
        id: "practice-4",
        title: "State Management Implementation",
        url: "https://docs.flutter.dev/data-and-backend/state-mgmt",
        note: "تطبيق إدارة الحالة باستخدام Provider أو Riverpod أو Bloc وفهم متى يتم استخدام كل أسلوب.",
      },
      {
        id: "practice-5",
        title: "REST API Integration",
        url: "https://docs.flutter.dev/cookbook/networking/fetch-data",
        note: "ربط التطبيق بواجهات REST API باستخدام HTTP ومعالجة JSON وعرض البيانات داخل الواجهات.",
      },
      {
        id: "practice-6",
        title: "Authentication System",
        url: "https://firebase.google.com/docs/auth",
        note: "إنشاء نظام تسجيل دخول وإنشاء حساب واستعادة كلمة المرور باستخدام Firebase Authentication.",
      },
      {
        id: "practice-7",
        title: "Local Data Storage",
        url: "https://docs.flutter.dev/cookbook/persistence",
        note: "تنفيذ تخزين البيانات محليًا باستخدام SharedPreferences وSQLite وHive.",
      },
      {
        id: "practice-8",
        title: "E-commerce Flutter Application",
        url: "https://docs.flutter.dev/",
        note: "إنشاء متجر إلكتروني يحتوي على المنتجات والتصنيفات وسلة المشتريات وتفاصيل المنتج وإتمام الطلب.",
      },
      {
        id: "practice-9",
        title: "Firebase Cloud Firestore Integration",
        url: "https://firebase.google.com/docs/firestore",
        note: "ربط التطبيق بقاعدة بيانات Firestore وتنفيذ عمليات إضافة وتعديل وحذف واسترجاع البيانات.",
      },
      {
        id: "practice-10",
        title: "Push Notifications",
        url: "https://firebase.google.com/docs/cloud-messaging/flutter/client",
        note: "إضافة إشعارات Push Notifications باستخدام Firebase Cloud Messaging وإدارة استقبال الإشعارات.",
      },
      {
        id: "practice-11",
        title: "Maps and Location Integration",
        url: "https://pub.dev/packages/google_maps_flutter",
        note: "دمج Google Maps وتحديد المواقع وعرض الخرائط والتعامل مع صلاحيات الموقع.",
      },
      {
        id: "practice-12",
        title: "Camera and Image Upload",
        url: "https://docs.flutter.dev/cookbook/plugins/picture-using-camera",
        note: "استخدام الكاميرا ومعرض الصور واختيار الصور ورفعها إلى Backend أو Cloud Storage.",
      },
      {
        id: "practice-13",
        title: "Clean Architecture Implementation",
        url: "https://docs.flutter.dev/app-architecture",
        note: "تنظيم التطبيق باستخدام Presentation وDomain وData Layers وفصل المسؤوليات وتحسين قابلية الاختبار والصيانة.",
      },
      {
        id: "practice-14",
        title: "Bloc Architecture Project",
        url: "https://bloclibrary.dev/",
        note: "إنشاء تطبيق باستخدام BLoC وCubit لإدارة الحالة وفصل منطق الأعمال عن واجهة المستخدم.",
      },
      {
        id: "practice-15",
        title: "Riverpod State Management",
        url: "https://riverpod.dev/",
        note: "تطبيق Riverpod لإدارة الحالة والاعتماديات والتعامل مع البيانات غير المتزامنة.",
      },
      {
        id: "practice-16",
        title: "SQLite Database Application",
        url: "https://pub.dev/packages/sqflite",
        note: "إنشاء تطبيق لإدارة البيانات محليًا باستخدام SQLite وتنفيذ عمليات CRUD.",
      },
      {
        id: "practice-17",
        title: "Payment Gateway Integration",
        url: "https://docs.stripe.com/",
        note: "تنفيذ تجربة دفع إلكتروني وربط Flutter بخدمة دفع من خلال Backend آمن.",
      },
      {
        id: "practice-18",
        title: "Flutter Animations Project",
        url: "https://docs.flutter.dev/ui/animations",
        note: "إنشاء حركات انتقالية وتفاعلية باستخدام AnimationController وImplicit Animations.",
      },
      {
        id: "practice-19",
        title: "Unit and Widget Testing",
        url: "https://docs.flutter.dev/testing",
        note: "كتابة اختبارات Unit وWidget للتأكد من صحة منطق التطبيق وسلوك عناصر الواجهة.",
      },
      {
        id: "practice-20",
        title: "Integration Testing",
        url: "https://docs.flutter.dev/testing/integration-tests",
        note: "اختبار رحلة المستخدم الكاملة والتأكد من عمل الشاشات والعمليات والتكاملات معًا.",
      },
      {
        id: "practice-21",
        title: "Flutter Performance Optimization",
        url: "https://docs.flutter.dev/perf",
        note: "تحليل أداء التطبيق وتحسين سرعة الواجهات وتقليل عمليات إعادة البناء واستهلاك الذاكرة.",
      },
      {
        id: "practice-22",
        title: "Offline-First Flutter Application",
        url: "https://docs.flutter.dev/app-architecture/design-patterns/offline-first",
        note: "إنشاء تطبيق يعمل دون اتصال بالإنترنت مع تخزين البيانات محليًا ومزامنتها عند عودة الاتصال.",
      },
      {
        id: "practice-23",
        title: "Deep Linking Implementation",
        url: "https://docs.flutter.dev/ui/navigation/deep-linking",
        note: "تنفيذ Deep Links لفتح شاشات محددة داخل التطبيق من روابط خارجية.",
      },
      {
        id: "practice-24",
        title: "Internationalization and Localization",
        url: "https://docs.flutter.dev/ui/internationalization",
        note: "دعم اللغات العربية والإنجليزية وإعداد RTL وترجمة النصوص والتعامل مع اختلاف تنسيقات التاريخ والعملات.",
      },
      {
        id: "practice-25",
        title: "Android and iOS Deployment",
        url: "https://docs.flutter.dev/deployment",
        note: "تجهيز التطبيق للإصدار النهائي وإنشاء ملفات البناء وإعداد متطلبات النشر على Google Play وApp Store.",
      },
      {
        id: "practice-26",
        title: "CI/CD for Flutter Applications",
        url: "https://docs.flutter.dev/deployment/cd",
        note: "إعداد عمليات البناء والاختبار والنشر الآلي باستخدام GitHub Actions أو Codemagic.",
      },
      {
        id: "practice-27",
        title: "Firebase Crashlytics Integration",
        url: "https://firebase.google.com/docs/crashlytics/flutter/get-started",
        note: "إضافة Crashlytics لمتابعة الأعطال وتحليل تقارير الأخطاء بعد نشر التطبيق.",
      },
      {
        id: "practice-28",
        title: "Custom Flutter Package Development",
        url: "https://docs.flutter.dev/packages-and-plugins/developing-packages",
        note: "إنشاء Package قابلة لإعادة الاستخدام وتنظيم الكود وتوثيقها وإتاحتها للمشروعات الأخرى.",
      },
      {
        id: "practice-29",
        title: "Native Platform Integration",
        url: "https://docs.flutter.dev/platform-integration",
        note: "ربط Flutter بخصائص Android وiOS باستخدام Platform Channels عند الحاجة إلى وظائف Native.",
      },
      {
        id: "practice-30",
        title: "Complete Flutter Portfolio Project",
        url: "https://github.com/",
        note: "إنشاء تطبيق متكامل باستخدام Flutter وDart وAPI وState Management وDatabase وAuthentication وTesting وتوثيق المشروع ورفعه على GitHub.",
      },
    ],

    /* -------------------------------------------------------
     * TROUBLESHOOTING
     * المشاكل والحلول
     * ----------------------------------------------------- */

    troubleshooting: [
      {
        id: "troubleshooting-1",
        title: "Flutter SDK Not Found",
        url: "https://docs.flutter.dev/install",
        note: "مراجعة تثبيت Flutter SDK وإعداد PATH والتأكد من إمكانية تشغيل أوامر Flutter من Terminal.",
      },
      {
        id: "troubleshooting-2",
        title: "Flutter Doctor Errors",
        url: "https://docs.flutter.dev/reference/flutter-cli",
        note: "تشغيل flutter doctor ومراجعة المشكلات المتعلقة بـ Android Studio وXcode وSDKs وبيئة التطوير.",
      },
      {
        id: "troubleshooting-3",
        title: "Pub Get Dependency Errors",
        url: "https://dart.dev/tools/pub",
        note: "مراجعة pubspec.yaml وإصدارات الحزم والتعارضات بين Dependencies وتحديث الاعتماديات المتوافقة.",
      },
      {
        id: "troubleshooting-4",
        title: "Gradle Build Failed",
        url: "https://docs.flutter.dev/deployment/android",
        note: "مراجعة إعدادات Gradle وإصدارات Android Gradle Plugin وJDK وتوافق إعدادات البناء.",
      },
      {
        id: "troubleshooting-5",
        title: "CocoaPods Installation Errors",
        url: "https://guides.cocoapods.org/",
        note: "مراجعة إعدادات CocoaPods وإصدارات Ruby وXcode والاعتماديات الخاصة بمنصة iOS.",
      },
      {
        id: "troubleshooting-6",
        title: "RenderFlex Overflow Error",
        url: "https://docs.flutter.dev/ui/layout",
        note: "مراجعة قيود Layout واستخدام Expanded وFlexible وSingleChildScrollView لتجنب تجاوز العناصر لمساحة الشاشة.",
      },
      {
        id: "troubleshooting-7",
        title: "Null Check Operator Used on a Null Value",
        url: "https://dart.dev/null-safety",
        note: "مراجعة التعامل مع Nullable Variables واستخدام Null Safety والتحقق من القيم قبل الوصول إليها.",
      },
      {
        id: "troubleshooting-8",
        title: "setState Called After Dispose",
        url: "https://api.flutter.dev/flutter/widgets/State/setState.html",
        note: "التأكد من دورة حياة Widget والتحقق من mounted قبل تحديث الحالة وإلغاء العمليات غير المكتملة عند التخلص من الشاشة.",
      },
      {
        id: "troubleshooting-9",
        title: "Widget Rebuild Performance Issues",
        url: "https://docs.flutter.dev/perf/best-practices",
        note: "تقليل عمليات إعادة البناء غير الضرورية وتقسيم Widgets واستخدام const وتحسين إدارة الحالة.",
      },
      {
        id: "troubleshooting-10",
        title: "API Request Failed",
        url: "https://docs.flutter.dev/cookbook/networking/fetch-data",
        note: "فحص عنوان API والاتصال بالإنترنت وHTTP Status Codes وإعدادات الخادم وطريقة معالجة Exceptions.",
      },
      {
        id: "troubleshooting-11",
        title: "JSON Parsing Errors",
        url: "https://dart.dev/libraries/dart-convert",
        note: "مراجعة شكل JSON والحقول المطلوبة وأنواع البيانات والتعامل مع القيم الاختيارية والاستجابات غير المتوقعة.",
      },
      {
        id: "troubleshooting-12",
        title: "Firebase Configuration Problems",
        url: "https://firebase.google.com/docs/flutter/setup",
        note: "مراجعة إعداد Firebase وتكوين ملفات المنصات وملف firebase_options.dart وتوافق الحزم.",
      },
      {
        id: "troubleshooting-13",
        title: "Firebase Authentication Errors",
        url: "https://firebase.google.com/docs/auth/flutter/start",
        note: "مراجعة إعدادات Authentication وطرق تسجيل الدخول وبيانات المستخدم وأكواد أخطاء المصادقة.",
      },
      {
        id: "troubleshooting-14",
        title: "Firestore Permission Denied",
        url: "https://firebase.google.com/docs/firestore/security/get-started",
        note: "مراجعة Firestore Security Rules وصلاحيات المستخدم والتحقق من شروط الوصول إلى البيانات.",
      },
      {
        id: "troubleshooting-15",
        title: "Image Loading Failures",
        url: "https://docs.flutter.dev/cookbook/images/network-image",
        note: "مراجعة روابط الصور والاتصال بالإنترنت وصلاحيات الشبكة ومعالجة حالات فشل تحميل الصور.",
      },
      {
        id: "troubleshooting-16",
        title: "Android Permissions Not Working",
        url: "https://developer.android.com/guide/topics/permissions/overview",
        note: "مراجعة AndroidManifest.xml وصلاحيات التطبيق وطريقة طلب Runtime Permissions.",
      },
      {
        id: "troubleshooting-17",
        title: "iOS Permission Configuration Errors",
        url: "https://developer.apple.com/documentation/bundleresources/information-property-list",
        note: "مراجعة إعدادات Info.plist ورسائل توضيح استخدام الكاميرا والموقع والميكروفون.",
      },
      {
        id: "troubleshooting-18",
        title: "App Crash on Startup",
        url: "https://docs.flutter.dev/testing/errors",
        note: "تحليل سجلات التشغيل ومراجعة تهيئة الخدمات والاعتماديات والأخطاء التي تحدث قبل تشغيل الواجهة.",
      },
      {
        id: "troubleshooting-19",
        title: "State Management Synchronization Issues",
        url: "https://bloclibrary.dev/",
        note: "مراجعة تدفق الحالة وتحديث البيانات وترتيب العمليات غير المتزامنة وتجنب تعارض الحالات.",
      },
      {
        id: "troubleshooting-20",
        title: "Navigation and Context Errors",
        url: "https://docs.flutter.dev/ui/navigation",
        note: "مراجعة استخدام BuildContext ودورة حياة Widgets وإدارة Navigator وعمليات التنقل بعد انتهاء العمليات غير المتزامنة.",
      },
      {
        id: "troubleshooting-21",
        title: "Memory Leaks",
        url: "https://docs.flutter.dev/perf",
        note: "مراجعة Controllers وStreams وListeners والتأكد من التخلص من الموارد غير المستخدمة في dispose.",
      },
      {
        id: "troubleshooting-22",
        title: "Slow Application Performance",
        url: "https://docs.flutter.dev/perf",
        note: "تحليل الأداء باستخدام Flutter DevTools ومراجعة عمليات البناء والرسوم المتحركة واستهلاك الموارد.",
      },
      {
        id: "troubleshooting-23",
        title: "ListView Scrolling Issues",
        url: "https://api.flutter.dev/flutter/widgets/ListView-class.html",
        note: "مراجعة إعدادات ListView والقيود والارتفاعات واستخدام ListView.builder للقوائم الكبيرة.",
      },
      {
        id: "troubleshooting-24",
        title: "Keyboard Overflow Problems",
        url: "https://api.flutter.dev/flutter/material/Scaffold-class.html",
        note: "مراجعة إعدادات Scaffold وresizeToAvoidBottomInset وإضافة ScrollView لتجنب تداخل لوحة المفاتيح مع المحتوى.",
      },
      {
        id: "troubleshooting-25",
        title: "Arabic RTL Layout Problems",
        url: "https://docs.flutter.dev/ui/internationalization",
        note: "مراجعة Directionality وTextDirection وLocalization والتأكد من توافق عناصر الواجهة مع اتجاه الكتابة العربية.",
      },
      {
        id: "troubleshooting-26",
        title: "App Size Too Large",
        url: "https://docs.flutter.dev/perf/app-size",
        note: "تحليل حجم التطبيق وتقليل الموارد غير المستخدمة واستخدام App Bundles وتحسين ملفات البناء.",
      },
      {
        id: "troubleshooting-27",
        title: "Release Build Crashes",
        url: "https://docs.flutter.dev/testing/build-modes",
        note: "مراجعة إعدادات Release وObfuscation والاعتماديات وإعدادات Android وiOS وتحليل سجلات الأعطال.",
      },
      {
        id: "troubleshooting-28",
        title: "Push Notifications Not Received",
        url: "https://firebase.google.com/docs/cloud-messaging/flutter/client",
        note: "مراجعة إعداد Firebase Cloud Messaging وصلاحيات الإشعارات وDevice Tokens وإعدادات المنصة.",
      },
      {
        id: "troubleshooting-29",
        title: "App Store or Google Play Rejection",
        url: "https://docs.flutter.dev/deployment",
        note: "مراجعة متطلبات النشر وسياسات المتاجر وPrivacy Permissions وApp Metadata وإعدادات الإصدار.",
      },
      {
        id: "troubleshooting-30",
        title: "CI/CD Pipeline Failure",
        url: "https://docs.flutter.dev/deployment/cd",
        note: "مراجعة إعدادات Build Environment وDependencies وSigning Credentials وAutomated Tests وسجلات عملية النشر.",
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
          title: "مراجعة مهام التطوير اليومية",
          url: "https://github.com/",
          note: "مراجعة المهام المسندة إليه على Jira أو GitHub Projects وتحديد أولويات التطوير والـ Bugs المطلوب إصلاحها.",
        },
        {
          id: "junior-day-2",
          title: "تطوير Flutter UI",
          url: "https://docs.flutter.dev/ui",
          note: "تنفيذ الشاشات والمكونات باستخدام Widgets وLayouts وMaterial Design بناءً على تصميمات UI/UX.",
        },
        {
          id: "junior-day-3",
          title: "كتابة كود Dart",
          url: "https://dart.dev/guides",
          note: "كتابة Classes وFunctions وModels وتنظيم الكود باستخدام مبادئ البرمجة الكائنية OOP.",
        },
        {
          id: "junior-day-4",
          title: "ربط الشاشات والتنقل",
          url: "https://docs.flutter.dev/ui/navigation",
          note: "تنفيذ Navigation بين صفحات التطبيق وتمرير البيانات وإدارة Routes.",
        },
        {
          id: "junior-day-5",
          title: "ربط REST APIs",
          url: "https://docs.flutter.dev/cookbook/networking/fetch-data",
          note: "التعامل مع API Endpoints وجلب البيانات وتحويل JSON إلى Models وعرض النتائج داخل التطبيق.",
        },
        {
          id: "junior-day-6",
          title: "إدارة الحالة",
          url: "https://docs.flutter.dev/data-and-backend/state-mgmt",
          note: "تنفيذ تحديثات واجهة المستخدم وإدارة Loading وSuccess وError States باستخدام أسلوب State Management المعتمد في المشروع.",
        },
        {
          id: "junior-day-7",
          title: "إصلاح الأخطاء البرمجية",
          url: "https://docs.flutter.dev/testing/errors",
          note: "مراجعة Flutter Console وDebug Logs واكتشاف الأخطاء وإصلاح المشكلات المتعلقة بالواجهات والبيانات.",
        },
        {
          id: "junior-day-8",
          title: "التعامل مع Git",
          url: "https://git-scm.com/doc",
          note: "تنفيذ Commit وPush وPull وBranch Management ورفع التعديلات ومتابعة Pull Requests.",
        },
        {
          id: "junior-day-9",
          title: "اختبار الشاشات",
          url: "https://docs.flutter.dev/testing",
          note: "اختبار الواجهات على أحجام شاشات مختلفة والتأكد من صحة التفاعل والتنقل وعرض البيانات.",
        },
        {
          id: "junior-day-10",
          title: "التعامل مع Firebase",
          url: "https://firebase.google.com/docs/flutter/setup",
          note: "تنفيذ مهام بسيطة متعلقة بـ Firebase Authentication أو Firestore أو Firebase Storage تحت إشراف الفريق.",
        },
        {
          id: "junior-day-11",
          title: "مراجعة الكود",
          url: "https://dart.dev/effective-dart",
          note: "تحسين تنظيم الكود وتطبيق Dart Formatting ومعالجة ملاحظات Code Review.",
        },
        {
          id: "junior-day-12",
          title: "تحديث حالة المهام",
          url: "https://www.atlassian.com/software/jira",
          note: "تحديث تقدم المهام وتوثيق ما تم إنجازه والمشكلات التي تحتاج إلى مساعدة أو مراجعة.",
        },
      ],

      senior: [
        {
          id: "senior-day-1",
          title: "تخطيط بنية تطبيق Flutter",
          url: "https://docs.flutter.dev/app-architecture",
          note: "تحديد Architecture المناسبة للتطبيق وتنظيم Layers وModules وفصل المسؤوليات لضمان قابلية التوسع والصيانة.",
        },
        {
          id: "senior-day-2",
          title: "مراجعة Technical Requirements",
          url: "https://docs.flutter.dev/",
          note: "تحليل متطلبات المنتج وتحويلها إلى حلول تقنية وتحديد Dependencies والتكاملات والقيود المحتملة.",
        },
        {
          id: "senior-day-3",
          title: "قيادة تطوير الميزات الأساسية",
          url: "https://docs.flutter.dev/",
          note: "الإشراف على تطوير الميزات الرئيسية وتوزيع المهام ومراجعة جودة التنفيذ والتأكد من الالتزام بالمعمارية المعتمدة.",
        },
        {
          id: "senior-day-4",
          title: "إدارة State Management Architecture",
          url: "https://bloclibrary.dev/",
          note: "اختيار وإدارة حلول State Management المناسبة ومراجعة تدفق البيانات وتقليل الترابط بين مكونات التطبيق.",
        },
        {
          id: "senior-day-5",
          title: "مراجعة Backend Integration",
          url: "https://docs.flutter.dev/cookbook/networking",
          note: "مراجعة تكامل التطبيق مع APIs والتعامل مع Authentication وError Handling وCaching وأمان الاتصال.",
        },
        {
          id: "senior-day-6",
          title: "تحسين الأداء واستهلاك الموارد",
          url: "https://docs.flutter.dev/perf",
          note: "تحليل أداء التطبيق باستخدام DevTools ومراجعة Rendering وMemory Usage وStartup Time ومعالجة Bottlenecks.",
        },
        {
          id: "senior-day-7",
          title: "مراجعة Code Quality",
          url: "https://dart.dev/effective-dart",
          note: "مراجعة Pull Requests والتأكد من جودة الكود والالتزام بالمعايير البرمجية وقابلية الاختبار والصيانة.",
        },
        {
          id: "senior-day-8",
          title: "إدارة Testing Strategy",
          url: "https://docs.flutter.dev/testing",
          note: "تحديد استراتيجية Unit وWidget وIntegration Testing ومراجعة تغطية الاختبارات للوظائف الأساسية.",
        },
        {
          id: "senior-day-9",
          title: "إدارة Firebase Services",
          url: "https://firebase.google.com/docs/flutter/setup",
          note: "مراجعة التكامل مع Firebase Authentication وFirestore وCloud Messaging وCrashlytics وضمان صحة إعداداتها.",
        },
        {
          id: "senior-day-10",
          title: "اجتماع مع Backend وProduct Teams",
          url: "https://www.atlassian.com/agile",
          note: "مناقشة متطلبات الميزات والتكاملات وتنسيق مواعيد التسليم ومعالجة الاعتماديات بين فرق العمل.",
        },
        {
          id: "senior-day-11",
          title: "إدارة App Release",
          url: "https://docs.flutter.dev/deployment",
          note: "مراجعة إصدارات Android وiOS والتأكد من نجاح الاختبارات وتجهيز ملفات البناء ومتطلبات النشر.",
        },
        {
          id: "senior-day-12",
          title: "إدارة CI/CD Pipeline",
          url: "https://docs.flutter.dev/deployment/cd",
          note: "مراجعة عمليات البناء والاختبار والنشر الآلي وإعدادات Signing وEnvironment Variables.",
        },
        {
          id: "senior-day-13",
          title: "تحليل Production Issues",
          url: "https://firebase.google.com/docs/crashlytics",
          note: "متابعة تقارير Crashlytics وتحليل الأعطال ومشكلات المستخدمين وتحديد أولويات الإصلاح.",
        },
        {
          id: "senior-day-14",
          title: "مراجعة Security & Data Handling",
          url: "https://owasp.org/www-project-mobile-top-10/",
          note: "مراجعة حماية البيانات وإدارة الجلسات والتخزين الآمن والاتصالات مع الخدمات الخارجية.",
        },
        {
          id: "senior-day-15",
          title: "إدارة Technical Debt",
          url: "https://docs.flutter.dev/app-architecture",
          note: "تحديد أجزاء الكود التي تحتاج إلى Refactoring وتحسين البنية التقنية وتقليل التعقيد البرمجي.",
        },
        {
          id: "senior-day-16",
          title: "Mentoring & Team Development",
          url: "https://dart.dev/effective-dart",
          note: "توجيه Flutter Developers الأقل خبرة ومشاركة المعرفة ومراجعة الحلول التقنية وتحسين مستوى الفريق.",
        },
        {
          id: "senior-day-17",
          title: "تقييم Packages & Dependencies",
          url: "https://pub.dev/",
          note: "تقييم الحزم المستخدمة ومراجعة التوافق والصيانة والأمان والأداء قبل اعتماد أي Dependency جديدة.",
        },
        {
          id: "senior-day-18",
          title: "تطوير Technical Roadmap",
          url: "https://www.atlassian.com/agile/project-management",
          note: "تحديد أولويات التطوير والتحسينات التقنية وتقدير الجهد والموارد ومتابعة تنفيذ الخطة مع الفريق.",
        },
      ],
      aiAssisted: {
  research: {
    title: "Research with AI",
    description: "استخدام أدوات AI للبحث في Flutter وDart ومقارنة المكتبات والحلول المعمارية وفهم متطلبات تطوير تطبيقات الموبايل.",
    days: [
      {
        id: "ai-research-1",
        title: "Research Flutter Packages and Dependencies",
        url: "https://pub.dev/",
        note: "يستخدم Flutter Developer أدوات ChatGPT أو Claude لمقارنة Flutter Packages على pub.dev من حيث الوظائف والتوافق مع إصدارات Flutter وDart وعدد الاعتماديات، ثم يراجع Package Documentation وChangelog قبل اختيار المكتبة المناسبة.",
      },
      {
        id: "ai-research-2",
        title: "Research State Management Solutions",
        url: "https://docs.flutter.dev/data-and-backend/state-mgmt",
        note: "يستخدم ChatGPT أو Claude لمقارنة حلول State Management مثل Riverpod وBloc وProvider وGetX، وتحليل مدى ملاءمة كل حل لحجم التطبيق وطريقة تنظيم الكود، ثم يرجع إلى التوثيق الرسمي للمكتبات قبل اعتماد الاختيار.",
      },
      {
        id: "ai-research-3",
        title: "Research Flutter Architecture Patterns",
        url: "https://docs.flutter.dev/app-architecture",
        note: "يستخدم Claude أو ChatGPT لدراسة Clean Architecture وMVVM وRepository Pattern وFeature-Based Structure، ومقارنة طرق فصل UI وBusiness Logic وData Layer، ثم يراجع التوصيات وفق Flutter Architecture Recommendations.",
      },
      {
        id: "ai-research-4",
        title: "Research API Integration and Networking",
        url: "https://pub.dev/packages/dio",
        note: "يستخدم ChatGPT أو Claude لمقارنة طرق التعامل مع REST APIs باستخدام Dio وhttp، والبحث في Interceptors وAuthentication وError Handling وRequest Cancellation، ثم يتحقق من تفاصيل التنفيذ من التوثيق الرسمي للحزم.",
      },
      {
        id: "ai-research-5",
        title: "Research Firebase Integration",
        url: "https://firebase.google.com/docs/flutter/setup",
        note: "يستخدم Gemini أو ChatGPT لفهم خدمات Firebase المناسبة للتطبيق مثل Authentication وCloud Firestore وCloud Messaging وCrashlytics، ومقارنة طريقة دمجها مع Flutter، ثم يراجع إعدادات كل خدمة من Firebase Documentation.",
      },
    ],
  },

  analysis: {
    title: "Analysis with AI",
    description: "استخدام أدوات AI لتحليل كود Flutter وأداء التطبيق والأخطاء واستهلاك الموارد ومراجعة جودة التنفيذ.",
    days: [
      {
        id: "ai-analysis-1",
        title: "Analyze Flutter Project Structure",
        url: "https://docs.flutter.dev/app-architecture",
        note: "يستخدم GitHub Copilot Chat أو Claude Code لتحليل ملفات Flutter Project ومراجعة تنظيم Features وScreens وWidgets وServices وRepositories، واكتشاف تكرار الكود أو ضعف الفصل بين المسؤوليات، ثم يقارن النتائج بالـ Architecture المعتمدة في المشروع.",
      },
      {
        id: "ai-analysis-2",
        title: "Analyze Flutter Runtime Errors",
        url: "https://docs.flutter.dev/testing/errors",
        note: "يستخدم ChatGPT أو Claude لتحليل Flutter Exceptions وDart Stack Traces ورسائل Debug Console، وتحديد الأسباب المحتملة لمشكلات مثل Null Check Errors وWidget Lifecycle Issues، ثم يعيد إنتاج المشكلة ويتحقق من الحل داخل Flutter Debugger.",
      },
      {
        id: "ai-analysis-3",
        title: "Analyze App Performance",
        url: "https://docs.flutter.dev/perf",
        note: "يستخدم Flutter DevTools مع ChatGPT أو Claude لتحليل Performance Timeline وWidget Rebuilds وMemory Usage وFrame Rendering، وتفسير النتائج وتحديد أسباب Jank أو Excessive Rebuilds، ثم يتحقق من التحسين باستخدام Performance Profiling.",
      },
      {
        id: "ai-analysis-4",
        title: "Analyze State Management Issues",
        url: "https://riverpod.dev/",
        note: "يستخدم GitHub Copilot Chat أو Claude لتحليل Provider Dependencies وState Updates وAsync States في Riverpod أو Bloc، واكتشاف احتمالات Stale State أو Unnecessary Rebuilds أو مشاكل إدارة دورة حياة البيانات، ثم يختبر السلوك داخل التطبيق.",
      },
      {
        id: "ai-analysis-5",
        title: "Analyze Flutter Test Failures",
        url: "https://docs.flutter.dev/testing",
        note: "يستخدم GitHub Copilot Chat أو ChatGPT لتحليل Unit Test وWidget Test وIntegration Test Failures، وربط رسائل الخطأ بالكود المتأثر، ثم يشغل flutter test ويتحقق من نجاح الاختبارات بعد الإصلاح.",
      },
    ],
  },

  production: {
    title: "Production with AI",
    description: "استخدام أدوات AI للمساعدة في كتابة Dart Code وإنشاء Widgets ودمج APIs وإعداد الاختبارات وتحسين تطبيقات Flutter.",
    days: [
      {
        id: "ai-production-1",
        title: "Generate Flutter UI Widgets",
        url: "https://docs.flutter.dev/ui",
        note: "يستخدم Cursor أو GitHub Copilot لإنشاء Flutter Widgets وLayouts باستخدام Row وColumn وStack وListView وCustomScrollView، وتحويل متطلبات التصميم إلى Dart Code، ثم يراجع Responsive Behavior وإمكانية إعادة استخدام Components.",
      },
      {
        id: "ai-production-2",
        title: "Implement State Management",
        url: "https://riverpod.dev/",
        note: "يستخدم Claude Code أو Cursor لإنشاء Riverpod Providers أو Bloc/Cubit Classes وربطها بالـ UI وإدارة Loading وSuccess وError States، ثم يشغل الاختبارات ويتأكد من صحة State Transitions وعدم وجود Memory Leaks.",
      },
      {
        id: "ai-production-3",
        title: "Build REST API Integration",
        url: "https://pub.dev/packages/dio",
        note: "يستخدم GitHub Copilot أو Claude Code لإنشاء API Services وDio Clients وRequest Interceptors وData Models، وتحويل JSON Responses إلى Dart Classes، ثم يختبر Requests وAuthentication وError Handling باستخدام API Test Environment.",
      },
      {
        id: "ai-production-4",
        title: "Generate Flutter Unit and Widget Tests",
        url: "https://docs.flutter.dev/testing",
        note: "يستخدم GitHub Copilot أو Qodo لتوليد Unit Tests وWidget Tests للحالات الأساسية والـ Edge Cases، ثم يشغل flutter test ويراجع Test Coverage ويتأكد من أن الاختبارات تتحقق من السلوك المتوقع فعلًا.",
      },
      {
        id: "ai-production-5",
        title: "Implement Firebase Features",
        url: "https://firebase.google.com/docs/flutter/setup",
        note: "يستخدم Cursor أو Claude Code لإنشاء Firebase Integration Code لخدمات Authentication وCloud Firestore وFirebase Cloud Messaging، ثم يختبر عمليات تسجيل الدخول وقراءة البيانات وإرسال الإشعارات باستخدام Firebase Test Environment.",
      },
      {
        id: "ai-production-6",
        title: "Optimize Flutter Application Performance",
        url: "https://docs.flutter.dev/perf",
        note: "يستخدم Claude Code أو GitHub Copilot لإعادة تنظيم Widgets وتقليل Unnecessary Rebuilds وتحسين Image Loading وList Rendering، ثم يقارن الأداء قبل وبعد التعديلات باستخدام Flutter DevTools في Profile Mode.",
      },
      {
        id: "ai-production-7",
        title: "Prepare App Release Configuration",
        url: "https://docs.flutter.dev/deployment",
        note: "يستخدم GitHub Copilot أو Claude Code لمراجعة Android وiOS Release Configurations وتجهيز Build Scripts وEnvironment Variables وVersioning، ثم ينفذ flutter build appbundle أو flutter build ipa ويتحقق من إعدادات التوقيع والأمان قبل النشر.",
      },
    ],
  },

  automation: {
    title: "Automation with AI",
    description: "ربط أدوات AI بأنظمة تطوير Flutter لأتمتة مراجعة الكود وتحليل الأخطاء والاختبارات والتوثيق وإجراءات النشر.",
    days: [
      {
        id: "ai-automation-1",
        title: "Automate Pull Request Code Reviews",
        url: "https://www.coderabbit.ai/",
        note: "يربط GitHub مع CodeRabbit لمراجعة Pull Requests الخاصة بمشروعات Flutter وDart واكتشاف مشكلات الكود والـ Bugs المحتملة، ثم يراجع المطور التعليقات ويعتمد التعديلات المناسبة قبل Merge.",
      },
      {
        id: "ai-automation-2",
        title: "Automate Flutter Test Execution",
        url: "https://docs.github.com/en/actions",
        note: "يستخدم GitHub Actions لتشغيل flutter analyze وflutter test تلقائيًا عند Push أو Pull Request، ويمكن إضافة GitHub Copilot أو OpenAI API لتلخيص نتائج الفشل وإرسال تقرير إلى فريق التطوير.",
      },
      {
        id: "ai-automation-3",
        title: "Automate Crash Report Analysis",
        url: "https://firebase.google.com/docs/crashlytics",
        note: "يربط Firebase Crashlytics مع n8n وOpenAI API أو Claude API لجمع Crash Reports وتصنيف الأخطاء وتلخيص Stack Traces وتحديد الإصدارات المتأثرة، ثم يرسل تقريرًا للفريق مع رابط المشكلة الأصلية.",
      },
      {
        id: "ai-automation-4",
        title: "Automate Flutter Documentation",
        url: "https://n8n.io/",
        note: "يستخدم n8n مع GitHub API وClaude API أو OpenAI API لتحليل التغييرات في Dart Files وFlutter Features وإنشاء مسودات لتحديث README وAPI Documentation وRelease Notes، ثم يرسلها للمطور لمراجعتها قبل النشر.",
      },
      {
        id: "ai-automation-5",
        title: "Automate Flutter Build and Release Pipeline",
        url: "https://shorebird.dev/",
        note: "يستخدم GitHub Actions مع Fastlane لأتمتة Build وSigning وDistribution لتطبيقات Android وiOS، ويمكن استخدام Claude API لتلخيص نتائج الـ Pipeline وأخطاء البناء، مع اشتراط مراجعة المطور قبل إصدار النسخة النهائية.",
      },
    ],
        },
  appBuilder: {
  title: "AI App Builder Workflow",
  description: "استخدام منصات إنشاء التطبيقات بالذكاء الاصطناعي لتحويل فكرة التطبيق ووصف الوظائف والتصميم إلى تطبيق قابل للتشغيل، ثم تخصيصه وربطه بالخدمات واختباره وتجهيزه للنشر.",

  days: [
    {
      id: "ai-app-builder-1",
      title: "Generate Mobile App from a Product Idea",
      url: "https://www.flutterflow.io/ai",
      note: "يستخدم Flutter Developer منصة FlutterFlow AI Gen لتحويل وصف فكرة التطبيق إلى مسودة تطبيق تحتوي على Screens وNavigation وUI Components، مثل تطبيق متجر إلكتروني أو حجز مواعيد، ثم يراجع تدفق المستخدم والصفحات الناتجة ويعدلها لتتوافق مع متطلبات المشروع.",
    },
    {
      id: "ai-app-builder-2",
      title: "Generate Application UI and Screens",
      url: "https://www.flutterflow.io/",
      note: "يستخدم FlutterFlow لإنشاء واجهات التطبيق وصفحاته من خلال AI Page Generation وVisual Editor، مثل Login وSign Up وHome وProfile وProduct Details، ثم يخصص الألوان والخطوط وResponsive Layout وReusable Components.",
    },
    {
      id: "ai-app-builder-3",
      title: "Generate App Navigation and User Flows",
      url: "https://www.flutterflow.io/",
      note: "يستخدم FlutterFlow لإعداد Navigation بين الشاشات وإنشاء User Flows مثل التسجيل وتصفح المنتجات وإضافة العناصر إلى Cart وإتمام الطلب، ثم يختبر انتقال المستخدم بين الصفحات ويتأكد من عدم وجود مسارات مفقودة.",
    },
    {
      id: "ai-app-builder-4",
      title: "Generate Backend and Database Structure",
      url: "https://firebase.google.com/docs/flutter/setup",
      note: "يستخدم FlutterFlow مع Firebase لإنشاء وربط Collections وData Models وAuthentication وFirestore Database، ويستعين بأدوات AI لتصميم هيكل البيانات الأولي، ثم يراجع Relationships وSecurity Rules وصلاحيات الوصول قبل استخدام البيانات الحقيقية.",
    },
    {
      id: "ai-app-builder-5",
      title: "Generate API Integrations",
      url: "https://docs.flutterflow.io/resources/backend-logic/api-calls/",
      note: "يستخدم FlutterFlow API Calls لربط التطبيق بخدمات خارجية مثل Payment Gateways وMaps وThird-Party APIs، ويمكنه استخدام AI لمساعدته في إعداد Request وHeaders وJSON Response Mapping، ثم يختبر الاتصال ويتحقق من Authentication وError Handling.",
    },
    {
      id: "ai-app-builder-6",
      title: "Generate Authentication and User Management",
      url: "https://docs.flutterflow.io/integrations/authentication/",
      note: "يستخدم FlutterFlow مع Firebase Authentication لإنشاء Login وSign Up وPassword Reset وGoogle Sign-In، ثم يخصص User Roles وProtected Pages وAuthentication States ويتأكد من أن كل مستخدم يصل فقط إلى البيانات المسموح بها.",
    },
    {
      id: "ai-app-builder-7",
      title: "Generate Application Business Logic",
      url: "https://docs.flutterflow.io/concepts/custom-code/",
      note: "يستخدم FlutterFlow AI وVisual Actions لإنشاء منطق التطبيق مثل حساب الأسعار وتحديث Cart وإدارة الطلبات وحالات الحجز، وعندما تتجاوز الوظائف إمكانيات المنصة يكتب Custom Dart Functions أو Custom Actions ويختبرها داخل التطبيق.",
    },
    {
      id: "ai-app-builder-8",
      title: "Customize Generated Flutter Code",
      url: "https://docs.flutterflow.io/exporting/overview/",
      note: "يصدر المشروع من FlutterFlow إلى Flutter Code، ثم يستخدم Cursor أو Claude Code لتعديل Dart Files وإضافة Custom Widgets وتحسين Architecture وتنفيذ وظائف لا تدعمها المنصة مباشرة، مع الحفاظ على قابلية إعادة تشغيل المشروع وتحديثه.",
    },
    {
      id: "ai-app-builder-9",
      title: "Generate Admin Dashboard for the Mobile App",
      url: "https://lovable.dev/",
      note: "يستخدم Lovable لإنشاء Web Admin Dashboard لإدارة المستخدمين والمنتجات والطلبات والمحتوى المرتبط بتطبيق Flutter، ثم يربط لوحة التحكم بقاعدة البيانات أو Backend API المشتركة ويتحقق من صلاحيات الإدارة وتزامن البيانات.",
    },
    {
      id: "ai-app-builder-10",
      title: "Test Generated Application",
      url: "https://docs.flutter.dev/testing",
      note: "يختبر التطبيق الذي تم إنشاؤه باستخدام FlutterFlow أو Firebase Studio على سيناريوهات الاستخدام الفعلية، ويستعين بـ ChatGPT أو Claude لإنشاء Test Cases تغطي Login وNavigation وForms وAPI Calls وDatabase Operations، ثم ينفذ الاختبارات ويتحقق من النتائج على أجهزة ومحاكيات مختلفة.",
    },
    {
      id: "ai-app-builder-11",
      title: "Prepare Application for Store Deployment",
      url: "https://docs.flutter.dev/deployment",
      note: "يجهز التطبيق المنشأ باستخدام FlutterFlow أو Firebase Studio للإطلاق، ويراجع App Icon وSplash Screen وPackage Name وVersioning وAndroid Signing وiOS Configuration، ثم ينشئ Release Builds ويراجع متطلبات Google Play وApp Store قبل التسليم.",
    },
  ],
},
},

aiAgent: {
  singleAgent: {
    title: "Single AI Agent Workflow",
    description: "وكيل برمجي يمتلك صلاحية قراءة ملفات Flutter Project وتشغيل أوامر Dart وFlutter وتعديل الكود واختباره، لتنفيذ Feature أو إصلاح Bug من البداية للنهاية مع مراجعة المطور.",
    days: [
      {
        id: "single-agent-1",
        title: "Build Flutter Application Features",
        url: "https://docs.anthropic.com/en/docs/claude-code/overview",
        note: "يستخدم Claude Code كـ Coding Agent لقراءة Flutter Project وفهم Architecture والـ Existing Widgets، ثم ينشئ Feature جديدة تشمل Screens وWidgets وState Management وAPI Integration، ويشغل flutter analyze وflutter test للتحقق من التنفيذ.",
      },
      {
        id: "single-agent-2",
        title: "Investigate and Fix Flutter Bugs",
        url: "https://docs.cursor.com/",
        note: "يستخدم Cursor Agent لفحص Dart Files وStack Traces وإعادة تتبع المشكلة بين Widgets وProviders وRepositories، ثم يعدل الكود ويشغل الاختبارات المناسبة ويتحقق من عدم ظهور Regression في الأجزاء المرتبطة.",
      },
      {
        id: "single-agent-3",
        title: "Implement API and Firebase Integration",
        url: "https://firebase.google.com/docs/flutter/setup",
        note: "يستخدم Claude Code أو Cursor Agent لفحص API Requirements وFirebase Configuration، ثم ينشئ Services وModels وRepositories وAuthentication Flows ويربطها بالـ UI، ويختبر عمليات الاتصال والتعامل مع الأخطاء قبل تسليم المهمة.",
      },
      {
        id: "single-agent-4",
        title: "Refactor Flutter Application Architecture",
        url: "https://docs.flutter.dev/app-architecture",
        note: "يستخدم Claude Code لتحليل Flutter Project وتحديد الملفات التي تحتاج إلى Refactoring، ثم يعيد تنظيم Features وData Layer وBusiness Logic وUI Layer مع الحفاظ على Existing Behavior، ويشغل Tests بعد كل مجموعة تغييرات.",
      },
      {
        id: "single-agent-5",
        title: "Generate and Run Flutter Tests",
        url: "https://docs.flutter.dev/testing",
        note: "يستخدم GitHub Copilot Coding Agent أو Claude Code لفحص Feature Code وإنشاء Unit وWidget Tests، ثم يشغل flutter test ويحلل النتائج ويصلح الاختبارات الفاشلة، ويقدم تقريرًا يوضح الحالات التي تم اختبارها والحالات التي ما زالت تحتاج إلى مراجعة.",
      },
      {
        id: "single-agent-6",
        title: "Prepare Flutter App Release",
        url: "https://docs.flutter.dev/deployment",
        note: "يستخدم Claude Code أو Cursor Agent لمراجعة Release Configuration وإعداد Build Commands والتحقق من Dependencies وVersioning، ثم ينفذ Build تجريبيًا ويجمع نتائج الأخطاء، دون الوصول إلى مفاتيح التوقيع أو نشر التطبيق دون موافقة المطور.",
      },
    ],
  },

  multiAgent: {
    title: "Multi-Agent Team Workflow",
    description: "فريق من AI Agents متخصصين في تطوير Flutter: وكيل يبحث في المتطلبات والحلول، ووكيل يحلل المشروع، ووكيل ينفذ الكود والاختبارات، ووكيل يشرف على جودة التنفيذ وتكامل المخرجات.",

    agents: {
      researchAgent: {
        title: "Research Agent",
        description: "مسؤول عن دراسة متطلبات التطبيق والبحث في Flutter Packages والتوثيق الرسمي والحلول المناسبة قبل التنفيذ.",
        days: [
          {
            id: "research-agent-1",
            title: "Research Flutter Technical Requirements",
            url: "https://docs.flutter.dev/",
            note: "يستخدم Research Agent مبنيًا باستخدام LangGraph مع Flutter Documentation Retrieval وWeb Search Tools لجمع معلومات عن متطلبات Feature الجديدة وإصدارات Flutter وDart والقيود التقنية، ثم يقدم ملخصًا بالمصادر الرسمية والافتراضات التي تحتاج إلى تأكيد.",
          },
          {
            id: "research-agent-2",
            title: "Research Flutter Packages and Plugins",
            url: "https://pub.dev/",
            note: "يستخدم Research Agent أدوات Pub.dev API وPackage Documentation Retrieval للبحث عن Packages المناسبة للمهمة ومقارنة الإصدارات والاعتماديات والتوافق مع Flutter، ثم يقدم قائمة بالاختيارات ومخاطر كل Package.",
          },
          {
            id: "research-agent-3",
            title: "Research UI and Architecture Solutions",
            url: "https://docs.flutter.dev/app-architecture",
            note: "يستخدم Research Agent Claude API أو OpenAI API مع Flutter Architecture Documentation لتحليل متطلبات الـ UI والـ Business Logic، واقتراح Widget Structure وState Management Pattern مناسبين لطبيعة التطبيق.",
          },
          {
            id: "research-agent-4",
            title: "Research API and Firebase Documentation",
            url: "https://firebase.google.com/docs/flutter/setup",
            note: "يستخدم Research Agent أدوات Documentation Retrieval للبحث في API Specifications وFirebase Documentation وDart Package References، ثم يجمع تفاصيل Authentication وData Models وError Handling المطلوبة قبل بدء التطوير.",
          },
        ],
      },

      analysisAgent: {
        title: "Analysis Agent",
        description: "مسؤول عن فحص Flutter Project وتحليل Architecture والكود والأداء وتحديد التأثيرات والمخاطر قبل تنفيذ التعديلات.",
        days: [
          {
            id: "analysis-agent-1",
            title: "Analyze Flutter Codebase",
            url: "https://docs.flutter.dev/app-architecture",
            note: "يستخدم Analysis Agent نموذج Claude أو GPT مع Repository Search Tools لتحليل Dart Files وWidgets وProviders وRepositories، وتحديد العلاقات بين Features والاعتماديات ونقاط الضعف في تنظيم المشروع.",
          },
          {
            id: "analysis-agent-2",
            title: "Analyze Flutter Performance Problems",
            url: "https://docs.flutter.dev/perf",
            note: "يستخدم Analysis Agent بيانات Flutter DevTools وPerformance Timeline مع Claude API أو OpenAI API لتحليل Frame Rendering وWidget Rebuilds وMemory Usage، وتحديد الأسباب المحتملة لبطء الواجهات أو استهلاك الموارد.",
          },
          {
            id: "analysis-agent-3",
            title: "Analyze API Integration Issues",
            url: "https://pub.dev/packages/dio",
            note: "يستخدم Analysis Agent نتائج API Logs وNetwork Responses مع Claude أو GPT لتحليل HTTP Status Codes وRequest Failures وAuthentication Errors وJSON Parsing Issues، ثم يحدد الطبقات البرمجية التي تحتاج إلى تعديل.",
          },
          {
            id: "analysis-agent-4",
            title: "Analyze Flutter Security Risks",
            url: "https://mas.owasp.org/",
            note: "يستخدم Analysis Agent Claude API أو OpenAI API مع OWASP MASVS ونتائج Static Analysis لمراجعة مخاطر تخزين Tokens وSensitive Data وInsecure Network Communication وApp Permissions، ثم يصنف المخاطر حسب الأولوية.",
          },
          {
            id: "analysis-agent-5",
            title: "Analyze Test Coverage and Failures",
            url: "https://docs.flutter.dev/testing",
            note: "يستخدم Analysis Agent نتائج flutter test وCoverage Reports مع Claude API أو OpenAI API لتحديد الاختبارات الفاشلة والمكونات التي لا تغطيها الاختبارات، ثم يحدد الحالات الإضافية المطلوبة قبل اعتماد Feature.",
          },
        ],
      },

      executionAgent: {
        title: "Execution Agent",
        description: "مسؤول عن تنفيذ مهام تطوير Flutter وتحويل التصميم والمتطلبات إلى كود فعلي وتشغيل الاختبارات وتجهيز التعديلات للمراجعة.",
        days: [
          {
            id: "execution-agent-1",
            title: "Implement Flutter UI and Screens",
            url: "https://docs.flutter.dev/ui",
            note: "يستخدم Claude Code أو Cursor Agent لإنشاء Flutter Screens وReusable Widgets وNavigation Flows بناءً على UI Requirements، ثم يشغل التطبيق ويتحقق من Layout وResponsive Behavior وحالات الشاشة المختلفة.",
          },
          {
            id: "execution-agent-2",
            title: "Implement State Management and Business Logic",
            url: "https://riverpod.dev/",
            note: "يستخدم Claude Code أو Cursor Agent لإنشاء Riverpod Providers أو Bloc/Cubit وBusiness Logic وربطها بالـ UI، ثم ينفذ Unit Tests ويتحقق من انتقال الحالات والتعامل مع Async Operations.",
          },
          {
            id: "execution-agent-3",
            title: "Implement API and Database Integration",
            url: "https://pub.dev/packages/dio",
            note: "يستخدم Claude Code لإنشاء Dio Clients وData Models وRepositories وربط التطبيق بالـ Backend APIs أو Firebase Services، ثم يختبر عمليات Request وResponse وError Handling باستخدام بيانات اختبار.",
          },
          {
            id: "execution-agent-4",
            title: "Implement Flutter Automated Tests",
            url: "https://docs.flutter.dev/testing",
            note: "يستخدم GitHub Copilot أو Claude Code لإنشاء Unit Tests وWidget Tests وIntegration Tests للـ Features المنفذة، ثم يشغل flutter test ويعالج الأخطاء ويرفع نتائج الاختبارات إلى Supervisor Agent.",
          },
          {
            id: "execution-agent-5",
            title: "Prepare Flutter Build and Deployment",
            url: "https://docs.flutter.dev/deployment",
            note: "يستخدم Claude Code مع Flutter CLI وFastlane لتجهيز Build Configurations وRelease Scripts، وتشغيل Build تجريبي للمنصات المستهدفة، ثم يرفع ملفات الإعداد والنتائج للمراجعة دون تنفيذ النشر النهائي بنفسه.",
          },
        ],
      },

      supervisorAgent: {
        title: "Supervisor Agent",
        description: "مسؤول عن تنسيق العمل بين الوكلاء ومراجعة الكود والاختبارات والتحقق من مطابقة التطبيق للمتطلبات قبل تسليم المهمة للمطور.",
        days: [
          {
            id: "supervisor-agent-1",
            title: "Coordinate Flutter Development Workflow",
            url: "https://docs.langchain.com/oss/javascript/langgraph/overview",
            note: "يستخدم Supervisor Agent المبني باستخدام LangGraph لتقسيم Feature إلى Research وAnalysis وExecution Tasks، وتوزيع المهام على الوكلاء ومتابعة نتائج كل مرحلة والتأكد من اكتمال المتطلبات قبل الانتقال للمرحلة التالية.",
          },
          {
            id: "supervisor-agent-2",
            title: "Verify Flutter Technical Research",
            url: "https://docs.flutter.dev/",
            note: "يستخدم Supervisor Agent Claude API أو OpenAI API لمراجعة نتائج Research Agent والتحقق من أن Packages وAPIs والحلول المقترحة متوافقة مع إصدارات Flutter وDart المستخدمة في المشروع، ويعيد البحث عند وجود معلومات غير موثقة.",
          },
          {
            id: "supervisor-agent-3",
            title: "Review Flutter Code Changes",
            url: "https://www.coderabbit.ai/",
            note: "يستخدم Supervisor Agent GitHub API مع CodeRabbit أو GitHub Copilot Code Review لمراجعة Pull Requests واكتشاف Bugs وCode Duplication ومشكلات Maintainability، ثم يقارن التغييرات بمتطلبات Feature قبل إرسال الملاحظات إلى Execution Agent.",
          },
          {
            id: "supervisor-agent-4",
            title: "Validate Flutter Tests and Build",
            url: "https://docs.github.com/en/actions",
            note: "يستخدم Supervisor Agent GitHub Actions API لمتابعة نتائج flutter analyze وflutter test وBuild Workflows، ويستعين بـ Claude API أو OpenAI API لتلخيص حالات الفشل وإعادة المهام غير المكتملة إلى Execution Agent.",
          },
          {
            id: "supervisor-agent-5",
            title: "Verify App Release Readiness",
            url: "https://docs.flutter.dev/deployment",
            note: "يستخدم Supervisor Agent LangGraph مع GitHub Actions وRelease Checklist للتحقق من اكتمال الاختبارات ومراجعة إعدادات Android وiOS وVersioning وBuild Artifacts، ثم ينتظر موافقة Flutter Developer أو Release Manager قبل نشر التطبيق.",
          },
        ],
      },
    },
  },
},
    },

    /* -------------------------------------------------------
     * ROLE SKILLS
     * المهارات الأساسية للتخصص
     * ----------------------------------------------------- */

    skills: [
      "Flutter Development",
      "Dart Programming",
      "Object-Oriented Programming (OOP)",
      "Flutter Widgets",
      "Stateless & Stateful Widgets",
      "Responsive UI Development",
      "Adaptive UI Design",
      "Material Design",
      "Cupertino Design",
      "Custom UI Components",
      "Flutter Navigation & Routing",
      "State Management",
      "Provider",
      "Riverpod",
      "BLoC & Cubit",
      "GetX",
      "REST API Integration",
      "JSON Serialization",
      "HTTP Networking",
      "Asynchronous Programming",
      "Future & Stream",
      "Firebase Integration",
      "Firebase Authentication",
      "Cloud Firestore",
      "Firebase Cloud Messaging",
      "Firebase Storage",
      "SQLite Database",
      "Hive Database",
      "SharedPreferences",
      "Local Data Persistence",
      "Clean Architecture",
      "MVVM Architecture",
      "Repository Pattern",
      "Dependency Injection",
      "SOLID Principles",
      "Git & GitHub",
      "Debugging & Error Handling",
      "Unit Testing",
      "Widget Testing",
      "Integration Testing",
      "Flutter DevTools",
      "Performance Optimization",
      "Memory Management",
      "App Security",
      "Push Notifications",
      "Google Maps Integration",
      "Camera & Media Integration",
      "Payment Gateway Integration",
      "Deep Linking",
      "Internationalization & Localization",
      "Arabic RTL Development",
      "Android Development",
      "iOS Development",
      "Platform Channels",
      "Native Android & iOS Integration",
      "App Deployment",
      "Google Play Store Publishing",
      "Apple App Store Publishing",
      "CI/CD Automation",
      "GitHub Actions",
      "Codemagic",
      "Technical Documentation",
      "Code Review",
      "Problem Solving",
      "Agile & Scrum",
      "Team Collaboration",
    ],
  };

  /* =========================================================
   * 2. ROLE UI — ARABIC & ENGLISH
   * النصوص الخاصة بتخصص Flutter Developer
   * ======================================================= */

  const ui = {
    /* -------------------------------------------------------
     * ARABIC
     * ----------------------------------------------------- */

    ar: {
      library: "مكتبة الأدوار",

      close: "إغلاق الملف",

      crumb: "تطوير البرمجيات / تطوير تطبيقات الموبايل",

      level: "الدور الوظيفي",

      title: "Flutter Developer",

      arabicTitle: "مطور تطبيقات Flutter",

      intro:
        "ملف متخصص يجمع مصادر التعلم والمراجع التقنية والأدوات والمشاريع العملية والمشكلات الشائعة والمهارات المهنية لفهم وتطوير تطبيقات الموبايل باستخدام Flutter وDart.",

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
        "يعمل Flutter Developer على تصميم وتطوير تطبيقات الموبايل باستخدام Flutter وDart، مع إمكانية بناء تطبيقات متعددة المنصات من قاعدة كود واحدة. يتولى تنفيذ واجهات المستخدم وربط التطبيقات بواجهات API وقواعد البيانات والخدمات الخارجية، وإدارة حالة التطبيق وتحسين الأداء ومعالجة الأخطاء والاختبارات وتجهيز التطبيقات للنشر على Google Play وApple App Store.",

      /* Focus */

      focus: "محاور الدور",

      focusItems: [
        "تطوير تطبيقات Android وiOS باستخدام Flutter",

        "كتابة كود Dart وتطبيق مبادئ OOP",

        "تصميم واجهات المستخدم باستخدام Flutter Widgets",

        "تنفيذ Responsive وAdaptive UI",

        "إدارة حالة التطبيق باستخدام Provider وRiverpod وBLoC",

        "ربط التطبيقات بـ REST APIs وخدمات Backend",

        "التعامل مع Firebase وCloud Firestore وAuthentication",

        "إدارة البيانات المحلية باستخدام SQLite وHive",

        "تطبيق Clean Architecture وSOLID Principles",

        "تحسين الأداء واستهلاك الذاكرة",

        "كتابة Unit وWidget وIntegration Tests",

        "دمج الخرائط والإشعارات والكاميرا وخدمات الدفع",

        "دعم اللغات المختلفة وواجهات RTL",

        "إعداد CI/CD ونشر التطبيقات على المتاجر",

        "التكامل مع خصائص Android وiOS Native",
      ],

      /* Organization */

      organize: "كيف رتّبنا المكتبة؟",

      organizeText:
        "تم تقسيم مكتبة التخصص إلى مصادر مرئية وقنوات تعليمية ومراجع معرفية وأدوات تطوير ومشروعات تطبيقية ومشكلات وحلول ومهارات أساسية وأمثلة يوم العمل حسب المستوى الوظيفي. جميع البيانات منظمة داخل ملف JavaScript مستقل.",

      /* Visual Sources */

      sourceTitle: "المصادر المرئية والمراجع",

      sourceHelp:
        "تعرف على القنوات التعليمية الرسمية والمطورين المتخصصين والمجتمعات التقنية التي تساعدك على تعلم Flutter وDart وبناء تطبيقات احترافية.",

      emptySource: "لا توجد مصادر مدرجة حاليًا لهذا القسم.",

      channelCount: "مصدر",

      channelCountPlural: "مصادر",

      openLink: "فتح المصدر في تبويب جديد",

      /* A Day in the Role */

      dayTitle: "يوم في حياة Flutter Developer",

      dayIntro:
        "تعرف على المهام اليومية والمسؤوليات العملية لمطور Flutter حسب مستوى الخبرة، بداية من تنفيذ واجهات المستخدم وربط APIs وحتى تصميم المعمارية التقنية وقيادة فريق التطوير.",

      junior: "Junior Flutter Developer",

      senior: "Senior Flutter Developer",

      noDaysJunior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      noDaysSenior: "لا توجد أمثلة مدرجة لهذا المستوى حاليًا.",

      dayNumber: "يوم",

      /* Profile Notes */

      profileNote:
        "تجمع المكتبة المعرفة التقنية وأدوات التطوير والمشروعات العملية والمشكلات والحلول والمهارات المهنية وأمثلة يوم العمل في مكان واحد.",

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

      crumb: "Software Development / Mobile App Development",

      level: "ROLE PROFILE",

      title: "Flutter Developer",

      arabicTitle: "Flutter Application Developer",

      intro:
        "A professional resource library covering learning materials, technical references, development tools, practical projects, troubleshooting guides, and essential skills for building cross-platform mobile applications using Flutter and Dart.",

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
        "A Flutter Developer designs and builds cross-platform mobile applications using Flutter and Dart, allowing Android and iOS applications to share a single codebase. Responsibilities include developing user interfaces, integrating REST APIs and databases, implementing state management, optimizing application performance, debugging issues, writing automated tests, and preparing applications for Google Play Store and Apple App Store deployment.",

      /* Focus */

      focus: "Areas of focus",

      focusItems: [
        "Cross-platform Android and iOS development using Flutter",

        "Dart programming and Object-Oriented Programming",

        "User interface development with Flutter Widgets",

        "Responsive and Adaptive UI development",

        "State management using Provider, Riverpod, and BLoC",

        "REST API integration and Backend communication",

        "Firebase, Cloud Firestore, and Authentication",

        "Local data persistence using SQLite and Hive",

        "Clean Architecture and SOLID principles",

        "Application performance and memory optimization",

        "Unit, Widget, and Integration Testing",

        "Maps, push notifications, camera, and payment integrations",

        "Internationalization and RTL support",

        "CI/CD automation and application deployment",

        "Native Android and iOS platform integration",
      ],

      /* Organization */

      organize: "A library that scales",

      organizeText:
        "The role library is organized into visual resources, educational channels, knowledge references, development tools, practical projects, troubleshooting guides, essential skills, and daily work examples by career level. All content is managed through a standalone JavaScript file.",

      /* Visual Sources */

      sourceTitle: "Visual resources & references",

      sourceHelp:
        "Explore official educational channels, experienced developers, and technical communities covering Flutter, Dart, mobile application development, and professional software engineering.",

      emptySource: "No sources are listed in this section yet.",

      channelCount: "source",

      channelCountPlural: "sources",

      openLink: "Open source in a new tab",

      /* A Day in the Role */

      dayTitle: "A day in the life of a Flutter Developer",

      dayIntro:
        "Explore daily responsibilities and practical tasks at different experience levels, from building user interfaces and integrating APIs to designing application architecture and leading development teams.",

      junior: "Junior Flutter Developer",

      senior: "Senior Flutter Developer",

      noDaysJunior: "No examples are listed for this level yet.",

      noDaysSenior: "No examples are listed for this level yet.",

      dayNumber: "DAY",

      /* Profile Notes */

      profileNote:
        "The library combines technical knowledge, development tools, practical projects, troubleshooting guides, professional skills, and daily work examples in one place.",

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
      "[Flutter Developer] RoleProfiles engine is not loaded. " +
        "Make sure role-profile.js loads before this file.",
    );

    return;
  }

  const registered = window.RoleProfiles.register({
    id: "01-flutter-developer",

    ui: ui,

    data: data,
  });

  if (!registered) {
    console.error("[Flutter Developer] Failed to register profile.");

    return;
  }

  console.info("[Flutter Developer] Profile registered successfully.");
})();
