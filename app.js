const menu = [
  { id: 'idly', name: 'Idly', description: 'Soft steamed rice cakes served with chutney.', price: 180, image: 'assets/food-image-1.png', type: 'veg', category: 'Recommended' },
  { id: 'emadashi', name: 'Emadashi', description: 'A comforting chef special with seasonal vegetables.', price: 230, image: 'assets/food-image-2.png', type: 'veg', category: 'Recommended' },
  { id: 'butter-chicken', name: 'Butter Chicken', description: 'Tender pieces of chicken simmered slowly in a rich, creamy tomato and butter gravy, finished with aromatic spices, fresh coriander, a touch of fenugreek, and served as a comforting in-room dining favourite.', price: 350, image: 'assets/food-image-3.png', type: 'nonveg', category: 'Recommended', variants: [{ id: 'half', name: 'Half', detail: 'Serves 1–2', price: 350 }, { id: 'full', name: 'Full', detail: 'Serves 2–3', price: 590 }] },
  { id: 'kebab', name: 'Shivam Finger Kabab', description: 'Char-grilled kebabs with mint yoghurt.', price: 350, image: 'assets/pizza.png', type: 'nonveg', category: 'Recommended' },
  { id: 'paneer-tikka', name: 'Paneer Tikka', description: 'Cottage-cheese cubes marinated with yoghurt and spices, then char-grilled with peppers and onions.', price: 260, image: 'assets/food-image-2.png', type: 'veg', category: 'Starters' },
  { id: 'chicken-lollipop', name: 'Chicken Lollipop', description: 'Crispy chicken wings tossed in a tangy chilli-garlic sauce and served with a cooling dip.', price: 295, image: 'assets/food-image-3.png', type: 'nonveg', category: 'Starters' },
  { id: 'pasta', name: 'Creamy Alfredo Pasta', description: 'Penne pasta folded through a smooth parmesan cream sauce with herbs and seasonal vegetables.', price: 290, image: 'assets/food-image-2.png', type: 'veg', category: 'Pasta' },
  { id: 'arrabbiata', name: 'Penne Arrabbiata', description: 'Penne pasta in a lively tomato, garlic and chilli sauce finished with fresh basil.', price: 275, image: 'assets/food-image-3.png', type: 'veg', category: 'Pasta' },
  { id: 'pizza', name: 'Garden Vegetable Pizza', description: 'Crisp vegetables, mozzarella and tomato sauce baked over a hand-stretched base.', price: 320, image: 'assets/pizza.png', type: 'veg', category: 'Main Course', variants: [{ id: 'regular', name: 'Regular', detail: '7 inch', price: 320 }, { id: 'medium', name: 'Medium', detail: '10 inch', price: 430 }, { id: 'large', name: 'Large', detail: '12 inch', price: 520 }] },
  { id: 'biryani', name: 'Hyderabadi Chicken Biryani', description: 'Aromatic basmati rice layered with spiced chicken, fried onions, mint and saffron.', price: 390, image: 'assets/food-image-1.png', type: 'nonveg', category: 'Main Course' },
  { id: 'dal-makhani', name: 'Dal Makhani', description: 'Black lentils slow-cooked overnight with tomato, butter and a gentle blend of spices.', price: 245, image: 'assets/food-image-2.png', type: 'veg', category: 'Main Course' },
  { id: 'gulab-jamun', name: 'Gulab Jamun', description: 'Warm milk-solid dumplings soaked in cardamom and rose-scented sugar syrup.', price: 140, image: 'assets/food-image-1.png', type: 'veg', category: 'Desserts' },
  { id: 'brownie', name: 'Chocolate Brownie', description: 'Rich chocolate brownie served warm with vanilla ice cream and chocolate sauce.', price: 190, image: 'assets/pizza.png', type: 'veg', category: 'Desserts' },
  { id: 'lime-soda', name: 'Fresh Lime Soda', description: 'Fresh lime, chilled soda and your choice of sweet, salted or mixed seasoning.', price: 95, image: 'assets/food-image-3.png', type: 'veg', category: 'Beverages' },
  { id: 'masala-chai', name: 'Masala Chai', description: 'Freshly brewed Indian tea with milk, ginger, cardamom and warming spices.', price: 80, image: 'assets/food-image-1.png', type: 'veg', category: 'Beverages' }
];

