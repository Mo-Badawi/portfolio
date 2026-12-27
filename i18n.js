// Arabic text for every data-t / data-label key in index.html.
// English lives in index.html itself. Strings used only by main.js are in SAY, in both languages.
const AR = {
  title: 'محمد بدوي | مهندس ضمان جودة ومدير تجارة إلكترونية',
  skip: 'انتقل إلى المحتوى', name: 'محمد بدوي', menu: 'القائمة', jar: 'حشرات تم اصطيادها، افتح المجموعة',
  nav: 'الأقسام', theme: 'المظهر', light: 'فاتح', dark: 'داكن', system: 'حسب الجهاز', knafeh: 'وضع الكنافة', poke: 'انقر على الخنفساء',
  'nav.projects': 'أعمال الاختبار', 'nav.apps': 'التطبيقات', 'nav.about': 'نبذة', 'nav.experience': 'الخبرة', 'nav.skills': 'المهارات', 'nav.contact': 'تواصل',
  'open-to': 'متاح لوظائف هندسة ضمان الجودة',
  h1: 'أكتشف الخلل قبل أن يكتشفه المستخدمون.',
  lede: 'مهندس ضمان جودة من نابلس، فلسطين. أختبر تطبيقات الويب والموبايل وواجهات API يدويًا وآليًا، وأكتب خطط الاختبار وحالاته وتقارير الأخطاء.',
  see: 'شاهد أعمالي', break: 'خرّب هذا الموقع', bubble: 'هيا، انقر عليّ.',
  'spec.h': 'خطأ برمجي من بيئة الإنتاج', 'spec.p': 'اصطيد قبل الإصدار، نابلس',
  gh: 'المشروع على GitHub', passed: 'ناجح', open: 'افتح التطبيق', code: 'الكود',
  'qa.h': 'أربعة منتجات اختبرتها، والدليل موجود.',
  'qa.p': 'نفّذت 141 حالة اختبار، نجح منها 122. أما الـ19 الباقية فهي سبب حاجتك إلى مختبِر. كل مربع هنا حالة اختبار واحدة.',
  'qa.shihab.h': 'متجر ShihabVet الإلكتروني', 'qa.shihab.p': 'دورة اختبار يدوي كاملة لمتجر إلكتروني، كشفت مشاكل منها ضعف التحقق من كلمة المرور وعطل في فلتر الطلبات لدى المشرف.', 'qa.shihab.t': 'يدوي، خطة اختبار، RTM، تقارير أخطاء',
  'qa.orange.h': 'أتمتة اختبار OrangeHRM', 'qa.orange.p': 'اختبارات Selenium لخمس ميزات إدارية: المسميات الوظيفية، وفئات الأجور، وحالة التوظيف، وفئات الوظائف، والمناوبات. تشمل وثيقة المتطلبات وخطة الاختبار وتقرير الأخطاء.', 'qa.orange.t': 'ويب، Selenium، Java، TestNG',
  'qa.tasks.h': 'تطبيق Tasks.org لأندرويد', 'qa.tasks.p': 'اختبارات Appium لحذف المهام وإكمالها: مهمة واحدة، وعدة مهام، ومن البحث، ومع الإلغاء. عمل جماعي خلال معسكر ضمان الجودة.', 'qa.tasks.t': 'موبايل، Appium، Java، TestNG',
  'qa.contact.h': 'واجهة Contact List البرمجية', 'qa.contact.p': 'مجموعة Postman للمستخدمين وجهات الاتصال: إنشاء وقراءة وتعديل وحذف وتسجيل دخول وخروج، مع فحص الصلاحيات والبيانات.', 'qa.contact.t': 'API، Postman، REST، RTM',
  'app.h': 'مشاريعي الخاصة، تعمل الآن وجاهزة للتجربة.',
  'app.qa-ops-academy.h': 'QA OPS Academy', 'app.qa-ops-academy.p': 'دورة مجانية في اختبار البرمجيات من تطويري: 28 وحدة و423 درسًا، ومختبرات تكتشف فيها عيوبًا حقيقية وتثبتها وتبلغ عنها. الواجهة بالعربية والإنجليزية.',
  'app.rihla.h': 'رحلة', 'app.rihla.p': 'تطبيق سفر يبدأ من إسطنبول: 117 مكانًا و55 نشاطًا، ومسار ذكي على الخريطة وجواز سفر تجمع فيه الأختام. بالعربية والإنجليزية والتركية.',
  'app.exam-hall.h': 'Exam Hall English', 'app.exam-hall.p': 'تحضير لامتحانات الإنجليزية بدروس قصيرة وخطة يومية وتسعة امتحانات تجريبية كاملة: IELTS وTOEFL iBT وعلى نمط Duolingo.',
  'app.sarman.h': 'Sarman', 'app.sarman.p': 'دورة لتعلم التركية من A0 إلى C2، فيها 70 درسًا تتنقل بين 24 مدينة تركية، بواجهات عربية وإنجليزية وتركية.',
  'app.sporelight.h': 'Sporelight', 'app.sporelight.p': 'لعبة منصات بفن البكسل للهاتف والحاسوب، فيها ثمانية كهوف وشرح تفاعلي ودعم ليد التحكم.',
  'ab.h': 'تدرّبت على أن البرنامج متهم حتى تثبت براءته.',
  'ab.1': 'أنا مهندس ضمان جودة بخلفية في نظم المعلومات الإدارية، ومدير التجارة الإلكترونية في ShihabVet بنابلس. أدير متجر الشركة الإلكتروني وانتقالها إلى ERPNext، وأحافظ على عمل أنظمتها التقنية. وكلما وصلت ميزة جديدة، أكون من يتأكد أنها تفعل ما تعد به.',
  'ab.2': 'دخلت مجال ضمان الجودة عبر تدريب منهجي لا بالصدفة: معسكر متخصص في اختبار البرمجيات، إلى جانب برامج نانوديجري من Udacity في تطوير الواجهات وتصميم UI/UX وتحليل البيانات. هذا المزيج مقصود: أريد أن أفهم الأنظمة جيدًا لأكسرها بذكاء، لا أن أكتفي بالنقر على قائمة مهام.',
  'ab.3': 'وأطوّر مهاراتي في هندسة البرمجيات من خلال تطبيقاتي المنشورة، مع بقاء دقة الاختبار في صميم عملي.',
  'cr.h': 'الشهادات', 'cr.0.h': 'معسكر ضمان الجودة واختبار البرمجيات', 'cr.0.p': 'أكاديمية Axsos', 'cr.1.h': 'تطوير واجهات الويب', 'cr.1.p': 'نانوديجري Udacity', 'cr.2.h': 'تصميم UI/UX', 'cr.2.p': 'نانوديجري Udacity', 'cr.3.h': 'تحليل البيانات', 'cr.3.p': 'نانوديجري Udacity', 'cr.4.h': 'نظم المعلومات الإدارية', 'cr.4.p': 'شهادة جامعية',
  'job.now': 'أعمل حاليًا', 'job.h': 'مدير التجارة الإلكترونية', 'job.org': 'ShihabVet، نابلس',
  'job.p': 'مسؤول عن <a class="link" href="https://shihabvet.com" target="_blank" rel="noopener">shihabvet.com</a> والأنظمة التي تقف خلفه، من بيانات المنتجات إلى الأشخاص الذين يستخدمونه كل يوم.',
  'job.0': 'إدارة محتوى المتجر كاملًا: المنتجات والفئات والأسماء ورموز SKU والباركود وبيانات SEO', 'job.1': 'إدارة انتقال الشركة إلى ERPNext، نظام ERP الجديد المتكامل', 'job.2': 'اختبار الميزات الجديدة في المتجر والأنظمة، والإبلاغ عن العيوب ومتابعة إصلاحها مع شركة التطوير', 'job.3': 'إدارة بيانات المخزون ومطابقتها مع الجرد الفعلي', 'job.4': 'دعم قرارات الإدارة وإعادة تصميم إجراءات العمل', 'job.5': 'تصوير المنتجات وتعديل صورها وتصميم بنرات المتجر', 'job.6': 'دعم الزملاء والعملاء، والأعمال التقنية من تثبيت ويندوز إلى ترقية الأجهزة',
  'sk.h': 'ما أقدمه لفريقك.',
  'sk.0.h': 'الاختبار اليدوي', 'sk.0.0': 'خطط الاختبار وحالاته', 'sk.0.1': 'وظيفي وانحداري واستكشافي', 'sk.0.2': 'تتبع المتطلبات (RTM)', 'sk.0.3': 'الإبلاغ عن الأخطاء في Jira وTrello',
  'sk.1.h': 'الأتمتة', 'sk.1.0': 'Selenium WebDriver', 'sk.1.1': 'Appium لأندرويد', 'sk.1.2': 'Java وTestNG وMaven', 'sk.1.3': 'Cypress وMocha',
  'sk.2.h': 'API والبيانات والويب', 'sk.2.0': 'مجموعات Postman وفحوصاتها', 'sk.2.1': 'JMeter', 'sk.2.2': 'SQL', 'sk.2.3': 'Python لتحليل البيانات', 'sk.2.4': 'HTML وCSS وJavaScript', 'sk.2.5': 'Git وGitHub',
  'sk.3.h': 'التجارة الإلكترونية والتقنية', 'sk.3.0': 'ERPNext وMagento', 'sk.3.1': 'محتوى المنتجات وتحسين SEO', 'sk.3.2': 'تحسين المخزون وإجراءات العمل', 'sk.3.3': 'الدعم التقني وويندوز والأجهزة',
  'wild.h': 'بعيدًا عن الشاشة: الطبيعة والكتب.', 'wild.p': 'أحبهما معًا، وكلاهما يدرّب المختبِر على أفضل عاداته: التمهّل والنظر عن قرب. الكتب هنا من الخيال، أما الحب فحقيقي.', 'wild.pick': 'اسحب كتابًا.', worm: 'دودة كتب',
  'book.0': 'الحرب والإصدار', 'book.1': 'الجريمة والانحدار', 'book.2': 'الشيخ والكاش', 'book.3': 'مئة عام من التحميل', 'book.4': 'ألف خطأ وخطأ', 'book.5': 'كبرياء وطلب دمج',
  'ct.h': 'هل لديك منتج يستحق اختبارًا قاسيًا؟', hire: 'نعم، راسل محمد',
  'ft.1': 'نابلس، فلسطين', 'ft.2': 'من تطوير بدوي. أي حشرة تراها هنا جزء من المجموعة.',
  'cab.h': 'مجموعة حشراتك', close: 'إغلاق', 'cab.roam': 'دع الحشرات تتجول في الصفحة', 'cab.free': 'أطلق سراحها كلها',
  'tk.h': 'لقد خرّبت الموقع.', 'tk.a': 'الخطورة', 'tk.a2': 'حرجة، لكنها مضحكة', 'tk.b': 'خطوات التكرار', 'tk.b2': 'أعطِ الزائر زرًا واحدًا', 'tk.c': 'المسؤول عن الإصلاح', 'tk.c2': 'محمد، طبعًا', 'tk.fix': 'انشر الإصلاح'
};

