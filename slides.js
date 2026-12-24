/* ==========================================================================
   slides.js — بيانات العرض التقديمي لدورة المونتاج الاحترافي (DaVinci Resolve Studio)
   --------------------------------------------------------------------------
   يمكنك إضافة أو تعديل أي شريحة بسهولة داخل مصفوفة SLIDES بالأسفل.

   الأنماط المدعومة (layout):
   1. "hero"       : غلاف الدورة أو افتتاحية وحدة
   2. "split"      : نقاط شرح على جانب + مخطط SVG / صورة / Placeholder على الجانب الآخر
   3. "comparison" : مقارنة متقابلة من عمودين (Left vs Right)
   4. "grid"       : شبكة بطاقات مواصفات تقنية (3 أو 4 بطاقات)

   ملاحظة: لكتابة مصطلح إنجليزي تقني داخل نص عربي باتجاه سليم، استخدم:
     <span class="tech">ProRes 422 HQ</span>
   ========================================================================== */

const COURSE_MODULES = [
  {
    id: 1,
    code: "01",
    title: "أساسيات Video Engineering",
    en: "Video Engineering",
    accent: "red"
  },
  {
    id: 2,
    code: "02",
    title: "واجهة Resolve وإدارة الـ Media",
    en: "Interface & Media Management",
    accent: "blue"
  },
  {
    id: 3,
    code: "03",
    title: "فن وإيقاع الـ Editing",
    en: "Editing Craft & Pacing",
    accent: "red"
  },
  {
    id: 4,
    code: "04",
    title: "الـ VFX والـ Nodes في Fusion",
    en: "Fusion & Motion Graphics",
    accent: "blue"
  },
  {
    id: 5,
    code: "05",
    title: "الـ Color Correction و Grading",
    en: "Color Correction & Grading",
    accent: "red"
  },
  {
    id: 6,
    code: "06",
    title: "صوت Fairlight والـ Deliver",
    en: "Fairlight Audio & Deliver",
    accent: "blue"
  }
];

