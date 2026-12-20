var currentLang = localStorage.getItem('shashlyk_lang') || 'ru';
var currentFilter = 'all';

var cart = new Array();
try {
  var saved = localStorage.getItem('shashlyk_cart');
  if (saved) cart = JSON.parse(saved);
} catch (e) {
  cart = new Array();
}

function saveCart() {
  localStorage.setItem('shashlyk_cart', JSON.stringify(cart));
}

var UI_DICT = {
  ru: {
    sub: 'МУЖСКАЯ КУХНЯ',
    nav_home: 'Главная',
    nav_about: 'О нас',
    nav_catalog: 'Каталог',
    nav_stock: 'В наличии',
    nav_gallery: 'Фотогалерея',
    nav_contacts: 'Контакты',
    cart_btn: 'Корзина',
    add_btn: '+ В корзину',
    del_btn: 'Удалить',
    empty_cart: 'Корзина пока пуста',
    your_order: 'Ваш заказ',
    total: 'Итого:',
    wa_btn: 'Оформить заказ в WhatsApp',
    wa_consult: 'Консультация WhatsApp',
    wa_consult_msg: 'Здравствуйте! Нужна консультация по продукции «Кәуап | Шашлык».',
    ph_name: 'Ваше имя *',
    ph_phone: 'Мобильный телефон * (+7...)',
    ph_addr: 'Адрес доставки * (улица, дом, кв.)',
    ph_comm: 'Комментарий к заказу (необязательно)',
    hits_title: 'Хиты продаж',
    hits_sub: 'Самые популярные позиции нашей кухни',
    all_cat_btn: 'Смотреть весь каталог',
    cat_title: 'Каталог продукции',
    cat_sub: 'Выберите категорию, чтобы отфильтровать товары',
    f_all: 'Все товары',
    f_shashlik: 'Шашлык и сеты',
    f_sausage: 'Колбасы и купаты',
    f_smoked: 'Копчёности',
    f_semi: 'Полуфабрикаты (1 кг)',
    f_stew: 'Тушёнка',
    about_title: 'О нашей кухне',
    about_sub: 'Качество • Натуральность • Отличный вкус',
    team_title: 'Наша команда',
    team_sub: 'Мастера, которые отвечают за вкус и качество каждого продукта',
    gal_title: 'Фотогалерея',
    gal_sub: 'Наша продукция с пылу с жару и из коптильни',
    cont_title: 'Контакты и доставка',
    cont_sub: 'Доставка по г. Костанай и самовывоз',
    stock_title: 'Продукция в наличии',
    stock_sub: 'Актуальные остатки на витрине в Костанае (обновляется автоматически)',
    footer: '© 2026 «Кәуап | Шашлык — Мужская кухня». г. Костанай. Ежедневно с 10:00 до 22:00.'
  },
  kk: {
    sub: 'ЕРЛЕР АСХАНАСЫ',
    nav_home: 'Басты бет',
    nav_about: 'Біз туралы',
    nav_catalog: 'Каталог',
    nav_stock: 'Қолда бар',
    nav_gallery: 'Фотогалерея',
    nav_contacts: 'Байланыс',
    cart_btn: 'Себет',
    add_btn: '+ Себетке',
    del_btn: 'Жою',
    empty_cart: 'Себет әзірге бос',
    your_order: 'Сіздің тапсырысыңыз',
    total: 'Барлығы:',
    wa_btn: 'WhatsApp арқылы тапсырыс беру',
    wa_consult: 'WhatsApp кеңес алу',
    wa_consult_msg: 'Сәлеметсіз бе! «Кәуап | Шашлык» өнімдері бойынша кеңес керек еді.',
    ph_name: 'Есіміңіз *',
    ph_phone: 'Ұялы телефон * (+7...)',
    ph_addr: 'Жеткізу мекенжайы * (көше, үй, пәтер)',
    ph_comm: 'Тапсырысқа түсініктеме (міндетті емес)',
    hits_title: 'Үздік сатылымдар',
    hits_sub: 'Біздің асхананың ең танымал тағамдары',
    all_cat_btn: 'Барлық каталогты көру',
    cat_title: 'Өнімдер каталогы',
    cat_sub: 'Тауарларды сүзу үшін санатты таңдаңыз',
    f_all: 'Барлық тауарлар',
    f_shashlik: 'Кәуап және сеттер',
    f_sausage: 'Шұжықтар мен купаты',
    f_smoked: 'Ысталған өнімдер',
    f_semi: 'Жартылай фабрикаттар (1 кг)',
    f_stew: 'Бұқтырылған ет (Тушёнка)',
    about_title: 'Біздің асхана туралы',
    about_sub: 'Сапа • Табиғилық • Керемет дәм',
    team_title: 'Біздің команда',
    team_sub: 'Әр өнімнің дәмі мен сапасына жауап беретін шеберлер',
    gal_title: 'Фотогалерея',
    gal_sub: 'Шоқтан түскен ыстық кәуап пен ысталған өнімдеріміз',
    cont_title: 'Байланыс және жеткізу',
    cont_sub: 'Қостанай қаласы бойынша жеткізу және алып кету',
    stock_title: 'Қолда бар өнімдер',
    stock_sub: 'Қостанай сөресіндегі нақты қалдықтар (автоматты түрде жаңартылады)',
    footer: '© 2026 «Кәуап | Шашлык — Ерлер асханасы». Қостанай қ. Күн сайын 10:00-ден 22:00-ге дейін.'
  }
};

