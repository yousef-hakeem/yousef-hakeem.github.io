/* Portfolio content — single source of truth for every page (Arabic + English). */
window.SITE = {
  phone: '+966590700541',
  phoneDisplay: '+966 59 070 0541',
  whatsapp: 'https://wa.me/966590700541',
  email: 'yousef.z.hakeem@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yousef-hakeem-b09663279/',
  behance: 'https://www.behance.net/yousefhakeem2', // profile link; the contact card shows only when this is filled in
  cv: 'Yousef_Hakeem_CV.pdf?v=20270101c',
  cvIT: 'Yousef_Hakeem_CV_IT.pdf?v=20270101c',

  // Nusuk is kept (data + media) but hidden; Wusool took its place.
  // MindWell is hidden from the list too; the SACO landing page took its place. Links already sent to #mindwell still open it.
  linkOnly: ['mindwell'],
  order: ['tuwaiq', 'scrapbid', 'studybuddy', 'qurrat', 'saco', 'wusool', 'dallah', 'mister'],
  meta: {
    tuwaiq:     { kind: 'phone', accent: '#4931AF', cover: { ar: [14, 8, 12], en: [14, 32, 12] }, isNew: true, demo: 'https://alialabudib.github.io/tuwaiq-academy-app/', demoLabel: 'tryProto' },
    scrapbid:   { kind: 'web',   accent: '#c4561f', cover: { ar: [0], en: [0] }, coverStyle: 'plain' }, // live site link removed while scrapbid.net is down; restore with demo: 'https://www.scrapbid.net/'
    studybuddy: { kind: 'web',   accent: '#6d5bd0', cover: { ar: [0], en: [1] } },
    qurrat:     { kind: 'web',   accent: '#1d6b5f', cover: { ar: [0], en: [0] } },
    saco:       { kind: 'web',   accent: '#c4321f', cover: { ar: [0], en: [0] }, coverStyle: 'plain' },
    nusuk:      { kind: 'watch', accent: '#c9a24a', cover: { ar: [1], en: [1] } },
    wusool:     { kind: 'phone', accent: '#0b7a75', cover: { ar: [3, 4, 9], en: [3, 4, 9] } },
    dallah:     { kind: 'phone', accent: '#138277', cover: { ar: [1, 2, 5], en: [3, 2, 5] } },
    mister:     { kind: 'phone', accent: '#5b7cfa', cover: { ar: [0, 2, 4], en: [0, 2, 4] } },
    mindwell:   { kind: 'phone', accent: '#1f6b6e', cover: { ar: [1, 2, 3], en: [1, 2, 3] } }
  },

  t: {
    ar: {
      dir: 'rtl', langBtn: 'EN',
      brand: 'يوسف حكيم',
      nav: { work: 'الأعمال', about: 'نبذة', experience: 'الخبرة', skills: 'المهارات', process: 'المنهجية', contact: 'تواصل' },
      lead: {
        work: 'ثمانية مشاريع مختارة على الويب والجوال. قلّب الشاشات هنا مباشرة، أو افتح المشروع لترى دوري وما قمت به.',
        about: 'مصمم UI/UX ومتخصص تقنية معلومات — أصمّم للمستخدم الحقيقي وأبني ما أصمّمه.',
        experience: 'أين طبّقت التصميم والهندسة في جهات حقيقية، وما درسته.',
        skills: 'البحث والتصميم والتطوير وتقنية المعلومات — الأدوات التي أعمل بها.',
        process: 'طريقة واضحة وقابلة للتكرار للانتقال من مشكلة حقيقية إلى منتج سهل الاستخدام.'
      },
      expLabel: 'الخبرة', eduLabel: 'التعليم', skillsLabel: 'المهارات',
      caseRole: 'الدور', casePlatform: 'المنصّة', caseTools: 'الأدوات', caseDid: 'أبرز ما قمت به', liveDemo: 'زيارة الموقع المباشر', tryProto: 'جرّب النموذج', awardLabel: 'الجوائز',
      menu: 'القائمة', close: 'إغلاق',
      firstName: 'يوسف', lastName: 'حكيم',
      fullName: 'يوسف زين العابدين حكيم',
      role: 'مصمم UI/UX ومتخصص تقنية معلومات',
      roleSub: 'تصميم · تقنية معلومات · تطوير',
      available: 'متاح لفرص جديدة',
      intro: 'أصمّم تجارب رقمية واضحة وسهلة الاستخدام وأبنيها من الواجهة إلى الخادم، مع خبرة عملية في تقنية المعلومات وإدارة الأنظمة. خريج تفاعل الإنسان مع الحاسب من قسم هندسة البرمجيات بجامعة أم القرى.',
      ctaWork: 'شاهد أعمالي', ctaCV: 'السيرة الذاتية',
      cvUX: 'سيرة UI/UX', cvUXd: 'التصميم وتجربة المستخدم', cvIT: 'سيرة IT', cvITd: 'تقنية المعلومات والأنظمة والتطوير',
      scroll: 'مرّر',
      marquee: ['تصميم الواجهات', 'صفحات الهبوط', 'تجربة المستخدم', 'قابلية الاستخدام', 'بحث المستخدم', 'أنظمة التصميم', 'النماذج التفاعلية', 'تصميم التفاعل'],
      aboutLabel: 'نبذة',
      statement: 'أؤمن أن التصميم الجيّد يبدأ من المستخدم — من احتياجاته وسياقه والمشكلة الحقيقية التي يواجهها. أحوّل الأفكار المعقّدة إلى واجهات بسيطة وممتعة وقابلة للاستخدام.',
      aboutP: 'أعمل عبر دورة كاملة: من البحث والنماذج الأوّلية إلى التصميم البصري والبرمجة والإطلاق — ومعها خبرة عملية في تقنية المعلومات وإدارة الخوادم وحسابات المستخدمين والشبكات.',
      quote: 'البساطة ليست غياب التفاصيل، بل وضوح المقصد.',
      facts: [['الجامعة', 'جامعة أم القرى'], ['التخصص', 'تفاعل الإنسان مع الحاسب'], ['المجال', 'UI/UX · تقنية المعلومات'], ['اللغات', 'العربية · English']],
      stats: [['8', 'مشاريع مختارة'], ['70+', 'شاشة مصمّمة'], ['3', 'منصّات: ويب · جوال · لوحات تحكم']],
      workLabel: 'أعمال مختارة',
      workH: 'مشاريع صمّمتها من الفكرة إلى الشاشة الأخيرة.',
      viewCase: 'تصفّح الشاشات', screens: 'شاشة', nextProject: 'المشروع التالي',
      featured: 'مشروع التخرّج', isNew: 'الأحدث',
      P: {
        tuwaiq: { title: 'تطبيق أكاديمية طويق', sub: 'من التقديم إلى التخرج في مكان واحد', tag: 'المشروع النهائي · عمل فريق · تطبيق جوال · UX/UI', award: ['المركز الأول بتصويت الزوار، بأكثر من 450 صوتاً', 'المركز الثاني بتصويت لجنة التحكيم'], awardAt: 'معرض مشاريع تخرج معسكر تصميم تجربة المستخدم UX/UI · أكاديمية طويق', nums: [['12', 'مقابلة فردية من 7 فئات'], ['28', 'رداً على الاستبيان'], ['7', 'رؤى بُني عليها التصميم'], ['388', 'شاشة عربية في النموذج']], desc: 'تطبيق يجمع رحلة المتدرب كاملة: التقديم والمتابعة والجدول والمهام وباركود البوابة، بعد أن كانت موزعة بين الموقع والإيميل والواتساب. قدت بحث تجربة المستخدم ضمن فريق من أربعة: 12 مقابلة و28 رداً على الاستبيان، خرجنا منها بسبع رؤى بُني عليها التصميم. يتغير التطبيق حسب المستخدم، من الزائر والمتقدم إلى الخريج وولي الأمر، ويحوّل التدريب إلى مسار على جبل طويق ينتهي بميدالية. اختبرنا النموذج على Maze وعدّلنا الشاشات بناءً على النتائج. مشروع تعليمي في أكاديمية طويق، وليس تطبيقاً رسمياً لها.' },
        scrapbid: { title: 'سكراب بيد', sub: 'سوق مزادات الخردة والمعدات الصناعية', tag: 'منصّة مزادات · ويب + جوال + لوحة إدارة · UI/UX', desc: 'السوق السعودي لمزادات الخردة والمعدات الصناعية — يحوّل فائض المصانع إلى سيولة بمزاد شفاف. بائعون موثّقون بالسجل التجاري والهوية، مزايدة لحظية بعدّاد انتهاء، وبيع بسعر ثابت أو بمزاد، والتسجيل للمنشآت فقط بعد المراجعة والاعتماد. صمّمت التجربة كاملة: الواجهة وتصفّح المزادات وصفحة الإعلان والمزايدة، تسجيل المنشأة على خطوتين، لوحة البائع لإدارة القوائم والسومات وطلبات الشراء، ولوحة إدارة للتوثيق ومراجعة المحتوى والمستخدمين والإيرادات والتحليلات — بالعربية والإنجليزية، بوضعين فاتح وداكن، ونسخة للجوال.' },
        studybuddy: { title: 'StudyBuddy', sub: 'منصّة طلاب الجامعة', tag: 'مشروع تخرّج · ويب · UI/UX', desc: 'منصّة متكاملة لطلاب الجامعة تجمع المقرّرات والملاحظات واللقاءات ومساعداً ذكياً في نظام واحد، مع تتبّع المعدّل والتقدّم والشارات. صمّمت التجربة كاملة بالعربية والإنجليزية وبوضعين فاتح وداكن، مع تركيز على سهولة الاستخدام ووضوح المعلومات.' },
        qurrat: { title: 'جمعية قرة عين', sub: 'موقع جمعية + لوحة تحكم', tag: 'عمل لعميل · ويب + لوحة تحكم', desc: 'عمل حقيقي لجهة: موقع تعريفي متكامل لجمعية قرة عين للناشئين. صمّمت ونفّذت الواجهة الرئيسية و«من نحن» والبرامج ومواد الحوكمة ونموذج التواصل بهوية الجمعية الخضراء والذهبية — مع لوحة تحكم تمنح الإدارة تحكّماً كاملاً بالمحتوى دون أي برمجة.' },
        saco: { title: 'عزبة ساكو', sub: 'صفحة هبوط لحملة موسم الكشتات', tag: 'أكاديمية طويق · صفحة هبوط · UI/UX', desc: 'صفحة هبوط لحملة تروّج لصندوق جاهز يجمع كل أدوات الرحلات البرية في مكان واحد. بدأتُ بملخّص الحملة: الجمهور والهدف والعرض والرسالة الرئيسية، ثم لوحة الإلهام ودليل الأسلوب والمكوّنات، حتى الصفحة النهائية للكمبيوتر والجوال، مع زر طلب واضح في أول الصفحة وآخرها، وعدّة اتجاهات بصرية للمقارنة. مشروع تدريبي في أكاديمية طويق، وليس عملاً رسمياً لشركة ساكو.' },
        wusool: { title: 'وصول', sub: 'فعاليات مدينتك، بإتاحة واضحة قبل الحجز', tag: 'أكاديمية طويق · تطبيق جوال · UI/UX', desc: 'تطبيق لاكتشاف الفعاليات وحجزها يضع الإتاحة في المقدّمة، وشعاره «كلنا نوصل». يحدّد المستخدم احتياجاته مرة واحدة — مدخل للكراسي المتحركة، وصف صوتي، لغة إشارة، مواقف قريبة وغيرها — فيرتّب له التطبيق الفعاليات المناسبة، ويعرض خدمات الإتاحة في كل فعالية بوضوح قبل أن يحجز. صمّمت التجربة كاملة: التعريف بالتطبيق وإعداد الاحتياجات، الرئيسية والاستكشاف والفلاتر، صفحة الفعالية، اختيار التذكرة والمقعد المخصّص والدفع، والتذكرة الرقمية — مع أداة «منير» للإتاحة داخل التطبيق، ووضع داكن كامل. مشروع Capstone ضمن معسكر UI/UX في أكاديمية طويق.' },
        dallah: { title: 'مستشفى دلة', sub: 'إعادة تصميم التطبيق من بحث المستخدمين إلى الاختبار', tag: 'أكاديمية طويق · عمل فريق · تطبيق جوال · UX/UI', desc: 'إعادة تصميم تطبيق مستشفى دلة ليصير حجز المواعيد وإدارة صحة العائلة أوضح وأسهل. بدأ المشروع من المستخدمين: استبيان شارك فيه 32 شخصاً، و8 مقابلات من أربع فئات عمرية، كشفت أن التسجيل والحجز وصعوبة القراءة أكبر العوائق. قدت بحث تجربة المستخدم واختبار قابلية الاستخدام ضمن فريق من أربعة، وبنيت النسخة الإنجليزية والوضع الداكن لكل الشاشات ومسار الدفع بـ Apple Pay. يشمل التصميم الدخول بنفاذ، والحجز بخطوات واضحة، وحساباً واحداً للعائلة، وتسجيل الوصول بالموقع، ونتائج التحاليل، وأداة «منير» للإتاحة. مشروع تعليمي مستقل ضمن معسكر UX/UI في أكاديمية طويق، وليس عملاً رسمياً للمستشفى.' },
        nusuk: { title: 'نُسُك', sub: 'مرافق الحج والعمرة على Apple Watch', tag: 'مشروع مادة · Apple Watch · UI', desc: 'مرافق ذكي للرحلة الروحية على Apple Watch — يعدّ أشواط الطواف والسعي مع اهتزاز عند إكمال كل شوط، ويعرض أوقات الصلاة وخريطة الحرم والاتجاهات ومؤشرات الصحة وزرّ طوارئ. واجهة داكنة فاخرة بلمسة ذهبية تناسب شاشة الساعة.' },
        mister: { title: 'مستر', sub: 'مساعد دراسي ذكي', tag: 'مشروع شخصي · مساعد AI · قيد التطوير', desc: 'تطبيق تعليمي بمساعد ذكي لطلاب المدارس مع لوحة لولي الأمر. للطالب: محادثة مع «مستر» لكل مادة، ومكتبة، ومهام، ونقاط وسلاسل تحفيزية. لولي الأمر: متابعة التقدّم والمحادثات والمهام. بشخصية ودّية (بومة) وواجهة تناسب الأعمار الصغيرة.' },
        mindwell: { title: 'مايند ويل', sub: 'الصحة النفسية والتأمل', tag: 'تطبيق جوال · صحة نفسية · UI/UX', desc: 'تطبيق هادئ للصحة النفسية: تسجيل المزاج اليومي، وتمارين تنفّس موجّهة، وجلسات تأمل، ولوحة تحليلات تُظهر متوسّط المزاج والعوامل المؤثّرة — بواجهة عربية بألوان تبعث على الاسترخاء.' }
      },
      processLabel: 'المنهجية',
      C: {
        tuwaiq: { role: 'قائد بحث تجربة المستخدم (فريق من 4)', platform: 'جوال (iOS)، عربي وإنجليزي', tools: 'Figma · FigJam · Google Forms · Maze · Claude', did: ['خطة البحث وأسئلة المقابلات والاستبيان، واستخلاص سبع رؤى بأدلتها', 'جمع أفكار الفريق في 15 فكرة وترتيبها بمصفوفة التأثير والجهد', 'تصميم Gamification: مسار جبل طويق وميدالية بعد تسليم المشروع', 'المشاركة في بناء الشاشات لكل الفئات بالعربية والإنجليزية، فاتح وداكن، وربط النموذج التفاعلي', 'المشاركة في نظام التصميم: 43 لوناً بوضعين و72 أيقونة'],
          groups: [[1, 'الزائر', 'يتعرّف على الأكاديمية ويتصفح بدون حساب'], [4, 'مسار المتقدم', 'تفاصيل البرنامج، ثم التقديم، ثم المتابعة حتى المقابلة'], [8, 'مسار المتدرب', 'الجبل والمهام وتسليم المشروع والميدالية، وبطاقة الدخول والحضور'], [16, 'مسار الخريج', 'الشهادات والفرص الوظيفية'], [19, 'مسار التنفيذي', 'برامج قيادية، وترشيح الموظفين ومتابعة ردودهم'], [23, 'مسار الناشئ', 'المسابقات، وما يراه ولي الأمر وما يبقى خاصاً'], [26, 'مسار ولي الأمر', 'الحسابات التابعة والموافقة وملخص التقدم'], [29, 'للجميع', 'المساعد الذكي والفعاليات'], [31, 'الداكن والإنجليزي', 'كل شاشة لها نسخة داكنة ونسخة إنجليزية']],
          feat: { h: 'أهم الميزات', items: ['تقديم في صفحة واحدة لمن لديه حساب، مع تعديل الطلب قبل المراجعة ومتابعته خطوة بخطوة', 'بطاقة دخول بباركود يفتح مباشرة', 'مسار جبل طويق: كل مهمة تقرّبك من القمة، وتسليم المشروع يفتح ميدالية', 'الجدول والمهام والحضور والملفات في مكان واحد', 'حساب الناشئ مربوط بولي أمره، وولي الأمر يوافق على المشاركة', 'مساعد ذكي وفرص وظيفية وشهادات وفعاليات، وترشيح الموظفين للبرامج'] },
          more: [{ h: 'ما كشفه البحث والاختبار', items: ['22 من 28 طلبوا المهام والمواعيد، و21 من 28 يريدون التقديم والمتابعة من التطبيق', 'المتدربون الثلاثة في الاستبيان يسجلون دخولهم كل مرة من أجل الباركود، فصار يفتح مباشرة', 'اختبار Maze مع 5 مشاركين، وهو مؤشر أولي: أتم الجميع تسجيل الدخول، و3 من 5 أنشؤوا حساباً، و1 من 3 أضاف تابعاً', 'عدّل الفريق الشاشات بناءً على أهم مشكلتين، والشاشات الجديدة لم يُعد اختبارها بعد'] }] },
        scrapbid: { role: 'تصميم UI/UX', platform: 'ويب · جوال · لوحة إدارة', did: ['تسجيل للمنشآت على خطوتين مع التوثيق بالسجل التجاري والهوية', 'مزايدة لحظية بعدّاد انتهاء، مع البيع بسعر ثابت', 'مساحة عمل للبائع لإدارة القوائم والسومات وطلبات الشراء', 'لوحة إدارة للتوثيق ومراجعة المحتوى والمستخدمين والإيرادات', 'عربي وإنجليزي، فاتح وداكن، كمبيوتر وجوال'] },
        studybuddy: { role: 'تصميم UI/UX وتطوير كامل', platform: 'ويب', tools: 'Figma · Flutter · PostgreSQL', did: ['منصّة واحدة تجمع المقرّرات والملاحظات واللقاءات ومساعداً ذكياً', 'تتبّع المعدّل والتقدّم والشارات', 'صمّمت الواجهات في Figma ثم برمجتها بـ Flutter وPostgreSQL', 'عربي وإنجليزي بوضعين فاتح وداكن'] },
        qurrat: { role: 'تصميم وتطوير (عمل لجهة)', platform: 'موقع + لوحة تحكم', did: ['الصفحة الرئيسية و«من نحن» والبرامج والحوكمة والتواصل بهوية الجمعية', 'لوحة تحكم عربية يدير بها فريق غير تقني كل المحتوى', 'سلّمت المشروع كاملاً بصفتي القائد التقني للجمعية'] },
        saco: { role: 'تصميم صفحة هبوط UI/UX', platform: 'ويب (كمبيوتر وجوال)', tools: 'Figma', did: ['ملخّص الحملة: الجمهور والهدف والعرض والدعوة للإجراء', 'دليل أسلوب: أدوار الألوان وخط Almarai وسلّم أحجام واضح', 'مكوّنات قابلة لإعادة الاستخدام بحالاتها، وأيقونات قابلة للتبديل', 'صفحة عربية من اليمين لليسار للكمبيوتر والجوال، بدعوة واحدة واضحة للطلب', 'عدّة اتجاهات بصرية للصفحة نفسها للمقارنة بينها'] },
        wusool: { role: 'بحث تجربة المستخدم وتصميم الواجهات', platform: 'جوال (iOS)', tools: 'Figma', did: ['إعداد احتياجات الإتاحة عند التسجيل لتخصيص الفعاليات لكل مستخدم', 'وسوم إتاحة واضحة في كل بطاقة وصفحة فعالية', 'حجز مقعد مخصّص وتذكرة مرافق مجانية ضمن خطوات الشراء', 'أداة «منير»: حجم الخط والتباين وملفات إتاحة جاهزة', 'نظام تصميم كامل بوضعين فاتح وداكن، مع حالات التحميل والخطأ والصفحات الفارغة'] },
        dallah: { role: 'قائد بحث تجربة المستخدم (فريق من 4)', platform: 'جوال (iOS)', tools: 'Figma · FigJam · Google Forms · Claude', did: ['خطة البحث وأسئلة المقابلات، ثم خريطة التقارب واستخراج الرؤى', 'اختبار قابلية الاستخدام: أتم المشاركون الأربعة المهام السبع دون مساعدة', 'إنشاء الحساب من 50% إلى 100%، وإدارة التابعين من 25% إلى 100% مقارنة بالتطبيق الحالي (اختبار استكشافي)', 'النسخة الإنجليزية والوضع الداكن لكل الشاشات، ومسار Apple Pay وFace ID', 'المشاركة في نظام التصميم: أكثر من 80 مكوّناً، بأوضاع فاتح وداكن وعالي التباين وثلاثة أحجام للنص'] },
        nusuk: { role: 'بحث تجربة المستخدم وتصميم الواجهات', platform: 'Apple Watch', tools: 'Figma', did: ['تقييم تطبيق نسك بمبادئ Nielsen الإرشادية', 'دراسة لخريطة الزحام الحرارية', 'نموذج أولي لمرافق على Apple Watch: عدّاد أشواط الطواف والسعي مع اهتزاز، أوقات الصلاة، خريطة الحرم، وزر طوارئ'] },
        mister: { role: 'هوية بصرية وتصميم منتج', platform: 'تطبيق جوال', tools: 'Figma', did: ['الشعار وشخصية البومة ونظام الألوان ودليل الهوية', 'تجربة الطالب: محادثة لكل مادة ومكتبة ومهام ونقاط وسلاسل', 'لوحة لولي الأمر لمتابعة التقدّم والمحادثات والمهام'] },
        mindwell: { role: 'تصميم وتطوير Flutter', platform: 'جوال (متعدد المنصّات)', tools: 'Flutter · Firebase', did: ['15 شاشة: تسجيل المزاج اليومي وتمارين التنفّس والتأمل ولوحة التحليلات', 'تسجيل دخول عبر Firebase Authentication', 'واجهة عربية كاملة من اليمين لليسار'] }
      },
      processH: 'كيف أحوّل المشكلة إلى منتج يستحق الإطلاق.',
      process: [
        { n: '01', t: 'البحث', d: 'أفهم المستخدم والمشكلة قبل أي بكسل: مقابلات، تحليل، وخرائط رحلة.' },
        { n: '02', t: 'التعريف', d: 'أحوّل الرؤى إلى مشكلة واضحة وأهداف قابلة للقياس.' },
        { n: '03', t: 'التصميم', d: 'هيكلة، نماذج أوّلية، وواجهات عالية الدقة ضمن نظام متّسق.' },
        { n: '04', t: 'التحقّق', d: 'اختبار قابلية الاستخدام والتكرار حتى تصبح التجربة بديهية.' }
      ],
      expertiseLabel: 'الخبرات',
      expertise: [
        { h: 'بحث تجربة المستخدم', items: ['مقابلات المستخدمين', 'الشخصيات (Personas)', 'خرائط رحلة المستخدم', 'اختبار قابلية الاستخدام', 'التقييم الإرشادي (Nielsen)', 'تحليل تجربة المستخدم'] },
        { h: 'تصميم الواجهات والتفاعل', items: ['هندسة المعلومات', 'مسارات المستخدم', 'المخططات الهيكلية', 'واجهات عالية الدقة', 'صفحات الهبوط', 'النماذج التفاعلية', 'أنظمة التصميم', 'التصميم المتجاوب', 'واجهات عربية (RTL) وثنائية اللغة', 'الهوية البصرية', 'Figma · Adobe XD'] },
        { h: 'التطوير', items: ['HTML · CSS · JavaScript', 'Flutter (Dart)', 'PostgreSQL · SQL', 'Firebase', 'لوحات تحكم وأنظمة محتوى', 'Git ونشر المواقع'] },
        { h: 'تقنية المعلومات والأنظمة', items: ['إدارة الأنظمة', 'إدارة الخوادم', 'إدارة حسابات المستخدمين', 'تشخيص مشاكل الشبكات والأنظمة', 'أساسيات SAP ABAP'] }
      ],
      tools: ['تفاعل الإنسان مع الحاسب', 'بحث المستخدم', 'قابلية الاستخدام', 'النماذج الأولية', 'أنظمة التصميم', 'تقنية المعلومات', 'إدارة الأنظمة', 'SAP ABAP', 'Figma', 'Adobe XD', 'HTML / CSS', 'JavaScript', 'Flutter', 'PostgreSQL', 'Firebase'],
      timelineLabel: 'التعليم والخبرة',
      timeline: [
        { kind: 'work', title: 'قائد تقني', org: 'جمعية قرة عين', date: 'يناير – أغسطس 2026', desc: 'بنيت نظام الجمعية كاملاً من الصفر: الموقع والخادم ولوحة تحكم عربية لإدارة المحتوى، وسلّمته وحدي لفريق غير تقني يدير المحتوى بنفسه.' },
        { kind: 'work', title: 'متدرب تقنية معلومات (تدريب تعاوني)', org: 'شركة أميانتيت العربية السعودية', date: 'مارس – يوليو 2025', desc: 'تدريب في إدارة الأنظمة: إدارة الخوادم وحسابات المستخدمين وتشخيص مشاكل الأنظمة والشبكات، مع تجربة عملية في تطوير SAP ABAP.' },
        { kind: 'edu', title: 'معسكر تصميم تجربة وواجهة المستخدم (UI/UX)', org: 'أكاديمية طويق', date: 'نوفمبر – ديسمبر 2026', desc: 'معسكر مكثّف وتطبيقي في بحث المستخدم والمخططات الهيكلية والنماذج عالية الدقة في Figma، وفاز مشروعنا النهائي بالمركز الأول بتصويت الزوار بأكثر من 450 صوتاً، والمركز الثاني بتصويت لجنة التحكيم في معرض مشاريع التخرج.' },
        { kind: 'edu', title: 'بكالوريوس تفاعل الإنسان مع الحاسب (HCI)', org: 'جامعة أم القرى · قسم هندسة البرمجيات', date: '2026', desc: 'تصميم الواجهات وقابلية الاستخدام وعلم النفس المعرفي للمستخدم، على أساس من هندسة البرمجيات.' }
      ],
      contactLabel: 'تواصل',
      contactH: 'لنعمل معاً.',
      contactP: 'عندك مشروع أو فرصة عمل؟ يسعدني أسمع منك.',
      call: 'اتصال', whatsapp: 'واتساب', emailLbl: 'البريد', linkedin: 'لينكدإن', behance: 'بيهانس',
      waAct: 'أرسل رسالة', liAct: 'عرض الحساب', dlAct: 'تحميل PDF', navCta: 'تواصل معي',
      localTime: 'السعودية',
      footer: '© ٢٠٢٦ يوسف حكيم',
      backTop: 'للأعلى',
      zoomHint: 'قرّب بإصبعين أو انقر مرتين · اسحب للتحريك',
      fabTitle: 'تواصل معي'
    },
    en: {
      dir: 'ltr', langBtn: 'ع',
      brand: 'Yousef Hakeem',
      nav: { work: 'Work', about: 'About', experience: 'Experience', skills: 'Skills', process: 'Process', contact: 'Contact' },
      lead: {
        work: 'Eight selected projects across web and mobile. Flip through the screens right here, or open a project to see my role and what I did.',
        about: 'UI/UX designer and IT specialist — I design for real users and build what I design.',
        experience: 'Where I have applied design and engineering in real organisations, and what I studied.',
        skills: 'Research, design, development and information technology — the toolkit behind my work.',
        process: 'A clear, repeatable way to move from a real problem to a product people can use.'
      },
      expLabel: 'Experience', eduLabel: 'Education', skillsLabel: 'Skills',
      caseRole: 'Role', casePlatform: 'Platform', caseTools: 'Tools', caseDid: 'What I did', liveDemo: 'Visit live site', tryProto: 'Try the prototype', awardLabel: 'Awards',
      menu: 'Menu', close: 'Close',
      firstName: 'Yousef', lastName: 'Hakeem',
      fullName: 'Yousef Zain Alabdeen Hakeem',
      role: 'UI/UX Designer & IT Specialist',
      roleSub: 'Design · Information Technology · Development',
      available: 'Open to new opportunities',
      intro: 'I design clear, easy-to-use digital experiences and build them end to end, with hands-on experience in information technology and system administration. Human–Computer Interaction graduate from the Software Engineering Department at Umm Al-Qura University.',
      ctaWork: 'View my work', ctaCV: 'Resume',
      cvUX: 'UI/UX Resume', cvUXd: 'Design & user experience', cvIT: 'IT Resume', cvITd: 'Information technology, systems & development',
      scroll: 'Scroll',
      marquee: ['UI Design', 'Landing Pages', 'UX Design', 'Usability', 'User Research', 'Design Systems', 'Prototyping', 'Interaction Design'],
      aboutLabel: 'About',
      statement: 'I believe good design starts with the user — their needs, their context, and the real problem they face. I turn complex ideas into simple, enjoyable, usable interfaces.',
      aboutP: 'I work across the full cycle — from research and prototyping to visual design, development and launch — backed by hands-on experience in information technology, servers, user accounts and networks.',
      quote: 'Simplicity isn’t the absence of detail — it’s clarity of intent.',
      facts: [['University', 'Umm Al-Qura University'], ['Specialty', 'Human–Computer Interaction'], ['Field', 'UI/UX · Information Technology'], ['Languages', 'Arabic · English']],
      stats: [['8', 'Selected projects'], ['70+', 'Screens designed'], ['3', 'Platforms: web · mobile · dashboards']],
      workLabel: 'Selected work',
      workH: 'Projects I designed from first idea to final screen.',
      viewCase: 'Browse screens', screens: 'screens', nextProject: 'Next project',
      featured: 'Graduation project', isNew: 'Latest',
      P: {
        tuwaiq: { title: 'Tuwaiq Academy App', sub: 'From application to graduation, in one place', tag: 'Final project · Team project · Mobile app · UX/UI', award: ['1st place, visitors’ vote (450+ votes)', '2nd place, jury vote'], awardAt: 'UX/UI Bootcamp Graduation Projects Exhibition · Tuwaiq Academy', nums: [['12', 'one-to-one interviews, 7 user groups'], ['28', 'survey responses'], ['7', 'insights behind the design'], ['388', 'Arabic screens in the prototype']], desc: 'One app for the whole trainee journey: applying, tracking, schedule, tasks and the gate pass, which used to be spread across the website, email and WhatsApp. I led UX research in a team of four: 12 interviews and a 28-response survey gave us the seven insights behind the design. The app adapts to each user, from guest and applicant to graduate and guardian, and turns training into a climb up Mount Tuwaiq that ends with a medal. We tested the prototype on Maze and revised the screens based on the findings. A student project at Tuwaiq Academy, not its official app.' },
        scrapbid: { title: 'ScrapBid', sub: 'Industrial scrap & equipment auctions', tag: 'Auction platform · Web + mobile + admin · UI/UX', desc: 'Saudi Arabia’s marketplace for industrial scrap and equipment auctions — turning factory surplus into cash through transparent bidding. Verified sellers (commercial registration and ID), live bidding with countdowns, fixed-price or auction listings, and business-only sign-up with review and approval. I designed the whole experience: home and auction browsing, listing and bidding pages, two-step business registration, a seller workspace for listings, bids and purchase requests, and an admin console for verification, content review, users, revenue and analytics — in Arabic and English, light and dark, with a mobile version.' },
        studybuddy: { title: 'StudyBuddy', sub: 'University platform', tag: 'Graduation project · Web · UI/UX', desc: 'An all-in-one platform for university students that unifies courses, notes, meetings and an AI assistant — with GPA tracking, progress and badges. I designed the full experience in Arabic and English with light and dark modes, focused on usability and clarity.' },
        qurrat: { title: 'Qurrat Ayn', sub: 'NGO website + admin panel', tag: 'Client work · Web + Admin', desc: 'Real client work: a complete website for Qurrat Ayn, a children’s non-profit — landing, About, Programs, Governance and contact, in the association’s green and gold — plus an admin dashboard that gives staff full control of every section with no coding.' },
        saco: { title: 'SACO Camp Box', sub: 'A landing page for a camping-season campaign', tag: 'Tuwaiq Academy · Landing page · UI/UX', desc: 'A campaign landing page for a ready-made box that brings everything you need for a desert trip into one place. I started from the campaign brief — audience, goal, offer and headline — then built the moodboard, style guide and components, through to the final page on desktop and mobile, with a clear call to action at the top and the end, plus several visual directions to compare. A training project at Tuwaiq Academy, not official work for SACO.' },
        wusool: { title: 'Wusool', sub: 'City events, with accessibility made clear before you book', tag: 'Tuwaiq Academy · Mobile app · UI/UX', desc: 'An event discovery and booking app that puts accessibility first — its motto is “we all get there”. Users set their needs once — wheelchair access, audio description, sign language, nearby parking and more — and the app surfaces events that fit, showing each event’s accessibility services clearly before they book. I designed the full experience: onboarding and needs setup, home, explore and filters, event details, ticket and accessible-seat selection, payment and the digital ticket — plus “Munir”, an in-app accessibility tool, and a complete dark mode. Capstone project in Tuwaiq Academy’s UI/UX Design Bootcamp.' },
        dallah: { title: 'Dallah Hospital', sub: 'An app redesign, from user research to usability testing', tag: 'Tuwaiq Academy · Team project · Mobile app · UX/UI', desc: 'A redesign of the Dallah Hospital app that makes booking appointments and managing a family’s health clearer and easier. It started with users: a 32-response survey and 8 interviews across four age groups showed that sign-up, booking and hard-to-read text were the biggest barriers. I led the UX research and usability testing in a team of four, and built the English version, dark mode for every screen and the Apple Pay flow. The design covers Nafath login, step-by-step booking, one account for the whole family, location check-in, lab results and “Munir”, an accessibility tool. An independent student project in Tuwaiq Academy’s UX/UI bootcamp, not official work for the hospital.' },
        nusuk: { title: 'Nusuk', sub: 'Hajj & Umrah on Apple Watch', tag: 'Course project · Apple Watch · UI', desc: 'A smart companion for the spiritual journey on Apple Watch — counts Tawaf and Sa’i laps with haptics, and shows prayer times, a Haram map, directions, health metrics and an SOS button. A premium dark UI with a gold touch, crafted for the small screen.' },
        mister: { title: 'Mister', sub: 'AI study companion', tag: 'Personal project · AI tutor · In progress', desc: 'An AI study companion for school students with a parent dashboard. Students chat with “Mister” per subject, browse a library, and earn points and streaks; parents follow progress, chats and tasks. Designed around a friendly owl mascot.' },
        mindwell: { title: 'MindWell', sub: 'Mental health & mindfulness', tag: 'Mobile app · Mental health · UI/UX', desc: 'A calming mental-health app: daily mood check-ins, guided breathing, meditation sessions and an insights dashboard of mood and contributing factors — a soothing Arabic (RTL) interface.' }
      },
      processLabel: 'Process',
      C: {
        tuwaiq: { role: 'UX Research Lead (team of 4)', platform: 'Mobile (iOS), Arabic & English', tools: 'Figma · FigJam · Google Forms · Maze · Claude', did: ['Research plan, interview and survey questions, and seven evidence-based insights', 'Merged the team’s sketches into 15 ideas, ranked in an impact–effort matrix', 'Gamification: a Mount Tuwaiq path with a medal for submitting the project', 'Helped build the screens for every user group in Arabic and English, light and dark, and wire the prototype', 'Contributed to the design system: 43 colours in two modes and 72 icons'],
          groups: [[1, 'Guest', 'Meets the academy and browses without an account'], [4, 'Applicant path', 'Programme details, then applying, then tracking up to the interview'], [8, 'Trainee path', 'The mountain, tasks, project submission and medal, plus gate pass and attendance'], [16, 'Graduate path', 'Certificates and job opportunities'], [19, 'Executive path', 'Leadership programmes, nominating employees and following their replies'], [23, 'Junior path', 'Competitions, and what a guardian sees versus what stays private'], [26, 'Guardian path', 'Linked accounts, approval and a progress summary'], [29, 'For everyone', 'Smart assistant and events'], [31, 'Dark mode and English', 'Every screen has a dark and an English version']],
          feat: { h: 'Key features', items: ['One-page application for account holders, editable before review and tracked step by step', 'A gate pass whose barcode opens straight away', 'Mount Tuwaiq path: every task moves you closer to the top, and submitting the project unlocks a medal', 'Schedule, tasks, attendance and files in one place', 'Junior accounts linked to a guardian, who approves participation', 'Smart assistant, job opportunities, certificates and events, plus nominating employees for programmes'] },
          more: [{ h: 'What research and testing showed', items: ['22 of 28 asked for tasks and schedules, and 21 of 28 want to apply and track from the app', 'All three trainees in the survey sign in every time just to get the barcode, so it now opens straight away', 'Maze test with 5 participants, an early indicator only: everyone logged in, 3 of 5 created an account and 1 of 3 added a dependant', 'The team revised the screens for the two main problems; the new screens have not been retested yet'] }] },
        scrapbid: { role: 'UI/UX design', platform: 'Web · Mobile · Admin', did: ['Two-step business registration verified by commercial registration and ID', 'Live bidding with countdowns, plus fixed-price listings', 'Seller workspace for listings, bids and purchase requests', 'Admin console for verification, content review, users and revenue', 'Arabic & English, light & dark, desktop & mobile'] },
        studybuddy: { role: 'UI/UX design & full-stack development', platform: 'Web', tools: 'Figma · Flutter · PostgreSQL', did: ['One platform for courses, notes, meetings and an AI assistant', 'GPA tracking, progress and badges', 'Designed in Figma, then built with Flutter and PostgreSQL', 'Arabic & English with light and dark modes'] },
        qurrat: { role: 'Design & development (client work)', platform: 'Website + admin dashboard', did: ['Landing, About, Programs, Governance and Contact pages in the association’s identity', 'Arabic CMS dashboard so non-technical staff manage every section', 'Delivered end to end as the association’s Technical Lead'] },
        saco: { role: 'Landing page UI/UX design', platform: 'Web (desktop & mobile)', tools: 'Figma', did: ['Campaign brief: audience, goal, offer and call to action', 'Style guide: colour roles, Almarai typeface and a clear type scale', 'Reusable components with their states and swappable icons', 'Arabic right-to-left page for desktop and mobile with one clear call to order', 'Several visual directions of the same page to compare'] },
        wusool: { role: 'UX research & UI design', platform: 'Mobile (iOS)', tools: 'Figma', did: ['Accessibility-needs setup at sign-up to personalise events', 'Clear accessibility tags on every event card and page', 'Accessible-seat booking and a free companion ticket in checkout', '“Munir” tool: text size, contrast and ready-made accessibility profiles', 'Full design system in light and dark, with loading, error and empty states'] },
        dallah: { role: 'UX Research Lead (team of 4)', platform: 'Mobile (iOS)', tools: 'Figma · FigJam · Google Forms · Claude', did: ['Research plan and interview script, then affinity mapping and key insights', 'Usability testing: all four participants finished all seven tasks unaided', 'Account creation up from 50% to 100% and managing dependants from 25% to 100% against the current app (exploratory test)', 'English version and dark mode for every screen, plus the Apple Pay and Face ID flow', 'Contributed to the design system: 80+ components, with light, dark and high-contrast modes and three text sizes'] },
        nusuk: { role: 'UX research & UI design', platform: 'Apple Watch', tools: 'Figma', did: ['Heuristic evaluation of the Nusuk app using Nielsen’s heuristics', 'Crowd-heatmap study', 'Apple Watch companion prototype: Tawaf & Sa’i lap counter with haptics, prayer times, Haram map and SOS'] },
        mister: { role: 'Brand identity & product design', platform: 'Mobile app', tools: 'Figma', did: ['Logo, owl mascot, colour system and brand guidelines', 'Student experience: per-subject chats, library, tasks, points and streaks', 'Parent dashboard to follow progress, chats and tasks'] },
        mindwell: { role: 'Design & Flutter development', platform: 'Mobile (cross-platform)', tools: 'Flutter · Firebase', did: ['15 screens: daily mood check-ins, guided breathing, meditation and insights', 'Sign-in with Firebase Authentication', 'Fully Arabic, right-to-left interface'] }
      },
      processH: 'How I turn a problem into a product worth shipping.',
      process: [
        { n: '01', t: 'Research', d: 'Understand the user and the problem before any pixel: interviews, analysis, journey maps.' },
        { n: '02', t: 'Define', d: 'Turn insights into a sharp problem statement and measurable goals.' },
        { n: '03', t: 'Design', d: 'Architecture, prototypes and high-fidelity UI within a consistent system.' },
        { n: '04', t: 'Validate', d: 'Usability testing and iteration until the experience feels obvious.' }
      ],
      expertiseLabel: 'Expertise',
      expertise: [
        { h: 'UX Research', items: ['User interviews', 'Personas', 'Journey mapping', 'Usability testing', 'Heuristic evaluation (Nielsen)', 'UX audits'] },
        { h: 'UI & Interaction Design', items: ['Information architecture', 'User flows', 'Wireframing', 'High-fidelity UI', 'Landing pages', 'Interactive prototyping', 'Design systems', 'Responsive design', 'Arabic (RTL) & bilingual UI', 'Visual identity', 'Figma · Adobe XD'] },
        { h: 'Development', items: ['HTML · CSS · JavaScript', 'Flutter (Dart)', 'PostgreSQL · SQL', 'Firebase', 'Admin dashboards & CMS', 'Git & web deployment'] },
        { h: 'IT & Systems', items: ['System administration', 'Server management', 'User account management', 'Network & system troubleshooting', 'SAP ABAP fundamentals'] }
      ],
      tools: ['Human-Computer Interaction', 'UX Research', 'Usability Testing', 'Prototyping', 'Design Systems', 'Information Technology', 'System Administration', 'SAP ABAP', 'Figma', 'Adobe XD', 'HTML / CSS', 'JavaScript', 'Flutter', 'PostgreSQL', 'Firebase'],
      timelineLabel: 'Education & experience',
      timeline: [
        { kind: 'work', title: 'Technical Lead', org: 'Qoratayn Youth Association', date: 'Jan – Aug 2026', desc: 'Built the association’s complete system from scratch — website, back end and an Arabic CMS dashboard — and delivered it single-handedly to non-technical staff who now manage content themselves.' },
        { kind: 'work', title: 'IT Trainee (Cooperative Training)', org: 'Saudi Arabian Amiantit Company', date: 'Mar – Jul 2025', desc: 'Trained in System Administration — managing servers and user accounts and troubleshooting system and network issues — with hands-on exposure to SAP ABAP development.' },
        { kind: 'edu', title: 'UI/UX Design Bootcamp', org: 'Tuwaiq Academy', date: 'Nov – Dec 2026', desc: 'An intensive, hands-on bootcamp in UX research, wireframing and high-fidelity prototyping in Figma. Our final team project won 1st place by visitors’ vote (450+ votes) and 2nd place by jury vote at the graduation projects exhibition.' },
        { kind: 'edu', title: 'Bachelor of Human–Computer Interaction (HCI)', org: 'Umm Al-Qura University · Software Engineering Department', date: '2026', desc: 'Interface design, usability and user cognition, built on a software engineering foundation.' }
      ],
      contactLabel: 'Contact',
      contactH: 'Let’s work together.',
      contactP: 'Have a project or an opportunity? I’d love to hear from you.',
      call: 'Call', whatsapp: 'WhatsApp', emailLbl: 'Email', linkedin: 'LinkedIn', behance: 'Behance',
      waAct: 'Send a message', liAct: 'View profile', dlAct: 'Download PDF', navCta: 'Get in touch',
      localTime: 'Saudi Arabia',
      footer: '© 2026 Yousef Hakeem',
      backTop: 'Back to top',
      zoomHint: 'Pinch or double-tap to zoom · drag to move',
      fabTitle: 'Get in touch'
    }
  }
};