const state = {
  view: 'menu',
  shop: 'Restaurant',
  query: '',
  cart: {},
  selected: null,
  sheetQuantity: 1,
  variantItem: null,
  selectedVariantId: null,
  cartVariants: {},
  categoriesOpen: false,
  filterOpen: false,
  filterType: null,
  sortOrder: 'recommended',
  collapsedCategories: new Set(),
  checkoutOpen: false,
  instruction: '',
  guestName: '',
  orderNumber: null,
  hasActiveOrder: false,
  orderStatus: 'PENDING',
  placedItems: [],
  placedSubtotal: 0,
  placedTax: 0,
  placedTotal: 0,
  placedAt: null
};

const money = value => `₹${Number(value).toFixed(2)}`;
const selectedVariant = item => item.variants?.find(variant => variant.id === state.cartVariants[item.id]);
const cartItems = () => menu.filter(item => state.cart[item.id]).map(item => ({ ...item, price: selectedVariant(item)?.price ?? item.price, variant: selectedVariant(item), quantity: state.cart[item.id] }));
const cartCount = () => cartItems().reduce((sum, item) => sum + item.quantity, 0);
const subtotal = () => cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
const tax = () => subtotal() * .05;
const total = () => subtotal() + tax();

function icon(name) {
  const icons = {
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7h10M18 7h2M4 17h2M10 17h10M14 4v6M6 14v6"/></svg>',
    chevronUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 15 6-6 6 6"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
    cart: '🛒', list: '☷', back: '←', next: '›', close: '×',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16"/><path d="M9 7V4h6v3"/><path d="m6 7 1 13h10l1-13"/><path d="M10 11v5M14 11v5"/></svg>'
  };
  return icons[name] || '';
}

function setCart(id, quantity) {
  if (quantity <= 0) { delete state.cart[id]; delete state.cartVariants[id]; } else state.cart[id] = quantity;
  if (state.view === 'cart' && cartCount() === 0) {
    goMenu();
    return;
  }
  render();
}

function openVariants(id) {
  state.selected = null;
  state.variantItem = menu.find(item => item.id === id);
  state.selectedVariantId = state.cartVariants[id] || null;
  state.sheetQuantity = state.cart[id] || 1;
  renderOverlay();
  if (!history.state?.sheet) history.pushState({ sheet: true }, '');
}

function chooseVariant(id) {
  state.selectedVariantId = id;
  document.querySelectorAll('.variant-option').forEach(option => {
    const selected = option.dataset.variantId === id;
    option.classList.toggle('selected', selected);
    option.setAttribute('aria-checked', String(selected));
  });
  updateVariantAction();
}

function changeVariantQuantity(change) {
  state.sheetQuantity = Math.max(1, state.sheetQuantity + change);
  const quantity = document.querySelector('[data-variant-quantity]');
  if (quantity) quantity.textContent = state.sheetQuantity;
  updateVariantAction();
}

function updateVariantAction() {
  const item = state.variantItem || state.selected;
  const chosen = item?.variants?.find(variant => variant.id === state.selectedVariantId);
  const action = document.querySelector('[data-variant-add]');
  if (!action) return;
  action.disabled = !chosen;
  action.textContent = chosen ? `Add item · ${money(chosen.price * state.sheetQuantity)}` : 'Select an option';
}

function addSelectedVariant() {
  const item = state.variantItem || state.selected;
  if (!item || !state.selectedVariantId) return;
  state.cartVariants[item.id] = state.selectedVariantId;
  state.cart[item.id] = state.sheetQuantity;
  closeOverlay();
  render();
}

function openItem(id) {
  state.selected = menu.find(item => item.id === id);
  state.selectedVariantId = state.cartVariants[id] || null;
  state.sheetQuantity = state.cart[id] || 1;
  renderOverlay();
  history.pushState({ sheet: true }, '');
}

function closeOverlay(fromHistory = false) {
  const hadCategoriesOpen = state.categoriesOpen;
  const hadFilterOpen = state.filterOpen;
  state.selected = null;
  state.variantItem = null;
  state.selectedVariantId = null;
  state.categoriesOpen = false;
  state.filterOpen = false;
  state.checkoutOpen = false;
  document.getElementById('overlay-root').innerHTML = '';
  if (hadCategoriesOpen || hadFilterOpen) render();
  if (!fromHistory && history.state?.sheet) history.back();
}

function openCategories() {
  state.categoriesOpen = true;
  render();
  renderOverlay();
}

function openFilters() {
  state.filterOpen = true;
  renderOverlay();
  history.pushState({ sheet: true }, '');
}