const SLIDES = [
  /* ========================================================================
     الوحدة 1: هندسة الفيديو الأساسية | Video Engineering (13 شريحة كاملة)
     ======================================================================== */
  {
    id: "course-cover",
    module: 1,
    layout: "hero",
    navTitle: "غلاف الدورة الرئيسي",
    badge: "برنامج تدريبي متقدم • 9 سنوات خبرة عملية",
    title: "إتقان المونتاج الاحترافي بـ <span class=\"highlight\">DaVinci Resolve Studio</span>",
    enTitle: "From Video Engineering to Studio-Grade Post-Production",
    subtitle: "مسار عملي ينقلك من مجرد مستخدم أدوات إلى Editor و Colorist محترف يفهم كل Pixel، كل Codec، وكل قرار إبداعي داخل الاستوديو.",
    heroCode: "DRS",
    heroCodeLabel: "6 MODULES",
    topicPills: ["Video Eng", "Editing", "Fusion", "Color", "Fairlight", "Deliver"],
    meta: [
      { key: "الوحدات", value: "6 وحدات متكاملة" },
      { key: "البرنامج", value: "DaVinci Resolve Studio" },
      { key: "المستوى", value: "تأسيسي ← احترافي" }
    ],
    notes: {
      duration: "3 min",
      points: [
        "رحّب بالمتدربين وعرّف بنفسك وبخبرة 9 سنوات في السوق الفعلي (إعلانات، وثائقيات، يوتيوب، محتوى سينمائي).",
        "وضّح أن الفارق بين الهاوي والمحترف ليس حفظ أماكن الأزرار، بل فهم Video Engineering وإدارة الـ Workflow.",
        "نبّه إلى أن هذا العرض يدعم التنقل بالكيبورد: اضغط M لفتح الفهرس وN لإخفاء/إظهار هذه الملاحظات."
      ],
      tip: "اسأل المتدربين في بداية الجلسة عن أكثر مشكلة تقنية تواجههم حالياً (تقطيع الـ Timeline، نزول جودة الـ Export، أو اختلاف الألوان)."
    }
  },
  {
    id: "m1-intro",
    module: 1,
    layout: "hero",
    navTitle: "افتتاحية الوحدة 01",
    badge: "الوحدة الأولى • الأساس الهندسي",
    title: "أساسيات <span class=\"highlight\">Video Engineering</span>",
    enTitle: "Module 01 — The Technical Backbone of Every Timeline",
    subtitle: "قبل ما تفتح الـ Timeline أو تلمس الـ Color Wheels، لازم تعرف إزاي الصورة بتتكوّن رقمياً، إزاي بتتضغط، وليه جودة ملفاتك بتنهار بسبب إعداد واحد غلط.",
    heroCode: "01",
    heroCodeLabel: "MODULE ONE",
    topicPills: ["FPS", "PAL/NTSC", "Bitrate", "Chroma", "Codecs", "Log/RAW"],
    meta: [
      { key: "المحاور", value: "9 مفاهيم هندسية أساسية" },
      { key: "الهدف", value: "قرارات تقنية بلا تخمين" }
    ],
    notes: {
      duration: "2 min",
      points: [
        "أكد أن 80% من مشاكل المشاريع (Flicker، Banding، Sync Drift، بطء الأداء) سببها تجاهل الوحدة الأولى.",
        "استعرض خريطة الوحدة: أساسيات الفيديو، Frame Rate، PAL vs NTSC، Resolution، Bitrate، Color Depth و Chroma Subsampling، Codecs vs Containers، Dynamic Range، وأساسيات الصوت."
      ],
      tip: "اربط كل مصطلح إنجليزي مباشرة بموقف عملي من استلام ملفات عميل أو مصور."
    }
  },
  {
    id: "m1-video-basics",
    module: 1,
    layout: "split",
    navTitle: "كيف يعمل الفيديو رقمياً؟",
    eyebrow: "الوحدة 01 • أساسيات الفيديو",
    tagEn: "Raster • Scan • Aspect Ratio",
    title: "كيف يعمل الفيديو رقمياً؟",
    subtitle: "الفيديو ليس شريطاً متحركاً مستمراً؛ بل سلسلة سريعة من الصور الثابتة (<span class=\"tech\">Frames</span>) تعتمد على خداع بصري يُسمى <span class=\"tech\">Persistence of Vision</span>.",
    bullets: [
      {
        title: "<span class=\"tech\">Persistence of Vision</span>",
        body: "عند عرض 24 <span class=\"tech\">Frame</span> أو أكثر في الثانية الواحدة، يدمجها الدماغ البشري كحركة متصلة وسلسة."
      },
      {
        title: "<span class=\"tech\">Progressive (p)</span> مقابل <span class=\"tech\">Interlaced (i)</span>",
        body: "في <span class=\"tech\">Progressive (p)</span> يُرسم الـ Frame كاملاً دفعة واحدة، وهو معيار الويب والسينما. أما <span class=\"tech\">Interlaced (i)</span> فيرسم الخطوط الفردية ثم الزوجية للبث القديم ويُسبب خطوط تمزق (<span class=\"tech\">Combing</span>) عند الحركة."
      },
      {
        title: "<span class=\"tech\">Pixel &amp; Raster</span>",
        body: "كل <span class=\"tech\">Frame</span> هو مصفوفة من النقاط المضيئة <span class=\"tech\">Pixels</span> تحمل قيماً لونية (<span class=\"tech\">RGB</span>). كلما زاد عددها زادت حريتك في الـ Zoom والـ Crop."
      },
      {
        title: "<span class=\"tech\">Aspect Ratio</span>",
        body: "النسبة الهندسية بين عرض الصورة وارتفاعها: <span class=\"tech\">16:9</span> ليوتيوب والتلفاز، <span class=\"tech\">9:16</span> للريلز، و<span class=\"tech\">2.39:1</span> للسينما العريضة."
      }
    ],
    diagram: "video-basics",
    visualTitle: "SCAN_MODE // PROGRESSIVE vs INTERLACED",
    visualCaption: "الفرق بين رسم الـ Frame الكامل (1080p) وتداخل الـ Odd / Even Fields في (1080i)",
    takeaway: "في DaVinci Resolve اضبط دائماً الـ Project والـ Timeline على Progressive، وفعّل Deinterlace فقط إذا استلمت أرشيفاً تلفزيونياً قديماً.",
    notes: {
      duration: "4 min",
      points: [
        "اشرح لماذا يظهر 'Comb Effect' عند تشغيل لقطات Interlaced على شاشات الكمبيوتر الحديثة.",
        "وضّح الفرق بين Square Pixels (1.0) وAnamorphic/Non-square Pixels باختصار لتفادي الصورة الممطوطة.",
        "نبّه أن اختيار Aspect Ratio الصحيح (مثل 9:16) يتم من إعدادات Timeline قبل بدء المونتاج وليس بالقص العشوائي في النهاية."
      ],
      tip: "اذكر أن Studio Version يضم معالجة Deinterlace احترافية (Field Processing) عالية الجودة مقارنة بالنسخة المجانية."
    }
  },
  {
    id: "m1-frame-rate",
    module: 1,
    layout: "grid",
    columns: 4,
    navTitle: "Frame Rate (FPS)",
    eyebrow: "الوحدة 01 • الحركة والزمن",
    tagEn: "Frame Rate & 180° Shutter",
    title: "<span class=\"tech accent-red\">Frame Rate (FPS)</span> والإحساس السينمائي",
    subtitle: "الـ <span class=\"tech\">Frame Rate</span> يحدد عدد الصور في الثانية، بينما قاعدة الـ <span class=\"tech\">180° Shutter Rule</span> تحدد نعومة الـ <span class=\"tech\">Motion Blur</span>.",
    cards: [
      {
        tag: "CINEMA",
        tone: "red",
        metric: "24 fps",
        title: "المعيار السينمائي",
        desc: "يعطي الإحساس الدرامي الكلاسيكي بسبب الـ Motion Blur الطبيعي. في أنظمة NTSC يُكتب غالباً 23.976 fps.",
        specs: [
          { k: "Shutter 180°", v: "1/48 s" },
          { k: "الاستخدام", v: "Film / Narrative" }
        ]
      },
      {
        tag: "BROADCAST",
        tone: "blue",
        metric: "25 / 30 fps",
        title: "التلفزيون والويب",
        desc: "25 fps هو المعيار الأوروبي والعربي (PAL)، و30/29.97 fps شائع في يوتيوب والبودكاست والأخبار السريعة.",
        specs: [
          { k: "Shutter 180°", v: "1/50 – 1/60 s" },
          { k: "الاستخدام", v: "TV / YouTube" }
        ]
      },
      {
        tag: "SMOOTH",
        tone: "green",
        metric: "50 / 60 fps",
        title: "الحركة السريعة والرياضة",
        desc: "يُستخدم للألعاب والرياضة، أو لعمل Slow Motion بنسبة 50% على Timeline 25/30 fps بسلاسة تامة.",
        specs: [
          { k: "Slow-Mo 2x", v: "50% Speed" },
          { k: "Shutter 180°", v: "1/100 – 1/120 s" }
        ]
      },
      {
        tag: "HIGH-SPEED",
        tone: "amber",
        metric: "120+ fps",
        title: "التصوير البطيء الفائق",
        desc: "يمنح Slow Motion حتى 4x–5x على Timeline 24/25 fps. يتطلب إضاءة قوية لأن الـ Shutter Speed عالية جداً.",
        specs: [
          { k: "Slow-Mo 5x", v: "20% Speed" },
          { k: "Shutter 180°", v: "1/240+ s" }
        ]
      }
    ],
    takeaway: "القاعدة الذهبية: Shutter Speed = 1 / (FPS × 2). في Resolve لا يمكن تغيير Timeline Frame Rate بسهولة بعد إضافة الكليبات!",
    notes: {
      duration: "5 min",
      points: [
        "اشرح لماذا يبدو الفيديو 'متقطعاً وحاداً بشكل غريب' (Staccato Look) إذا صُوّر على 24fps مع Shutter Speed 1/500 بدون فلتر ND.",
        "وضّح قاعدة الخلط بين المعدلات: لقطة 60fps على تايملاين 24fps تُبطأ إلى 40% (24/60) لإعطاء حركة سينمائية بلا تقطيع.",
        "حذّر من الخلط العشوائي بين 25fps و30fps في نفس التايملاين؛ يسبب قفزات حركة تُعرف بـ Judder."
      ],
      tip: "في DaVinci Resolve Studio استخدم Optical Flow + Speed Warp AI عند الحاجة لإبطاء لقطة صُوّرت بمعدل منخفض."
    }
  },
  {
    id: "m1-pal-ntsc",
    module: 1,
    layout: "comparison",
    navTitle: "مقارنة PAL مقابل NTSC",
    eyebrow: "الوحدة 01 • أنظمة البث الإقليمية",
    tagEn: "50Hz vs 60Hz Electrical Grid",
    title: "أنظمة البث العالمية: <span class=\"tech accent-red\">PAL</span> مقابل <span class=\"tech accent-blue\">NTSC</span>",
    subtitle: "لم تنشأ هذه الفروق صدفةً؛ بل ارتبطت تاريخياً بتردد شبكة الكهرباء في كل دولة لتجنّب الـ <span class=\"tech\">Light Flicker</span>.",
    vsLabel: "VS",
    left: {
      tone: "red",
      badge: "50 Hz",
      title: "نظام PAL",
      subtitle: "Phase Alternating Line",
      specs: ["25 fps", "50 fps", "100 fps", "1/50s Shutter"],
      items: [
        "<strong>النطاق الجغرافي:</strong> مصر، الخليج، معظم الدول العربية، أوروبا، أستراليا.",
        "<strong>تردد الكهرباء:</strong> <span class=\"tech\">50 Hz</span>، لذا تُضبط الكاميرا على 25/50/100 fps لتفادي الـ Flicker.",
        "<strong>استقرار اللون:</strong> عُرف تاريخياً بثبات لوني أعلى من NTSC في البث التناظري.",
        "<strong>في Resolve:</strong> يُنصح به كـ Timeline Frame Rate افتراضي للمشاريع المصوّرة في منطقتنا العربية."
      ],
      bestFor: "الإعلانات والتلفزيون والوثائقيات المصوّرة داخل مصر والخليج وأوروبا."
    },
    right: {
      tone: "blue",
      badge: "60 Hz",
      title: "نظام NTSC",
      subtitle: "National Television System Committee",
      specs: ["29.97 fps", "59.94 fps", "23.976 fps", "1/60s Shutter"],
      items: [
        "<strong>النطاق الجغرافي:</strong> أمريكا الشمالية، اليابان، كوريا الجنوبية، وأجزاء من أمريكا اللاتينية.",
        "<strong>تردد الكهرباء:</strong> <span class=\"tech\">60 Hz</span>، ولذا تظهر كسور <span class=\"tech\">.976 / .97 / .94</span> (قاعدة 1000/1001).",
        "<strong>الأجهزة الذكية:</strong> كثير من هواتف آيفون وGoPro تضبط افتراضياً على 30/60 fps (NTSC) حتى في دول PAL.",
        "<strong>مشكلة الـ Flicker:</strong> تصوير 30/60 fps تحت إضاءة LED رخيصة في شبكة 50Hz يُظهر شرائط سوداء متحركة."
      ],
      bestFor: "محتوى السوق الأمريكي، الألعاب، أو مشاريع الهاتف والمقاطع الرقمية 30/60 fps."
    },
    takeaway: "في DaVinci Resolve Studio يوجد فلتر Deflicker مدمج لعلاج الـ Flicker الناتج عن خطأ PAL/NTSC، لكنه لا يُغني عن ضبط الكاميرا الصحيح أثناء التصوير.",
    notes: {
      duration: "4 min",
      points: [
        "فسّر سر رقم 23.976 و29.97 بسرعة (أضيف 0.1% تبطيء عند إدخال اللون على بث الأبيض والأسود في أمريكا سنة 1953).",
        "أعطِ مثالاً عملياً: مصور جاء بلقطات 60fps من مول في القاهرة — ماذا حدث للإضاءة؟ خطوط سوداء تزحف في الشاشة.",
        "وضح أين يُبدّل المصور بين PAL وNTSC داخل إعدادات الكاميرا قبل التصوير."
      ],
      tip: "قاعدة سريعة للطلاب: لمضاعفة الأمان تحت أي إضاءة في مصر/الخليج، اضبط الـ Shutter Speed على 1/50 أو 1/100."
    }
  },
  {
    id: "m1-resolution",
    module: 1,
    layout: "grid",
    columns: 4,
    navTitle: "Resolution & Aspect Ratios",
    eyebrow: "الوحدة 01 • كثافة الـ Pixels",
    tagEn: "FHD • 2K • 4K • 8K",
    title: "الـ <span class=\"tech accent-blue\">Resolution</span> وفائض الـ Pixels",
    subtitle: "الـ <span class=\"tech\">Resolution</span> تحدد أبعاد شبكة الـ Pixels؛ وجود بكسلات أكثر يعني حرية أكبر في الـ Zoom والـ Stabilization والـ <span class=\"tech\">Reframing</span>.",
    cards: [
      {
        tag: "FULL HD",
        tone: "blue",
        metric: "1920×1080",
        title: "معيار التسليم القياسي",
        desc: "نحو 2.07 مليون بكسل. لا يزال كافياً جداً للبث التلفزيوني والريلز والشاشات الصغيرة بشرط Bitrate وLens جيدَين.",
        specs: [
          { k: "Megapixels", v: "2.1 MP" },
          { k: "Aspect", v: "16:9 (1.78)" }
        ]
      },
      {
        tag: "QHD / 2K",
        tone: "green",
        metric: "2560×1440",
        title: "نقطة التوازن الذكية",
        desc: "أوضح من Full HD بـ 78% وأخف بكثير من 4K على الجهاز. يفتح خوارزمية ضغط أفضل (VP9) عند الرفع على يوتيوب.",
        specs: [
          { k: "DCI 2K", v: "2048×1080" },
          { k: "Megapixels", v: "3.7 MP" }
        ]
      },
      {
        tag: "4K UHD",
        tone: "red",
        metric: "3840×2160",
        title: "المعيار الاحترافي الحالي",
        desc: "أربعة أضعاف Full HD. يتيح لك عمل Zoom حتى 200% داخل Timeline 1080p دون فقدان حدة، وتنعيم الـ Noise عند الـ Downscale.",
        specs: [
          { k: "DCI 4K", v: "4096×2160" },
          { k: "Megapixels", v: "8.3 MP" }
        ]
      },
      {
        tag: "6K / 8K",
        tone: "amber",
        metric: "7680×4320",
        title: "الإنتاج السينمائي والـ VFX",
        desc: "مثالي للـ Tracking، الـ Chroma Key، وتقطيع أكثر من كادر (Wide + Close-up) من كاميرا واحدة.",
        specs: [
          { k: "6K Raw", v: "6144×3160" },
          { k: "8K UHD", v: "33.2 MP" }
        ]
      }
    ],
    takeaway: "انتبه للفرق بين UHD (3840×2160 بنسبة 16:9) وDCI 4K (4096×2160 بنسبة 1.90:1 المستخدمة في قاعات السينما). لا تعنِ الكثافة العالية صورة أجمل إذا كان Bitrate منخفضاً!",
    notes: {
      duration: "4 min",
      points: [
        "اشرح مفهوم Oversampling وDownscaling: تصوير 4K وتصديره 1080p يعطي حدة لونية أعلى (يتحول 4:2:0 عملياً لما يشبه 4:4:4).",
        "اربط الـ Resolution بالمونتاج الفعلي: عمل Reframe للقطة أفقية 4K إلى 9:16 Reels أسهل بكثير وأنظف.",
        "وضّح للمبتدئين أن دقة الكاميرا ليست بديلاً عن جودة العدسة والإضاءة."
      ],
      tip: "معلومة محترفين: في Resolve إذا عملت على تايملاين 1080p من ملفات 4K ثم رفعت التايملاين لـ 4K قبل التصدير، ستبقى الرسوم والكليبات حادة بفضل Resolution Independence."
    }
  },
  {
    id: "m1-bitrate",
    module: 1,
    layout: "split",
    navTitle: "Bitrate & Data Rate",
    eyebrow: "الوحدة 01 • جودة الضغط وحجم الملف",
    tagEn: "Mbps vs MB/s • CBR vs VBR",
    title: "الـ <span class=\"tech accent-red\">Bitrate</span>: العدو الخفي للتفاصيل",
    subtitle: "يُقاس بالميجابت في الثانية (<span class=\"tech\">Mbps</span>)، وهو حجم البيانات المسموح به لتمثيل كل ثانية فيديو. قلة الـ Bitrate تحوّل المشاهد السريعة لمربعات مشوّهة (<span class=\"tech\">Macroblocking</span>).",
    bullets: [
      {
        title: "فخ الوحدات: <span class=\"tech\">Mbps</span> مقابل <span class=\"tech\">MB/s</span>",
        body: "البايت = 8 بت! يعني <span class=\"tech\">100 Mbps</span> تساوي فعلياً <span class=\"tech\">12.5 MB/s</span> من مساحة التخزين (حوالي 45 GB لكل ساعة)."
      },
      {
        title: "<span class=\"tech\">CBR</span> — Constant Bitrate",
        body: "يعطي كل ثانية نفس الكمية من البيانات سواء كانت شاشة سوداء أو انفجاراً. يُفضّل في الـ <span class=\"tech\">Live Streaming</span>."
      },
      {
        title: "<span class=\"tech\">VBR 1-Pass / 2-Pass</span> — Variable Bitrate",
        body: "يُوفّر البيانات في اللقطات الهادئة ويضخها في الحركة المعقدة. خيار <span class=\"tech\">2-Pass</span> يحلل الفيديو أولاً ثم يوزع البتات بأقصى كفاءة."
      },
      {
        title: "كيف يؤثر عملياً؟",
        body: "لقطة ماء، غبار، دخان، أو أضواء حفلة تُرهق الـ Encoder فوراً. ارفع Bitrate أو صدّر بـ <span class=\"tech\">ProRes / DNxHR</span> كنسخة Master."
      }
    ],
    diagram: "bitrate-pipe",
    visualTitle: "DATA_RATE // Mbps vs COMPRESSION_ARTIFACTS",
    visualCaption: "كلما زادت الحركة وتعقيد التفاصيل، احتاج الـ Codec إلى Bitrate أعلى لمنع الـ Artifacts",
    takeaway: "معادلة سريعة لحساب حجم الفيديو: (Bitrate بالـ Mbps ÷ 8) × عدد الثواني = حجم الملف بالـ MB.",
    notes: {
      duration: "4 min",
      points: [
        "احسب أمام الطلاب مثالاً سريعاً: فيديو 4K بـ 50 Mbps مدته 10 دقائق = (50/8) × 600 = 3.75 GB تقريباً.",
        "وضّح لماذا يبدو نفس الفيديو 1080p رهيباً من كاميرا احترافية (100 Mbps) وضعيفاً من فيديو واتساب (2 Mbps).",
        "اربط ذلك بتصدير Resolve: تجنب خيار Automatic المنخفض، واستخدم Restrict to بمعدل مناسب للدقة والـ FPS."
      ],
      tip: "للفيديو على يوتيوب 4K @ 30fps، يُنصح عملياً بـ 40–60 Mbps (وإذا كان 60fps فـ 60–85 Mbps) مع H.264/H.265."
    }
  },
  {
    id: "m1-color-depth",
    module: 1,
    layout: "grid",
    columns: 4,
    navTitle: "Bit Depth (Color Depth)",
    eyebrow: "الوحدة 01 • دقة التدرج اللوني",
    tagEn: "Bit Depth & Banding",
    title: "الـ <span class=\"tech accent-blue\">Bit Depth</span> ومحاربة الـ Banding",
    subtitle: "عدد البتات يحدد كم درجة لونية يمكن تخزينها لكل قناة (<span class=\"tech\">R / G / B</span>). كل زيادة بـ 1-bit تضاعف التدرجات اللونية مرتين!",
    cards: [
      {
        tag: "STANDARD",
        tone: "blue",
        metric: "8-bit",
        title: "256 درجة لكل قناة",
        desc: "ينتج 16.7 مليون لون. مناسب للتسليم النهائي Rec.709، لكنه يتكسر سريعاً (Banding) عند تدرج السماء أو تعديل اللون بقوة.",
        specs: [
          { k: "Shades/Ch", v: "2^8 = 256" },
          { k: "Total Colors", v: "16.7 Million" }
        ]
      },
      {
        tag: "PRO STANDARD",
        tone: "red",
        metric: "10-bit",
        title: "1,024 درجة لكل قناة",
        desc: "أكثر بـ 64 ضعفاً من 8-bit! هو الحد الأدنى الاحترافي لتصوير Log والتدريج اللوني النظيف ومشاريع HDR.",
        specs: [
          { k: "Shades/Ch", v: "2^10 = 1,024" },
          { k: "Total Colors", v: "1.07 Billion" }
        ]
      },
      {
        tag: "CINEMA RAW",
        tone: "green",
        metric: "12-bit",
        title: "4,096 درجة لكل قناة",
        desc: "المعيار في كاميرات السينما وملفات RAW (مثل BRAW وR3D وProRes 4444). يمنح مرونة قصوى في الـ Highlights والـ Shadows.",
        specs: [
          { k: "Shades/Ch", v: "2^12 = 4,096" },
          { k: "Total Colors", v: "68.7 Billion" }
        ]
      },
      {
        tag: "RESOLVE ENGINE",
        tone: "amber",
        metric: "32-bit Float",
        title: "معالجة Resolve الداخلية",
        desc: "يعالج DaVinci Resolve الصورة داخلياً بدقة 32-bit Floating Point حتى لا تضيع بيانات الإضاءة الزائدة بين الـ Nodes.",
        specs: [
          { k: "Precision", v: "Linear Math" },
          { k: "Benefit", v: "Zero Clipping" }
        ]
      }
    ],
    takeaway: "إذا صوّرت بكاميرا 8-bit تجنّب المنحنيات الحادة مثل S-Log3؛ لأن الضغط اللوني في 8-bit لا يكفي لتمديد الـ Log دون ظهور خطوط Banding.",
    notes: {
      duration: "4 min",
      points: [
        "رسم ذهني بسيط للطلاب: 8-bit سلّم فيه 256 درجة، 10-bit سلّم فيه 1024 درجة للوصول لنفس الارتفاع؛ الانتقال يكون أنعم بكثير.",
        "بيّن سبب وجود خطوط حلقية (Banding) في تدرجات الإضاءة والخلفيات ذات لون واحد بعد التصدير.",
        "اذكر أن إضافة Grain خفيف جداً (Dither) أحياناً تخفي Banding في تسليم 8-bit."
      ],
      tip: "ميزة قوية لـ DaVinci Resolve Studio: يدعم فك وتشفير ملفات 10-bit H.264/H.265 عبر الـ GPU مباشرة (النسخة المجانية محدودة في 10-bit H.264/H.265 على Windows)."
    }
  },
  {
    id: "m1-chroma-subsampling",
    module: 1,
    layout: "split",
    navTitle: "Chroma Subsampling",
    eyebrow: "الوحدة 01 • علم ضغط اللون",
    tagEn: "4:4:4 vs 4:2:2 vs 4:2:0",
    title: "الـ <span class=\"tech accent-red\">Chroma Subsampling</span>",
    subtitle: "عين الإنسان أكثر حساسية للسطوع (<span class=\"tech\">Luma / Y</span>) من التفاصيل اللونية (<span class=\"tech\">Chroma / CbCr</span>). لذا تحتفظ الكاميرات بكامل الإضاءة وتختزل بيانات اللون لتوفير المساحة.",
    bullets: [
      {
        title: "<span class=\"tech accent-blue\">4:4:4</span> — دقة لونية كاملة",
        body: "كل بكسل يملك معلومة إضاءة ومعلومة لون مستقلة. يُستخدم في السينما العليا، الـ <span class=\"tech\">VFX</span>، والرسوم ذات النصوص الرفيعة."
      },
      {
        title: "<span class=\"tech accent-red\">4:2:2</span> — معيار الاستوديو والبث",
        body: "يُحتفظ بنصف عينات اللون أفقياً. ممتاز للـ <span class=\"tech\">Chroma Key</span> (الشاشة الخضراء) والتدريج اللوني الاحترافي (<span class=\"tech\">ProRes 422</span>)."
      },
      {
        title: "<span class=\"tech\">4:2:0</span> — معيار الاستهلاك والويب",
        body: "ربع معلومات اللون فقط (يشارك 4 بكسلات نفس اللون). اقتصادي جداً للعرض، لكنه يخلّف حواف مشرشرة عند عزل الأخضر أو التعديل القاسي."
      },
      {
        title: "القاعدة العملية",
        body: "الفرق لا يُرى بوضوح على النصوص العادية إلا على خلفية حمراء/زرقاء أو أثناء العزل والتتبع (<span class=\"tech\">Keying &amp; Grading</span>)."
      }
    ],
    diagram: "chroma-subsampling",
    visualTitle: "LUMA (Y) + CHROMA (CbCr) // 4x2 PIXEL BLOCK",
    visualCaption: "تمثيل بصري لعدد عينات اللون المحتفظ بها في كل صف من أصل 4 بكسلات",
    takeaway: "للتسليم النهائي على الويب 4:2:0 ممتاز، أما للإنتاج والعزل الأخضر (Green Screen) اطلب دائماً 10-bit 4:2:2 أو أعلى.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح الأرقام الثلاثة ببساطة: الرقم الأول عرض العينة (4 بكسلات)، الثاني عدد عينات اللون في الصف العلوي، والثالث في الصف السفلي.",
        "وضّح لماذا تظهر حواف الشعر في الكروما الخضراء متكسرة في تصوير 4:2:0 بينما تكون نظيفة في 4:2:2.",
        "اربط المعلومة مع Bit Depth: هناك فرق هائل بين 8-bit 4:2:0 و10-bit 4:2:2."
      ],
      tip: "اطلب من الطلاب تجربة نص أحمر صغير على خلفية زرقاء وتصديره 4:2:0 لمشاهدة التلاشي اللوني بأعينهم."
    }
  },
  {
    id: "m1-containers-codecs",
    module: 1,
    layout: "comparison",
    navTitle: "Container vs Codec",
    eyebrow: "الوحدة 01 • تشريح ملف الفيديو",
    tagEn: "Container vs Codec",
    title: "الـ <span class=\"tech accent-blue\">Container</span> مقابل الـ <span class=\"tech accent-red\">Codec</span>",
    subtitle: "امتداد الملف (<span class=\"tech\">.mp4 / .mov</span>) لا يخبرك أبداً بجودة الفيديو أو نوع ضغطه؛ بل هو فقط الصندوق الذي يجمع الـ <span class=\"tech\">Tracks</span> داخله.",
    vsLabel: "VS",
    left: {
      tone: "blue",
      badge: "WRAPPER",
      title: "Container",
      subtitle: "File Extension / Box",
      specs: [".MP4", ".MOV", ".MKV", ".MXF"],
      items: [
        "<strong>الوظيفة:</strong> صندوق يضم الـ Video Track + الـ Audio Tracks + الـ <span class=\"tech\">Subtitles</span> + <span class=\"tech\">Timecode</span> و<span class=\"tech\">Metadata</span>.",
        "<strong><span class=\"tech\">.MP4</span>:</strong> الأكثر توافقاً مع الويب والهواتف ومنصات السوشيال ميديا.",
        "<strong><span class=\"tech\">.MOV</span>:</strong> شائع في الاستوديو وأنظمة macOS ويدعم <span class=\"tech\">ProRes</span> وقنوات <span class=\"tech\">Alpha</span>.",
        "<strong><span class=\"tech\">.MXF</span>:</strong> معيار التلفزيون وأجهزة السينما لموثوقيته وحفظه عدة Audio Tracks."
      ],
      bestFor: "تحديد التوافق مع المشغلات وأنظمة البث والمنصات المستهدفة."
    },
    right: {
      tone: "red",
      badge: "COMPRESSION",
      title: "Codec",
      subtitle: "COder / DECoder Algorithm",
      specs: ["H.264", "H.265 / HEVC", "ProRes", "DNxHR", "BRAW"],
      items: [
        "<strong>الوظيفة:</strong> الخوارزمية الرياضية التي تضغط الصورة وتفك ضغطها، وهي التي تحدد الجودة وحجم الملف وسرعة الـ Timeline.",
        "<strong>Delivery Codecs:</strong> <span class=\"tech\">H.264</span> و<span class=\"tech\">H.265</span> و<span class=\"tech\">AV1</span> — حجم صغير جداً للعرض والنشر.",
        "<strong>Editing Codecs:</strong> <span class=\"tech\">Apple ProRes</span> و<span class=\"tech\">Avid DNxHR</span> — أداء سلس جداً وجودة حفظ شبه كاملة.",
        "<strong>المفاجأة:</strong> ملفا <span class=\"tech\">.MOV</span> قد يحتوي أحدهما على H.264 والآخر على ProRes 4444!"
      ],
      bestFor: "تحديد الجودة اللونية، عبء الـ CPU/GPU، وسلاسة الـ Editing."
    },
    takeaway: "تشبيه لا يُنسى: الـ Container هو «الزجاجة»، والـ Codec هو «السائل بداخلها». تغيير الامتداد من .mov إلى .mp4 لا يحوّل الـ Codec ولا يعالج خطأ التوافق!",
    notes: {
      duration: "4 min",
      points: [
        "أكد أن كثيراً من المبتدئين يقولون: «العميل طلب MP4 يعني جودة عالية» — صحح هذا المفهوم فوراً.",
        "اذكر ملفات MKV: DaVinci Resolve يدعم قراءتها حالياً لكنه لا يُفضّلها للإنتاج السينمائي؛ الأفضل تحويلها أو استخدام Remux إلى MOV/MP4.",
        "اعرض للطلاب أداة MediaInfo المجانية لفحص الكودك الحقيقي داخل أي ملف."
      ],
      tip: "ملاحظة عملية على Windows: Container بصيغة .mov و Codec DNxHR HQX يعمل كبديل ممتاز ومطابق لـ ProRes في بيئات Windows."
    }
  },
  {
    id: "m1-inter-intra",
    module: 1,
    layout: "comparison",
    navTitle: "Inter-frame vs Intra-frame",
    eyebrow: "الوحدة 01 • سبب تقطيع الـ Timeline",
    tagEn: "Long-GOP vs All-Intra",
    title: "الـ <span class=\"tech accent-red\">Inter-frame</span> مقابل الـ <span class=\"tech accent-blue\">Intra-frame</span>",
    subtitle: "لماذا يقطع لابتوب قوي عند تشغيل ملف H.265 صغير الحجم، بينما يطير بسلاسة مع ملف ProRes حجمه 10 أضعاف؟ السر هنا.",
    vsLabel: "VS",
    left: {
      tone: "red",
      badge: "LONG-GOP",
      title: "Inter-frame (Long-GOP)",
      subtitle: "I-Frame • P-Frame • B-Frame",
      specs: ["H.264", "H.265 (HEVC)", "AV1", "Small Size"],
      items: [
        "<strong>الفكرة:</strong> يحفظ <span class=\"tech\">I-Frame</span> كاملاً ثم يسجل فقط <em>الفروقات</em> في الـ Frames التالية (<span class=\"tech\">P / B</span>).",
        "<strong>في المونتاج:</strong> عند الـ <span class=\"tech\">Scrubbing</span> للخلف، يضطر الـ CPU/GPU لقراءة عدة Frames قبل وبعد لحساب Frame واحد!",
        "<strong>الميزة:</strong> حجم ملف صغير جداً — مثالي للرفع والتخزين والتصوير الطويل.",
        "<strong>العيب:</strong> يرهق الـ CPU/GPU أثناء التقطيع السريع والـ Layers المتعددة."
      ],
      bestFor: "التسليم النهائي للعملاء والمنصات (Delivery) وليس المونتاج الثقيل."
    },
    right: {
      tone: "blue",
      badge: "ALL-INTRA",
      title: "Intra-frame (All-Intra)",
      subtitle: "Independent Full Frames",
      specs: ["ProRes 422", "DNxHR", "XAVC-I", "BRAW"],
      items: [
        "<strong>الفكرة:</strong> كل <span class=\"tech\">Frame</span> مضغوط ومخزّن كصورة كاملة مستقلة بذاتها — لا يعتمد على ما قبله أو بعده.",
        "<strong>في المونتاج:</strong> الـ <span class=\"tech\">Scrubbing</span> والـ <span class=\"tech\">J-K-L</span> فوري وسريع جداً لأن كل Frame جاهز مباشرة.",
        "<strong>الميزة:</strong> أداء مثالي، جودة ثابتة عند التصدير المتكرر (<span class=\"tech\">Generational Loss</span> شبه معدوم).",
        "<strong>العيب:</strong> حجم ملفات أكبر بكثير — يحتاج SSD/NVMe سريع ومساحة تخزين جيدة."
      ],
      bestFor: "الـ Editing، الـ VFX، الـ Color Grading، والـ Proxies."
    },
    takeaway: "إذا كان الـ Timeline يقطع، لا تشترِ GPU جديداً فوراً! حوّل ملفات Long-GOP إلى Proxy بصيغة ProRes/DNxHR وسترى فرقاً فورياً.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح الحروف الثلاثة I (Intra/Keyframe)، P (Predicted للأمام)، B (Bi-directional للأمام والخلف).",
        "اربط ذلك بتجربة الجميع مع التسريع العكسي (Reverse Playback) في H.264 — لماذا ينهار الجهاز عند الضغط على J؟",
        "اذكر أن DaVinci Resolve يتيح توليد Proxy أو Optimized Media بكبسة زر لتجاوز هذه العقبة تماماً."
      ],
      tip: "معلومة تقنية: وجود مسرّع فك تشفير (Hardware Decoder) مثل Intel QuickSync أو Apple Media Engine يخفف العبء على ملفات 10-bit 4:2:2 H.265."
    }
  },
  {
    id: "m1-dynamic-range",
    module: 1,
    layout: "split",
    navTitle: "Dynamic Range (Log / RAW)",
    eyebrow: "الوحدة 01 • الإضاءة والتدرج",
    tagEn: "Rec.709 • Log • RAW",
    title: "الـ <span class=\"tech accent-blue\">Dynamic Range</span> ومنحنيات <span class=\"tech accent-red\">Log / RAW</span>",
    subtitle: "يُقاس بوحدة <span class=\"tech\">Stops</span>، وهو الفرق بين أعمق تفصيلة مرئية في الـ <span class=\"tech\">Shadows</span> وأسطع تفصيلة غير محروقة في الـ <span class=\"tech\">Highlights</span>.",
    bullets: [
      {
        title: "<span class=\"tech\">Rec.709</span> (Standard / Display-Referred)",
        body: "صورة جاهزة للعرض الفوري بتباين وتشبع عاليَين، لكنها محدودة (نحو 6–8 Stops) ومساحة التعديل فيها ضيقة."
      },
      {
        title: "<span class=\"tech accent-red\">Log Profile</span> (S-Log3 / C-Log / LogC / V-Log)",
        body: "تظهر الصورة باهتة ورمادية لأن الكاميرا تضغط أكبر عدد ممكن من الـ <span class=\"tech\">Stops</span> (12–15) داخل ملف الفيديو لتستعيدها لاحقاً في Color Grading."
      },
      {
        title: "<span class=\"tech accent-blue\">RAW Video</span> (BRAW / R3D / ProRes RAW)",
        body: "يحفظ بيانات الحساس الخام قبل تطبيق <span class=\"tech\">White Balance</span> و<span class=\"tech\">ISO</span>. مرونة قصوى لكنها تتطلب مساحة وتعاملاً احترافياً."
      },
      {
        title: "لا تثق بعينيك فقط — اقرأ <span class=\"tech\">Waveform</span>",
        body: "شاشة غير معايَرة قد تخدعك؛ راقب دائماً المناطق المحترقة (<span class=\"tech\">Clipping &gt; 1023</span>) والظلال الميتة (<span class=\"tech\">Crushed Blacks</span>)."
      }
    ],
    diagram: "dynamic-range",
    visualTitle: "TRANSFER_CURVE // REC.709 vs LOG vs LINEAR",
    visualCaption: "منحنى Log يرفع الظلال ويضغط الإضاءة العالية لحفظ أقصى تفاصيل ممكنة قبل مرحلة التلوين",
    takeaway: "لا تضع LUT عشوائياً فوق Log! في DaVinci Resolve استخدم CST أو Color Management لتحويل الـ Color Space رياضياً ودقيقاً.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح لماذا يكره بعض العملاء رؤية لقطات Log قبل التلوين ('الفيديو باهت يا أستاذ!').",
        "وضّح مفهوم Stops: كل +1 Stop يعني مضاعفة كمية الضوء الداخلة للعدسة.",
        "فرّق بوضوح بين Log (بيانات مدمجة لا يُعدّل فيها WB بنفس حرية الخام) وبين RAW."
      ],
      tip: "معلومة ذهبية للمبتدئين: لا تُصحح Log بالعين فقط عبر رفع Contrast وSaturation — ابدأ بتحويل Color Space صحيح أولاً."
    }
  },
  {
    id: "m1-audio-basics",
    module: 1,
    layout: "split",
    navTitle: "Audio Basics (48 kHz / LUFS)",
    eyebrow: "الوحدة 01 • نصف التجربة البصرية",
    tagEn: "48 kHz • 24-bit • LUFS",
    title: "أساسيات الـ <span class=\"tech accent-blue\">Audio</span>",
    subtitle: "المشاهد قد يسامحك على صورة متوسطة، لكنه يغلق الفيديو خلال 3 ثوانٍ إذا كان الصوت مزعجاً أو فيه <span class=\"tech\">Clipping</span> أو منخفضاً.",
    bullets: [
      {
        title: "<span class=\"tech accent-blue\">Sample Rate</span>",
        body: "معيار الفيديو هو دائماً <span class=\"tech\">48 kHz</span> (48,000 عينة في الثانية)، بينما معيار الموسيقى والـ CD هو <span class=\"tech\">44.1 kHz</span>. خلطهما قد يسبب بطءاً أو <span class=\"tech\">Audio Drift</span>."
      },
      {
        title: "<span class=\"tech accent-red\">Bit Depth</span>",
        body: "التسجيل بـ <span class=\"tech\">24-bit</span> يمنح Dynamic Range ضخماً (144 dB)، بينما <span class=\"tech\">32-bit Float</span> في المسجلات الحديثة يجعل الـ <span class=\"tech\">Clipping</span> شبه مستحيل!"
      },
      {
        title: "<span class=\"tech\">0 dBFS &amp; True Peak</span>",
        body: "في الصوت الرقمي أي تجاوز لـ <span class=\"tech\">0 dBFS</span> يقطع الموجة ويُحدث Distortion لا يُصلح (إلا بـ 32-bit). اضبط الـ <span class=\"tech\">Limiter</span> على <span class=\"tech\">-1.0 dBTP</span>."
      },
      {
        title: "معيار العلو <span class=\"tech\">LUFS</span>",
        body: "قياس ذكي يحاكي سمع الإنسان: <span class=\"tech\">-14 LUFS</span> ليوتيوب ومنصات الويب، و<span class=\"tech\">-24 LKFS/LUFS</span> للبث التلفزيوني والسينمائي."
      }
    ],
    diagram: "audio-wave",
    visualTitle: "AUDIO_SPEC // 48 kHz • 24-bit • TARGET -14 LUFS",
    visualCaption: "الـ Waveform: الـ Sample Rate ومستويات الـ Dialogue مقابل سقف الـ True Peak",
    takeaway: "الأهداف السريعة في الحوارات: الحوار الرئيسي بين -12dB و-6dB، الموسيقى الخلفية بين -24dB و-18dB، وسقف الإخراج -1 dBTP.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح لماذا ننصح دائماً بضبط مسجل الصوت على 48 kHz / 24-bit في أي مشروع فيديو.",
        "وضّح الفرق بين dBFS (قمة فورية للموجة) وLUFS (متوسط العلو المدرَك عبر الزمن).",
        "اربط مع الوحدة السادسة (Fairlight): سنطبق هذه الأرقام عملياً باستخدام Dialogue Leveler وLimiter."
      ],
      tip: "معلومة سريعة: تجنّب وضع صوت أحادي Mono على قناة واحدة (اليسار فقط) — اضبط Clip Attributes في Resolve على Mono لتوزيعه في المنتصف."
    }
  },

  /* ========================================================================
     الوحدة 2: واجهة Resolve وإدارة الوسائط (4 شرائح منظمة)
     ======================================================================== */
  {
    id: "m2-intro",
    module: 2,
    layout: "hero",
    navTitle: "افتتاحية الوحدة 02",
    badge: "الوحدة الثانية • بيئة العمل الاحترافية",
    title: "واجهة <span class=\"highlight\">DaVinci Resolve</span> وإدارة الوسائط",
    enTitle: "Module 02 — Studio Architecture, Bins & High-Speed Proxy Flow",
    subtitle: "قوة Resolve الحقيقية هي دمج 7 أقسام إنتاجية متكاملة في ملف مشروع واحد دون تنقّل أو ضياع جودة بين البرامج.",
    heroCode: "02",
    heroCodeLabel: "MODULE TWO",
    topicPills: ["7 Pages", "Bins", "Power Bins", "Proxies", "Cache"],
    meta: [
      { key: "التركيز", value: "التنظيم وسرعة الأداء" },
      { key: "المخرج", value: "مشروع نظيف قابل للتسليم" }
    ],
    notes: {
      duration: "2 min",
      points: [
        "استعرض هدف الوحدة: بناء نظام ملفات لا ينهار حتى في المشاريع التي تضم مئات الساعات من التصوير.",
        "وضّح أن ترتيب المشروع يبدأ من القرص الصلب (OS Folder Structure) قبل فتح Resolve أصلاً."
      ],
      tip: "اعرض على المتدربين Project Template جاهزاً يستخدمونه في كل مشروع جديد."
    }
  },
  {
    id: "m2-pages",
    module: 2,
    layout: "grid",
    columns: 4,
    navTitle: "صفحات DaVinci Resolve السبعة",
    eyebrow: "الوحدة 02 • خريطة البرنامج",
    tagEn: "Unified Post-Production Pipeline",
    title: "الصفحات السبعة في <span class=\"tech accent-blue\">DaVinci Resolve</span>",
    subtitle: "مرتبة من اليسار إلى اليمين حسب التسلسل الطبيعي لخط الإنتاج السينمائي الاحترافي:",
    cards: [
      {
        tag: "01–02 INGEST",
        tone: "blue",
        metric: "Media • Cut",
        title: "الاستيراد والفرز السريع",
        desc: "Media لاستكشاف الملفات، فحص Metadata، ومزامنة الصوت. وCut للمونتاج فائق السرعة بـ Dual Timeline والـ Source Tape.",
        specs: [
          { k: "Shortcut", v: "Shift+2 / 3" },
          { k: "المرحلة", v: "Prep & Rough" }
        ]
      },
      {
        tag: "03 EDIT",
        tone: "red",
        metric: "Edit Page",
        title: "قلب المونتاج الكلاسيكي",
        desc: "التحكم الدقيق في الـ Tracks، أدوات الـ Trimming، الـ Transitions، الـ Titles، التحكم بالسرعة، وCompound Clips.",
        specs: [
          { k: "Shortcut", v: "Shift+4" },
          { k: "المرحلة", v: "Story & Timing" }
        ]
      },
      {
        tag: "04–05 VFX/COLOR",
        tone: "amber",
        metric: "Fusion • Color",
        title: "الـ VFX والـ Color",
        desc: "Fusion للـ Node-Based Compositing والموشن جرافيكس 3D. و Color هو المعيار العالمي للـ Color Correction والـ Grading.",
        specs: [
          { k: "Shortcut", v: "Shift+5 / 6" },
          { k: "المرحلة", v: "Look & VFX" }
        ]
      },
      {
        tag: "06–07 FINISH",
        tone: "green",
        metric: "Fairlight • Deliver",
        title: "الصوت والتصدير النهائي",
        desc: "Fairlight نظام DAW كامل حتى 1000 Track. و Deliver لإعدادات الـ Export المتعددة والـ Batch Rendering.",
        specs: [
          { k: "Shortcut", v: "Shift+7 / 8" },
          { k: "المرحلة", v: "Mix & Export" }
        ]
      }
    ],
    takeaway: "لا تتوقف عند Edit! قوّتك كمستخدم Resolve تكمن في التنقل اللحظي بين الصفحات عبر اختصارات Shift+2..8.",
    notes: {
      duration: "3 min",
      points: [
        "مرّر بسرعة على كل صفحة واشرح متى يغنيك Resolve عن برنامج خارجي (مثل Premiere + After Effects + Audition).",
        "وضّح أن ملف المشروع الواحد لا يحتاج Dynamic Link أو تصدير XML إلا عند التعاون مع فرق خارجية."
      ],
      tip: "يمكن إخفاء الصفحات التي لا تستخدمها يومياً (مثل Cut) عبر القائمة: Workspace → Show Page."
    }
  },
  {
    id: "m2-bins-structure",
    module: 2,
    layout: "split",
    navTitle: "تنظيم المشروع والـ Bins",
    eyebrow: "الوحدة 02 • إدارة المشاريع",
    tagEn: "Bins • Smart Bins • Power Bins",
    title: "هيكلة المشروع وإدارة الـ <span class=\"tech accent-red\">Bins</span>",
    subtitle: "الفوضى في البداية تضاعف وقت البحث في نهاية المشروع وتؤدي إلى كابوس <span class=\"tech\">Media Offline</span> عند تسليم المشروع لزميل.",
    bullets: [
      {
        title: "قاعدة الهيكلة الموحدة",
        body: "طابق هيكل مجلدات الهاردسك مع الـ <span class=\"tech\">Bins</span> داخل Resolve: <span class=\"tech\">01_FOOTAGE</span>، <span class=\"tech\">02_AUDIO</span>، <span class=\"tech\">03_GFX</span>، <span class=\"tech\">04_TIMELINES</span>، <span class=\"tech\">05_EXPORTS</span>."
      },
      {
        title: "<span class=\"tech accent-blue\">Smart Bins</span> التلقائية",
        body: "Bins ذكية تفرز الكليبات تلقائياً بناءً على الكاميرا، الـ Frame Rate، أو الـ <span class=\"tech\">Keywords</span> بدون نسخ الملفات."
      },
      {
        title: "<span class=\"tech accent-red\">Power Bins</span> عبر كل المشاريع",
        body: "مكان واحد مشترك يظهر في كل Project: الـ Logo، الـ <span class=\"tech\">SFX</span>، الـ Transitions الخاصة بك، وخطوطك الجاهزة."
      },
      {
        title: "<span class=\"tech\">Clip Colors</span> والـ Backups",
        body: "فعّل <span class=\"tech\">Live Save</span> و<span class=\"tech\">Project Backups</span> كل 10 دقائق على Drive مختلف عن ملفات الفيديو."
      }
    ],
    diagram: "project-bins",
    visualTitle: "MEDIA_POOL // PROFESSIONAL BIN ARCHITECTURE",
    visualCaption: "هيكل عملي موحّد يسهّل البحث وتسليم المشاريع لفرق أخرى أو أرشفتها بعد سنوات",
    takeaway: "احفظ دائماً نسخة المشروع الفارغة كـ Template، واصنع مجلداً مستقلاً باسم Timeline_Versions (v01, v02, FINAL) — لا تمسح النسخ السابقة!",
    notes: {
      duration: "4 min",
      points: [
        "شدد على خطأ نسخ الملفات من Desktop أو Downloads مباشرة إلى Resolve.",
        "وضّح كيف يوفّر Power Bins ساعات أسبوعياً للمونتير الذي ينتج محتوى مستمر لنفس العميل أو القناة."
      ],
      tip: "تعرّف على ميزة Create Project Archive (.dra) عند تسليم مشروع كامل لعميل أو مونتير آخر."
    }
  },
  {
    id: "m2-proxy-cache",
    module: 2,
    layout: "comparison",
    navTitle: "Proxy مقابل Render Cache",
    eyebrow: "الوحدة 02 • تحسين الأداء",
    tagEn: "60fps Smooth Timeline Playback",
    title: "أداء التايملاين: <span class=\"tech accent-blue\">Proxy Media</span> مقابل <span class=\"tech accent-red\">Render Cache</span>",
    subtitle: "حل المشكلتين المختلفتين: بطء قراءة الملف الأصلي (الكودك)، وبطء معالجة الفلاتر والتأثيرات الثقيلة.",
    vsLabel: "VS",
    left: {
      tone: "blue",
      badge: "SOURCE",
      title: "Proxy Media",
      subtitle: "Lightweight Duplicate Clips",
      specs: ["Quarter / Half Res", "ProRes Proxy", "DNxHR LB", "Offline Travel"],
      items: [
        "<strong>ما هو؟</strong> نسخة خفيفة بدقة أقل وكودك سريع مرتبطة تلقائياً بالملف الأصلي عالي الجودة.",
        "<strong>متى تستخدمه؟</strong> مع لقطات 4K/6K/8K أو ملفات H.265 Long-GOP أو عند السفر بلابتوب خفيف.",
        "<strong>الميزة الذهبية:</strong> يمكن نقله وإرساله عبر الإنترنت ليعمل مونتير آخر على نفس التايملاين (<span class=\"tech\">Cloud / Blackmagic Proxy Generator</span>).",
        "<strong>عند التصدير:</strong> يعود Resolve تلقائياً للملف الأصلي بأقصى جودة."
      ],
      bestFor: "تسريع قراءة وتشغيل الملفات الخام والثقيلة."
    },
    right: {
      tone: "red",
      badge: "EFFECTS",
      title: "Render Cache (Smart / User)",
      subtitle: "Pre-rendered Timeline Segments",
      specs: ["Blue Bar = Ready", "Red Bar = Pending", "Auto Background"],
      items: [
        "<strong>ما هو؟</strong> Render مؤقت في الخلفية لنتائج الـ Effects، الـ Color Grading، الـ <span class=\"tech\">Noise Reduction</span>، و<span class=\"tech\">Fusion</span>.",
        "<strong>متى تستخدمه؟</strong> عندما يعمل الفيديو الأصلي بسلاسة لكن يبدأ التقطيع بعد إضافة المؤثرات أو التلوين.",
        "<strong>قراءة الشريط:</strong> الخط الأحمر أعلى التايملاين يعني قيد المعالجة، والأزرق يعني جاهز للتشغيل الفوري 100%.",
        "<strong>تنبيه تخزيني:</strong> احذف الكاش القديم دورياً عبر <span class=\"tech\">Playback → Delete Render Cache</span>."
      ],
      bestFor: "تسريع معاينة الفلاتر والتأثيرات الثقيلة وNode trees."
    },
    takeaway: "الأمران يكملان بعضهما: Proxies تسرّع قراءة الملفات، وRender Cache يسرّع معاينة التأثيرات. وتأكد من ضبط Cache Drive على SSD سريع.",
    notes: {
      duration: "4 min",
      points: [
        "بيّن للطلاب أين يوجد زر Proxy Handling (Prefer Proxies / Prefer Camera Originals) أعلى نافذة المعاينة.",
        "اذكر أداة Timeline Proxy Resolution (Half / Quarter) كأسرع حل مؤقت أثناء المونتاج."
      ],
      tip: "اضبط صيغة Proxy وCache على ProRes Proxy/LT (Mac) أو DNxHR LB/SQ (Windows) لتحقيق توازن ممتاز بين السرعة والمساحة."
    }
  },

  /* ========================================================================
     الوحدة 3: فن وإيقاع المونتاج (4 شرائح منظمة)
     ======================================================================== */
  {
    id: "m3-intro",
    module: 3,
    layout: "hero",
    navTitle: "افتتاحية الوحدة 03",
    badge: "الوحدة الثالثة • السرد والإيقاع",
    title: "فن وإيقاع المونتاج <span class=\"highlight\">Editing Craft</span>",
    enTitle: "Module 03 — Precision Trimming, J/L Cuts & Visual Storytelling",
    subtitle: "التقنية تمنحك السرعة، أما الحس السينمائي والإيقاع فهما ما يجعل المشاهد يشعر ولا يلاحظ القطع إطلاقاً.",
    heroCode: "03",
    heroCodeLabel: "MODULE THREE",
    topicPills: ["J-K-L", "Trim Mode", "J/L-Cut", "Match Cut", "Pacing"],
    meta: [
      { key: "التركيز", value: "السرعة + القرار السردي" },
      { key: "المبدأ", value: "القطع غير المرئي" }
    ],
    notes: {
      duration: "2 min",
      points: [
        "أكد أن المونتير المحترف يترك الماوس لأطول فترة ممكنة ويتحكم بالإيقاع عبر الكيبورد.",
        "استعرض محاور الوحدة: الأدوات المتقدمة، J/L-Cuts، وقواعد القطع السردي."
      ],
      tip: "اسأل المتدربين: ما هو آخر مشهد أثار مشاعرك — هل تلاحظ أماكن القطع فيه؟"
    }
  },
  {
    id: "m3-trim-tools",
    module: 3,
    layout: "split",
    navTitle: "أدوات القص والسرعة",
    eyebrow: "الوحدة 03 • الكفاءة الحركية",
    tagEn: "3-Point Editing & Trim Modes",
    title: "الأدوات المتقدمة وسرعة الكيبورد",
    subtitle: "لا تضيع نصف يومك في سحب الحواف بالماوس. تحوّل إلى عقلية <span class=\"tech accent-red\">Trimming</span> الاحترافية:",
    bullets: [
      {
        title: "التحكم الثلاثي <span class=\"tech\">J / K / L</span>",
        body: "<span class=\"tech\">L</span> للتشغيل السريع للأمام، <span class=\"tech\">J</span> للخلف، <span class=\"tech\">K</span> للإيقاف. الضغط المتكرر يضاعف السرعة (2x / 4x / 8x)."
      },
      {
        title: "مونتاج النقاط الثلاث <span class=\"tech\">3-Point Editing</span>",
        body: "حدد <span class=\"tech\">I / O</span> في Source Viewer ثم أضف اللقطة للتايملاين عبر <span class=\"tech\">F9 (Insert)</span> أو <span class=\"tech\">F10 (Overwrite)</span>."
      },
      {
        title: "وضع القص الديناميكي <span class=\"tech\">Dynamic Trim (W)</span>",
        body: "يتحول المؤشر للتحريك الدقيق للنقاط بإطارات مفردة: <span class=\"tech\">Ripple</span> (تحريك الكل)، <span class=\"tech\">Roll</span> (تحريك نقطة القطع)، <span class=\"tech\">Slip</span> و<span class=\"tech\">Slide</span>."
      },
      {
        title: "القطع اللحظي <span class=\"tech\">Ctrl+Shift+[ / ]</span>",
        body: "حذف بداية أو نهاية الكليب حتى مكان الـ Playhead بضغطة واحدة مع إغلاق الفراغ تلقائياً (<span class=\"tech\">Ripple Delete</span>)."
      }
    ],
    diagram: "trim-modes",
    visualTitle: "TIMELINE_EDIT // RIPPLE • ROLL • SLIP • SLIDE",
    visualCaption: "ملخص بصري لأوضاع الـ Trim الأربعة وتأثير كل منها على موقع وطول الكليب في التايملاين",
    takeaway: "خصص يومين لاستخدام الكيبورد في القص الأساسي فقط؛ ستلاحظ مضاعفة سرعتك الفعلية إلى الضعف خلال أسبوع.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح الفرق العملي بين Slip (تغيير المحتوى الداخلي للقطة مع ثبات موقعها وطولها) وSlide (تحريك اللقطة بين لقطتين مع ثبات محتواها).",
        "طبّق اختصار Blade (B) ثم العودة للـ Selection (A) أو Trim Mode (T) بسرعة أمام الطلاب."
      ],
      tip: "معلومة محترفين: في Resolve اضغط Alt+Y لتحديد جميع الكليبات التي تلي المؤشر (Select Forward) بدل سحبها بالماوس."
    }
  },
  {
    id: "m3-jl-cuts",
    module: 3,
    layout: "comparison",
    navTitle: "J-Cut vs L-Cut",
    eyebrow: "الوحدة 03 • Split Edits",
    tagEn: "Split Edits in Dialogue & Narrative",
    title: "الـ <span class=\"tech accent-blue\">J-Cut</span> مقابل الـ <span class=\"tech accent-red\">L-Cut</span>",
    subtitle: "العقل البشري لا يقطع الصوت والصورة في اللحظة نفسها عند الالتفات! فصل الـ Audio عن الـ Video (<span class=\"tech\">Split Edit</span>) يخلق تدفقاً سينمائياً حياً.",
    vsLabel: "VS",
    left: {
      tone: "blue",
      badge: "AUDIO LEADS",
      title: "J-Cut (الصوت يسبق الصورة)",
      subtitle: "Pre-lap Audio",
      specs: ["Sound First", "Builds Anticipation", "Scene Bridge"],
      items: [
        "<strong>التعريف:</strong> تسمع صوت اللقطة القادمة (مثل كلام المتحدث الجديد أو صوت سيارة) بينما لا تزال تشاهد اللقطة الحالية.",
        "<strong>الشكل في الـ Timeline:</strong> يشبه حرف <strong>J</strong> لأن الـ Audio Track يمتد لليسار تحت الكليب السابق.",
        "<strong>الأثر النفسي:</strong> يشدّ فضول المشاهد ويهيئه ذهنياً للانتقال للمكان أو الشخص القادم بسلاسة.",
        "<strong>الاستخدام الأشهر:</strong> الانتقال بين المشاهد (Scene Transitions) وبدايات المقابلات."
      ],
      bestFor: "تأسيس الزخم والانتقال الطبيعي إلى مشهد أو متحدث جديد."
    },
    right: {
      tone: "red",
      badge: "VIDEO LEADS",
      title: "L-Cut (الصورة تسبق الصوت)",
      subtitle: "Post-lap Audio",
      specs: ["Reaction Shot", "Smooth Exit", "Dialogue Flow"],
      items: [
        "<strong>التعريف:</strong> ينتقل المشهد بصرياً إلى لقطة جديدة (أو رد فعل المستمع) بينما يستمر صوت اللقطة السابقة.",
        "<strong>الشكل في الـ Timeline:</strong> يشبه حرف <strong>L</strong> لأن الـ Audio Track يمتد لليمين أسفل الصورة التالية.",
        "<strong>الأثر النفسي:</strong> يُبقي المشاهد داخل المشهد العاطفي ويعطيك حرية إظهار <span class=\"tech\">Reaction Shots</span> أو B-Roll.",
        "<strong>الاستخدام الأشهر:</strong> الحوارات الدرامية، الوثائقيات، واستعراض المنتجات أثناء صوت المعلق."
      ],
      bestFor: "إخفاء عيوب الوقفات، إبراز ردود الفعل، وإضافة عمق عاطفي."
    },
    takeaway: "اختصار عملي في Resolve: اضغط Alt + اسحب حافة الصوت فقط (متجاوزاً الربط Link) لصناعة J-Cut أو L-Cut في ثانية واحدة.",
    notes: {
      duration: "4 min",
      points: [
        "استعرض حواراً عادياً بدون J/L-Cut (يشبه لعبة تنس آلية بين وجهين) ثم أعده مع Split Edits ليشعر الطلاب بالفرق الفوري.",
        "نبّه لعدم المبالغة في كل قطع؛ كل قرار يخدم المشهد والسرعة."
      ],
      tip: "اربط نهاية الصوت بـ Cross Fade صغير (2–4 frames) في Edit Page لتفادي أي صوت نقرة (Pop/Click)."
    }
  },
  {
    id: "m3-editorial-rules",
    module: 3,
    layout: "grid",
    columns: 4,
    navTitle: "قواعد القطع والإيقاع",
    eyebrow: "الوحدة 03 • مدرسة السينما",
    tagEn: "Editorial Psychology & Continuity",
    title: "قواعد القطع وبناء الإيقاع السينمائي",
    subtitle: "قبل أي قطع اسأل نفسك: «هل يخدم هذا القطع الإحساس أم أنني أقطعه لمجرد أنه مرّ وقت طويل؟»",
    cards: [
      {
        tag: "RULE 01",
        tone: "red",
        metric: "Emotion 51%",
        title: "قاعدة الستة (Walter Murch)",
        desc: "أهم معيار للقطع هو الإحساس (51%)، ثم القصة (23%)، ثم الإيقاع (10%)، ثم تتبع العين، ثم المحور ثنائي الأبعاد، وأخيراً الاستمرارية المكانية (4%).",
        specs: [
          { k: "الأولوية", v: "Story > Continuity" },
          { k: "المصدر", v: "In the Blink of an Eye" }
        ]
      },
      {
        tag: "RULE 02",
        tone: "blue",
        metric: "Match Cut",
        title: "القطع على الحركة",
        desc: "اقطع أثناء ذروة الحركة (فتح باب، جلوس شخص، حركة كاميرا)؛ عين المشاهد تتبع الحركة فتتجاهل مكان القطع تماماً.",
        specs: [
          { k: "المعيار", v: "Action Continuity" },
          { k: "النصيحة", v: "Cut 2-3f Early" }
        ]
      },
      {
        tag: "RULE 03",
        tone: "amber",
        metric: "180° Axis",
        title: "قاعدة خط المحور",
        desc: "في الحوارات، التزم بجانب واحد من الخط الوهمي بين الشخصيتين حتى لا يشعر المشاهد أن كليهما ينظران في نفس الاتجاه.",
        specs: [
          { k: "الاستثناء", v: "Intentional Disorient" },
          { k: "الحل", v: "Neutral Shot / B-Roll" }
        ]
      },
      {
        tag: "RULE 04",
        tone: "green",
        metric: "Rhythm",
        title: "تنويع أطوال اللقطات",
        desc: "لا تجعل كل اللقطات بطول 3 ثوانٍ متساوية. ابنِ تصاعداً بصرياً: لقطات أطول للشرح والعاطفة، وأقصر للتوتر والطاقة.",
        specs: [
          { k: "Hook", v: "First 3 Seconds" },
          { k: "B-Roll", v: "Show, Don't Tell" }
        ]
      }
    ],
    takeaway: "اختبر مونتاجك دائماً بإغلاق الصوت مرة، وبإغلاق الشاشة مرة أخرى؛ إذا كان الإيقاع ناجحاً في الحالتين فقد وصلت للمستوى الاحترافي.",
    notes: {
      duration: "4 min",
      points: [
        "اشرح هرم Walter Murch بإيجاز واطلب من الطلاب تذكره عندما يترددون بين لقطة جميلة تقنياً ولقطة صادقة عاطفياً.",
        "بيّن كيف تُستخدم Eye Trace لتجنب قفز عين المشاهد من أقصى اليمين لأقصى اليسار في قطع سريع."
      ],
      tip: "تمرين سريع: اطلب منهم قص مشهد إعلاني قصير بـ 30 ثانية ثم اختصاره إلى 15 ثانية مع الحفاظ على نفس المعنى."
    }
  },

  /* ========================================================================
     الوحدة 4: الـ VFX والـ Nodes في Fusion (4 شرائح منظمة)
     ======================================================================== */
  {
    id: "m4-intro",
    module: 4,
    layout: "hero",
    navTitle: "افتتاحية الوحدة 04",
    badge: "الوحدة الرابعة • Compositing & Motion",
    title: "الـ VFX والـ Nodes في <span class=\"highlight\">Fusion Page</span>",
    enTitle: "Module 04 — Node-Based Compositing, Tracking & Studio AI Tools",
    subtitle: "انتقل من فوضى عشرات الـ Layers المتراكمة إلى Flow واضح يشبه الدائرة الكهربائية — كل خط يُظهر مصدره وتأثيره فوراً.",
    heroCode: "04",
    heroCodeLabel: "MODULE FOUR",
    topicPills: ["Nodes", "Merge", "Tracking", "Delta Keyer", "Magic Mask"],
    meta: [
      { key: "المنطق", value: "Node-Based Flow" },
      { key: "القدرات", value: "VFX + Motion GFX" }
    ],
    notes: {
      duration: "2 min",
      points: [
        "اطمئن الطلاب القادمين من After Effects: المقاومة الأولى طبيعية وتزول بعد بناء أول 3 Node Trees.",
        "اشرح لماذا تعتمد استوديوهات السينما (Nuke / Fusion) على الـ Nodes بدل الـ Layers."
      ],
      tip: "فكّر في Fusion كخط أنابيب مياه يمر عبر فلاتر متتالية نحو المخرج النهائي."
    }
  },
  {
    id: "m4-layers-vs-nodes",
    module: 4,
    layout: "comparison",
    navTitle: "Layers مقابل Nodes",
    eyebrow: "الوحدة 04 • فلسفة العمل البصري",
    tagEn: "After Effects vs Fusion",
    title: "فلسفة البناء: <span class=\"tech accent-blue\">Layer-Based</span> مقابل <span class=\"tech accent-red\">Node-Based</span>",
    subtitle: "كلا النظامين ينجزان أعمالاً عظيمة، لكن الفارق يظهر بوضوح كلما زاد تعقيد المشهد وعدد العناصر المترابطة.",
    vsLabel: "VS",
    left: {
      tone: "blue",
      badge: "TIMELINE",
      title: "Layer-Based",
      subtitle: "Like After Effects",
      specs: ["Top-Down Stack", "Pre-Comps", "Keyframes"],
      items: [
        "<strong>البنية:</strong> <span class=\"tech\">Layers</span> مرتبة فوق بعضها؛ الـ Layer الأعلى تحجب اللي تحتها.",
        "<strong>نقطة القوة:</strong> مريح وسريع جداً في الـ <span class=\"tech\">Motion Graphics</span> والنصوص والأنيميشن المعتمد على التوقيت.",
        "<strong>نقطة الضعف:</strong> عند تعقّد المشهد تحتاج عشرات الـ <span class=\"tech\">Pre-Comps</span> المتداخلة لتعديل مصدر واحد.",
        "<strong>الرؤية:</strong> لا ترى العلاقة بين الـ <span class=\"tech\">Masks</span> والـ <span class=\"tech\">Effects</span> في نظرة واحدة."
      ],
      bestFor: "الموشن جرافيكس الكلاسيكي والـ Kinetic Typography."
    },
    right: {
      tone: "red",
      badge: "FLOW GRAPH",
      title: "Node-Based",
      subtitle: "Like Fusion & Nuke",
      specs: ["Signal Flow", "Reusable Branches", "Procedural"],
      items: [
        "<strong>البنية:</strong> مربعات (<span class=\"tech\">Nodes</span>) متصلة ببعضها تُظهر مسار الصورة من الـ <span class=\"tech\">MediaIn</span> إلى الـ <span class=\"tech\">MediaOut</span>.",
        "<strong>نقطة القوة:</strong> يمكن ربط نفس الصورة أو الـ <span class=\"tech\">Mask</span> بـ 5 Effects مختلفة بدون تكرار (<span class=\"tech\">No Pre-Comps</span>).",
        "<strong>الوضوح:</strong> تقرأ كامل المنطق البصري للمشهد بمجرد النظر إلى الـ Node Tree من اليسار لليمين.",
        "<strong>السرعة:</strong> تعديل Node واحدة في البداية يُحدّث جميع الفروع تلقائياً."
      ],
      bestFor: "الـ Compositing، الـ Green Screen، الـ Tracking، والـ Cleanup."
    },
    takeaway: "الأقوى لا يتعصب لأداة واحدة؛ افهم منطق الـ Nodes داخل Fusion وستستغني عن فتح برامج إضافية في 80% من أعمالك اليومية.",
    notes: {
      duration: "4 min",
      points: [
        "شبّه الـ Node Tree بوصفة طعام أو مخطط كهربائي واضح، مقارنة بكومة أوراق فوق بعضها.",,
        "اذكر اختصار Shift + Space داخل Fusion للبحث السريع عن أي Node وإضافته."
      ],
      tip: "اضغط 1 أو 2 على الكيبورد أثناء تحديد أي Node لعرضه في نافذة المعاينة اليسرى أو اليمنى فوراً!"
    }
  },
  {
    id: "m4-node-tree",
    module: 4,
    layout: "split",
    navTitle: "أساسيات الـ Node Tree",
    eyebrow: "الوحدة 04 • مدخل إلى Fusion",
    tagEn: "MediaIn • Merge • Mask • MediaOut",
    title: "أساسيات الـ <span class=\"tech accent-blue\">Node Tree</span> ومداخل <span class=\"tech accent-red\">Merge</span>",
    subtitle: "فهم ألوان المثلثات الثلاثة في الـ <span class=\"tech accent-red\">Merge Node</span> يختصر عليك 90% من أخطاء المبتدئين في Fusion:",
    bullets: [
      {
        title: "المثلث الأصفر — <span class=\"tech\">Background</span>",
        body: "يمثل الـ Background Input الذي يُحدد الـ Resolution والـ Frame Rate للناتج من الـ Merge Node."
      },
      {
        title: "المثلث الأخضر — <span class=\"tech\">Foreground</span>",
        body: "يمثل الـ Foreground Input (<span class=\"tech\">Text+</span>، Logo، أو عنصر مفرّغ) اللي يتحط فوق الـ Background."
      },
      {
        title: "المثلث الأزرق — <span class=\"tech\">Effect Mask</span>",
        body: "مدخل اختياري لربط <span class=\"tech\">Mask</span> (<span class=\"tech\">Polygon / Ellipse / B-Spline</span>) لتحديد منطقة ظهور التأثير."
      },
      {
        title: "الـ <span class=\"tech\">Transform</span> والـ <span class=\"tech\">MediaOut</span>",
        body: "الـ <span class=\"tech\">Transform Node</span> تتحكم في الـ Scale والـ Position، و<span class=\"tech\">MediaOut1</span> ترسل النتيجة النهائية مباشرة لصفحة Edit."
      }
    ],
    diagram: "fusion-nodes",
    visualTitle: "FUSION_GRAPH // CORE COMPOSITING PIPELINE",
    visualCaption: "مداخل الـ Merge Node: الأصفر للـ Background، الأخضر للـ Foreground، والأزرق للـ Mask",
    takeaway: "تذكر القاعدة المختصرة: «أصفر تحت — أخضر فوق — أزرق يقص». وحافظ على ترتيب الـ Node Tree أفقياً لتظل واضحة وسهلة التعديل.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح أن عدم توصيل المخرج الصحيح إلى MediaOut هو أكثر سبب لجعل الشاشة سوداء في Edit Page.",
        "وضّح الفرق بين Text العادي في Edit وText+ داخل Fusion (الأخير يدعم Shading Elements والتتبع و3D)."
      ],
      tip: "ارسم مسار Fusion البسيط خطوة بخطوة: إضافة Text+، دمج تلقائي مع MediaIn، ثم وضع Polygon Mask أزرق."
    }
  },
  {
    id: "m4-compositing-tools",
    module: 4,
    layout: "grid",
    columns: 4,
    navTitle: "أدوات Compositing العملية",
    eyebrow: "الوحدة 04 • إنتاج سينمائي",
    tagEn: "Tracking • Keying • AI Studio",
    title: "أدوات الـ <span class=\"tech accent-blue\">Compositing</span> في Fusion Studio",
    subtitle: "الأدوات الأساسية اللي بتحوّل اللقطة العادية إلى مشهد احترافي جاهز للسوق:",
    cards: [
      {
        tag: "TRACKING",
        tone: "blue",
        metric: "Planar",
        title: "Planar &amp; Camera Tracking",
        desc: "Planar Tracker لتثبيت النصوص والشاشات على سطح متحرك، وCamera Tracker لإدخال عناصر 3D داخل حركة الكاميرا الحقيقية.",
        specs: [
          { k: "الاستخدام", v: "Screen Replace" },
          { k: "بديل", v: "Point Tracker" }
        ]
      },
      {
        tag: "KEYING",
        tone: "green",
        metric: "Delta Keyer",
        title: "Green Screen Keying",
        desc: "أقوى Keyer مدمج في Fusion لإزالة الـ Green/Blue Screen، مع تفاصيل شعر نظيفة و Spill Suppression.",
        specs: [
          { k: "المساعد", v: "Clean Plate" },
          { k: "الدقة", v: "Soft Edges" }
        ]
      },
      {
        tag: "STUDIO AI",
        tone: "red",
        metric: "Magic Mask",
        title: "AI Isolation &amp; Roto",
        desc: "ميزة حصرية لنسخة Studio تفصل الأشخاص أو العناصر بضغطة واحدة دون Green Screen أو Rotoscoping يدوي شاق.",
        specs: [
          { k: "المحرك", v: "DaVinci Neural" },
          { k: "الإصدار", v: "Studio Only" }
        ]
      },
      {
        tag: "TIME",
        tone: "amber",
        metric: "Optical Flow",
        title: "Smooth Slow Motion",
        desc: "يولّد Frames وسيطة بتحليل حركة الـ Pixels (ومع Speed Warp AI في Studio) لتحقيق Slow Motion احترافي من لقطات 24/30 fps.",
        specs: [
          { k: "الاستخدام", v: "Smooth Slow-Mo" },
          { k: "الـ Node", v: "TimeSpeed / Retime" }
        ]
      }
    ],
    takeaway: "تجنب استخدام Blur قوي بعد Delta Keyer لإخفاء الحواف؛ أصلح الـ Matte أولاً ثم استخدم Light Wrap لدمج العنصر بواقعية مع الخلفية.",
    notes: {
      duration: "4 min",
      points: [
        "وضّح للطلاب ما هي الميزات التي تتطلب نسخة Studio (Magic Mask, Speed Warp, Voice Isolation, Noise Reduction).",
        "اربط مع الوحدة الأولى: كلما كانت اللقطة مصوّرة بـ 10-bit 4:2:2 أو أعلى كانت نتيجة Delta Keyer أنظف بمراحل."
      ],
      tip: "لعمل Rotoscoping يدوي أنظف، اربط الـ Mask بـ Planar Tracker Node كي يتحرك تلقائياً مع الجسم ويقلّل عدد الـ Keyframes."
    }
  },

  /* ========================================================================
     الوحدة 5: تصحيح وتدريج الألوان (4 شرائح منظمة)
     ======================================================================== */
  {
    id: "m5-intro",
    module: 5,
    layout: "hero",
    navTitle: "افتتاحية الوحدة 05",
    badge: "الوحدة الخامسة • المعيار الهوليوودي",
    title: "الـ Color Correction و Grading في <span class=\"highlight\">Color Page</span>",
    enTitle: "Module 05 — Color Management, Scopes & Cinematic Grading",
    subtitle: "لماذا تلوّن هوليوود على DaVinci Resolve؟ لأن معادلاته الرياضية وإدارته اللونية تمنحك سيطرة كاملة على كل إشارة ضوئية ولونية.",
    heroCode: "05",
    heroCodeLabel: "MODULE FIVE",
    topicPills: ["DWG", "CST", "Scopes", "Skin Line", "Grade"],
    meta: [
      { key: "الهدف", value: "صورة متوازنة + هوية" },
      { key: "الأدوات", value: "Nodes + Scopes" }
    ],
    notes: {
      duration: "2 min",
      points: [
        "وضّح أن الألوان ليست 'فلاتر جاهزة (LUTs)' تُرمى فوق الفيديو، بل تسلسل منطقي يبدأ بالتوازن ثم الشكل الفني.",
        "استعرض خريطة الوحدة: الـ Color Management، الـ Scopes، والفرق بين Color Correction و Color Grading."
      ],
      tip: "قبل أن تلمس أي عجلة لونية، اسأل: ما الإحساس الذي يجب أن يشعر به المشاهد في هذا المشهد؟"
    }
  },
  {
    id: "m5-color-management",
    module: 5,
    layout: "split",
    navTitle: "إدارة الألوان (CST & DWG)",
    eyebrow: "الوحدة 05 • معمارية اللون",
    tagEn: "DaVinci Wide Gamut • CST • ACES",
    title: "إدارة الألوان الاحترافية (<span class=\"tech accent-blue\">Color Management</span>)",
    subtitle: "عندما تجتمع في تايملاين واحد لقطات من Sony S-Log3 وCanon C-Log وiPhone؛ كيف تعاملها جميعاً بلغة لونية واحدة؟",
    bullets: [
      {
        title: "العمل داخل <span class=\"tech accent-red\">DWG / Intermediate</span>",
        body: "<span class=\"tech\">DaVinci Wide Gamut</span> هو Color Space أوسع من كاميرات السينما الحالية، يحمي بياناتك من الـ <span class=\"tech\">Gamut Clipping</span> أثناء الـ Grading."
      },
      {
        title: "الـ Manual Nodes — <span class=\"tech accent-blue\">CST Sandwich</span>",
        body: "أول <span class=\"tech\">Color Space Transform</span> Node تحوّل من الكاميرا (مثل S-Log3) إلى DWG، وتعمل الـ Grading في النص، وآخر <span class=\"tech\">CST</span> تحوّل للعرض على <span class=\"tech\">Rec.709</span>."
      },
      {
        title: "الـ Auto Color Management — <span class=\"tech\">RCM / ACES</span>",
        body: "إعداد واحد من <span class=\"tech\">Project Settings</span> يتولى تحويل كافة اللقطات تلقائياً (خصوصاً في مشاريع السينما والـ VFX)."
      },
      {
        title: "منطق <span class=\"tech\">Scene-Referred</span>",
        body: "أدوات الـ Exposure والـ White Balance تتصرف بسلوك فيزيائي طبيعي يشبه الكاميرا الحقيقية مش زي الـ Rec.709 المضغوط."
      }
    ],
    diagram: "color-pipeline",
    visualTitle: "COLOR_PIPELINE // CST SANDWICH (INPUT → DWG → OUTPUT)",
    visualCaption: "CST Sandwich: الشغل داخل DaVinci Wide Gamut قبل التحويل إلى Rec.709",
    takeaway: "تجنب استخدام Creative LUT مخصّص لـ Rec.709 مباشرة فوق لقطة Log — أضف دائماً CST أو Color Management صحيح قبلها.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح لماذا يتجاهل كثير من المبتدئين Node Management ويبدأون برفع Saturation فوق S-Log3 فتظهر البشرة برتقالية فاقعة.",
        "بيّن للطلاب الفرق السريع بين CST Nodes (تحكم أعلى لكل كليب) و DaVinci YRGB Color Managed (أسرع لمشروع كبير)."
      ],
      tip: "صمّم PowerGrade جاهزاً للـ Node Tree القياسية (Exposure → WB → Contrast → Look → Skin → CST Out) ووفّر ساعات في كل مشروع."
    }
  },
  {
    id: "m5-scopes",
    module: 5,
    layout: "grid",
    columns: 4,
    navTitle: "Color Scopes",
    eyebrow: "الوحدة 05 • قراءة الـ Signal موضوعياً",
    tagEn: "Waveform • Parade • Vectorscope",
    title: "الـ <span class=\"tech accent-red\">Color Scopes</span>",
    subtitle: "عين الإنسان بتتكيّف مع الغلط خلال 30 ثانية وتخدعك! الـ <span class=\"tech\">Scopes</span> ما بتكدبش أبداً حتى لو شاشتك مش معايَرة:",
    cards: [
      {
        tag: "LUMA",
        tone: "blue",
        metric: "Waveform",
        title: "توزيع الإضاءة والتباين",
        desc: "يقرأ السطوع من 0 (أسود مطلق) إلى 1023 (أبيض محترق) من يسار الـ Frame إلى يمينه لمراقبة الـ Exposure وحماية التفاصيل.",
        specs: [
          { k: "Black Floor", v: "0 – 64" },
          { k: "Peak White", v: "< 1023" }
        ]
      },
      {
        tag: "RGB BALANCE",
        tone: "red",
        metric: "RGB Parade",
        title: "White Balance",
        desc: "يفصل قنوات الأحمر والأخضر والأزرق جنباً إلى جنب. إذا كان هناك لون مهيمن خطأً في الظلال أو الأبيض يظهر فوراً كعدم تطابق في الارتفاع.",
        specs: [
          { k: "Neutral", v: "R = G = B" },
          { k: "الاستخدام", v: "Fix Color Cast" }
        ]
      },
      {
        tag: "SATURATION",
        tone: "amber",
        metric: "Vectorscope",
        title: "Saturation &amp; Skin Tone Line",
        desc: "يُظهر توزيع الألوان وشدة الـ Saturation دائرياً. يحتوي على Skin Tone Line الذي تقع عليه جميع درجات البشرة مهما اختلف لونها!",
        specs: [
          { k: "Skin Line", v: "~11 O'Clock" },
          { k: "Indicator", v: "Show 2x Zoom" }
        ]
      },
      {
        tag: "DISTRIBUTION",
        tone: "green",
        metric: "Histogram",
        title: "كثافة الدرجات الضوئية",
        desc: "نظرة سريعة لمعرفة إذا كانت اللقطة تميل للتعتيم (Low-key) أو السطوع (High-key) أو تعاني من قصّ في الأطراف.",
        specs: [
          { k: "Left", v: "Shadows" },
          { k: "Right", v: "Highlights" }
        ]
      }
    ],
    takeaway: "اختصار أساسي: افتح نافذة Scopes بـ Ctrl+Shift+W وفعّل خيار Show Skin Tone Indicator في إعدادات الـ Vectorscope.",
    notes: {
      duration: "4 min",
      points: [
        "فاجئ الطلاب بحقيقة الـ Skin Tone Line: بشرة شخص أوروبي وإفريقي وآسيوي جميعها تقع على نفس الزاوية في Vectorscope، والفرق فقط في الـ Luma والـ Saturation!",
        "وضّح كيفية استخدام RGB Parade لضبط الأبيض والرمادي بدقة في 5 ثوانٍ."
      ],
      tip: "اربط لقطات المشهد الواحد باستخدام Split Screen / Reference Wipe مع مقارنة Waveform وParade معاً."
    }
  },
  {
    id: "m5-correction-vs-grading",
    module: 5,
    layout: "comparison",
    navTitle: "Correction مقابل Grading",
    eyebrow: "الوحدة 05 • منهجية التلوين",
    tagEn: "Technical Balance vs Creative Look",
    title: "الفرق الجوهري: <span class=\"tech accent-blue\">Correction</span> مقابل <span class=\"tech accent-red\">Grading</span>",
    subtitle: "الخلط بين المرحلتين هو السبب الأول لمظهر الفيديوهات الهواة؛ صحّح أولاً كمهندس، ثم أبدع كفنان.",
    vsLabel: "VS",
    left: {
      tone: "blue",
      badge: "STEP 1 • FIX",
      title: "Color Correction",
      subtitle: "Balance & Shot Matching",
      specs: ["Exposure", "White Balance", "Contrast", "Matching"],
      items: [
        "<strong>الهدف:</strong> إعادة اللقطة إلى مظهر طبيعي ومتوازن وتوحيد جميع لقطات المشهد (<span class=\"tech\">Shot Matching</span>).",
        "<strong>العناصر:</strong> ضبط الـ <span class=\"tech\">Exposure</span>، الـ <span class=\"tech\">White Balance</span>، إزالة الـ Color Cast، وموازنة الـ Blacks والـ Whites.",
        "<strong>الأداة المفضلة:</strong> <span class=\"tech\">Primary Wheels (Lift/Gamma/Gain)</span> أو <span class=\"tech\">HDR Wheels</span>.",
        "<strong>المعيار:</strong> يجب ألا يلاحظ المشاهد أي «تعديل لوني»، فقط صورة نظيفة ومتماسكة."
      ],
      bestFor: "تجهيز أساس نظيف ومطابقة الكاميرات المختلفة في نفس المشهد."
    },
    right: {
      tone: "red",
      badge: "STEP 2 • STYLE",
      title: "Color Grading",
      subtitle: "Mood, Identity & Visual Emotion",
      specs: ["Split Toning", "Color Curves", "Power Windows", "Halation/Grain"],
      items: [
        "<strong>الهدف:</strong> بناء المزاج العاطفي والهوية البصرية للمشروع (دفء عائلي، برودة غامضة، مظهر فيلم سينمائي).",
        "<strong>العناصر:</strong> توجيه عين المشاهد عبر <span class=\"tech\">Power Windows</span>، <span class=\"tech\">HSL Qualifiers</span>، و<span class=\"tech\">Film Emulation</span>.",
        "<strong>الأداة المفضلة:</strong> <span class=\"tech\">Curves</span>، <span class=\"tech\">Color Warper</span>، و<span class=\"tech\">Texture Pop / Film Grain</span>.",
        "<strong>المعيار:</strong> كل قرار لوني يجب أن يخدم القصة والجمهور المستهدف — الأقل غالباً أجمل!"
      ],
      bestFor: "صناعة التوقيع البصري (Look) وتمييز العمل عن المنافسين."
    },
    takeaway: "نصيحة 9 سنوات خبرة: بعد إنهاء الـ Grading، خذ استراحة 10 دقائق ثم عُد وخفّض الـ Key Output من 1.0 إلى 0.7 — غالباً ستجد الصورة أنضج وأرقى!",
    notes: {
      duration: "4 min",
      points: [
        "اطلب من الطلاب التفكير في Look Development كـ 'طلاء الجدار'، والـ Correction كـ 'المعجون وتنعيم السطح' قبله.",
        "بيّن خطأ استخدام Power Windows عشوائية دون تتبع (Tracker) لأنها تنكشف فوراً عند تحرك الكاميرا."
      ],
      tip: "ميزة قوية في Studio: أداة Film Look Creator تدمج Halation وGrain وSplit Tone بشكل متوازن في Node واحدة."
    }
  },

  /* ========================================================================
     الوحدة 6: هندسة الصوت والتصدير النهائي (4 شرائح منظمة)
     ======================================================================== */
  {
    id: "m6-intro",
    module: 6,
    layout: "hero",
    navTitle: "افتتاحية الوحدة 06",
    badge: "الوحدة السادسة • الإنهاء والتسليم",
    title: "هندسة الصوت <span class=\"highlight\">Fairlight</span> والتصدير النهائي",
    enTitle: "Module 06 — Audio Sweetening, Loudness & Studio Deliver Pipeline",
    subtitle: "هذه هي اللمسة الأخيرة التي تفصل عملاً جيداً عن عمل يُباع بضعف السعر — صوت إذاعي نظيف وملف تصدير مثالي لكل منصة.",
    heroCode: "06",
    heroCodeLabel: "MODULE SIX",
    topicPills: ["EQ", "Comp", "AI Voice", "LUFS", "Deliver"],
    meta: [
      { key: "المرحلة", value: "Mix + Master + Export" },
      { key: "الهدف", value: "تسليم بلا أخطاء" }
    ],
    notes: {
      duration: "2 min",
      points: [
        "ذكّر الطلاب بالربط مع شريحة أساسيات الصوت في الوحدة الأولى (48 kHz / 24-bit / LUFS).",
        "وضّح أن التصدير الخاطئ قد يدمر مجهود أسابيع من المونتاج والتلوين."
      ],
      tip: "اعتد دائماً مشاهدة الملف المصدّر بالكامل بعد الريندر قبل إرساله للعميل (Quality Control Pass)."
    }
  },
  {
    id: "m6-fairlight-chain",
    module: 6,
    layout: "grid",
    columns: 4,
    navTitle: "سلسلة معالجة الصوت (Fairlight)",
    eyebrow: "الوحدة 06 • المعالجة الصوتية",
    tagEn: "EQ • Dynamics • AI Tools • Loudness",
    title: "سلسلة معالجة الحوار الاحترافية في <span class=\"tech accent-blue\">Fairlight</span>",
    subtitle: "طبّق الخطوات الأربع دي على الـ <span class=\"tech\">Dialogue Track / Bus</span> بالترتيب لتحصل على صوت نضيف وواضح:",
    cards: [
      {
        tag: "STEP 01",
        tone: "blue",
        metric: "EQ / HPF",
        title: "EQ &amp; High-Pass Filter",
        desc: "فعّل High-Pass Filter عند 80–100 Hz لإزالة الـ Rumble. خفّض الـ Mud (~250–350 Hz) وعزّز الـ Presence بلطف (~3 kHz).",
        specs: [
          { k: "HPF Cut", v: "80 – 100 Hz" },
          { k: "المبدأ", v: "Cut > Boost" }
        ]
      },
      {
        tag: "STEP 02",
        tone: "amber",
        metric: "Dynamics",
        title: "Compressor &amp; Limiter",
        desc: "Compressor بنسبة 3:1 أو 4:1 يقرّب الكلمات الهادية من العالية. وحط Limiter في الآخر بسقف -1.0 dBTP لحماية الـ Output.",
        specs: [
          { k: "Ratio", v: "3:1 – 4:1" },
          { k: "Ceiling", v: "-1.0 dBTP" }
        ]
      },
      {
        tag: "STEP 03",
        tone: "red",
        metric: "Studio AI",
        title: "Voice Isolation &amp; Leveler",
        desc: "Voice Isolation في نسخة Studio يشيل دوشة الشارع والمكيف بدقة ممتازة. وDialogue Leveler يثبت مستوى المتحدثين تلقائياً.",
        specs: [
          { k: "Isolation", v: "40% – 85%" },
          { k: "الإصدار", v: "Studio AI" }
        ]
      },
      {
        tag: "STEP 04",
        tone: "green",
        metric: "-14 LUFS",
        title: "Loudness Normalization",
        desc: "اضبط الـ Target من Fairlight أو Deliver (Loudness Normalization) لضمان إن المنصات ما تخفضش صوتك بشكل مشوّه.",
        specs: [
          { k: "YouTube/Web", v: "-14 LUFS" },
          { k: "Broadcast", v: "-24 LUFS" }
        ]
      }
    ],
    takeaway: "ضَع التأثيرات على مستوى الـ Track (في Mixer) وليس على كل كليب منفصل، لتحافظ على اتساق الصوت وسرعة التعديل.",
    notes: {
      duration: "5 min",
      points: [
        "اشرح Sidechain Ducking: كيف تجعل الموسيقى تنخفض تلقائياً بمجرد بدء المعلق في الكلام وترتفع فور صمته.",
        "حذّر من رفع Voice Isolation إلى 100% لأنه يجعل الصوت معدنياً؛ غالباً 50%–75% تعطي نتيجة طبيعية جداً."
      ],
      tip: "صمّم Fairlight Track Preset لحوارك الشخصي أو قناتك واستدعه بضغطة واحدة في كل مشروع جديد."
    }
  },
  {
    id: "m6-deliver-presets",
    module: 6,
    layout: "split",
    navTitle: "إعدادات التصدير (Deliver Page)",
    eyebrow: "الوحدة 06 • التسليم الاحترافي",
    tagEn: "Master • Social • Archive Presets",
    title: "إعدادات التصدير الذكية في <span class=\"tech accent-red\">Deliver Page</span>",
    subtitle: "لا تستخدم إعداداً واحداً لكل عميل وكل منصة؛ ابنِ <span class=\"tech\">Render Presets</span> واضحة تختصر وقتك وتمنع أخطاء الألوان والصوت:",
    bullets: [
      {
        title: "نسخة الماستر والأرشيف (<span class=\"tech accent-blue\">Client Master</span>)",
        body: "صيغة <span class=\"tech\">QuickTime (.mov)</span> بـ Codec <span class=\"tech\">ProRes 422 HQ</span> أو <span class=\"tech\">DNxHR HQX</span> مع صوت <span class=\"tech\">Linear PCM 48kHz / 24-bit</span>."
      },
      {
        title: "نسخة يوتيوب والمنصات (<span class=\"tech accent-red\">Web / Reels</span>)",
        body: "<span class=\"tech\">MP4 / H.264</span> أو <span class=\"tech\">H.265</span> مع <span class=\"tech\">Restrict to</span> مدروس (15–20 Mbps لـ 1080p، و45–60 Mbps لـ 4K) و<span class=\"tech\">Network Optimization</span> مفعّل."
      },
      {
        title: "<span class=\"tech\">Textless Master</span>",
        body: "اعمل Mute للـ Titles والـ Logo وصدّر نسخة نضيفة للعميل — حركة احترافية تفتح فرص ترجمة وتوزيع لاحقاً."
      },
      {
        title: "Checklist قبل <span class=\"tech\">Render All</span>",
        body: "افحص الـ <span class=\"tech\">In/Out Range</span>، تفعيل كل الـ Tracks، مطابقة <span class=\"tech\">Audio Normalization</span>، واختيار فولدر <span class=\"tech\">05_EXPORTS</span>."
      }
    ],
    diagram: "deliver-pipeline",
    visualTitle: "DELIVER_PAGE // ONE TIMELINE → MULTI-TARGET OUTPUT",
    visualCaption: "من تايملاين واحد احترافي تُولّد جميع النسخ المطلوبة (Master، YouTube، Reels، Textless) عبر Render Queue",
    takeaway: "في نظام macOS، اضبط Color Space Tag على Rec.709-A (مع تفعيل الإعداد الصحيح في Preferences) لتفادي مشكلة بهتان ألوان QuickTime الشهيرة!",
    notes: {
      duration: "4 min",
      points: [
        "اشرح للطلاب سبب فرق السطوع أحياناً بين نافذة المعاينة في Resolve ومشغل QuickTime/Chrome.",
        "وضّح فائدة Render Queue لتصدير عدة صيغ (16:9 + 9:16 + Master) ليلاً بضغطة واحدة."
      ],
      tip: "لا ترسل للعميل ملف Master بحجم 30GB على واتساب! احتفظ به على الأرشيف وأرسل له نسخة مراجعة خفيفة (H.264 + Timecode Burn-In عند الحاجة)."
    }
  },
  {
    id: "m6-master-vs-web",
    module: 6,
    layout: "comparison",
    navTitle: "Master مقابل Web Delivery",
    eyebrow: "الوحدة 06 • ختام الدورة",
    tagEn: "Delivery Strategy & Data Levels",
    title: "استراتيجية التسليم: <span class=\"tech accent-blue\">Master File</span> مقابل <span class=\"tech accent-red\">Web Delivery</span>",
    subtitle: "فهمك لهذه المقارنة يغلق الدائرة كاملة ويعيد ربط كل ما تعلمناه في الوحدة الأولى بالنتيجة التي يراها الجمهور.",
    vsLabel: "VS",
    left: {
      tone: "blue",
      badge: "ARCHIVE / TV",
      title: "High-Bitrate Master",
      subtitle: "Mezzanine Preservation Copy",
      specs: ["ProRes 422 HQ", "DNxHR HQX", "PCM 24-bit", "Auto / Video Levels"],
      items: [
        "<strong>الهدف:</strong> الاحتفاظ بأعلى جودة ممكنة لإعادة الاستخدام، التوزيع السينمائي/التلفزيوني، أو ضغطها مستقبلاً لكودك جديد.",
        "<strong>الضغط:</strong> <span class=\"tech\">Intra-frame</span> يحافظ على استقلالية كل Frame وجودة <span class=\"tech\">10-bit 4:2:2</span>.",
        "<strong>الـ <span class=\"tech\">Data Levels</span>:</strong> اختر <span class=\"tech\">Auto</span> (Resolve يختار تلقائياً <span class=\"tech\">Video Levels 64–940</span> للعرض التلفزيوني السليم).",
        "<strong>حجم الملف:</strong> ضخم نسبياً، لذا يُرفع عبر Drive/Frame.io أو يُسلّم على SSD."
      ],
      bestFor: "البث التلفزيوني، الأرشيف السنوي، وتسليم نسخ العملاء الماستر."
    },
    right: {
      tone: "red",
      badge: "STREAMING",
      title: "Web Delivery (H.264 / H.265)",
      subtitle: "Optimized Streaming File",
      specs: ["MP4", "AAC 320 kbps", "4:2:0 8-bit", "Target LUFS -14"],
      items: [
        "<strong>الهدف:</strong> أسرع تحميل وتشغيل عالمي بأفضل توازن بين الحجم الصغير والحدة البصرية.",
        "<strong>نوع الضغط:</strong> <span class=\"tech\">Inter-frame</span> يعتمد على معدل Bitrate محسوب بدقة لتجنّب التكسّر.",
        "<strong>الـ <span class=\"tech\">Data Levels</span>:</strong> سيبه على <span class=\"tech\">Auto</span> إلا في حالات خاصة؛ الغلطة (<span class=\"tech\">Full</span> بدل <span class=\"tech\">Video</span>) بتعمل Crushed Blacks أو صورة باهتة!",
        "<strong>قاعدة يوتيوب الذهبية:</strong> صدّر أحياناً بدقة <span class=\"tech\">2K أو 4K</span> حتى لمشاريع 1080p لفرض Codec <span class=\"tech\">VP9</span> الأعلى جودة."
      ],
      bestFor: "YouTube، Instagram Reels، TikTok، ومراجعات العملاء السريعة."
    },
    takeaway: "مبروك إتمام الهيكل الكامل لدورة DaVinci Resolve Studio! الهندسة الصحيحة + السرد البصري + التلوين المتوازن + الصوت النظيف = مستوى احترافي ثابت.",
    notes: {
      duration: "4 min",
      points: [
        "اعمل مراجعة سريعة تربط نهاية الدورة ببدايتها: Bitrate، Chroma، Dynamic Range، وLUFS أصبحت الآن قرارات عملية وليست مصطلحات جافة.",
        "افتح باب الأسئلة والتطبيق النهائي: تسليم مشروع تخرج قصير (60–90 ثانية) يضم قص J/L، مشهد Fusion بسيط، CST Grading، ومعايرة صوت -14 LUFS."
      ],
      tip: "اطلب من كل متدرب حفظ Presets التصدير الخاصة به وإعادة تسميتها باسم المشروع أو المنصة لضمان صفر أخطاء مستقبلاً."
    }
  }
];