function translateProductText(str) {
  if (currentLang === 'ru' || !str) return str;
  var map = [
    ['Шашлык и сеты', 'Кәуап және сеттер'],
    ['Колбасы и купаты', 'Шұжықтар мен купаты'],
    ['Копчёности', 'Ысталған өнімдер'],
    ['Полуфабрикаты (1 кг)', 'Жартылай фабрикаттар (1 кг)'],
    ['Тушёнка', 'Бұқтырылған ет'],
    ['Сет «Классический» (на 4 персоны)', '«Классикалық» сеті (4 адамға)'],
    ['Сет «Куриный» (на 3-4 чел.)', '«Тауық» сеті (3-4 адамға)'],
    ['Шашлык Шея / свинина', 'Мойын кәуабы / шошқа еті'],
    ['Шашлык Ребро короткое / свинина', 'Қысқа қабырға кәуабы / шошқа еті'],
    ['Шашлык Мякоть / свинина', 'Жұмсақ ет кәуабы / шошқа еті'],
    ['Филе куриное в беконе', 'Беконға оралған тауық филесі'],
    ['Курица (голень / бедро)', 'Тауық еті (сирақ / сан)'],
    ['Купаты баварские (свинина)', 'Бавариялық купаты (шошқа еті)'],
    ['Купаты говяжьи', 'Сиыр етінен купаты'],
    ['Детский сет', 'Балалар сеті'],
    ['Наггетсы', 'Наггетстер'],
    ['Картофель Фри', 'Фри картобы'],
    ['Сырные палочки', 'Ірімшік таяқшалары'],
    ['Овощи на гриле', 'Грильдегі көкөністер'],
    ['Грибочки на гриле', 'Грильдегі саңырауқұлақтар'],
    ['Лепешка тандырная', 'Тандыр наны'],
    ['Соус красный / белый', 'Қызыл / ақ тұздық'],
    ['Лучок маринованный', 'Маринадталған пияз'],
    ['цена за 1 кг', 'бағасы 1 кг үшін'],
    ['за 1 кг', '1 кг үшін'],
    ['упаковка 1 кг', 'қаптамасы 1 кг'],
    ['порция 450 г', 'порциясы 450 г'],
    ['стеклянная банка', 'шыны банка'],
    ['банка', 'банка'],
    ['шт.', 'дана']
  ];
  var res = str;
  for (var i = 0; i < map.length; i++) {
    res = res.split(map[i][0]).join(map[i][1]);
  }
  return res;
}

function getWhatsAppUrl(message) {
  var domain = ['api', 'whatsapp', 'com'].join('.');
  var phone = '7705' + '3916555';
  return 'https://' + domain + '/send?phone=' + phone + '&text=' + encodeURIComponent(message);
}

function initFloatingWhatsApp() {
  if (document.getElementById('wa-float-btn')) return;
  var t = UI_DICT[currentLang] || UI_DICT.ru;
  var btn = document.createElement('a');
  btn.id = 'wa-float-btn';
  btn.className = 'wa-float-btn';
  btn.target = '_blank';
  btn.href = getWhatsAppUrl(t.wa_consult_msg);
  btn.innerHTML = '💬 <span id="wa-float-text">' + t.wa_consult + '</span>';
  document.body.appendChild(btn);
}

