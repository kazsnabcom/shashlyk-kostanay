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

function getWaLink(msg) {
  var host = ['api', 'whatsapp', 'com'].join('.');
  var num = '7705' + '3916555';
  return 'https://' + host + '/send?phone=' + num + '&text=' + encodeURIComponent(msg);
}

function initFloatingWhatsApp() {
  if (document.getElementById('wa-float-btn')) return;
  var a = document.createElement('a');
  a.id = 'wa-float-btn';
  a.className = 'wa-float-btn';
  a.target = '_blank';
  var msg = currentLang === 'kk' ? 'Сәлеметсіз бе! Кеңес керек еді.' : 'Здравствуйте! Нужна консультация по продукции «Кәуап | Шашлык».';
  a.href = getWaLink(msg);
  a.textContent = currentLang === 'kk' ? '💬 WhatsApp кеңес алу' : '💬 Консультация WhatsApp';
  document.body.appendChild(a);
}

function initLangSwitcher() {
  var nav = document.querySelector('.nav-container');
  var cartBtn = document.querySelector('.cart-btn');
  if (!nav || !cartBtn || document.getElementById('lang-switch-box')) return;

  var box = document.createElement('div');
  box.id = 'lang-switch-box';
  box.className = 'lang-switch';

  var btnKk = document.createElement('button');
  btnKk.type = 'button';
  btnKk.className = 'lang-btn' + (currentLang === 'kk' ? ' active' : '');
  btnKk.textContent = 'ҚАЗ';
  btnKk.onclick = function() { setLang('kk'); };

  var btnRu = document.createElement('button');
  btnRu.type = 'button';
  btnRu.className = 'lang-btn' + (currentLang === 'ru' ? ' active' : '');
  btnRu.textContent = 'РУС';
  btnRu.onclick = function() { setLang('ru'); };

  box.appendChild(btnKk);
  box.appendChild(btnRu);

  var wrap = document.createElement('div');
  wrap.className = 'header-actions';
  nav.insertBefore(wrap, cartBtn);
  wrap.appendChild(box);
  wrap.appendChild(cartBtn);
}

function setLang(lang) {
  currentLang = lang;
  localStorage.setItem('shashlyk_lang', lang);
  var btns = document.querySelectorAll('.lang-btn');
  for (var i = 0; i < btns.length; i++) {
    btns[i].classList.remove('active');
    if ((lang === 'kk' && btns[i].textContent === 'ҚАЗ') || (lang === 'ru' && btns[i].textContent === 'РУС')) {
      btns[i].classList.add('active');
    }
  }
  applyLang();
  renderProducts(currentFilter, 'catalog-grid');
  renderProducts('hits', 'hits-grid');
  updateCartUI();
}

function applyLang() {
  var kk = currentLang === 'kk';
  var sub = document.querySelector('.logo-sub');
  if (sub) sub.textContent = kk ? 'ЕРЛЕР АСХАНАСЫ' : 'МУЖСКАЯ КУХНЯ';

  var links = document.querySelectorAll('nav a');
  for (var i = 0; i < links.length; i++) {
    var h = links[i].getAttribute('href');
    if (h === 'index.html') links[i].textContent = kk ? 'Басты бет' : 'Главная';
    if (h === 'about.html') links[i].textContent = kk ? 'Біз туралы' : 'О нас';
    if (h === 'catalog.html') links[i].textContent = 'Каталог';
    if (h === 'stock.html') links[i].textContent = kk ? 'Қолда бар' : 'В наличии';
    if (h === 'gallery.html') links[i].textContent = 'Фотогалерея';
    if (h === 'contacts.html') links[i].textContent = kk ? 'Байланыс' : 'Контакты';
  }

  var fl = document.getElementById('wa-float-btn');
  if (fl) {
    var msg = kk ? 'Сәлеметсіз бе! Кеңес керек еді.' : 'Здравствуйте! Нужна консультация по продукции «Кәуап | Шашлык».';
    fl.href = getWaLink(msg);
    fl.textContent = kk ? '💬 WhatsApp кеңес алу' : '💬 Консультация WhatsApp';
  }

  var waBtn = document.querySelector('.whatsapp-order-btn');
  if (waBtn) waBtn.textContent = kk ? 'WhatsApp арқылы тапсырыс беру' : 'Оформить заказ в WhatsApp';
}

function initOrderForm() {
  var content = document.querySelector('#cart-modal .modal-content');
  var btn = document.querySelector('.whatsapp-order-btn');
  if (!content || !btn || document.getElementById('order-form-box')) return;

  var box = document.createElement('div');
  box.id = 'order-form-box';
  box.className = 'order-form';

  var i1 = document.createElement('input');
  i1.type = 'text'; i1.id = 'cust-name'; i1.className = 'order-input';
  i1.placeholder = 'Ваше имя *';

  var i2 = document.createElement('input');
  i2.type = 'tel'; i2.id = 'cust-phone'; i2.className = 'order-input';
  i2.placeholder = 'Мобильный телефон * (+7...)';

  var i3 = document.createElement('input');
  i3.type = 'text'; i3.id = 'cust-address'; i3.className = 'order-input';
  i3.placeholder = 'Адрес доставки * (улица, дом, кв.)';

  var i4 = document.createElement('textarea');
  i4.id = 'cust-comment'; i4.className = 'order-input'; i4.rows = 2;
  i4.placeholder = 'Комментарий к заказу (необязательно)';

  box.appendChild(i1);
  box.appendChild(i2);
  box.appendChild(i3);
  box.appendChild(i4);
  content.insertBefore(box, btn);
}

