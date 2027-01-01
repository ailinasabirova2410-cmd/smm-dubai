/* smm-dubai.com — i18n, currency, menu, lightbox, form */
(function () {
  'use strict';

  /* Fallback dictionaries; content/site.json is the source of truth (editable in /admin) */
  var RU = {
  "about.eyebrow": "Обо мне",
  "about.h2": "Сначала стратегия. Потом контент, который решает задачи бизнеса.",
  "about.lede": "Я работаю на стыке стратегии соцсетей, creative direction и digital-маркетинга. Выстраиваю контент-системы, которые усиливают позиционирование, растят охваты и превращают внимание в бизнес-результат - с AI и автоматизацией внутри процессов.",
  "about.quote": "Я не просто выполняю бриф - я нахожу точку роста, выстраиваю систему и веду процесс.",
  "brand.name": "Айлина Сабирова",
  "brand.role": "SMM И DIGITAL-МАРКЕТИНГ",
  "ct.eyebrow": "Связаться",
  "ct.h2": "Пришлите аккаунт - получите честный ответ.",
  "ct.ig": "Instagram",
  "ct.lede": "Расскажите, что продаёте и где застряли. Скажу, с чего бы начала и стоит ли вообще за это платить.",
  "ct.mail": "Почта",
  "ct.tg": "@ailnsabr - отвечаю быстрее всего",
  "cta.results": "Смотреть результаты",
  "cta.tg": "Написать в Telegram",
  "cta.wa": "Написать в WhatsApp",
  "f.contact": "Telegram или WhatsApp",
  "f.msg": "Что нужно?",
  "f.n1": "Luxury, fashion и lifestyle-бренды",
  "f.n2": "Beauty, wellness и эстетика",
  "f.n3": "Hospitality, мероприятия и experience-проекты",
  "f.n4": "Ритейл, e-commerce и потребительские бренды",
  "f.n5": "Личные бренды и эксперты",
  "f.n6": "Другое",
  "f.name": "Ваше имя",
  "f.niche": "Ваша ниша",
  "f.note": "Приходит сразу мне лично. Никаких рассылок и спама.",
  "f.send": "Отправить заявку",
  "f.sent": "<b>Спасибо - заявка отправлена.</b><br>Отвечу в Telegram в течение нескольких часов.",
  "foot.copy": "© 2026 Айлина Сабирова · Стратегия соцсетей и Digital-маркетинг · Дубай, ОАЭ",
  "hero.eyebrow": "SMM · DIGITAL-СТРАТЕГИЯ · AI · ДУБАЙ",
  "hero.h1": "Соцсети, которые приводят клиентов.<br><span class=\"on\">Стратегия, контент и AI-система - под ключ.</span>",
  "hero.lede": "SMM, контент-стратегия, creative direction и AI-автоматизация для брендов, которым нужны охваты, сильное позиционирование и продажи.",
  "nav.about": "Обо мне",
  "nav.contact": "Контакты",
  "nav.pricing": "Тарифы",
  "nav.services": "Услуги",
  "nav.work": "Работы",
  "p1.f0": "15 единиц контента в месяц",
  "p1.f1": "Все нужные площадки, контент дублируется",
  "p1.f2": "Ежедневные Stories, все с обработкой и сторителлингом",
  "p1.f3": "Съёмка на телефон и монтаж видео",
  "p1.f4": "Понятная метрика: отчёт каждый месяц",
  "p1.f5": "Полная ответственность за аккаунт и выход контента",
  "p1.for": "Полная ответственность за соцсети: контент, график, публикация. Вы не заходите в процесс.",
  "p1.pain": "«У меня нет времени на соцсети»",
  "p2.f0": "25 единиц контента в месяц",
  "p2.f1": "Все нужные площадки: Instagram, TikTok, LinkedIn",
  "p2.f2": "Материал подбирается под каждую площадку, без дублей",
  "p2.f3": "Отдельная стратегия для каждой соцсети",
  "p2.f4": "Ежедневные Stories и ежемесячный отчёт",
  "p2.f5": "Креативное руководство и управление контент-процессом",
  "p2.for": "Все площадки, но материал и стратегия под каждую соцсеть отдельно.",
  "p2.pain": "«Один и тот же контент везде уже не работает»",
  "pr.h2": "Три формата работы. С понятным объёмом.",
  "p3.pain": "«Мне нужны не лайки, а клиенты»",
  "p3.f0": "60 единиц контента в месяц, автоматизированное производство",
  "p3.f1": "30 отредактированных видеороликов со съёмками на выезде",
  "p3.f2": "Отдельная стратегия для каждой площадки",
  "p3.f3": "Обработка входящих заявок на всех площадках, если она нужна",
  "p3.f4": "Исследование рынка, конкурентов и целевой аудитории",
  "p3.f5": "Платное продвижение, партнёрства и аналитика эффективности",
  "p3.f6": "Распределение маркетингового бюджета и контроль ROI",
  "p3.for": "Контент-завод на автоматизации плюс съёмки и обработка входящих заявок.",
  "pr.event.d": "Свадьбы, открытия, бренд-ивенты. Снимаю с ассистентом: сторис выходят в тот же день, пока гости ещё на площадке, от 10 до 50 Reels за мероприятие - в течение 48 часов. 3 000 AED за день.",
  "pr.event.h": "SMM на один день - мероприятия",
  "pr.eyebrow": "Тарифы",
  "pr.lede": "Только по предоплате. Период выбираете сами: неделя, две недели или месяц. Рекламный бюджет оплачивается отдельно, напрямую площадке.",
  "pr.note": "Цены за месяц, без рекламного бюджета. Не знаете, что выбрать? Пришлите аккаунт, скажу честно, что нужно именно вам. Нужна очная встреча, тоже пишите.",
  "pr.per": "в месяц",
  "pr.pop": "Чаще выбирают",
  "proc.1d": "Тренды, конкуренты и то, на чём ваша аудитория реально останавливается.",
  "proc.1t": "Исследование и стратегия",
  "proc.2d": "Понятная система на месяц: темы, форматы, кампании и ритм публикаций.",
  "proc.2t": "Планирование контента и кампаний",
  "proc.3d": "Концепции, сценарии, референсы, ТЗ и координация креативной команды.",
  "proc.3t": "Управление креативным продакшном",
  "proc.4d": "Планирование публикаций, система дистрибуции и AI-автоматизация для стабильной работы контента.",
  "proc.4t": "Дистрибуция и автоматизация",
  "proc.5d": "Анализ результатов, поиск точек роста и оптимизация стратегии на основе данных.",
  "proc.5t": "Анализ эффективности",
  "proc.eyebrow": "Как идёт работа",
  "proc.h2": "От стратегии до измеримого результата.",
  "stat.leads": "лидов приведено клиентам",
  "stat.reach": "охвата в месяц на пике",
  "stat.reels": "Reels снято и упаковано",
  "stat.views": "подписчиков выращено клиентам",
  "strip.s1": "органических просмотров",
  "strip.s2": "лидов приведено клиентам",
  "strip.s3": "Reels снято и упаковано",
  "svc.1d": "Стратегия, позиционирование, контент-направления и точки роста под задачи бизнеса.",
  "svc.1t": "Стратегия соцсетей",
  "svc.2d": "Reels, сторителлинг, виральные механики и контент-системы для роста охватов и внимания.",
  "svc.2t": "Контент-системы и виральность",
  "svc.3d": "Концепции, референсы, сценарии, ТЗ и координация креативной команды.",
  "svc.3t": "Креативное руководство",
  "svc.4d": "AI-процессы, которые сокращают ручную работу, ускоряют продакшн и автоматизируют публикации.",
  "svc.4t": "AI-контент и автоматизация",
  "svc.5d": "Исследование аудитории, воронки, эффективность кампаний и оптимизация на основе бизнес-метрик.",
  "svc.5t": "Digital-маркетинг и аналитика",
  "svc.eyebrow": "Что я делаю",
  "svc.h2": "Пять направлений - каждое до результата.",
  "tick.t1": "Шоурумы, бьюти и клиники",
  "tick.t2": "Ритейл, фэшн, гостеприимство",
  "tick.t3": "Личные бренды, блогинг, онлайн-бизнес",
  "w1.pain": "«Мой контент не выглядит на уровне моего бизнеса»",
  "w1.f1": "органических просмотров",
  "w1.f2": "подписчиков",
  "w1.f3": "с одного Reel",
  "w1.h": "Один Reel. Половина аккаунта.",
  "w1.l1": "Пересобрала ленту как сезонный лукбук: одна палитра, один свет, одна рука",
  "w1.l2": "Кастинг моделей, стилистика и режиссура съёмок вокруг ивентов бутика",
  "w1.l3": "Reels под ключ: идея, сценарий, съёмка, монтаж",
  "w1.tag": "Цветочный бутик · премиум-сегмент",
  "w2.f1": "просмотров в месяц",
  "w2.h": "Ни одного дня в кадре.",
  "w2.l1": "Клиент не хотел сниматься: лицом аккаунта стал его AI-аватар",
  "w2.l2": "Весь цикл на мне: стратегия, контент-план на месяц, сценарии, монтаж, публикация",
  "w2.l3": "Регулярные выходы по графику: аккаунт не ждёт его расписания",
  "w2.note": "Первые горячие входящие заявки на услуги",
  "w2.pain": "«У меня нет времени на соцсети»",
  "w2.tag": "Бексултан Пернеш · юрист по визам в Дубае",
  "w3.pain": "«Мне нужны не лайки, а клиенты»",
  "w3.h": "Рост соцсетей и лидогенерация",
  "w3.l1": "Reels-стратегия с живыми людьми + брендовый подкаст",
  "w3.l2": "AI-маскот Proffer-man: лицо бренда",
  "w3.l3": "Собрала и вела воронку лидов в Facebook Ads",
  "w3.m1c": "охват",
  "w3.m2c": "визитов профиля",
  "w3.m3c": "кликов по ссылке",
  "w3.note": "67 → 1,673 подписчиков, органика",
  "w3.r1c": "лидов по 80 AED за лид",
  "w3.tag": "Proffer.ae · онлайн-платформа недвижимости",
  "w6.l3": "Съёмочные сценарии и продакшн-план на месяц, ежемесячный отчёт по метрикам",
  "w6.l2": "Форматы вокруг художников бренда: работа художника и продукт в одном кадре",
  "w6.l1": "Креативное направление и визуальные коды бренда: свет, фактуры, сезонные истории",
  "w6.h": "Арт-направление для дома ароматов",
  "w6.tag": "ARTITUDE Home · ароматы для дома, Дубай",
  "w6.pain": "«Мой бренд про искусство, а лента про товар»",
  "w5.pain": "«Я не знаю, что снимать»",
  "w5.h": "Запуск с нуля",
  "w5.l1": "Бренд пришёл с нулём: ни концепции, ни кадров, ни понимания что снимать",
  "w5.l2": "Собрала визуальную концепцию и мудборд: цвета, типографика, тон",
  "w5.l3": "Шаблоны постов, сторис, обложки хайлайтов и Reels: система, а не разовые посты",
  "w5.tag": "Бренд доставки еды · Дубай",
  "work.eyebrow": "Кейсы",
  "work.h2": "С чем приходят. И что получают.",
  "work.pdf": "Смотреть полное портфолио (PDF)"
  };

  var PRICES = {"essential": {"AED": [4990, 4990], "USD": [1359, 1359]}, "growth": {"AED": [6990, 6990], "USD": [1899, 1899]}, "funnel": {"AED": [9990, 9990], "USD": [2719, 2719]}};

  var AR = {
  "about.eyebrow": "نبذة عني",
  "about.h2": "الاستراتيجية أولاً. ثم محتوى يخدم هدفاً تجارياً.",
  "about.lede": "أعمل عند تقاطع استراتيجية السوشال ميديا والإدارة الإبداعية والتسويق الرقمي. أبني أنظمة محتوى تقوّي حضور العلامة وتزيد الوصول وتحوّل الانتباه إلى نتائج تجارية، مع الذكاء الاصطناعي والأتمتة داخل العملية.",
  "about.quote": "أنا لا أنفّذ البريف فقط. أجد نقطة النمو، وأبني النظام، وأقود العملية.",
  "brand.name": "أيلينا صابيروفا",
  "brand.role": "مديرة سوشال ميديا وذكاء اصطناعي",
  "ct.eyebrow": "تواصلي معي",
  "ct.h2": "أرسل حسابك وستحصل على رأي صريح.",
  "ct.ig": "إنستغرام",
  "ct.lede": "أخبرني ماذا تبيع وأين تعثّرت. سأقول لك من أين كنت سأبدأ، وهل يستحق الأمر أن تدفع مقابله أصلاً.",
  "ct.mail": "البريد الإلكتروني",
  "ct.tg": "‎@ailnsabr · الرد الأسرع",
  "cta.results": "شاهد النتائج",
  "cta.tg": "راسلني على تيليغرام",
  "cta.wa": "راسلني على واتساب",
  "f.contact": "تيليغرام أو واتساب",
  "f.msg": "ما الذي تحتاجه؟",
  "f.n1": "الفخامة والأزياء وأسلوب الحياة",
  "f.n2": "الجمال والعافية والجماليات",
  "f.n3": "الضيافة والفعاليات والتجارب",
  "f.n4": "التجزئة والتجارة الإلكترونية والعلامات الاستهلاكية",
  "f.n5": "العلامات الشخصية والخبراء",
  "f.n6": "أخرى",
  "f.name": "اسمك",
  "f.niche": "مجال عملك",
  "f.note": "تصلني مباشرة. بلا نشرات بريدية وبلا إزعاج.",
  "f.send": "إرسال الطلب",
  "f.sent": "<b>شكراً، تم إرسال الطلب.</b><br>سأرد على تيليغرام خلال ساعات.",
  "foot.copy": "© 2026 أيلينا صابيروفا · استراتيجية سوشال ميديا وتسويق رقمي · دبي، الإمارات",
  "hero.eyebrow": "سوشال ميديا · استراتيجية رقمية · ذكاء اصطناعي · دبي",
  "hero.h1": "سوشال ميديا تجلب لك العملاء.<br><span class=\"on\">استراتيجية ومحتوى ونظام ذكاء اصطناعي، متكاملاً.</span>",
  "hero.lede": "إدارة سوشال ميديا واستراتيجية محتوى وإدارة إبداعية وأتمتة بالذكاء الاصطناعي، لعلامات تريد وصولاً أوسع وحضوراً أقوى ومبيعات.",
  "nav.about": "نبذة عني",
  "nav.contact": "تواصل",
  "nav.pricing": "الباقات",
  "nav.services": "الخدمات",
  "nav.work": "الأعمال",
  "p1.f0": "15 وحدة محتوى شهرياً",
  "p1.f1": "كل المنصات التي تحتاجها، والمحتوى نفسه يُنشر عليها جميعاً",
  "p1.f2": "ستوريز يومية، كلها معالَجة ومكتوبة كسرد قصصي",
  "p1.f3": "تصوير بالهاتف ومونتاج الفيديو",
  "p1.f4": "مؤشرات واضحة: تقرير كل شهر",
  "p1.f5": "مسؤولية كاملة عن الحساب وعن كل ما يُنشر",
  "p1.for": "مسؤولية كاملة عن حساباتك: المحتوى والجدول والنشر. أنت خارج العملية تماماً.",
  "p1.pain": "«ليس لدي وقت للسوشال ميديا»",
  "p2.f0": "25 وحدة محتوى شهرياً",
  "p2.f1": "كل المنصات التي تحتاجها: إنستغرام وتيك توك ولينكد إن",
  "p2.f2": "المادة تُختار لكل منصة على حدة، بلا تكرار",
  "p2.f3": "استراتيجية منفصلة لكل شبكة",
  "p2.f4": "ستوريز يومية وتقرير شهري",
  "p2.f5": "إدارة إبداعية وإدارة كاملة لعملية المحتوى",
  "p2.for": "كل المنصات، مع مادة واستراتيجية مبنية لكل منصة على حدة.",
  "p2.pain": "«المحتوى نفسه في كل مكان لم يعد يعمل»",
  "p3.f0": "60 وحدة محتوى شهرياً عبر إنتاج مؤتمت",
  "p3.f1": "30 فيديو مونتاجاً، مصوّرة في الموقع",
  "p3.f2": "استراتيجية منفصلة لكل منصة",
  "p3.f3": "معالجة الطلبات الواردة على كل المنصات، إن احتجت ذلك",
  "p3.f4": "دراسة السوق والمنافسين والجمهور المستهدف",
  "p3.f5": "إعلانات مدفوعة وشراكات وتحليل الأداء",
  "p3.f6": "توزيع ميزانية التسويق ومتابعة العائد على الاستثمار",
  "p3.for": "مصنع محتوى مؤتمت، مع التصوير ومعالجة الطلبات الواردة.",
  "p3.pain": "«أريد عملاء، لا إعجابات»",
  "pr.event.d": "أعراس وافتتاحات وفعاليات العلامات. أصوّر مع مساعدة: الستوريز تُنشر في اليوم نفسه بينما الضيوف ما زالوا في المكان، ومن 10 إلى 50 ريلز للفعالية خلال 48 ساعة. 3000 درهم لليوم.",
  "pr.event.h": "سوشال ميديا ليوم واحد · الفعاليات",
  "pr.eyebrow": "الباقات",
  "pr.h2": "ثلاث صيغ للعمل. بحجم واضح.",
  "pr.lede": "بالدفع المسبق فقط. أنت تختار المدة: أسبوع أو أسبوعان أو شهر. ميزانية الإعلانات تُدفع منفصلة ومباشرة للمنصة.",
  "pr.note": "الأسعار شهرية ولا تشمل ميزانية الإعلانات. لا تعرف أيها يناسبك؟ أرسل حسابك وسأقول لك بصراحة ما الذي تحتاجه. ويسعدني اللقاء شخصياً أيضاً.",
  "pr.per": "شهرياً",
  "pr.pop": "الأكثر اختياراً",
  "proc.1d": "الترندات والمنافسون وما يتوقف عنده جمهورك فعلاً.",
  "proc.1t": "البحث والتوجه الاستراتيجي",
  "proc.2d": "نظام واضح للشهر: المواضيع والصيغ والحملات وإيقاع النشر.",
  "proc.2t": "تخطيط المحتوى والحملات",
  "proc.3d": "المفاهيم والسيناريوهات والمراجع وبريفات الإنتاج وتنسيق الفريق الإبداعي.",
  "proc.3t": "إدارة الإنتاج الإبداعي",
  "proc.4d": "جدولة النشر وأنظمة التوزيع وأتمتة بالذكاء الاصطناعي لعمل ثابت ومستقر.",
  "proc.4t": "التوزيع والأتمتة",
  "proc.5d": "قياس النتائج وتحديد ما يصنع النمو وتحسين الاستراتيجية بناءً على البيانات.",
  "proc.5t": "تحليل الأداء",
  "proc.eyebrow": "كيف يسير العمل",
  "proc.h2": "من الاستراتيجية إلى نتيجة قابلة للقياس.",
  "stat.leads": "عميل محتمل جلبتهم للعملاء",
  "stat.reach": "وصول شهري في الذروة",
  "stat.reels": "ريلز أُنتجت بالكامل",
  "stat.views": "متابع نمّيتهم للعملاء",
  "strip.s1": "مشاهدة عضوية",
  "strip.s2": "عميل محتمل جلبتهم للعملاء",
  "strip.s3": "ريلز أُنتجت",
  "svc.1d": "استراتيجية وتموضع ومحاور محتوى واتجاه نمو مبني على أهداف عملك.",
  "svc.1t": "استراتيجية السوشال ميديا",
  "svc.2d": "ريلز وسرد قصصي وآليات انتشار وأنظمة محتوى مصمّمة لزيادة الوصول والانتباه.",
  "svc.2t": "أنظمة المحتوى والانتشار",
  "svc.3d": "مفاهيم ومراجع وسيناريوهات وبريفات إنتاج وتنسيق الفريق الإبداعي.",
  "svc.3t": "الإدارة الإبداعية",
  "svc.4d": "عمليات مدعومة بالذكاء الاصطناعي تقلّل العمل اليدوي وتسرّع الإنتاج وتبسّط النشر.",
  "svc.4t": "محتوى الذكاء الاصطناعي والأتمتة",
  "svc.5d": "دراسة الجمهور والمسارات وأداء الحملات والتحسين بناءً على مؤشرات العمل.",
  "svc.5t": "التسويق الرقمي والتحليلات",
  "svc.eyebrow": "ما الذي أقدمه",
  "svc.h2": "خمسة اتجاهات، كلٌّ منها حتى النتيجة.",
  "tick.t1": "صالات العرض والتجميل والعيادات",
  "tick.t2": "التجزئة والأزياء والضيافة",
  "tick.t3": "العلامات الشخصية والتدوين والأعمال الرقمية",
  "w1.f1": "مشاهدة عضوية",
  "w1.f2": "متابع",
  "w1.f3": "من ريلز واحد",
  "w1.h": "ريلز واحد. نصف الحساب.",
  "w1.l1": "أعدت بناء الحساب ككتاب مظهر موسمي: لوحة ألوان واحدة، إضاءة واحدة، يد واحدة",
  "w1.l2": "اختيار العارضات والتنسيق وإخراج التصوير حول مناسبات البوتيك نفسه",
  "w1.l3": "ريلز من الألف إلى الياء: الفكرة والسيناريو والتصوير والمونتاج",
  "w1.pain": "«محتواي لا يبدو بمستوى عملي»",
  "w1.tag": "بوتيك زهور · القطاع الفاخر",
  "w2.f1": "مشاهدة شهرياً",
  "w2.h": "ولا يوم واحد أمام الكاميرا.",
  "w2.l1": "العميل لم يرغب بالتصوير، فصار الأفاتار بالذكاء الاصطناعي وجه الحساب",
  "w2.l2": "الدورة كاملة عندي: الاستراتيجية وخطة المحتوى الشهرية والسيناريوهات والمونتاج والنشر",
  "w2.l3": "إيقاع نشر ثابت، فالحساب لا ينتظر جدول مواعيده",
  "w2.note": "أولى الطلبات الجادة الواردة",
  "w2.pain": "«ليس لدي وقت للسوشال ميديا»",
  "w2.tag": "بيكسلطان بيرنيش · محامي تأشيرات في دبي",
  "w3.h": "نمو السوشال ميديا وجلب العملاء",
  "w3.l1": "استراتيجية قائمة على الريلز بوجوه حقيقية، مع بودكاست للعلامة",
  "w3.l2": "تميمة بالذكاء الاصطناعي باسم Proffer-man كوجه للعلامة",
  "w3.l3": "بنيت وأدرت مسار العملاء المحتملين عبر إعلانات فيسبوك",
  "w3.m1c": "وصول",
  "w3.m2c": "زيارة للملف الشخصي",
  "w3.m3c": "نقرة على الرابط",
  "w3.note": "من 67 إلى 1,673 متابعاً، عضوياً",
  "w3.pain": "«أريد عملاء، لا إعجابات»",
  "w3.r1c": "عميل محتمل بكلفة 80 درهماً للعميل",
  "w3.tag": "Proffer.ae · منصة عقارات إلكترونية",
  "w5.h": "إطلاق من الصفر",
  "w5.l1": "العلامة جاءت بلا شيء: بلا مفهوم ولا لقطات ولا فكرة عمّا تصوّره",
  "w5.l2": "بنيت المفهوم البصري واللوحة المرجعية: الألوان والخطوط ونبرة الصوت",
  "w5.l3": "قوالب منشورات وستوريز وأغلفة هايلايت وريلز: نظام، لا منشورات متفرقة",
  "w5.pain": "«لا أعرف ماذا أصوّر»",
  "w5.tag": "علامة توصيل طعام · دبي",
  "w6.h": "إدارة فنية لدار عطور منزلية",
  "w6.l1": "إدارة إبداعية وأكواد بصرية للعلامة: الضوء والملمس والقصص الموسمية",
  "w6.l2": "صيغ يقودها فنانو العلامة: عمل الفنان والمنتج في لقطة واحدة",
  "w6.l3": "سيناريوهات تصوير وخطة إنتاج شهرية، مع تقرير أداء كل شهر",
  "w6.pain": "«علامتي عن الفن، والحساب عن المنتج»",
  "w6.tag": "ARTITUDE Home · عطور المنزل، دبي",
  "work.eyebrow": "دراسات حالة",
  "work.h2": "بماذا يأتون. وبماذا يخرجون.",
  "work.pdf": "عرض الملف الكامل (PDF)",
  };

  var EN_EXT = {};   /* EN overrides from site.json */

  var CUR_FMT = {
    AED: function (n) { return 'AED ' + n.toLocaleString('en-US'); },
    USD: function (n) { return '$' + n.toLocaleString('en-US'); },
    RUB: function (n) { return n.toLocaleString('ru-RU') + ' ₽'; }
  };

  /* ---- i18n: capture EN from markup, swap by dictionary ---- */
  var EN = {};
  var nodes = document.querySelectorAll('[data-i18n]');
  nodes.forEach(function (el) { EN[el.getAttribute('data-i18n')] = el.innerHTML; });

  var lang = 'en';
  function setLang(next) {
    lang = (next === 'ru' || next === 'ar') ? next : 'en';
    var dict = lang === 'ru' ? RU : lang === 'ar' ? AR : Object.assign({}, EN, EN_EXT);
    nodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-lang') === lang);
    });
    var ta = document.querySelector('textarea[name="message"]');
    var ci = document.querySelector('input[name="contact"]');
    var ni = document.querySelector('input[name="name"]');
    var PH = {
      message: { ru: 'Ссылка на аккаунт и что сейчас не работает', ar: "رابط الحساب وما الذي لا يعمل الآن", en: "Account link and what's not working" },
      contact: { ru: '@ник или +971…', ar: "‎@المعرّف أو ‎+971…", en: '@username or +971…' },
      name:    { ru: 'Али', ar: "علي", en: 'Ali' }
    };
    if (ta) ta.placeholder = PH.message[lang];
    if (ci) ci.placeholder = PH.contact[lang];
    if (ni) ni.placeholder = PH.name[lang];
  }

  var qs = new URLSearchParams(location.search);
  var initial = qs.get('lang');
  if (['ru', 'en', 'ar'].indexOf(initial) === -1) {
    var nav = (navigator.language || '').toLowerCase();
    initial = nav.indexOf('ru') === 0 ? 'ru' : nav.indexOf('ar') === 0 ? 'ar' : 'en';
  }
  if (initial !== 'en') setLang(initial);

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* ---- currency: AED default for every language, not persisted ---- */
  function setCur(cur) {
    var first = Object.keys(PRICES)[0];
    if (!first || !PRICES[first][cur]) cur = 'AED';
    if (typeof curCur !== 'undefined') curCur = cur;
    var fmt = CUR_FMT[cur];
    Object.keys(PRICES).forEach(function (plan) {
      var pair = PRICES[plan][cur];
      var o = document.querySelector('[data-old="' + plan + '"]');
      var n = document.querySelector('[data-new="' + plan + '"]');
      if (o) o.textContent = fmt(pair[0]);
      if (n) n.textContent = fmt(pair[1]);
    });
    document.querySelectorAll('[data-cur]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-cur') === cur);
    });
  }
  setCur('AED');
  document.querySelectorAll('[data-cur]').forEach(function (b) {
    b.addEventListener('click', function () { setCur(b.getAttribute('data-cur')); });
  });

  /* ---- load editable content (published from /admin) ---- */
  var curCur = 'AED';
  fetch('content/site.json', { cache: 'no-cache' }).then(function (r) {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(function (site) {
    var sec, k;
    if (site.texts) {
      for (sec in site.texts) {
        for (k in site.texts[sec]) {
          var pair = site.texts[sec][k];
          if (pair.ru != null) RU[sec + '.' + k] = pair.ru;
          if (pair.en != null) EN_EXT[sec + '.' + k] = pair.en;
          if (pair.ar != null) AR[sec + '.' + k] = pair.ar;
        }
      }
    }
    if (site.nums) {
      document.querySelectorAll('[data-num]').forEach(function (el) {
        var v = site.nums[el.getAttribute('data-num')];
        if (v != null) el.textContent = v;
      });
    }
    if (site.images) {
      document.querySelectorAll('[data-img]').forEach(function (el) {
        var src = site.images[el.getAttribute('data-img')];
        if (src && el.getAttribute('src') !== src) el.setAttribute('src', src);
      });
    }
    if (site.prices) {
      for (var plan in site.prices) {
        PRICES[plan] = {};
        for (var cur in site.prices[plan]) {
          PRICES[plan][cur] = [site.prices[plan][cur].old, site.prices[plan][cur].new];
        }
      }
    }
    setLang(lang);
    setCur(curCur);
  }).catch(function () { /* offline/file preview: fallback dictionaries already applied */ });

  /* ---- burger / sheet ---- */
  var sheet = document.getElementById('sheet');
  var burger = document.getElementById('burger');
  if (burger && sheet) {
    burger.addEventListener('click', function () { sheet.hidden = false; document.body.style.overflow = 'hidden'; });
    var close = function () { sheet.hidden = true; document.body.style.overflow = ''; };
    document.getElementById('sheetClose').addEventListener('click', close);
    sheet.querySelectorAll('a[href^="#"]').forEach(function (a) { a.addEventListener('click', close); });
  }

  /* ---- lightbox ---- */
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  document.querySelectorAll('.shot').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var img = btn.querySelector('img');
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = btn.getAttribute('data-cap') || '';
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
    });
  });
  function lbClose() { lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; }
  document.getElementById('lbClose').addEventListener('click', lbClose);
  lb.addEventListener('click', function (e) { if (e.target === lb) lbClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) lbClose(); });

  /* ---- reveal on scroll (first screen always visible without JS) ---- */
  var fold = window.innerHeight;
  var rises = [];
  document.querySelectorAll('.rise').forEach(function (el) {
    if (el.getBoundingClientRect().top > fold * 0.9) { el.classList.add('pre'); rises.push(el); }
  });
  if ('IntersectionObserver' in window && rises.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.remove('pre'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    rises.forEach(function (el) { io.observe(el); });
  } else {
    rises.forEach(function (el) { el.classList.remove('pre'); });
  }

  /* ---- niches ticker: duplicate track for seamless loop ---- */
  var track = document.getElementById('tickerTrack');
  if (track) track.innerHTML += track.innerHTML;

  /* ---- animated counters ---- */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function animateCount(el) {
    var raw = el.textContent.trim();
    var m = raw.match(/^([^0-9]*)([\d.,\s\u00A0\u202F]*\d)(.*)$/);
    if (!m) return;
    var prefix = m[1], core = m[2], suffix = m[3];
    var sep = core.indexOf(',') > -1 ? ',' : (/[\s\u00A0\u202F]/.test(core) ? '\u00A0' : '');
    var isFloat = core.indexOf('.') > -1 && core.indexOf(',') === -1;
    var target = parseFloat(core.replace(/[,\s\u00A0\u202F]/g, ''));
    if (!isFinite(target)) return;
    var t0 = null, dur = 1300;
    function group(n) {
      var s = isFloat ? n.toFixed(1) : Math.round(n).toString();
      if (sep && !isFloat) s = s.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
      return s;
    }
    function frame(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + group(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = raw;
    }
    requestAnimationFrame(frame);
  }
  if (!reduced && 'IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { animateCount(en.target); cio.unobserve(en.target); }
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });
  }

  /* ---- lead form: Netlify Forms, WhatsApp fallback ---- */
  var form = document.getElementById('lead');
  var sent = document.getElementById('sent');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(fd).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.querySelectorAll('label, button[type="submit"], .note').forEach(function (el) { el.style.display = 'none'; });
        sent.hidden = false;
      }).catch(function () {
        var msg = (lang === 'ru' ? 'Заявка с сайта smm-dubai.com\n' : lang === 'ar' ? 'طلب من موقع smm-dubai.com\n' : 'Request from smm-dubai.com\n') +
          'Name: ' + fd.get('name') + '\nContact: ' + fd.get('contact') +
          '\nNiche: ' + fd.get('niche') + '\nMessage: ' + (fd.get('message') || '-');
        window.open('https://wa.me/971555913413?text=' + encodeURIComponent(msg), '_blank');
      });
    });
  }

})();
