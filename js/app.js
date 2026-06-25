const PRODUCTS = [
  {
    id: 1,
    name: 'Спиннинг Shimano Catana 2.4м',
    category: 'rods',
    categoryLabel: 'Удочки',
    emoji: '🎣',
    price: 4590,
    oldPrice: 5490,
    badge: 'Хит',
    desc: 'Лёгкий бланк из карбона, тест 10–30 г. Идеален для щуки и окуня.',
  },
  {
    id: 2,
    name: 'Фидерное удилище Feeder Pro 3.6м',
    category: 'rods',
    categoryLabel: 'Удочки',
    emoji: '🎣',
    price: 3290,
    desc: 'Три сменных вершинки, чувствительный бланк для дальнего заброса.',
  },
  {
    id: 3,
    name: 'Поплавочная удочка Classic 5м',
    category: 'rods',
    categoryLabel: 'Удочки',
    emoji: '🎣',
    price: 1890,
    desc: 'Телескопическая модель для тихой воды и мирной рыбы.',
  },
  {
    id: 4,
    name: 'Катушка Daiwa Crossfire 3000',
    category: 'reels',
    categoryLabel: 'Катушки',
    emoji: '⚙️',
    price: 5490,
    oldPrice: 6200,
    badge: 'Sale',
    desc: '5 подшипников, плавный ход, надёжный фрикцион.',
  },
  {
    id: 5,
    name: 'Безынерционная Okuma Ceymar 2000',
    category: 'reels',
    categoryLabel: 'Катушки',
    emoji: '⚙️',
    price: 3790,
    desc: 'Компактная катушка для лёгкого спиннинга и ультралайта.',
  },
  {
    id: 6,
    name: 'Мультипликатор Penn Fathom 15',
    category: 'reels',
    categoryLabel: 'Катушки',
    emoji: '⚙️',
    price: 12490,
    desc: 'Для троллинга и морской рыбалки. Мощный тормоз.',
  },
  {
    id: 7,
    name: 'Червь искусственный «Mega Worm» 10 шт',
    category: 'bait',
    categoryLabel: 'Наживка',
    emoji: '🪱',
    price: 290,
    desc: 'Силиконовые черви с запахом. Работают на окуня и судака.',
  },
  {
    id: 8,
    name: 'Бойлы плавающие 15 мм, 500 г',
    category: 'bait',
    categoryLabel: 'Наживка',
    emoji: '🪱',
    price: 450,
    badge: 'Новинка',
    desc: 'Аромат «клубника». Для карпа и амура.',
  },
  {
    id: 9,
    name: 'Набор живых наживок (магазин)',
    category: 'bait',
    categoryLabel: 'Наживка',
    emoji: '🪱',
    price: 180,
    desc: 'Опарыш, мотыль, червь — набор для зимней рыбалки.',
  },
  {
    id: 10,
    name: 'Складной стул Fisher Comfort',
    category: 'chairs',
    categoryLabel: 'Стулья',
    emoji: '🪑',
    price: 2490,
    oldPrice: 2990,
    badge: 'Хит',
    desc: 'Подлокотники, держатель для удилища, до 120 кг.',
  },
  {
    id: 11,
    name: 'Стул-кресло Premium XL',
    category: 'chairs',
    categoryLabel: 'Стулья',
    emoji: '🪑',
    price: 4190,
    desc: 'Широкое сиденье, спинка с регулировкой, сумка сзади.',
  },
  {
    id: 12,
    name: 'Табурет компактный Mini',
    category: 'chairs',
    categoryLabel: 'Стулья',
    emoji: '🪑',
    price: 990,
    desc: 'Складывается в чехол. Вес всего 1.2 кг.',
  },
  {
    id: 13,
    name: 'Рыболовный ящик 36 л',
    category: 'gear',
    categoryLabel: 'Снаряжение',
    emoji: '🎒',
    price: 1590,
    desc: 'Отделения для снастей, сиденье сверху, ручка для переноски.',
  },
  {
    id: 14,
    name: 'Подсачек телескопический 3м',
    category: 'gear',
    categoryLabel: 'Снаряжение',
    emoji: '🎒',
    price: 890,
    desc: 'Лёгкая сетка, не царапает рыбу. Складывается в 60 см.',
  },
  {
    id: 15,
    name: 'Термос 1.2 л «Рыбалка Pro»',
    category: 'gear',
    categoryLabel: 'Снаряжение',
    emoji: '🎒',
    price: 1290,
    desc: 'Держит тепло 12 часов. Нержавеющая сталь.',
  },
  {
    id: 16,
    name: 'Костюм зимний Norfin Extreme',
    category: 'clothing',
    categoryLabel: 'Одежда',
    emoji: '🧥',
    price: 18990,
    badge: 'Premium',
    desc: 'Мембрана, утеплитель до −30 °C. Куртка + полукомбинезон.',
  },
  {
    id: 17,
    name: 'Вейдерсы забродные Neo 42',
    category: 'clothing',
    categoryLabel: 'Одежда',
    emoji: '🧥',
    price: 6490,
    desc: 'Неопрен 4 мм, нескользящая подошва, карманы.',
  },
  {
    id: 18,
    name: 'Жилет рыbolовный с 12 карманами',
    category: 'clothing',
    categoryLabel: 'Одежда',
    emoji: '🧥',
    price: 2790,
    desc: 'Светоотражающие элементы, сетка на спине для вентиляции.',
  },
];