function setPreference(type) {
  state.filterType = type;
  renderOverlay();
}

function setSort(order) {
  state.sortOrder = order;
  renderOverlay();
}

function resetFilters() {
  state.filterType = null;
  state.sortOrder = 'recommended';
  renderOverlay();
}

function applyFilters() {
  state.filterOpen = false;
  document.getElementById('overlay-root').innerHTML = '';
  render();
}

function toggleCategory(event, category) {
  const section = event.currentTarget.closest('.section');
  const collapsed = !section.classList.contains('is-collapsed');
  if (collapsed) state.collapsedCategories.add(category); else state.collapsedCategories.delete(category);
  section.classList.toggle('is-collapsed', collapsed);
  event.currentTarget.setAttribute('aria-expanded', String(!collapsed));
  const currentIcon = event.currentTarget.querySelector('svg');
  if (currentIcon) currentIcon.outerHTML = icon(collapsed ? 'chevronDown' : 'chevronUp');
}

window.addEventListener('popstate', () => {
  if (state.selected || state.variantItem || state.categoriesOpen || state.filterOpen || state.checkoutOpen) closeOverlay(true);
  else if (state.view !== 'menu') { state.view = 'menu'; render(); }
});

function dishCard(item) {
  const quantity = state.cart[item.id] || 0;
  return `<article class="dish" role="button" tabindex="0" aria-label="View full details for ${item.name}" onclick="if(!event.target.closest('[data-cart-control]'))openItem('${item.id}')" onkeydown="if((event.key==='Enter'||event.key===' ')&&!event.target.closest('[data-cart-control]')){event.preventDefault();openItem('${item.id}')}">
    <div class="dish-body">
      <div class="dish-heading"><span class="diet ${item.type === 'nonveg' ? 'nonveg' : ''}"><span></span></span><h3>${item.name}</h3></div>
      <div class="dish-description-wrap">
        <p class="dish-description">${item.description}</p>
        <button class="description-toggle" type="button" aria-expanded="false" onclick="toggleDescription(event, this)">More</button>
      </div>
      <div class="dish-footer"><span class="price">${money(item.price)}</span></div>
    </div>
    <div class="dish-image">
      <img src="${item.image}" alt="${item.name}">
    </div>
    <div class="dish-control" data-cart-control>${quantity ? stepper(item.id, quantity) : `<button class="add" onclick="event.stopPropagation();${item.variants?.length > 1 ? `openVariants('${item.id}')` : `setCart('${item.id}',1)`}">ADD</button>`}</div>
  </article>`;
}

function stepper(id, quantity) {
  return `<div class="stepper" aria-label="Quantity"><button aria-label="Remove one" onclick="event.stopPropagation();setCart('${id}',${quantity - 1})">−</button><b>${quantity}</b><button aria-label="Add one" onclick="event.stopPropagation();setCart('${id}',${quantity + 1})">+</button></div>`;
}