function initLangSwitcher() {
  var navContainer = document.querySelector('.nav-container');
  var cartBtn = document.querySelector('.cart-btn');
  if (!navContainer || !cartBtn || document.getElementById('lang-switch-box')) return;

  var wrapper = document.createElement('div');
  wrapper.className = 'header-actions';

  var switchBox = document.createElement('div');
  switchBox.id = 'lang-switch-box';
  switchBox.className = 'lang-switch';
  switchBox.innerHTML =
    '<button type="button" class="lang-btn ' + (currentLang === 'kk' ? 'active' : '') + '" onclick="setLang(\'kk\')">ҚАЗ</button>' +
    '<button type="button" class="lang-btn ' + (currentLang === 'ru' ? 'active' : '') + '" onclick="setLang(\'ru\')">РУС</button>';

  navContainer.insertBefore(wrapper, cartBtn);
  wrapper.appendChild(switchBox);
  wrapper.appendChild(cartBtn);
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('shashlyk_lang', lang);

  var btns = document.querySelectorAll('.lang-btn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove('active');
    if ((lang === 'kk' && btns[i].innerText === 'ҚАЗ') || (lang === 'ru' && btns[i].innerText === 'РУС')) {
      btns[i].classList.add('active');
    }
  }

  applyTranslations();
  if (document.getElementById('catalog-grid')) renderProducts(currentFilter, 'catalog-grid');
  if (document.getElementById('hits-grid')) renderProducts('hits', 'hits-grid');
  updateCartUI();
}

function applyTranslations() {
  var t = UI_DICT[currentLang] || UI_DICT.ru;

  var logoSub = document.querySelector('.logo-sub');
  if (logoSub) logoSub.innerText = t.sub;

  var navLinks = document.querySelectorAll('nav a');
  for (var i = 0; i < navLinks.length; i++) {
    var href = navLinks[i].getAttribute('href');
    if (href === 'index.html') navLinks[i].innerText = t.nav_home;
    if (href === 'about.html') navLinks[i].innerText = t.nav_about;
    if (href === 'catalog.html') navLinks[i].innerText = t.nav_catalog;
    if (href === 'stock.html') navLinks[i].innerText = t.nav_stock;
    if (href === 'gallery.html') navLinks[i].innerText = t.nav_gallery;
    if (href === 'contacts.html') navLinks[i].innerText = t.nav_contacts;
  }

  var cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) {
    var countVal = document.getElementById('cart-count') ? document.getElementById('cart-count').innerText : '0';
    cartBtn.innerHTML = '🛒 ' + t.cart_btn + ' (<span id="cart-count">' + countVal + '</span>)';
  }

  var floatBtn = document.getElementById('wa-float-btn');
  var floatText = document.getElementById('wa-float-text');
  if (floatBtn) floatBtn.href = getWhatsAppUrl(t.wa_consult_msg);
  if (floatText) floatText.innerText = t.wa_consult;

  var modalTitle = document.querySelector('#cart-modal .modal-header h3');
  if (modalTitle) modalTitle.innerText = t.your_order;

  var waBtn = document.querySelector('.whatsapp-order-btn');
  if (waBtn) waBtn.innerText = t.wa_btn;

  var nameEl = document.getElementById('cust-name');
  var phoneEl = document.getElementById('cust-phone');
  var addrEl = document.getElementById('cust-address');
  var commEl = document.getElementById('cust-comment');
  if (nameEl) nameEl.placeholder = t.ph_name;
  if (phoneEl) phoneEl.placeholder = t.ph_phone;
  if (addrEl) addrEl.placeholder = t.ph_addr;
  if (commEl) commEl.placeholder = t.ph_comm;

  var footer = document.querySelector('footer');
  if (footer) footer.innerText = t.footer;

  var path = window.location.pathname;
  var secTitles = document.querySelectorAll('.section-title');
  var secSubs = document.querySelectorAll('.section-subtitle');

  if (path.indexOf('catalog.html') !== -1) {
    if (secTitles[0]) secTitles[0].innerText = t.cat_title;