const CATEGORY_LABELS = {
  rods: 'Удочки',
  reels: 'Катушки',
  bait: 'Наживка',
  chairs: 'Стулья',
  gear: 'Снаряжение',
  clothing: 'Одежда',
};

let cart = JSON.parse(localStorage.getItem('fishing-cart') || '[]');
let activeCategory = 'all';
let searchQuery = '';
let sortBy = 'default';

const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartPanel = document.getElementById('cartPanel');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const checkoutBtn = document.getElementById('checkoutBtn');
const searchInput = document.getElementById('searchInput');
const sortSelect = document.getElementById('sortSelect');
const toast = document.getElementById('toast');
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav');
const contactForm = document.getElementById('contactForm');

function formatPrice(n) {
  return n.toLocaleString('ru-RU') + ' ₽';
}

function saveCart() {
  localStorage.setItem('fishing-cart', JSON.stringify(cart));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('toast--visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('toast--visible'), 2500);
}

function getFilteredProducts() {
  let list = [...PRODUCTS];

  if (activeCategory !== 'all') {
    list = list.filter((p) => p.category === activeCategory);
  }

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q)
    );
  }

  switch (sortBy) {
    case 'price-asc':
      list.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      list.sort((a, b) => b.price - a.price);
      break;
    case 'name':
      list.sort((a, b) => a.name.localeCompare(b.name, 'ru'));
      break;
  }

  return list;
}

function renderProducts() {
  const list = getFilteredProducts();

  if (list.length === 0) {
    productsGrid.innerHTML = `
      <div class="products__empty">
        <span>🐟</span>
        <p>Товары не найдены. Попробуйте другой запрос или категорию.</p>
      </div>`;
    return;
  }

  productsGrid.innerHTML = list
    .map(
      (p) => `
    <article class="product-card">
      <div class="product-card__image">
        ${p.badge ? `<span class="product-card__badge">${p.badge}</span>` : ''}
        ${p.emoji}
      </div>
      <div class="product-card__body">
        <span class="product-card__category">${p.categoryLabel}</span>
        <h3 class="product-card__title">${p.name}</h3>
        <p class="product-card__desc">${p.desc}</p>
        <div class="product-card__footer">
          <div class="product-card__price">
            ${formatPrice(p.price)}
            ${p.oldPrice ? `<small>${formatPrice(p.oldPrice)}</small>` : ''}
          </div>
          <button class="product-card__add" data-id="${p.id}">В корзину</button>
        </div>
      </div>
    </article>`
    )
    .join('');
}

function getCartCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function getCartTotal() {
  return cart.reduce((sum, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function updateCartUI() {
  const count = getCartCount();
  cartCount.textContent = count;
  cartTotal.textContent = formatPrice(getCartTotal());

  if (cart.length === 0) {
    cartItems.innerHTML = '<li class="cart-panel__empty">Корзина пуста 🎣</li>';
    return;
  }

  cartItems.innerHTML = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.id);
      if (!product) return '';
      return `
      <li class="cart-item">
        <span class="cart-item__emoji">${product.emoji}</span>
        <div class="cart-item__info">
          <div class="cart-item__title">${product.name}</div>
          <div class="cart-item__price">${formatPrice(product.price)}</div>
          <div class="cart-item__controls">
            <button data-action="dec" data-id="${item.id}" aria-label="Уменьшить">−</button>
            <span>${item.qty}</span>
            <button data-action="inc" data-id="${item.id}" aria-label="Увеличить">+</button>
          </div>
        </div>
        <button class="cart-item__remove" data-action="remove" data-id="${item.id}">Удалить</button>
      </li>`;
    })
    .join('');
}

function addToCart(id) {
  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  updateCartUI();
  const product = PRODUCTS.find((p) => p.id === id);
  showToast(`${product.name} добавлен в корзину`);
}

function openCart() {
  cartPanel.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  cartPanel.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('.category-card').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.category-card').forEach((b) => b.classList.remove('category-card--active'));
    btn.classList.add('category-card--active');
    activeCategory = btn.dataset.category;
    renderProducts();
  });
});

productsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.product-card__add');
  if (btn) addToCart(Number(btn.dataset.id));
});

cartItems.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const id = Number(btn.dataset.id);
  const action = btn.dataset.action;
  const item = cart.find((i) => i.id === id);
  if (!item) return;

  if (action === 'inc') item.qty += 1;
  if (action === 'dec') item.qty = Math.max(1, item.qty - 1);
  if (action === 'remove') cart = cart.filter((i) => i.id !== id);

  saveCart();
  updateCartUI();
});

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) {
    showToast('Корзина пуста — добавьте товары');
    return;
  }
  showToast('Спасибо! Заказ оформлен (демо-режим)');
  cart = [];
  saveCart();
  updateCartUI();
  closeCart();
});

searchInput.addEventListener('input', (e) => {
  searchQuery = e.target.value.trim();
  renderProducts();
});

sortSelect.addEventListener('change', (e) => {
  sortBy = e.target.value;
  renderProducts();
});

burger.addEventListener('click', () => {
  const open = nav.classList.toggle('nav--open');
  burger.classList.toggle('burger--open', open);
  burger.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('nav--open');
    burger.classList.remove('burger--open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  showToast('Сообщение отправлено! Мы свяжемся с вами.');
  contactForm.reset();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeCart();
});

renderProducts();
updateCartUI();