function menuView() {
  const filtered = menu.filter(item => item.name.toLowerCase().includes(state.query.toLowerCase()) && (!state.filterType || item.type === state.filterType));
  const priceSorted = state.sortOrder !== 'recommended';
  const visibleItems = priceSorted ? [...filtered].sort((a, b) => state.sortOrder === 'low' ? a.price - b.price : b.price - a.price) : filtered;
  const categories = priceSorted ? ['Filtered dishes'] : [...new Set(visibleItems.map(item => item.category))];
  const activeFilter = state.filterType || priceSorted;
  const status = state.hasActiveOrder ? orderStatusContent() : null;
  const filterButton = (className, iconOnly = false) => `<button class="${className} ${activeFilter ? 'active' : ''}" aria-label="Filter menu" onclick="openFilters()">${icon('filter')}${iconOnly ? '' : '<span>Filter</span>'}${activeFilter ? '<i></i>' : ''}</button>`;
  return `<div class="app-shell ${cartCount() ? 'with-cart' : ''} ${state.hasActiveOrder ? 'with-order' : ''}">
    <div class="animated-logo" aria-hidden="true"><span class="animated-logo-icon"><img src="assets/logo-new.png" alt=""></span><span class="animated-logo-wordmark"><img src="assets/logo-new.png" alt=""></span></div>
    <section class="hero"><div class="hero-copy"><img class="hero-logo" src="assets/logo-new.png" alt="DigiStay"><h1>Good afternoon,<br>Enjoy your stay!</h1><p>Order from our restaurant and bars, delivered fast to your room.</p></div></section>
    <div class="search-wrap"><label class="search">${icon('search')}<input aria-label="Search dishes" placeholder="Search dishes, cuisines and more" value="${state.query}" oninput="state.query=this.value;render()">${state.query ? `<button class="clear" onclick="state.query='';render()">×</button>` : ''}</label>${filterButton('search-filter', true)}</div>
    <div class="shops"><button class="shop ${state.shop === 'Restaurant' ? 'active' : ''}" onclick="state.shop='Restaurant';render()">🍴 Restaurant</button><button class="shop ${state.shop === 'PK bars' ? 'active' : ''}" onclick="state.shop='PK bars';render()">🍸 PK bars</button></div>
    ${categories.length ? `<div class="category-anchor"></div><div class="active-category-bar ${priceSorted ? '' : 'is-empty'}"><h2 data-hide-first="${!priceSorted}">${priceSorted ? 'Filtered dishes' : ''}</h2></div>` : ''}
    ${categories.length ? categories.map((category, index) => {
      const label = priceSorted ? 'Filtered dishes' : index === 0 ? 'Recommended for you' : category;
      const items = priceSorted ? visibleItems : visibleItems.filter(item => item.category === category);
      const collapsed = !priceSorted && state.collapsedCategories.has(category);
      return `<section class="section ${collapsed ? 'is-collapsed' : ''} ${priceSorted ? 'is-filtered' : ''}" id="category-${index}" data-label="${label}">${!priceSorted ? `<button class="category-separator" aria-expanded="${!collapsed}" onclick="toggleCategory(event,'${category}')"><b>${label}</b>${icon(collapsed ? 'chevronDown' : 'chevronUp')}</button>` : ''}<div class="grid">${items.map(dishCard).join('')}</div></section>`;
    }).join('') : '<section class="section"><p>No dishes found.</p></section>'}
    ${state.categoriesOpen ? '' : `<button class="items-fab ${cartCount() ? 'above-cart' : ''} ${state.hasActiveOrder ? 'above-order' : ''}" onclick="openCategories()">${icon('list')}<br>Items</button>`}
    ${state.hasActiveOrder ? `<div class="order-tracker ${cartCount() ? 'above-cart' : ''}"><button onclick="goOrder()"><span class="order-tracker-icon ${status.tone}">${status.symbol}</span><span class="order-tracker-copy"><small>Current order</small><b>${status.label}</b></span><span class="order-tracker-action">${state.orderStatus === 'DELIVERED' ? 'View order' : 'Track order'} ${icon('next')}</span></button></div>` : ''}
    ${cartCount() ? `<div class="cart-dock"><button onclick="goCart()"><span class="cart-dock-left"><span class="cart-icon">${icon('cart')}<span class="badge">${cartCount()}</span></span>View cart</span><span>${icon('next')}</span></button></div>` : ''}
  </div>`;
}

function cartRow(item) {
  return `<article class="cart-row"><img src="${item.image}" alt="${item.name}"><div class="cart-info"><div class="cart-title"><div><h2>${item.name}</h2>${item.variant ? `<p class="cart-variant">${item.variant.name} · ${item.variant.detail}</p>` : ''}<p class="cart-desc">${item.description}</p></div><button class="remove-item" aria-label="Delete ${item.name} from cart" onclick="setCart('${item.id}',0)">${icon('trash')}</button></div><div class="cart-row-footer"><span class="price">${money(item.price * item.quantity)}</span>${stepper(item.id,item.quantity)}</div></div></article>`;
}

function cartView() {
  const items = cartItems();
  return `<div class="app-shell"><header class="screen-header"><button onclick="goMenu()">${icon('back')}</button><h1>Your cart</h1></header><main class="cart-main"><section class="panel"><div class="delivery"><span class="delivery-icon">⌖</span><div><p class="eyebrow">Deliver to</p><strong>Room 301</strong></div></div>${items.length ? items.map(cartRow).join('') : '<p style="padding:32px;text-align:center;color:var(--muted)">Your cart is empty</p>'}${items.length ? `<button class="minor-action" onclick="goMenu()">＋ Add more items</button><div class="form-section"><h2>Add cooking instructions</h2><div class="textarea"><textarea maxlength="120" placeholder="E.g., less spicy, no onions, extra gravy..." oninput="state.instruction=this.value;document.getElementById('counter').textContent=this.value.length+'/120'">${state.instruction}</textarea><span class="counter" id="counter">${state.instruction.length}/120</span></div></div><div class="form-section"><div class="bill-title"><i>▤</i><h2>Bill details</h2></div><div class="bill-row"><span>Item total (${cartCount()} items)</span><span>${money(subtotal())}</span></div><div class="bill-row"><span>Taxes &amp; charges ⓘ</span><span>${money(tax())}</span></div><div class="bill-row total"><span>Grand total</span><span>${money(total())}</span></div></div>` : ''}</section></main>${items.length ? `<div class="checkout"><button class="primary" onclick="state.checkoutOpen=true;renderOverlay()">Checkout · ${money(total())} →</button></div>` : ''}</div>`;
}