const SAY = {
  en: {
    lines: ["I'm not a bug. I'm a feature.", 'Please stop poking production.', "Can't reproduce me? Rude.", 'I passed code review.', 'Mohammad and I have history.', 'It worked on my leaf.'],
    no: ['No thanks', 'Missed me', 'Too slow', 'Button not found', 'Are you sure?', 'This is a known issue', 'Fine, I give up'],
    noEnd: "Won't fix. Closing as: hire Mohammad.",
    away: 'A bug escaped. Come back!',
    caught: 'Caught', catchIt: 'Catch the bug',
    left: n => `${n} still on the loose. They wander across the page, so click one to catch it. Catch all 8 to unlock something from Nablus.`,
    all: 'All 8 caught. Knafeh mode is unlocked in the theme menu. Sahtein!',
    unlocked: 'Knafeh mode unlocked', unlockedP: 'All 8 bugs caught. Nablus thanks you with dessert.',
    books: ['1,200 pages. Shipped two years late.', 'He fixed one bug. Three came back.', 'He cleared it twice. The old fish still showed up.', 'The spinner is the main character.', 'She finds a new one every night, so the release never ends.', 'It is a truth universally acknowledged that nobody reads the diff.'],
    worm: 'Bookworm, the ninth bug', wormP: 'Off-by-One did warn you. Harmless: it only eats documentation.',
    fixed: 'Hotfix shipped', fixedP: 'Regression tested. Please act surprised.'
  },
  ar: {
    lines: ['لست خطأً، أنا ميزة.', 'لا تلمس بيئة الإنتاج من فضلك.', 'لم تستطع تكراري؟ عيب.', 'اجتزت مراجعة الكود.', 'بيني وبين محمد تاريخ طويل.', 'كنت أعمل جيدًا على ورقتي.'],
    no: ['لا، شكرًا', 'لم تمسكني', 'بطيء جدًا', 'الزر غير موجود', 'متأكد؟', 'مشكلة معروفة', 'حسنًا، استسلمت'],
    noEnd: 'لن يتم الإصلاح. الحل المعتمد: وظّف محمد.',
    away: 'هربت حشرة، ارجع!',
    caught: 'تم الاصطياد', catchIt: 'اصطد الحشرة',
    left: n => `ما زال ${n} من 8 طليقًا. تتجول الحشرات في الصفحة، فانقر على أي منها لاصطيادها. اصطدها كلها لتفتح مفاجأة من نابلس.`,
    all: 'اصطدت الثمانية كلها. وضع الكنافة متاح الآن في قائمة المظهر. صحتين!',
    unlocked: 'تم فتح وضع الكنافة', unlockedP: 'اصطدت الحشرات الثماني، ونابلس تشكرك بالحلوى.',
    books: ['1200 صفحة، وصدر متأخرًا سنتين.', 'أصلح خطأً واحدًا، فعادت ثلاثة.', 'مسحه مرتين، وما زالت السمكة القديمة تظهر.', 'البطل هو دائرة التحميل.', 'تكتشف كل ليلة خطأً جديدًا، فلا ينتهي الإصدار أبدًا.', 'حقيقة يعرفها الجميع: لا أحد يقرأ التعديلات.'],
    worm: 'دودة الكتب، الحشرة التاسعة', wormP: 'لقد حذّرك «الخطأ بمقدار واحد». لا تقلق، فهي لا تأكل إلا التوثيق.',
    fixed: 'تم نشر الإصلاح', fixedP: 'اجتاز اختبار الانحدار. تظاهر بالدهشة من فضلك.'
  }
};