/* Helpers shared by every page. */
window.SITE.lang = function () { return document.documentElement.lang === 'en' ? 'en' : 'ar'; };
window.SITE.tr = function () { return window.SITE.t[window.SITE.lang()]; };
window.SITE.img = function (id, i) { return window.MEDIA[id][i]; };
window.SITE.url = function (p) { return (window.SITE_ROOT || '') + p; };
window.SITE.esc = function (s) {
  return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
};
/* Small arrow icons (font arrows differ in size between typefaces). */
window.SITE.arw = function (dir) {
  var d = { ne: 'M7 17 17 7M8 7h9v9', down: 'M12 5v14M6 13l6 6 6-6', up: 'M12 19V5M6 11l6-6 6 6' }[dir];
  return '<svg class="arw" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>';
};
/* Award badge: a small medal and one line per prize. Empty for projects without an award. */
window.SITE.award = function (p, cls, at) {
  if (!p.award) return '';
  var esc = window.SITE.esc;
  return '<div class="award ' + cls + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="m8.6 14-1.4 7.5L12 18.8l4.8 2.7L15.4 14"/></svg>' +
    '<div><ul aria-label="' + esc(window.SITE.tr().awardLabel) + '">' + p.award.map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ul>' + (at ? '<small>' + esc(at) + '</small>' : '') + '</div></div>';
};
/* Wrap each word in a span (never split Arabic letters — it breaks letter joining). */
window.SITE.words = function (text, cls) {
  return String(text).split(/(\s+)/).map(function (w) {
    return /^\s+$/.test(w) ? w : '<span class="' + (cls || 'w') + '"><span>' + window.SITE.esc(w) + '</span></span>';
  }).join('');
};
/* Project cover markup: browser frame for web, fanned screens for phone, plain card for watch. */
window.SITE.cover = function (id) {
  var S = window.SITE, m = S.meta[id], idx = m.cover[S.lang()];
  var pic = function (i, cls) {
    var im = S.img(id, i);
    return '<img class="' + (cls || '') + '" src="' + S.url(im.sm) + '" width="' + im.w + '" height="' + im.h + '" alt="" loading="lazy" decoding="async">';
  };
  if (m.coverStyle === 'plain') return '<div class="cv cv-plain">' + pic(idx[0]) + '</div>';
  if (m.kind === 'web') {
    return '<div class="cv cv-web"><div class="cv-bar"><i></i><i></i><i></i></div>' + pic(idx[0]) + '</div>';
  }
  if (m.kind === 'watch') return '<div class="cv cv-watch">' + pic(idx[0]) + '</div>';
  return '<div class="cv cv-phones">' + idx.map(function (i, k) { return pic(i, 'p' + (k + 1)); }).join('') + '</div>';
};