function orderStatusContent() {
  return {
    PENDING: { image: 'assets/orderPending.png', label: 'Order Pending', description: 'Waiting for the hotel approval', tone: 'pending', symbol: '◷' },
    ACCEPTED: { image: 'assets/orderAccept.png', label: 'Order Accepted', description: 'The kitchen is preparing your order', tone: 'positive', symbol: '✓' },
    DELIVERED: { image: 'assets/order-delevered.png', label: 'Order Delivered', description: 'Your order has been delivered', tone: 'positive', symbol: '✓' }
  }[state.orderStatus];
}

function orderSummaryView() {
  const status = orderStatusContent();
  const placedTime = state.placedAt || new Date();
  const formattedTime = placedTime.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  return `<div class="app-shell order-summary">
    <header class="screen-header order-header"><button aria-label="Go back" onclick="goMenu()">${icon('back')}</button><h1>Azure Kitchen</h1></header>
    <main class="order-main">
      <section class="order-status-hero" style="background-image:url('${status.image}')">
        <span class="status-icon ${status.tone}">${status.symbol}</span>
        <h2>${status.label}</h2>
        <p>${state.placedItems.reduce((sum, item) => sum + item.quantity, 0)} Items · ${formattedTime}</p>
        <strong>${status.description}</strong>
        <a class="contact-kitchen" href="tel:+910000000000">☎ <span>Contact Kitchen</span></a>
      </section>
      <nav class="status-preview" aria-label="Wireframe order status preview">
        <span>Preview status</span>
        <button class="${state.orderStatus === 'PENDING' ? 'active' : ''}" onclick="setOrderStatus('PENDING')">Pending</button>
        <button class="${state.orderStatus === 'ACCEPTED' ? 'active' : ''}" onclick="setOrderStatus('ACCEPTED')">Accepted</button>
        <button class="${state.orderStatus === 'DELIVERED' ? 'active' : ''}" onclick="setOrderStatus('DELIVERED')">Delivered</button>
      </nav>
      <section class="order-detail-card">
        ${state.placedItems.map(item => `<div class="order-item"><div><div class="order-item-name"><span class="diet ${item.type === 'nonveg' ? 'nonveg' : ''}"><span></span></span><b>${item.quantity} X ${item.name}</b></div><small>${item.variant ? `${item.variant.name} · ${item.variant.detail}` : 'Regular'}</small></div><strong>${money(item.price * item.quantity)}</strong></div>`).join('')}
        <div class="order-amount-row"><span>Total</span><b>${money(state.placedSubtotal)}</b></div>
        <div class="order-amount-row"><span>Tax</span><b>${money(state.placedTax)}</b></div>
        <div class="order-amount-row payable"><span>Amount Payable</span><b>${money(state.placedTotal)}</b></div>
      </section>
      ${state.instruction ? `<section class="order-instructions"><h2>Cooking Instructions</h2><p>${state.instruction}</p></section>` : ''}
      <p class="order-note">Note: All user queries related to the orders are directly managed by the hotel.</p>
    </main>
    <footer class="order-actions"><button class="primary" onclick="finishOrderFlow()">BACK TO HOME</button>${state.orderStatus === 'PENDING' ? '<button class="secondary cancel-order" onclick="cancelSampleOrder()">Cancel Order</button>' : ''}</footer>
  </div>`;
}

function render() {
  document.getElementById('app').innerHTML = state.view === 'menu' ? menuView() : state.view === 'cart' ? cartView() : orderSummaryView();
  requestAnimationFrame(() => {
    setupStickySearch();
    setupDescriptionToggles();
  });
}