// The eight species. w/h shape the body, c is shell, m is markings, p is the pattern.
const BUGS = [
  { id: 'null', c: '#0f8a8c', m: '#ffc83d', p: 'hollow', w: 17, h: 22, en: ['Null Pointer', 'Points at nothing, with total confidence.'], ar: ['المؤشر الفارغ', 'يشير إلى لا شيء، وبكل ثقة.'] },
  { id: 'off', c: '#e5452b', m: '#2a0d10', p: 'spots', w: 20, h: 20, en: ['Off-by-One', 'There are 8 bugs to catch. Or 9. Or 7.'], ar: ['الخطأ بمقدار واحد', 'عدد الحشرات 8. أو 9. أو 7.'] },
  { id: 'heisen', c: '#8fb7c9', m: '#ffffff', p: 'ghost', w: 16, h: 23, en: ['Heisenbug', 'Vanishes the moment you open the debugger.'], ar: ['حشرة هايزنبرغ', 'تختفي لحظة فتح المصحح.'] },
  { id: 'race', c: '#2f5fd0', m: '#ffc83d', p: 'stripe', w: 12, h: 25, fast: 1, en: ['Race Condition', 'Arrived before it left.'], ar: ['حالة السباق', 'وصلت قبل أن تنطلق.'] },
  { id: 'loop', c: '#d93a78', m: '#ffd9e6', p: 'rings', w: 19, h: 22, spin: 1, en: ['Infinite Loop', 'For details, see: Infinite Loop.'], ar: ['الحلقة اللانهائية', 'للتفاصيل، انظر: الحلقة اللانهائية.'] },
  { id: 'leak', c: '#4d8a2c', m: '#c9ec8c', p: 'spots', w: 23, h: 24, en: ['Memory Leak', 'Keeps everything. Never lets go.'], ar: ['تسرب الذاكرة', 'يحتفظ بكل شيء ولا ينسى أبدًا.'] },
  { id: 'friday', c: '#f29a1f', m: '#3b1605', p: 'bands', w: 15, h: 24, en: ['Friday Deploy', 'Hatches at 4:59 PM. Phones ring all weekend.'], ar: ['نشر يوم الخميس', 'يفقس الساعة 4:59 مساءً، فترن الهواتف طوال العطلة.'] },
  { id: 'works', c: '#6f5a4b', m: '#f3dcc3', p: 'split', w: 18, h: 21, en: ['Works on My Machine', 'Never reproduced anywhere else on Earth.'], ar: ['يعمل على جهازي', 'لم يتكرر في أي مكان آخر على الأرض.'] }
];