function renderProducts(filter, containerId) {
  filter = filter || 'all';
  if (containerId !== 'hits-grid') currentFilter = filter;
  var grid = document.getElementById(containerId || 'catalog-grid');
  var list = window.PRODUCTS;
  if (!grid || !list) return;
  grid.innerHTML = '';

  for (var i = 0; i < list.length; i++) {
    var p = list[i];
    if (filter === 'hits' && !p.hit) continue;
    if (filter !== 'all' && filter !== 'hits' && p.cat !== filter) continue;

    var card = document.createElement('div');
    card.className = 'product-card';

    var top = document.createElement('div');
    var catDiv = document.createElement('div');
    catDiv.className = 'product-cat';
    catDiv.textContent = p.catName;

    var titleDiv = document.createElement('div');
    titleDiv.className = 'product-title';
    titleDiv.textContent = p.title;

    var descDiv = document.createElement('div');
    descDiv.className = 'product-desc';
    descDiv.textContent = p.desc;

    top.appendChild(catDiv);
    top.appendChild(titleDiv);
    top.appendChild(descDiv);

    var footer = document.createElement('div');
    footer.className = 'product-footer';

    var priceDiv = document.createElement('div');
    priceDiv.className = 'product-price';
    priceDiv.textContent = p.price + ' тг';

    var addBtn = document.createElement('button');
    addBtn.className = 'add-btn';
    addBtn.textContent = currentLang === 'kk' ? '+ Себетке' : '+ В корзину';
    addBtn.setAttribute('data-id', p.id);
    addBtn.onclick = function() {
      addToCart(Number(this.getAttribute('data-id')));
    };

    footer.appendChild(priceDiv);
    footer.appendChild(addBtn);
    card.appendChild(top);
    card.appendChild(footer);
    grid.appendChild(card);
  }
}

function filterProducts(cat, btn) {
  var btns = document.querySelectorAll('.filter-btn');
  for (var i = 0; i < btns.length; i++) { btns[i].classList.remove('active'); }
  btn.classList.add('active');
  renderProducts(cat, 'catalog-grid');
}

function addToCart(id) {
  var list = window.PRODUCTS;
  if (!list) return;
  for (var i = 0; i < list.length; i++) {
    if (list[i].id === id) {
      var found = false;
      for (var j = 0; j < cart.length; j++) {
        if (cart[j].id === id) { cart[j].qty++; found = true; break; }
      }
      if (!found) { cart.push({id: list[i].id, title: list[i].title, price: list[i].price, qty: 1}); }
      break;
    }
  }
  saveCart();
  updateCartUI();
}

function removeFromCart(id) {
  var next = new Array();
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== id) next.push(cart[i]);
  }
  cart = next;
  saveCart();
  updateCartUI();
}

function updateCartUI() {
  var itemsEl = document.getElementById('cart-items');
  var totalEl = document.getElementById('cart-total');
  var totalQty = 0, totalPrice = 0;

  if (itemsEl) itemsEl.innerHTML = '';
  if (cart.length === 0) {
    if (itemsEl) {
      var emptyP = document.createElement('p');
      emptyP.style.color = '#b5a99a';
      emptyP.textContent = currentLang === 'kk' ? 'Себет әзірге бос' : 'Корзина пока пуста';
      itemsEl.appendChild(emptyP);
    }
  } else {
    for (var i = 0; i < cart.length; i++) {
      var item = cart[i];
      totalQty += item.qty;
      totalPrice += item.price * item.qty;
      if (itemsEl) {
        var row = document.createElement('div');
        row.className = 'cart-item';

        var info = document.createElement('div');
        var st = document.createElement('strong');
        st.textContent = item.title;
        var br = document.createElement('br');
        var sm = document.createElement('small');
        sm.style.color = '#b5a99a';
        sm.textContent = item.price + ' тг × ' + item.qty;
        info.appendChild(st);
        info.appendChild(br);
        info.appendChild(sm);

        var delBtn = document.createElement('button');
        delBtn.textContent = currentLang === 'kk' ? 'Жою' : 'Удалить';
        delBtn.style.cssText = 'background:none;border:none;color:#d9431e;cursor:pointer;font-weight:700';
        delBtn.setAttribute('data-id', item.id);
        delBtn.onclick = function() {
          removeFromCart(Number(this.getAttribute('data-id')));
        };

        row.appendChild(info);
        row.appendChild(delBtn);
        itemsEl.appendChild(row);
      }
    }
  }

  var cartBtn = document.querySelector('.cart-btn');
  if (cartBtn) {
    var label = currentLang === 'kk' ? 'Себет' : 'Корзина';
    cartBtn.textContent = '🛒 ' + label + ' (' + totalQty + ')';
  }
  if (totalEl) totalEl.textContent = totalPrice;
}

function toggleCart() {
  var modal = document.getElementById('cart-modal');
  if (modal) {
    initOrderForm();
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
  }
}

function sendWhatsAppOrder() {
  if (cart.length === 0) {
    alert('Добавьте товары в корзину!');
    return;
  }

  var nameEl = document.getElementById('cust-name');
  var phoneEl = document.getElementById('cust-phone');