function setupDescriptionToggles() {
  document.querySelectorAll('.dish-description-wrap').forEach(wrapper => {
    const description = wrapper.querySelector('.dish-description');
    wrapper.classList.toggle('is-truncated', description.scrollHeight > description.clientHeight + 1);
  });
}

function toggleDescription(event, button) {
  event.stopPropagation();
  const wrapper = button.closest('.dish-description-wrap');
  const isExpanded = wrapper.classList.toggle('is-expanded');
  button.textContent = isExpanded ? 'Less' : 'More';
  button.setAttribute('aria-expanded', String(isExpanded));
}

function setupStickySearch() {
  const search = document.querySelector('.search-wrap');
  if (!search) return;
  const hero = document.querySelector('.hero');
  const heroLogo = document.querySelector('.hero-logo');
  const animatedLogo = document.querySelector('.animated-logo');
  const animatedIcon = document.querySelector('.animated-logo-icon');
  const animatedIconImage = document.querySelector('.animated-logo-icon img');
  const animatedWordmarkImage = document.querySelector('.animated-logo-wordmark img');
  const activeTitle = document.querySelector('.active-category-bar h2');
  const sections = [...document.querySelectorAll('.section[data-label]')];
  const update = () => {
    const transitionDistance = Math.max((hero?.offsetHeight || 220) - 20, 1);
    const rawProgress = Math.min(Math.max(window.scrollY / transitionDistance, 0), 1);
    const isStuck = rawProgress >= 1;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = reduceMotion ? (rawProgress >= 1 ? 1 : 0) : rawProgress;
    const finalIconHeight = window.matchMedia('(min-width: 640px)').matches ? 44 : 40;
    const finalIconWidth = window.matchMedia('(min-width: 640px)').matches ? 49 : 44.4;
    const iconHeight = 24 + ((finalIconHeight - 24) * progress);
    const iconWidth = 26.6 + ((finalIconWidth - 26.6) * progress);
    search.classList.toggle('is-stuck', isStuck);
    if (heroLogo) heroLogo.style.opacity = progress === 0 ? '1' : '0';
    if (animatedLogo) {
      animatedLogo.style.opacity = progress > 0 ? '1' : '0';
      animatedLogo.style.top = `${20 - (8 * progress)}px`;
    }
    if (animatedIcon) {
      animatedIcon.style.width = `${iconWidth}px`;
      animatedIcon.style.height = `${iconHeight}px`;
    }
    if (animatedIconImage) animatedIconImage.style.height = `${iconHeight}px`;
    if (animatedWordmarkImage) animatedWordmarkImage.style.transform = `translateX(${-26.6 - (85.4 * progress)}px)`;
    search.style.setProperty('--logo-space', `${(finalIconWidth + 8) * progress}px`);
    if (activeTitle) {
      let label = sections[0]?.dataset.label || 'Recommended for you';
      let activeIndex = 0;
      sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= 112) { label = section.dataset.label; activeIndex = index; } });
      const firstCategoryReachedTop = (sections[0]?.getBoundingClientRect().top ?? Infinity) <= 112;
      const visibleLabel = activeTitle.dataset.hideFirst === 'true' && activeIndex === 0 && !firstCategoryReachedTop ? '' : label;
      activeTitle.parentElement.classList.toggle('is-empty', !visibleLabel);
      if (activeTitle.textContent !== visibleLabel) {
        activeTitle.textContent = visibleLabel;
        activeTitle.animate([{ opacity: .35, transform: 'translateY(3px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 180 });
      }
    }
  };
  update();
  window.onscroll = update;
}

function goCart() { state.view = 'cart'; history.pushState({ view: 'cart' }, ''); window.scrollTo(0,0); render(); }
function goMenu() { state.view = 'menu'; window.scrollTo(0,0); render(); }
function goOrder() { state.view = 'order'; history.pushState({ view: 'order' }, ''); window.scrollTo(0,0); render(); }
function setOrderStatus(status) { state.orderStatus = status; render(); }
function finishOrderFlow() { state.cart = {}; state.view = 'menu'; window.scrollTo(0,0); render(); }
function cancelSampleOrder() { state.cart = {}; state.hasActiveOrder = false; state.view = 'menu'; window.scrollTo(0,0); render(); }

