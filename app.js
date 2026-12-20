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

function initOrderForm() {
  var modalContent = document.querySelector('#cart-modal .modal-content');
  var orderBtn = document.querySelector('.whatsapp-order-btn');
  if (!modalContent || !orderBtn || document.getElementById('order-form-box')) return;

  var formBox = document.createElement('div');
  formBox.id = 'order-form-box';
  formBox.className = 'order-form';
  formBox.innerHTML =
    '<input type="text" id="cust-name" class="order-input" placeholder="Ваше имя *" required>' +
    '<input type="tel" id="cust-phone" class="order-input" placeholder="Мобильный телефон * (+7...)" required>' +
    '<input type="text" id="cust-address" class="order-input" placeholder="Адрес доставки * (улица, дом, кв.)" required>' +
    '<textarea id="cust-comment" class="order-input" rows="2" placeholder="Комментарий к заказу (необязательно)"></textarea>';

  modalContent.insertBefore(formBox, orderBtn);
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
    card.innerHTML = '<div><div class="product-cat">' + p.catName + '</div>' +
      '<div class="product-title">' + p.title + '</div>' +
      '<div class="product-desc">' + p.desc + '</div></div>' +
      '<div class="product-footer"><div class="product-price">' + p.price + ' тг</div>' +
      '<button class="add-btn" onclick="addToCart(' + p.id + ')">+ В корзину</button></div>';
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
  var countEl = document.getElementById('cart-count');
  var itemsEl = document.getElementById('cart-items');
  var totalEl = document.getElementById('cart-total');
  var totalQty = 0, totalPrice = 0;
  if (itemsEl) itemsEl.innerHTML = '';
  if (cart.length === 0) {
    if (itemsEl) itemsEl.innerHTML = '<p style="color:#b5a99a">Корзина пока пуста</p>';
  } else {
    for (var i = 0; i < cart.length; i++) {
      var item = cart[i];
      totalQty += item.qty;
      totalPrice += item.price * item.qty;
      if (itemsEl) {
        itemsEl.innerHTML += '<div class="cart-item"><div><strong>' + item.title + '</strong><br><small style="color:#b5a99a">' + item.price + ' тг × ' + item.qty + '</small></div>' +
          '<button onclick="removeFromCart(' + item.id + ')" style="background:none;border:none;color:#d9431e;cursor:pointer;font-weight:700">Удалить</button></div>';
      }
    }
  }
  if (countEl) countEl.innerText = totalQty;
  if (totalEl) totalEl.innerText = totalPrice;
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
  var addrEl = document.getElementById('cust-address');
  var commEl = document.getElementById('cust-comment');

  var custName = nameEl ? nameEl.value.trim() : '';
  var custPhone = phoneEl ? phoneEl.value.trim() : '';
  var custAddr = addrEl ? addrEl.value.trim() : '';
  var custComm = commEl ? commEl.value.trim() : '';

  if (!custName) {
    alert('Пожалуйста, укажите ваше имя!');
    if (nameEl) nameEl.focus();
    return;
  }
  if (!custPhone) {
    alert('Пожалуйста, укажите ваш мобильный телефон!');
    if (phoneEl) phoneEl.focus();
    return;
  }
  if (!custAddr) {
    alert('Пожалуйста, укажите адрес доставки!');
    if (addrEl) addrEl.focus();
    return;
  }

  var text = 'Здравствуйте! Новый заказ с сайта «Кәуап | Шашлык»:\n\n';
  text += '👤 Имя: ' + custName + '\n';
  text += '📞 Телефон: ' + custPhone + '\n';
  text += '📍 Адрес доставки: ' + custAddr + '\n';
  if (custComm) {
    text += '💬 Комментарий: ' + custComm + '\n';
  }
  text += '\n🛒 Состав заказа:\n';

  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    text += (i + 1) + '. ' + item.title + ' — ' + item.qty + ' шт. (' + (item.price * item.qty) + ' тг)\n';
    total += item.price * item.qty;
  }
  text += '\n💰 Итого: ' + total + ' тг';

  var domain = ['api', 'whatsapp', 'com'].join('.');
  var shopPhone = '77053916555';
  var url = 'https://' + domain + '/send?phone=' + shopPhone + '&text=' + encodeURIComponent(text);
  window.location.assign(url);
}

initOrderForm();
renderProducts('all', 'catalog-grid');
renderProducts('hits', 'hits-grid');
updateCartUI();
