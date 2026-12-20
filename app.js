var products = new Array(
  {id:1, hit:true, cat:'shashlik', catName:'Шашлык и сеты', title:'Сет «Классический» (на 4 персоны)', desc:'Свинина ребро/мякоть, куриное филе в беконе, голень/бедро, овощи и шампиньоны гриль, лепешка, соусы, лук', price:16000},
  {id:2, hit:false, cat:'shashlik', catName:'Шашлык и сеты', title:'Сет «Куриный» (3-4 чел.)', desc:'Филе в беконе, бедрышки, голени, овощи и грибы на гриле, лепешка тандырная, соусы, лук', price:13000},
  {id:3, hit:true, cat:'shashlik', catName:'Шашлык и сеты', title:'Шашлык Шея (свинина)', desc:'Сочная свиная шея на углях, 450 г', price:3500},
  {id:4, hit:false, cat:'shashlik', catName:'Шашлык и сеты', title:'Шашлык Ребро короткое / Мякоть', desc:'Свинина на мангале, 450 г', price:3000},
  {id:5, hit:false, cat:'shashlik', catName:'Шашлык и сеты', title:'Люля-кебаб (говядина)', desc:'Сочный люля-кебаб на углях, 250 г', price:2500},
  {id:6, hit:true, cat:'sausage', catName:'Колбасы и купаты', title:'Колбаса рубленая Конина', desc:'Натуральная крафтовая колбаса, цена за 1 кг', price:10000},
  {id:7, hit:false, cat:'sausage', catName:'Колбасы и купаты', title:'Колбаса рубленая Говядина', desc:'Крупнорубленая говядина со специями, за 1 кг', price:9000},
  {id:8, hit:false, cat:'sausage', catName:'Колбасы и купаты', title:'Колбаса Балыковая (Конина / Говядина)', desc:'Деликатесная балыковая колбаса, за 1 кг', price:8000},
  {id:9, hit:false, cat:'sausage', catName:'Колбасы и купаты', title:'Колбаса Краковская ГОСТ', desc:'Полукопчёная по классическому рецепту, за 1 кг', price:6000},
  {id:10, hit:false, cat:'sausage', catName:'Колбасы и купаты', title:'Колбаса Дуэт (косуля / свинина)', desc:'Эксклюзивный вкус дичи и свинины, за 1 кг', price:6000},
  {id:11, hit:false, cat:'sausage', catName:'Колбасы и купаты', title:'Колбаса варёная Докторская ГОСТ', desc:'Нежная натуральная варёная колбаса, за 1 кг', price:4000},
  {id:12, hit:false, cat:'sausage', catName:'Колбасы и купаты', title:'Купаты (Говядина / Свинина / Косуля)', desc:'Для жарки на мангале или сковороде, за 1 кг', price:6500},
  {id:13, hit:true, cat:'smoked', catName:'Копчёности', title:'Слоёный мясной рулет / Охотничьи колбаски', desc:'Натуральное копчение на щепе, за 1 кг', price:9000},
  {id:14, hit:false, cat:'smoked', catName:'Копчёности', title:'Шейка свиная копчёная', desc:'Ароматный деликатес, за 1 кг', price:7000},
  {id:15, hit:false, cat:'smoked', catName:'Копчёности', title:'Орех мясной (свинина)', desc:'Нежное копчёное мясо, за 1 кг', price:6000},
  {id:16, hit:false, cat:'smoked', catName:'Копчёности', title:'Прослойка свиная копчёная', desc:'С прослойками мяса и сала, за 1 кг', price:5000},
  {id:17, hit:true, cat:'semi', catName:'Полуфабрикаты (1 кг)', title:'Манты рубленые (говядина)', desc:'Домашние, ручной лепки, упаковка 1 кг', price:6000},
  {id:18, hit:false, cat:'semi', catName:'Полуфабрикаты (1 кг)', title:'Пельмени (Говядина / Смешанные / Кроха)', desc:'Ручная лепка, натуральный фарш, упаковка 1 кг', price:6000},
  {id:19, hit:false, cat:'semi', catName:'Полуфабрикаты (1 кг)', title:'Голубцы / Перец фаршированный', desc:'С говядиной, упаковка 1 кг', price:6000},
  {id:20, hit:false, cat:'semi', catName:'Полуфабрикаты (1 кг)', title:'Котлеты домашние из говядины', desc:'Сочные мясные котлеты, упаковка 1 кг', price:6000},
  {id:21, hit:true, cat:'stew', catName:'Тушёнка', title:'Тушёнка из Конины', desc:'Домашняя, крупнокусковая, стеклянная банка', price:3000},
  {id:22, hit:false, cat:'stew', catName:'Тушёнка', title:'Тушёнка из Говядины', desc:'100% натуральное мясо и специи, банка', price:2800},
  {id:23, hit:false, cat:'stew', catName:'Тушёнка', title:'Тушёнка из Свинины', desc:'Сытная домашняя тушёнка, банка', price:2200},
  {id:24, hit:false, cat:'stew', catName:'Тушёнка', title:'Фрикадельки в томатном соусе', desc:'Готовое блюдо в банке', price:1500}
);

var cart = JSON.parse(localStorage.getItem('shashlyk_cart') || '[]');

function saveCart() {
  localStorage.setItem('shashlyk_cart', JSON.stringify(cart));
}

function renderProducts(filter, containerId) {
  filter = filter || 'all';
  var grid = document.getElementById(containerId || 'catalog-grid');
  if (!grid) return;
  grid.innerHTML = '';
  for (var i = 0; i < products.length; i++) {
    var p = products[i];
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
  for (var i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      var found = false;
      for (var j = 0; j < cart.length; j++) {
        if (cart[j].id === id) { cart[j].qty++; found = true; break; }
      }
      if (!found) { cart.push({id: products[i].id, title: products[i].title, price: products[i].price, qty: 1}); }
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
  if (modal) modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

function sendWhatsAppOrder() {
  if (cart.length === 0) { alert('Добавьте товары в корзину!'); return; }
  var text = 'Здравствуйте! Хочу сделать заказ с сайта «Кәуап | Шашлык»:\n\n';
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var item = cart[i];
    text += (i + 1) + '. ' + item.title + ' — ' + item.qty + ' шт. (' + (item.price * item.qty) + ' тг)\n';
    total += item.price * item.qty;
  }
  text += '\nИтого: ' + total + ' тг';
  window.open('https://wa.me' + encodeURIComponent(text), '_blank');
}

document.addEventListener('DOMContentLoaded', function() {
  if (document.getElementById('catalog-grid')) renderProducts('all', 'catalog-grid');
  if (document.getElementById('hits-grid')) renderProducts('hits', 'hits-grid');
  updateCartUI();
});