function renderOverlay() {
  const root = document.getElementById('overlay-root');
  if (state.variantItem) {
    const item = state.variantItem;
    const chosen = item.variants.find(variant => variant.id === state.selectedVariantId);
    root.innerHTML = `<div class="backdrop" onclick="if(event.target===this)closeOverlay()"><section class="sheet variant-sheet" role="dialog" aria-modal="true" aria-labelledby="variant-title"><div class="variant-head"><div><span class="diet ${item.type === 'nonveg' ? 'nonveg' : ''}"><span></span></span><div><h2 id="variant-title">${item.name}</h2><p>Choose one option</p></div></div><button class="clear" aria-label="Close options" onclick="closeOverlay()">×</button></div><div class="variant-list">${item.variants.map(variant => `<button class="variant-option ${state.selectedVariantId === variant.id ? 'selected' : ''}" data-variant-id="${variant.id}" role="radio" aria-checked="${state.selectedVariantId === variant.id}" onclick="chooseVariant('${variant.id}')"><span class="radio-dot"></span><span class="variant-copy"><b>${variant.name}</b><small>${variant.detail}</small></span><strong>${money(variant.price)}</strong></button>`).join('')}</div><div class="variant-actions"><div class="stepper"><button onclick="changeVariantQuantity(-1)">−</button><b data-variant-quantity>${state.sheetQuantity}</b><button onclick="changeVariantQuantity(1)">+</button></div><button class="primary" data-variant-add ${chosen ? '' : 'disabled'} onclick="addSelectedVariant()">${chosen ? `Add item · ${money(chosen.price * state.sheetQuantity)}` : 'Select an option'}</button></div></section></div>`;
  } else if (state.selected) {
    const item = state.selected;
    const chosen = item.variants?.find(variant => variant.id === state.selectedVariantId);
    const variants = item.variants?.length > 1 ? `<section class="detail-variants"><h3>Choose an option <span>Required</span></h3><div class="variant-list">${item.variants.map(variant => `<button class="variant-option ${state.selectedVariantId === variant.id ? 'selected' : ''}" data-variant-id="${variant.id}" role="radio" aria-checked="${state.selectedVariantId === variant.id}" onclick="chooseVariant('${variant.id}')"><span class="radio-dot"></span><span class="variant-copy"><b>${variant.name}</b><small>${variant.detail}</small></span><strong>${money(variant.price)}</strong></button>`).join('')}</div></section>` : '';
    root.innerHTML = `<div class="backdrop" onclick="if(event.target===this)closeOverlay()"><section class="sheet" role="dialog" aria-modal="true"><button class="sheet-close" aria-label="Close item details" onclick="closeOverlay()">×</button><img class="sheet-image" src="${item.image}" alt="${item.name}"><div class="sheet-head"><div><span class="diet ${item.type === 'nonveg' ? 'nonveg' : ''}"><span></span></span><h2>${item.name}</h2><strong>${money(item.price)}</strong></div></div><p>${item.description}</p>${variants}<div class="sheet-actions"><div class="stepper"><button onclick="${item.variants?.length > 1 ? 'changeVariantQuantity(-1)' : 'state.sheetQuantity=Math.max(1,state.sheetQuantity-1);renderOverlay()'}">−</button><b ${item.variants?.length > 1 ? 'data-variant-quantity' : ''}>${state.sheetQuantity}</b><button onclick="${item.variants?.length > 1 ? 'changeVariantQuantity(1)' : 'state.sheetQuantity++;renderOverlay()'}">+</button></div><button class="primary" ${item.variants?.length > 1 ? `data-variant-add ${chosen ? '' : 'disabled'} onclick="addSelectedVariant()"` : `onclick="setCart('${item.id}',state.sheetQuantity);closeOverlay()"`}>${item.variants?.length > 1 ? (chosen ? `Add item · ${money(chosen.price * state.sheetQuantity)}` : 'Select an option') : 'Add to cart'}</button></div></section></div>`;
  } else if (state.filterOpen) {
    const matches = menu.filter(item => (!state.filterType || item.type === state.filterType)).length;
    root.innerHTML = `<div class="backdrop" onclick="if(event.target===this)closeOverlay()"><section class="sheet filter-sheet" role="dialog" aria-modal="true" aria-labelledby="filter-title"><div class="filter-head"><h2 id="filter-title">Sort &amp; filter</h2><button class="clear" aria-label="Close filters" onclick="closeOverlay()">×</button></div><h3>Preference</h3><div class="filter-options"><button class="${state.filterType === null ? 'selected' : ''}" onclick="setPreference(null)">All</button><button class="veg-choice ${state.filterType === 'veg' ? 'selected' : ''}" onclick="setPreference('veg')">▣ Veg</button><button class="${state.filterType === 'nonveg' ? 'selected' : ''}" onclick="setPreference('nonveg')">▣ Non-veg</button></div><h3>Price</h3><div class="filter-options"><button class="${state.sortOrder === 'recommended' ? 'selected' : ''}" onclick="setSort('recommended')">Recommended</button><button class="${state.sortOrder === 'low' ? 'selected' : ''}" onclick="setSort('low')">Low → High</button><button class="${state.sortOrder === 'high' ? 'selected' : ''}" onclick="setSort('high')">High → Low</button></div><p class="match-count">✓ ${matches} dishes match your filters</p><div class="filter-actions"><button class="secondary" onclick="resetFilters()">Reset</button><button class="primary" onclick="applyFilters()">Apply</button></div></section></div>`;
  } else if (state.categoriesOpen) {
    const visibleMenu = menu.filter(item => item.name.toLowerCase().includes(state.query.toLowerCase()));
    const counts = visibleMenu.reduce((acc,item) => ({...acc,[item.category]:(acc[item.category]||0)+1}),{});
    root.innerHTML = `<div class="category-backdrop" onclick="if(event.target===this)closeOverlay()"><section class="category-popover ${cartCount() ? 'above-cart' : ''}" role="dialog" aria-modal="true" aria-label="All menu categories" onclick="event.stopPropagation()"><div class="category-popover-head"><h2>All items</h2><button class="clear" aria-label="Close categories" onclick="closeOverlay()">×</button></div><div class="category-popover-list">${Object.entries(counts).map(([name,count],i)=>`<button onclick="closeOverlay();document.getElementById('category-${i}')?.scrollIntoView({behavior:'smooth',block:'start'})"><span>${i===0?'Recommended for you':name}</span><span>${count}</span></button>`).join('')}</div></section></div>`;
  } else if (state.checkoutOpen) {
    root.innerHTML = `<div class="backdrop" onclick="if(event.target===this)closeOverlay()"><section class="sheet checkout-sheet" role="dialog" aria-modal="true" aria-labelledby="checkout-title"><h2 id="checkout-title">Complete your order</h2><p class="checkout-sheet-copy">Confirm your delivery details before placing the order.</p><div class="field"><label>Room</label><div class="readonly">Room 301</div></div><div class="field"><label for="guest-name">Your name</label><input id="guest-name" value="${state.guestName}" placeholder="Enter your name" oninput="state.guestName=this.value"></div><div class="modal-actions"><button class="secondary" onclick="closeOverlay()">Cancel</button><button class="primary" onclick="placeOrder()">Place order</button></div></section></div>`;
  }
  requestAnimationFrame(setupSheetGesture);
}

