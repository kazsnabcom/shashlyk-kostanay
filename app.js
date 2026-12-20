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
  a.href = getWaLink('Здравствуйте! Нужна консультация по продукции «Кәуап | Шашлык».');
  a.textContent = '💬 Консультация WhatsApp';
  document.body.appendChild(a);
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
    var cDiv = document.createElement('div');
    cDiv.className = 'product-cat';
    cDiv.textContent = p.catName;

    var tDiv = document.createElement('div');
    tDiv.className = 'product-title';
    tDiv.textContent = p.title;

    var dDiv = document.createElement('div');
    dDiv.className = 'product-desc';
    dDiv.textContent = p.desc;

    top.appendChild(cDiv);
    top.appendChild(tDiv);
    top.appendChild(dDiv);

    var ft = document.createElement('div');
    ft.className = 'product-footer';

    var pDiv = document.createElement('div');
    pDiv.className = 'product-price';
    pDiv.textContent = p.price + ' тг';

    var btn = document.createElement('button');
    btn.className = 'add-btn';
    btn.textContent = '+ В корзину';
    btn.setAttribute('data-id', p.id);
    btn.onclick = function() {
      addToCart(Number(this.getAttribute('data-id')));
    };

    ft.appendChild(pDiv);
    ft.appendChild(btn);
    card.appendChild(top);
    card.appendChild(ft);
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
      var ep = document.createElement('p');
      ep.style.color = '#b5a99a';
      ep.textContent = 'Корзина пока пуста';
      itemsEl.appendChild(ep);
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
        var sm = document.createElement('small');
        sm.style.color = '#b5a99a';
        sm.textContent = item.price + ' тг × ' + item.qty;
        info.appendChild(st);
        info.appendChild(document.createElement('br'));
        info.appendChild(sm);

        var db = document.createElement('button');
        db.textContent = 'Удалить';
        db.style.cssText = 'background:none;border:none;color:#d9431e;cursor:pointer;font-weight:700';
        db.setAttribute('data-id', item.id);
        db.onclick = function() {
          removeFromCart(Number(this.getAttribute('data-id')));
        };

        row.appendChild(info);
        row.appendChild(db);
        itemsEl.appendChild(row);
      }
    }
  }

  var cb = document.querySelector('.cart-btn');
  if (cb) cb.textContent = '🛒 Корзина (' + totalQty + ')';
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

  var nEl = document.getElementById('cust-name');
  var pEl = document.getElementById('cust-phone');
  var aEl = document.getElementById('cust-address');
  var cEl = document.getElementById('cust-comment');

  var cName = nEl ? nEl.value.trim() : '';
  var cPhone = pEl ? pEl.value.trim() : '';
  var cAddr = aEl ? aEl.value.trim() : '';
  var cComm = cEl ? cEl.value.trim() : '';

  if (!cName) { alert('Пожалуйста, укажите ваше имя!'); if (nEl) nEl.focus(); return; }
  if (!cPhone) { alert('Пожалуйста, укажите ваш мобильный телефон!'); if (pEl) pEl.focus(); return; }
  if (!cAddr) { alert('Пожалуйста, укажите адрес доставки!'); if (aEl) aEl.focus(); return; }

  var text = 'Здравствуйте! Новый заказ с сайта «Кәуап | Шашлык»:\n\n';
  text += '👤 Имя: ' + cName + '\n';
  text += '📞 Телефон: ' + cPhone + '\n';
  text += '📍 Адрес доставки: ' + cAddr + '\n';
  if (cComm) text += '💬 Комментарий: ' + cComm + '\n';
  text += '\n🛒 Состав заказа:\n';

  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var it = cart[i];
    text += (i + 1) + '. ' + it.title + ' — ' + it.qty + ' шт. (' + (it.price * it.qty) + ' тг)\n';
    total += it.price * it.qty;
  }
  text += '\n💰 Итого: ' + total + ' тг';

  window.location.assign(getWaLink(text));
}

initFloatingWhatsApp();
initOrderForm();
renderProducts('all', 'catalog-grid');
renderProducts('hits', 'hits-grid');
updateCartUI();
