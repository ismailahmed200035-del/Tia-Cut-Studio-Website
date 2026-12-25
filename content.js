// Everything you will want to change lives here: contact, prices, products and all text in both languages.
// After changing `text`, run `node build.mjs` so the first paint (and search engines) see the new Arabic too.
window.SITE = {
  sales: {
    open: false,            // true turns the order button into a payment link
    checkout: '',           // payment page, for example 'https://your-store.com/checkout'; the choices are added to the link
    whatsapp: '',           // international number, digits only, for example '9647500000000'
    email: '',
    currency: 'USD',
    // Price per term in months. null shows "announced at launch".
    price: { 1: null, 6: null, 12: null },
    extraDevice: null,      // added per device after the first, per term
  },
  launch: null,             // '2027-02-01' or '2027-02-01T18:00' starts a countdown in the Coming Soon banner; null shows "to be announced"
  promo: null,              // { text: ['عرض الإطلاق: خصم 20%', 'Launch offer: 20% off'], until: '2027-02-01' } shows a bar with a countdown
  social: [],               // [['YouTube', 'https://…'], ['Instagram', 'https://…']]
  product: ['تيا كت ستوديو برو', 'Tia Cut Studio Pro'],
  text: {
    title: ['تيا كت ستوديو', 'Tia Cut Studio'],
    nav_try: ['جولة', 'Tour'], nav_how: ['كيف تبدأ', 'Get started'], nav_tools: ['الأدوات', 'Tools'], nav_price: ['الأسعار', 'Pricing'], nav_faq: ['الأسئلة', 'Questions'], order: ['اطلب نسختك', 'Get your copy'], go_try: ['جرّبه هنا', 'Try it here'], skip: ['انتقل إلى المحتوى', 'Skip to content'],
    nav_new: ['الجديد', 'New'],
    s_h: ['قريباً', 'Coming soon'], s_p: ['تيا كت ستوديو برو في الطريق إليك. إضافة واحدة لبريمير وأفتر إفكتس ودافنشي.', 'Tia Cut Studio Pro is on its way. One plugin for Premiere, After Effects and DaVinci.'], s_tba: ['موعد الإطلاق يُعلن قريباً', 'Launch date to be announced'], s_new: ['شاهد الجديد', 'See what is new'], s_o: ['جهّز طلبك', 'Prepare your order'], s_turn: ['اقلب الساعة الرملية', 'Turn the hourglass'], s_d: ['يوم', 'days'], s_hr: ['ساعة', 'hours'], s_m: ['دقيقة', 'minutes'], s_s: ['ثانية', 'seconds'],
    x_h: ['إضافة واحدة، *ثلاثة برامج*', 'One plugin, *three programs*'], x_p: ['الشاشات والقوالب نفسها أينما تعمل، والنتيجة تنزل بالطريقة التي يفهمها كل برنامج.', 'The same screens and templates wherever you work, and results arrive the way each program expects.'], x_v: ['الإصدار', 'Version'], x_i: ['التثبيت', 'Install'], x_r: ['أين تنزل النتيجة', 'Where results land'], x_n: ['يختلف هنا', 'What differs'],
    xpr_s: ['مونتاج كامل على التايملاين', 'Full editing on the timeline'], xpr_v: ['2023 أو أحدث، ويندوز وماك', '2023 or later, Windows and Mac'], xpr_i: ['ملف ZXP ببرنامج تثبيت مجاني', 'A ZXP file, opened with a free installer'], xpr_r: ['مقاطع على تراكات الفيديو، ومعها أصواتها على تراك مستقل', 'Clips on your video tracks, with their sounds on a separate track'], xpr_n: ['كل الأدوات الـ50 متاحة', 'All 50 tools are available'],
    xae_s: ['كل نتيجة طبقة في الكومبوزيشن', 'Every result is a layer in your comp'], xae_v: ['2023 أو أحدث، ويندوز وماك', '2023 or later, Windows and Mac'], xae_i: ['ملف ZXP نفسه، بتثبيت واحد مع بريمير', 'The same ZXP file, installed once with Premiere'], xae_r: ['طبقات جاهزة، ومفاتيح حركة يمكنك تعديلها', 'Finished layers, with keyframes you can edit'], xae_n: ['الكابشن القابل للتعديل طبقة نص واحدة، والانتقالات مؤثرات على الطبقات', 'Editable captions are one text layer, and transitions are effects on the layers'],
    xdv_s: ['من التايملاين إلى صفحة الألوان', 'From the timeline to the Color page'], xdv_v: ['DaVinci Resolve Studio 20.1 أو أحدث. النسخة المجانية لا تدعم الإضافات', 'DaVinci Resolve Studio 20.1 or later. The free version does not load plugins'], xdv_i: ['نسخة خاصة بملف تثبيت لويندوز وآخر لماك', 'Its own version, with an installer for Windows and one for Mac'], xdv_r: ['مقاطع على التايملاين، والحركة في Fusion، والتون كملف LUT في صفحة Color', 'Clips on the timeline, movement in Fusion, and tones as a LUT in the Color page'], xdv_n: ['القص الذكي يعمل على نسخة من التايملاين، وأداة منحنى الحركة غير متاحة', 'Smart Cut works on a copy of the timeline, and Motion Curve is not available'],
    n_h: ['الجديد في *الإصدار 1.2*', 'New in *version 1.2*'], n_p: ['الصور من الأداة نفسها: شاشاتها وقوالبها كما ستراها.', 'These pictures come from the plugin itself: its screens and templates as you will see them.'],
    n_vfx: ['VFX كابشن', 'VFX Caption'], d_vfx: ['كلمات متداخلة بشكلين: واحد للكلام العادي وآخر للكلمات المهمة. اكتب جملتك، ثم اضغط أي كلمة لتميّزها.', 'Overlapping words in two looks: one for normal speech, one for the words that matter. Type a sentence, then click any word to highlight it.'], f_vfx: ['جملتك', 'Your sentence'], v_vfx: ['كل فكرة تستحق بداية قوية ونهاية لا تُنسى', 'make every second impossible to skip from now on'], f_hi: ['الكلمات المميزة', 'Highlighted words'],
    n_caps: ['250 تصميم كابشن', '250 caption designs'], d_caps: ['اختر الشكل قبل التعرف على الكلام أو بعده. نيون، سطران وثلاثة، وتقسيم ذكي للأسطر.', 'Choose the look before or after the speech is read. Neon, two and three lines, and smart line breaks.'],
    n_glass: ['زجاج مضلّع', 'Ribbed glass'], d_glass: ['ألواح تكسر الفيديو خلفها فعلاً، بخلفية شفافة أو إطار فارغ.', 'Panels that really bend the video behind them, see-through or as an empty frame.'],
    n_explain: ['من السكربت إلى مشاهد', 'Script to scenes'], d_explain: ['الصق النص، ويصبح كل سطر مشهداً بأيقونة من مجالك.', 'Paste your script and each line becomes a scene with an icon from your field.'],
    n_viral: ['119 نصاً متحركاً', '119 viral texts'], d_viral: ['من سطر إلى أربعة أسطر، بخطوط وألوان متناسقة جاهزة.', 'One to four lines, with matched fonts and colours ready to use.'],
    n_links: ['حساباتك بشكل متحرك', 'Your accounts, animated'], d_links: ['أيقونة مع اسمك أو رابطك، بإحدى عشرة خامة.', 'An icon with your name or link, in eleven finishes.'],
    n_liquid: ['زجاج سائل', 'Liquid glass'], d_liquid: ['بطاقات وأزرار وشريط أدوات تلتصق وتنفصل كقطرات الماء.', 'Cards, buttons and docks that join and part like drops of water.'],
    n_update: ['تحديث من داخل الأداة', 'Updates inside the panel'], d_update: ['إشعار عند صدور إصدار جديد، وزر واحد ينزّله. لا حذف ولا إعادة تثبيت.', 'A notice when a new version is out and one button to get it. Nothing to delete or reinstall.'],
    b_pr: ['Premiere Pro · After Effects · DaVinci Resolve', 'Premiere Pro · After Effects · DaVinci Resolve'], b_ar: ['عربي وإنجليزي', 'Arabic and English'],
    h_hero: ['50 أداة تدور *حول فكرتك*', '50 tools that revolve *around your idea*'],
    l_hero: ['ثلاثة برامج مونتاج|ويندوز وماك|أغلب الأدوات بدون إنترنت', 'Three editing programs|Windows and Mac|Most tools work offline'],
    p_hero: ['قص الصمت، كابشن، نصوص متحركة، زووم، ألوان وصوت. اختر الأداة أو اكتب طلبك للمساعد، والنتيجة تنزل على التايملاين.', 'Silence cutting, captions, animated text, zoom, colour and sound. Pick a tool or write a request to the assistant, and the result lands on your timeline.'],
    f_word: ['كلمتك', 'Your words'], f_small: ['السطر الصغير', 'Small line'], v_word: ['بداية جديدة', 'NEW START'], v_small: ['اليوم', 'today is a'],
    path_a: ['مسار الجولة', 'The tour'], path_b: ['اختر أداة وجرّبها', 'Pick a tool and try it'], h_reels: ['مقاطع خرجت *من الأداة كما هي*', 'Clips *straight out of the plugin*'], p_reels: ['اسحبها يميناً ويساراً. كل مقطع صُنع بقالب من قوالب الإضافة.', 'Drag them left or right. Every clip was made with one of the plugin\'s templates.'], light_on: ['الوضع الفاتح', 'Light mode'], dark_on: ['الوضع الداكن', 'Dark mode'], ends: ['ينتهي خلال', 'Ends in'],
    pause: ['إيقاف الحركة', 'Pause'], play: ['تشغيل الحركة', 'Play'],
    h_ask: ['قل له ماذا تريد، وهو يمنتج', 'Say what you want and it edits'],
    p_ask: ['حدّد المقطع واكتب طلبك بالعربية العادية. المساعد يقسمه إلى خطوات وينفذها على التايملاين بالترتيب الصحيح.', 'Select a clip and write what you want in plain words. The assistant splits it into steps and runs them on the timeline in the right order.'],
    f_ask: ['اكتب طلباً', 'Write a request'], run: ['نفّذ', 'Run'], ask_note: ['تجربة توضيحية: فهم الجملة حقيقي كما في الأداة، والتايملاين مرسوم للشرح.', 'A demonstration: the sentence is read exactly as in the plugin, the timeline is drawn to explain it.'],
    ask_none: ['لم أفهم هذا الطلب. جرّب أحد الأوامر الجاهزة.', 'I did not understand that. Try one of the ready requests.'],
    h_try: ['جرّب الأدوات *بنفسك هنا*', 'Try the tools *yourself, right here*'],
    p_try: ['ما تراه ليس تسجيلاً. هذه قوالب الإضافة نفسها تعمل على كلامك وصورك.', 'This is not a recording. These are the plugin\'s own templates, running on your words and photos.'],
    t_glass: ['لوحات زجاجية', 'Glass panels'], t_msg: ['رسائل وإشعارات', 'Messages'], t_car: ['عرض صور', 'Photo displays'], f_text: ['النص', 'Text'], f_pics: ['استخدم صورك', 'Use your photos'], pics_note: ['تبقى الصور في متصفحك ولا تُرفع.', 'Your photos stay in your browser. Nothing is uploaded.'], drag_glass: ['اسحب الزجاج فوق الصورة', 'Drag the glass over the picture'], loading: ['جارٍ تحميل المحرك', 'Loading the engine'],
    h_look: ['32 لوناً سينمائياً، والفرق أمامك', '32 cinematic tones, and you can see the difference'], p_look: ['اسحب الخط بين الأصل والنتيجة. كل فلتر قابل للتعديل، وتضاف إليه إضاءة مثل ضوء النافذة أو تسرّب الشمس.', 'Drag the line between the original and the result. Every filter is adjustable, and you can add light such as a window or a sun leak.'],
    split: ['مكان الخط بين الأصل والنتيجة', 'Position of the before and after line'], before: ['الأصل', 'Original'], light: ['الإضاءة', 'Light'],
    h_zoom: ['40 حركة زووم', '40 zoom moves'], p_zoom: ['ترى الحركة على شاشة صغيرة قبل أن تطبقها على مقطعك.', 'You see each move on a small screen before you apply it to your clip.'],
    h_tools: ['كل أداة *في مكانها*', 'Every tool *in its place*'], p_tools: ['لا تنتقل بين إضافات متفرقة. ابحث عن الأداة أو تصفحها حسب نوع العمل.', 'No jumping between separate add-ons. Search for a tool or browse by the kind of work.'], f_find: ['ابحث عن أداة', 'Find a tool'], all: ['الكل', 'All'], more: ['اعرض كل الأدوات', 'Show every tool'], none: ['لا توجد أداة بهذا الاسم.', 'No tool has that name.'], keyed: ['تحتاج مفتاح خدمة خارجية', 'Needs a key from an outside service'],
    h_local: ['أغلب العمل *لا يغادر جهازك*', 'Most of the work *never leaves your machine*'], p_local: ['أغلب الأدوات لا ترسل الفيديو إلى أي مكان، ولا تستهلك رصيداً.', 'Most tools send your video nowhere and use up no credit.'],
    h_off: ['على جهازك', 'On your machine'], l_off: ['حذف الصمت والقص|كابشن من الصوت بعد تحميل النموذج مرة واحدة|إزالة الخلفية وريتاتش الوجه|كل القوالب والألوان والمؤثرات الصوتية|تنظيف الصوت من الضجيج', 'Cutting out silence|Captions from speech, after one model download|Background removal and face retouch|Every template, tone and sound effect|Cleaning noise from the voice'],
    h_on: ['إنترنت أو مفتاح', 'Internet or a key'], l_on: ['مكتبة B-Roll المجانية|توليد الصور والمؤثرات بالذكاء الاصطناعي|فهم الجمل الحرة الطويلة في المساعد|التحميل من رابط', 'The free B-Roll library|AI images and AI sound effects|Long free-form sentences in the assistant|Downloading from a link'],
    h_how: ['من التثبيت *إلى أول مقطع*', 'From install *to your first clip*'],
    how: [[['ثبّت الملف', 'Install the file'], ['افتح ملف الإضافة ببرنامج تثبيت مجاني والبرنامج مغلق. لدافنشي ملف تثبيت خاص.', 'With your editor closed, open the plugin file in a free installer. DaVinci has its own installer.']], [['افتح اللوحة', 'Open the panel'], ['في بريمير وأفتر إفكتس: Window ثم Extensions. في دافنشي: Workspace ثم Workflow Integrations.', 'Premiere and After Effects: Window, then Extensions. DaVinci: Workspace, then Workflow Integrations.']], [['حدّد مقطعاً', 'Select a clip'], ['اختر أداة أو اكتب طلبك للمساعد.', 'Pick a tool or write a request to the assistant.']], [['عدّل براحتك', 'Change it freely'], ['حدّد أي عنصر أضفته واضغط القلم ليعود بإعداداته.', 'Select anything you added and press the pencil to reopen its settings.']]],
    p_price2: ['اختر المدة وعدد الأجهزة، ثم أرسل طلبك.', 'Choose the term and the number of devices, then send your order.'],
    h_price: ['نسخة واحدة، *بلا أدوات مقفلة*', 'One version, *no locked tools*'], p_price: ['الأسعار تُعلن عند الإطلاق. جهّز طلبك الآن وانسخه.', 'Prices are announced at launch. Prepare your order now and copy it.'], d_cut: ['إضافة لبريمير وأفتر إفكتس ودافنشي، بكل أدواتها دون تجزئة', 'A plugin for Premiere, After Effects and DaVinci, with every tool included'], q_term: ['المدة', 'Term'], q_dev: ['عدد الأجهزة', 'Devices'], m1: ['شهر', '1 month'], m6: ['6 أشهر', '6 months'], m12: ['سنة', '1 year'], tba: ['يُعلن عند الإطلاق', 'Announced at launch'], total: ['السعر', 'Price'], less: ['جهاز أقل', 'One device fewer'], plus: ['جهاز إضافي', 'One more device'], copy: ['انسخ الطلب', 'Copy the order'], copied: ['نُسخ الطلب', 'Order copied'], nocopy: ['انسخ النص يدوياً', 'Copy the text by hand'], send: ['أرسل عبر واتساب', 'Send on WhatsApp'], pay: ['تابع إلى الدفع', 'Continue to payment'], o_head: ['طلب جديد', 'New order'],
    h_faq: ['قبل *أن تطلب*', 'Before *you order*'],
    faq: [
      [['مع أي برامج تعمل؟', 'Which programs does it work with?'], ['بريمير برو 2023 أو أحدث، وأفتر إفكتس 2023 أو أحدث، ودافنشي ريزولف ستوديو. يُفضّل دافنشي 20.1 أو أحدث، وأداة الانتقالات فيه تحتاج 21.1.', 'Premiere Pro 2023 or later, After Effects 2023 or later, and DaVinci Resolve Studio. For Resolve, 20.1 or later is recommended, and its transitions tool needs 21.1.']],
      [['هل تعمل مع نسخة دافنشي المجانية؟', 'Does it work with the free DaVinci Resolve?'], ['لا. دافنشي يسمح بالإضافات في نسخة Studio المدفوعة فقط.', 'No. Resolve only loads plugins in the paid Studio version.']],
      [['كيف تصلني التحديثات؟', 'How do I get updates?'], ['يظهر إشعار داخل الأداة، وبضغطة واحدة ينزل الإصدار الجديد. قوالبك وإعداداتك تبقى كما هي.', 'A notice appears in the panel and one click installs the new version. Your templates and settings stay as they are.']],
      [['هل يدعم العربية فعلاً؟', 'Does it really support Arabic?'], ['نعم. الواجهة بالعربية والإنجليزية، والحروف تبقى متصلة داخل القوالب المتحركة. جرّبها في الجولة على هذه الصفحة.', 'Yes. The interface is in Arabic and English, and Arabic letters stay joined inside animated templates. Try it in the tour on this page.']],
      [['هل أحتاج مفاتيح ذكاء اصطناعي؟', 'Do I need AI keys?'], ['لا للأدوات الأساسية. تحتاج مفتاحك الخاص لتوليد الصور والمؤثرات بالذكاء الاصطناعي ولمكتبة B-Roll وللجمل الحرة في المساعد.', 'Not for the core tools. You need your own key for AI images and sound effects, the B-Roll library, and free-form sentences in the assistant.']],
      [['هل يخرج الفيديو من جهازي؟', 'Does my video leave my computer?'], ['لا في الأدوات التي تعمل بدون إنترنت. إن اخترت محرك كابشن سحابياً يُرسل الصوت إلى الخدمة التي اخترتها.', 'Not with the offline tools. If you choose a cloud caption engine, the audio goes to the service you picked.']],
      [['هل أستطيع استخدام خطوطي؟', 'Can I use my own fonts?'], ['نعم. خطوط جهازك تظهر في القائمة إلى جانب الخطوط المدمجة.', 'Yes. The fonts on your computer appear in the list next to the built-in ones.']],
      [['هل تأتي القوالب مع صوت؟', 'Do templates come with sound?'], ['تُضاف العناصر المتحركة مع مؤثر مناسب، ويمكنك تغييره أو إيقافه في كل أداة.', 'Animated items are added with a fitting effect. You can change it or turn it off in each tool.']],
      [['ويندوز أم ماك؟', 'Windows or Mac?'], ['كلاهما. الكابشن بدون إنترنت على ماك يحتاج تثبيت مكوّن إضافي مجاني.', 'Both. Offline captions on a Mac need one free extra component.']],
    ],
    h_end: ['مقطعك القادم *ينتظر*', 'Your next clip *is waiting*'], legal: ['منتج مستقل، غير تابع لشركة Adobe أو Blackmagic Design. أسماء البرامج علامات تجارية لأصحابها.', 'An independent product, not affiliated with Adobe or Blackmagic Design. Program names are trademarks of their owners.'],
  },
  // The guided tour: one entry per chapter, in order.
  tour: [
    ['text', ['نصوص فايرال', 'Viral text'], ['119 نصاً متحركاً بكلامك', '119 animated styles, your words']],
    ['ask', ['المساعد الذكي', 'Smart assistant'], ['اكتب طلبك وهو ينفّذ الخطوات', 'Write a request, it runs the steps']],
    ['glass', ['لوحات زجاجية', 'Glass panels'], ['53 لوحة تكسر الضوء خلفها', '53 panels that bend the light']],
    ['msg', ['رسائل وإشعارات', 'Messages'], ['22 شكلاً ثلاثي الأبعاد', '22 looks in real 3D']],
    ['car', ['عرض الصور', 'Photo displays'], ['70 عرضاً بصورك', '70 displays with your photos']],
    ['tone', ['الألوان والإضاءة', 'Tone and light'], ['32 لوناً، قبل وبعد', '32 tones, before and after']],
    ['zoom', ['الزووم التلقائي', 'Auto zoom'], ['40 حركة بشاشات معاينة', '40 moves with preview screens']],
  ],
  stats: [['50', ['أداة في لوحة واحدة', 'tools in one panel']], ['250', ['تصميم كابشن', 'caption designs']], ['119', ['نصاً متحركاً', 'animated text styles']], ['3', ['برامج مونتاج', 'editing programs']]],
  // Clips in assets/reels, made with the plugin's own templates.
  reels: [['r1', ['نص ناري', 'Fire text']], ['r2', ['رسائل متراكمة', 'Message stack']], ['r3', ['أنابيب نيون', 'Neon tubes']], ['r4', ['لوحة إشعار زجاجية', 'Glass notification']], ['r5', ['حزام صور', 'Photo belt']], ['r6', ['لوحة صفراء', 'Speed plate']], ['r7', ['محادثة', 'Chat']], ['r8', ['غروب الثمانينات', 'Eighties sunset']], ['r9', ['بطاقة سعر', 'Price card']], ['r10', ['سائل يملأ النص', 'Liquid fill']]],
  ready: [['احذف الصمت وأضف كابشن وزووم على الوجه', 'cut the silences, add captions, zoom to the face'], ['مونتاج ريلز كامل', 'full reel edit'], ['تون سينمائي، اكتب "لا تفوّت العرض" بنص ناري', 'cinematic tone, add title "Big Sale" in fire'], ['حسّن الصوت وأزل الضجيج ثم ضبب الخلفية', 'clean the voice and blur the background']],
  cats: { edit: ['مونتاج', 'Editing'], text: ['نصوص', 'Text'], d3: ['ثلاثي الأبعاد', '3D'], motion: ['جرافيك', 'Graphics'], person: ['أشخاص', 'People'], sound: ['صوت', 'Sound'], media: ['ملفات', 'Media'] },
};