function setupSheetGesture() {
  const sheet = document.querySelector('.sheet');
  if (!sheet) return;
  let lastY = null;
  let offset = 0;
  let dragging = false;
  sheet.addEventListener('touchstart', event => { lastY = event.touches[0].clientY; dragging = false; }, { passive: true });
  sheet.addEventListener('touchmove', event => {
    if (lastY === null) return;
    const currentY = event.touches[0].clientY;
    const movement = currentY - lastY;
    lastY = currentY;
    if (!dragging) {
      if (movement <= 0 || sheet.scrollTop > 0) return;
      dragging = true;
    }
    event.preventDefault();
    offset = Math.max(0, offset + movement);
    sheet.style.transform = `translateY(${offset}px)`;
    sheet.style.transition = 'none';
  }, { passive: false });
  const finish = () => {
    lastY = null;
    if (offset > 80) return closeOverlay();
    sheet.style.transition = 'transform .2s ease';
    sheet.style.transform = '';
    offset = 0;
    dragging = false;
  };
  sheet.addEventListener('touchend', finish);
  sheet.addEventListener('touchcancel', finish);
}

function placeOrder() {
  const input = document.getElementById('guest-name');
  if (!state.guestName.trim()) { input.focus(); input.setAttribute('aria-invalid','true'); return; }
  state.orderNumber = Math.floor(1000 + Math.random() * 9000);
  state.placedItems = cartItems();
  state.placedSubtotal = subtotal();
  state.placedTax = tax();
  state.placedTotal = total();
  state.placedAt = new Date();
  state.hasActiveOrder = true;
  state.orderStatus = 'PENDING';
  state.checkoutOpen = false;
  state.view = 'order';
  document.getElementById('overlay-root').innerHTML = '';
  render();
}

render();
