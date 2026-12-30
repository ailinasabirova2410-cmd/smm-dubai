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
  "p1.f5": "Площадки: Instagram / TikTok / LinkedIn",
  "p1.pain": "«Я не знаю, что снимать»",
  "p1.f0": "8 отредактированных видеороликов в месяц",
  "p1.f1": "Контент-план на месяц: рубрики, темы, форматы",
  "p1.f2": "Концепции, сценарии, референсы и ТЗ для съёмки",
  "p1.f3": "Виральные и продающие механики внутри рубрик",
  "p1.f4": "AI-инструменты и автоматизация контент-процессов",
  "p1.for": "Контент-система и готовые ролики, когда снимать некогда и непонятно что.",
  "p2.pain": "«У меня нет времени на соцсети»",
  "p2.f0": "15 отредактированных видеороликов в месяц",
  "p2.f1": "Контент-план на месяц вперёд",
  "p2.f2": "Ежедневные Stories и стратегический сторителлинг",
  "p2.f3": "Стратегия соцсетей под цели бизнеса и рост бренда",
  "p2.f4": "Креативное руководство и управление контент-процессом",
  "p2.f5": "Аналитика, оптимизация и AI-автоматизация",
  "p2.f6": "Ведение Instagram / TikTok / LinkedIn",
  "p2.for": "Полное ведение: вы не заходите в процесс, аккаунт работает без вас.",
  "p3.pain": "«Мне нужны не лайки, а клиенты»",
  "p3.f0": "Ведение Instagram / TikTok / LinkedIn",
  "p3.f1": "Исследование рынка, конкурентов и целевой аудитории",
  "p3.f2": "B2B и B2C стратегия привлечения клиентов и лид-воронки",
  "p3.f3": "Офферы, путь клиента и стратегия конверсии в продажи",
  "p3.f4": "Платное продвижение, партнёрства и аналитика эффективности",
  "p3.f5": "Стратегия выхода на рынок и маркетинговые кампании",
  "p3.f6": "Распределение маркетингового бюджета и контроль ROI",
  "p3.for": "Полная маркетинговая система для создания спроса, привлечения лидов и роста бизнеса.",
  "p4.f0": "20 отредактированных видеороликов в месяц",
  "p4.f1": "Продакшн-день раз в месяц: локация, свет, команда на мне",
  "p4.f2": "Всё из Growth: контент-план, Stories, стратегия, аналитика",
  "p4.f3": "Креативное руководство и управление контент-процессом",
  "p4.f4": "Ведение Instagram / TikTok / LinkedIn",
  "p4.for": "Ведение плюс регулярный продакшн: съёмку организую и веду я, с командой.",
  "p4.pain": "«Контент нужен, а снимать некому»",
  "pr.event.d": "Свадьбы, открытия, бренд-ивенты. Снимаю с ассистентом: сторис выходят в тот же день, пока гости ещё на площадке, от 10 до 50 Reels за мероприятие - в течение 48 часов. 3 000 AED за день.",
  "pr.event.h": "SMM на один день - мероприятия",
  "pr.eyebrow": "Тарифы",
  "pr.h2": "Четыре формата работы. С понятным объёмом.",
  "pr.lede": "Помесячно, без долгих обязательств. Рекламный бюджет оплачивается отдельно, напрямую площадке.",
  "pr.note": "Цены за месяц, без рекламного бюджета. Не знаете, что выбрать? Пришлите аккаунт - скажу честно, что нужно именно вам.",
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

  var PRICES = {"reels": {"AED": [3500, 3500], "USD": [949, 949]}, "growth": {"AED": [5000, 5000], "USD": [1359, 1359]}, "studio": {"AED": [7000, 7000], "USD": [1899, 1899]}, "funnel": {"AED": [9990, 9990], "USD": [2719, 2719]}};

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
    lang = next === 'ru' ? 'ru' : 'en';
    var dict = lang === 'ru' ? RU : Object.assign({}, EN, EN_EXT);
    nodes.forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] != null) el.innerHTML = dict[k];
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-lang') === lang);
    });
    var ta = document.querySelector('textarea[name="message"]');
    var ci = document.querySelector('input[name="contact"]');
    if (ta) ta.placeholder = lang === 'ru' ? 'Ссылка на аккаунт и что сейчас не работает' : "Account link and what's not working";
    if (ci) ci.placeholder = lang === 'ru' ? '@ник или +971…' : '@username or +971…';
  }

  var qs = new URLSearchParams(location.search);
  var initial = qs.get('lang');
  if (initial !== 'ru' && initial !== 'en') {
    initial = (navigator.language || '').toLowerCase().indexOf('ru') === 0 ? 'ru' : 'en';
  }
  if (initial === 'ru') setLang('ru');

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
  });

  /* ---- currency: AED default for every language, not persisted ---- */
  function setCur(cur) {
    if (!PRICES.reels[cur]) cur = 'AED';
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
        var msg = (lang === 'ru' ? 'Заявка с сайта smm-dubai.com\n' : 'Request from smm-dubai.com\n') +
          'Name: ' + fd.get('name') + '\nContact: ' + fd.get('contact') +
          '\nNiche: ' + fd.get('niche') + '\nMessage: ' + (fd.get('message') || '-');
        window.open('https://wa.me/971555913413?text=' + encodeURIComponent(msg), '_blank');
      });
    });
  }

})();
