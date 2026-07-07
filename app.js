/* ==========================================================================
   Sprout & Co. - Application Controller & State Management
   ========================================================================== */

// --- Plant Database ---
const PLANTS = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    scientificName: 'Monstera deliciosa',
    price: 45.00,
    imgUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=800&auto=format&fit=crop',
    light: 'bright-indirect',
    difficulty: 'easy',
    safety: 'toxic',
    size: 'medium',
    waterInterval: 7, // days
    waterSeconds: 60, // timer for garden demo (seconds)
    humidity: 'High',
    temp: '65°F - 85°F',
    description: 'Known for its iconic leaf fenestrations, the Monstera Deliciosa is a statement plant that brings a lush tropical feel to any room. It loves climbing up a moss pole and is surprisingly easy to care for.',
    rare: false
  },
  {
    id: 2,
    name: 'Snake Plant Laurentii',
    scientificName: 'Sansevieria trifasciata',
    price: 28.00,
    imgUrl: 'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?q=80&w=800&auto=format&fit=crop',
    light: 'low',
    difficulty: 'easy',
    safety: 'toxic',
    size: 'medium',
    waterInterval: 14,
    waterSeconds: 120,
    humidity: 'Low',
    temp: '60°F - 90°F',
    description: 'Virtually indestructible, the Snake Plant Laurentii features upright, sword-like leaves with beautiful golden-yellow margins. It is excellent for air purification and tolerates neglect like a champ.',
    rare: false
  },
  {
    id: 3,
    name: 'Calathea Rattlesnake',
    scientificName: 'Goeppertia insignis',
    price: 38.00,
    imgUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=800&auto=format&fit=crop',
    light: 'medium',
    difficulty: 'hard',
    safety: 'pet-friendly',
    size: 'medium',
    waterInterval: 4,
    waterSeconds: 30,
    humidity: 'High',
    temp: '65°F - 80°F',
    description: 'Named for its striking spotted leaf pattern and deep purple undersides, the Rattlesnake Plant is a moving wonder. Its leaves fold up at night and open during the day. It requires high humidity and distilled water to thrive.',
    rare: true
  },
  {
    id: 4,
    name: 'Golden Pothos',
    scientificName: 'Epipremnum aureum',
    price: 22.00,
    imgUrl: 'https://images.unsplash.com/photo-1597055181300-e3633a207518?q=80&w=800&auto=format&fit=crop',
    light: 'low',
    difficulty: 'easy',
    safety: 'toxic',
    size: 'small',
    waterInterval: 7,
    waterSeconds: 45,
    humidity: 'Medium',
    temp: '60°F - 85°F',
    description: 'Perfect for hanging baskets or shelves, the Golden Pothos features trailing vines with heart-shaped leaves variegated in yellow and green. It grows incredibly fast and tolerates a wide range of lighting conditions.',
    rare: false
  },
  {
    id: 5,
    name: 'Fiddle Leaf Fig',
    scientificName: 'Ficus lyrata',
    price: 85.00,
    imgUrl: 'https://images.unsplash.com/photo-1584438784894-089d6a128f3e?q=80&w=800&auto=format&fit=crop',
    light: 'bright-indirect',
    difficulty: 'hard',
    safety: 'toxic',
    size: 'large',
    waterInterval: 9,
    waterSeconds: 90,
    humidity: 'Medium',
    temp: '65°F - 75°F',
    description: 'The designer plant of the decade, the Fiddle Leaf Fig boasts giant, violin-shaped leaves and grows tall like a tree. It is highly sensitive to changes in lighting and watering, making it best for dedicated plant collectors.',
    rare: false
  },
  {
    id: 6,
    name: 'Parlor Palm',
    scientificName: 'Chamaedorea elegans',
    price: 35.00,
    imgUrl: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?q=80&w=800&auto=format&fit=crop',
    light: 'medium',
    difficulty: 'easy',
    safety: 'pet-friendly',
    size: 'medium',
    waterInterval: 6,
    waterSeconds: 75,
    humidity: 'Medium',
    temp: '65°F - 80°F',
    description: 'Featuring delicate, feathery fronds, the Parlor Palm is a classic indoor palm that has been popular since Victorian times. It grows slowly, tolerates low-light spaces well, and is completely non-toxic to cats and dogs.',
    rare: false
  }
];

// --- Application State ---
const state = {
  cart: [],
  favorites: new Set(),
  filters: {
    search: '',
    light: [],
    difficulty: [],
    safety: [],
    size: []
  },
  sortBy: 'featured',
  garden: [
    {
      id: 1,
      name: 'Monstera Deliciosa',
      scientificName: 'Monstera deliciosa',
      imgUrl: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?q=80&w=800&auto=format&fit=crop',
      waterSeconds: 60,
      timeRemaining: 45 // Seeded countdown values
    },
    {
      id: 3,
      name: 'Calathea Rattlesnake',
      scientificName: 'Goeppertia insignis',
      imgUrl: 'https://images.unsplash.com/photo-1545241047-6083a3684587?q=80&w=800&auto=format&fit=crop',
      waterSeconds: 30,
      timeRemaining: 12
    }
  ],
  selectedModalPlant: null,
  selectedModalPot: 'Terracotta'
};

// --- DOM Cache ---
const DOM = {
  header: document.querySelector('.site-header'),
  productGrid: document.getElementById('products-grid'),
  searchBar: document.getElementById('search-bar'),
  sortSelect: document.getElementById('sort-select'),
  resetFiltersBtn: document.getElementById('reset-filters'),
  cartToggleBtn: document.getElementById('cart-toggle'),
  cartDrawer: document.getElementById('cart-drawer'),
  cartBackdrop: document.getElementById('cart-backdrop'),
  cartCloseBtn: document.getElementById('cart-close'),
  cartItemsList: document.getElementById('cart-items-list'),
  cartTotal: document.getElementById('cart-total'),
  cartCountBadge: document.getElementById('cart-count-badge'),
  checkoutBtn: document.getElementById('checkout-btn'),
  modalOverlay: document.getElementById('modal-overlay'),
  modalCloseBtn: document.getElementById('modal-close'),
  gardenGrid: document.getElementById('garden-grid')
};

// ==========================================================================
// Initialization & Mounting
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  renderCart();
  renderGarden();
  setupEventListeners();
  startGardenTimers();
});

// ==========================================================================
// Event Listeners Setup
// ==========================================================================
function setupEventListeners() {
  // Header scrolled class
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      DOM.header.classList.add('scrolled');
    } else {
      DOM.header.classList.remove('scrolled');
    }
  });

  // Search input
  DOM.searchBar.addEventListener('input', (e) => {
    state.filters.search = e.target.value.toLowerCase().trim();
    renderProducts();
  });

  // Sorting
  DOM.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProducts();
  });

  // Filter Group Change Listeners
  document.querySelectorAll('.filters-sidebar input').forEach(input => {
    input.addEventListener('change', (e) => {
      const type = e.target.name; // e.g. 'light', 'difficulty'
      const val = e.target.value;

      if (e.target.checked) {
        state.filters[type].push(val);
      } else {
        state.filters[type] = state.filters[type].filter(item => item !== val);
      }
      renderProducts();
    });
  });

  // Reset Filters
  DOM.resetFiltersBtn.addEventListener('click', () => {
    state.filters = { search: '', light: [], difficulty: [], safety: [], size: [] };
    DOM.searchBar.value = '';
    document.querySelectorAll('.filters-sidebar input').forEach(input => input.checked = false);
    renderProducts();
  });

  // Cart Slide Actions
  DOM.cartToggleBtn.addEventListener('click', toggleCart);
  DOM.cartCloseBtn.addEventListener('click', toggleCart);
  DOM.cartBackdrop.addEventListener('click', toggleCart);

  // Modal Actions
  DOM.modalCloseBtn.addEventListener('click', closeModal);
  DOM.modalOverlay.addEventListener('click', (e) => {
    if (e.target === DOM.modalOverlay) closeModal();
  });

  // Checkout Sim
  DOM.checkoutBtn.addEventListener('click', () => {
    if (state.cart.length === 0) return;
    alert('🎉 Order Received! We are preparing your plants with extra thermal packaging.');
    state.cart = [];
    renderCart();
    toggleCart();
  });
}

// ==========================================================================
// Rendering Functions
// ==========================================================================

// --- Render Product Catalogue ---
function renderProducts() {
  let filtered = [...PLANTS];

  // 1. Apply Search
  if (state.filters.search) {
    filtered = filtered.filter(p => 
      p.name.toLowerCase().includes(state.filters.search) || 
      p.scientificName.toLowerCase().includes(state.filters.search)
    );
  }

  // 2. Apply Filters
  if (state.filters.light.length > 0) {
    filtered = filtered.filter(p => state.filters.light.includes(p.light));
  }
  if (state.filters.difficulty.length > 0) {
    filtered = filtered.filter(p => state.filters.difficulty.includes(p.difficulty));
  }
  if (state.filters.safety.length > 0) {
    filtered = filtered.filter(p => state.filters.safety.includes(p.safety));
  }
  if (state.filters.size.length > 0) {
    filtered = filtered.filter(p => state.filters.size.includes(p.size));
  }

  // 3. Apply Sorting
  if (state.sortBy === 'price-low') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sortBy === 'price-high') {
    filtered.sort((a, b) => b.price - a.price);
  }

  // Clear Grid
  DOM.productGrid.innerHTML = '';

  if (filtered.length === 0) {
    DOM.productGrid.innerHTML = `
      <div class="no-results">
        <div class="no-results-icon"><ion-icon name="leaf-outline"></ion-icon></div>
        <h3>No plants match your criteria</h3>
        <p>Try clearing some filters or searching for something else.</p>
      </div>
    `;
    return;
  }

  // Generate Cards
  filtered.forEach(plant => {
    const isFav = state.favorites.has(plant.id);
    const card = document.createElement('div');
    card.className = 'plant-card';
    card.innerHTML = `
      <div class="card-img-wrapper" onclick="openProductModal(${plant.id})">
        <img src="${plant.imgUrl}" alt="${plant.name}">
        <div class="card-tags">
          ${plant.rare ? '<span class="tag tag-rare">Rare Find</span>' : ''}
          ${plant.safety === 'pet-friendly' ? '<span class="tag tag-pet">Pet Safe</span>' : '<span class="tag tag-toxic">Toxic</span>'}
        </div>
      </div>
      <button class="card-favorite-btn ${isFav ? 'active' : ''}" data-id="${plant.id}">
        <ion-icon name="${isFav ? 'heart' : 'heart-outline'}"></ion-icon>
      </button>
      <div class="card-content">
        <div class="card-meta">
          <span><ion-icon name="sunny-outline"></ion-icon> ${getLightLabel(plant.light)}</span>
          <span><ion-icon name="water-outline"></ion-icon> Every ${plant.waterInterval}d</span>
        </div>
        <h3 class="card-title" onclick="openProductModal(${plant.id})" style="cursor:pointer;">${plant.name}</h3>
        <p class="card-scientific">${plant.scientificName}</p>
        <div class="card-footer">
          <span class="card-price">$${plant.price.toFixed(2)}</span>
          <button class="add-cart-btn" data-id="${plant.id}">
            <ion-icon name="add-outline"></ion-icon>
          </button>
        </div>
      </div>
    `;

    // Favorites Event
    card.querySelector('.card-favorite-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      toggleFavorite(plant.id);
    });

    // Quick Add-to-cart Event
    card.querySelector('.add-cart-btn').addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(plant.id, 'Terracotta', 1);
    });

    DOM.productGrid.appendChild(card);
  });
}

// --- Render Sliding Drawer Cart ---
function renderCart() {
  DOM.cartItemsList.innerHTML = '';
  
  if (state.cart.length === 0) {
    DOM.cartItemsList.innerHTML = `
      <div class="empty-cart-message">
        <div class="empty-cart-icon"><ion-icon name="cart-outline"></ion-icon></div>
        <p>Your shopping basket is empty</p>
      </div>
    `;
    DOM.cartTotal.textContent = '$0.00';
    DOM.cartCountBadge.textContent = '0';
    return;
  }

  let total = 0;
  let itemCount = 0;

  state.cart.forEach((item, index) => {
    const plant = PLANTS.find(p => p.id === item.plantId);
    if (!plant) return;

    total += plant.price * item.quantity;
    itemCount += item.quantity;

    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-img">
        <img src="${plant.imgUrl}" alt="${plant.name}">
      </div>
      <div class="cart-item-details">
        <h4 class="cart-item-name">${plant.name}</h4>
        <p class="cart-item-pot">${item.selectedPot} Pot</p>
        <p class="cart-item-price">$${plant.price.toFixed(2)}</p>
      </div>
      <div class="cart-qty-control">
        <button class="qty-btn" onclick="updateCartQty(${index}, -1)">-</button>
        <span class="cart-qty-val">${item.quantity}</span>
        <button class="qty-btn" onclick="updateCartQty(${index}, 1)">+</button>
      </div>
      <button class="cart-item-remove" onclick="removeCartItem(${index})">
        <ion-icon name="trash-outline"></ion-icon>
      </button>
    `;
    DOM.cartItemsList.appendChild(itemEl);
  });

  DOM.cartTotal.textContent = `$${total.toFixed(2)}`;
  DOM.cartCountBadge.textContent = itemCount;
}

// --- Render Garden (My Collection Dashboard) ---
function renderGarden() {
  DOM.gardenGrid.innerHTML = '';

  if (state.garden.length === 0) {
    DOM.gardenGrid.innerHTML = `
      <div class="empty-garden">
        <div class="empty-garden-icon"><ion-icon name="telescope-outline"></ion-icon></div>
        <h3>No plants in your virtual garden yet</h3>
        <p>Buy a plant to adopt it into your garden care dashboard!</p>
      </div>
    `;
    return;
  }

  state.garden.forEach(plant => {
    const isThirsty = plant.timeRemaining <= 0;
    const percentage = isThirsty ? 0 : (plant.timeRemaining / plant.waterSeconds) * 100;
    
    const card = document.createElement('div');
    card.className = `garden-card ${isThirsty ? 'thirsty' : ''}`;
    card.innerHTML = `
      <div class="garden-plant-img">
        <img src="${plant.imgUrl}" alt="${plant.name}">
      </div>
      <div class="garden-info">
        <h4 class="garden-name">${plant.name}</h4>
        <p class="garden-schedule">
          <ion-icon name="alarm-outline"></ion-icon>
          ${isThirsty ? 'Thirsty!' : `Water in ${plant.timeRemaining}s`}
        </p>
        <div class="timer-container">
          <div class="progress-bar-bg">
            <div class="progress-bar-fill" style="width: ${percentage}%"></div>
          </div>
        </div>
      </div>
      <button class="water-btn" onclick="waterPlant(${plant.id})" title="Water plant">
        <ion-icon name="water"></ion-icon>
      </button>
    `;
    DOM.gardenGrid.appendChild(card);
  });
}

// ==========================================================================
// Interaction Handlers (Cart, Favorites, Modals, Timers)
// ==========================================================================

function toggleCart() {
  DOM.cartDrawer.classList.toggle('active');
  DOM.cartBackdrop.classList.toggle('active');
}

function addToCart(plantId, potType, quantity) {
  // Check if plant exists in cart
  const existing = state.cart.find(item => item.plantId === plantId && item.selectedPot === potType);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ plantId, selectedPot: potType, quantity });
  }

  // Adopt to garden list (if not already there)
  const isAlreadyInGarden = state.garden.some(p => p.id === plantId);
  if (!isAlreadyInGarden) {
    const template = PLANTS.find(p => p.id === plantId);
    state.garden.push({
      id: template.id,
      name: template.name,
      scientificName: template.scientificName,
      imgUrl: template.imgUrl,
      waterSeconds: template.waterSeconds,
      timeRemaining: template.waterSeconds
    });
    renderGarden();
  }

  renderCart();
  
  // Slide cart open automatically for visual verification/confirmation
  if (!DOM.cartDrawer.classList.contains('active')) {
    toggleCart();
  }
}

window.updateCartQty = function(index, delta) {
  state.cart[index].quantity += delta;
  if (state.cart[index].quantity <= 0) {
    state.cart.splice(index, 1);
  }
  renderCart();
};

window.removeCartItem = function(index) {
  state.cart.splice(index, 1);
  renderCart();
};

function toggleFavorite(plantId) {
  if (state.favorites.has(plantId)) {
    state.favorites.delete(plantId);
  } else {
    state.favorites.add(plantId);
  }
  renderProducts();
}

// --- Product Modal Handlers ---
window.openProductModal = function(plantId) {
  const plant = PLANTS.find(p => p.id === plantId);
  if (!plant) return;

  state.selectedModalPlant = plant;
  state.selectedModalPot = 'Terracotta'; // reset selection

  const modalContainer = DOM.modalOverlay.querySelector('.modal-grid');
  modalContainer.innerHTML = `
    <div class="modal-gallery">
      <img src="${plant.imgUrl}" alt="${plant.name}">
    </div>
    <div class="modal-content-panel">
      <div class="modal-header-info">
        <h2>${plant.name}</h2>
        <p class="scientific-title">${plant.scientificName}</p>
      </div>
      <div class="modal-price-bar">
        <span class="modal-price">$${plant.price.toFixed(2)}</span>
        <div class="modal-meta-badges">
          ${plant.rare ? '<span class="tag tag-rare">Rare Find</span>' : ''}
          ${plant.safety === 'pet-friendly' ? '<span class="tag tag-pet">Pet Safe</span>' : '<span class="tag tag-toxic">Toxic</span>'}
        </div>
      </div>

      <!-- Quick Glance Care Grid -->
      <div class="care-info-grid">
        <div class="care-card">
          <div class="care-card-icon"><ion-icon name="sunny"></ion-icon></div>
          <p class="care-card-title">Sunlight</p>
          <p class="care-card-value">${getLightLabel(plant.light)}</p>
        </div>
        <div class="care-card">
          <div class="care-card-icon"><ion-icon name="water"></ion-icon></div>
          <p class="care-card-title">Watering</p>
          <p class="care-card-value">Every ${plant.waterInterval}d</p>
        </div>
        <div class="care-card">
          <div class="care-card-icon"><ion-icon name="thermometer"></ion-icon></div>
          <p class="care-card-title">Temperature</p>
          <p class="care-card-value">${plant.temp}</p>
        </div>
      </div>

      <p class="modal-description">${plant.description}</p>

      <!-- Pot Style Selector -->
      <div class="options-selector-group">
        <p class="options-title">Select Ceramic Planter Style:</p>
        <div class="pot-options">
          <button class="pot-btn active" data-pot="Terracotta" onclick="selectPot(this, 'Terracotta')">Terracotta Classic</button>
          <button class="pot-btn" data-pot="Minimal White" onclick="selectPot(this, 'Minimal White')">Minimalist Matte White</button>
          <button class="pot-btn" data-pot="Forest Green" onclick="selectPot(this, 'Forest Green')">Glossy Forest Green</button>
        </div>
      </div>

      <!-- Actions -->
      <div class="modal-actions">
        <button class="modal-add-to-cart" onclick="addModalItemToCart()">Add to Shopping Basket</button>
      </div>
    </div>
  `;

  DOM.modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden'; // Lock background scroll
};

window.selectPot = function(buttonEl, potType) {
  document.querySelectorAll('.pot-btn').forEach(btn => btn.classList.remove('active'));
  buttonEl.classList.add('active');
  state.selectedModalPot = potType;
};

window.addModalItemToCart = function() {
  if (!state.selectedModalPlant) return;
  addToCart(state.selectedModalPlant.id, state.selectedModalPot, 1);
  closeModal();
};

function closeModal() {
  DOM.modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

// ==========================================================================
// Virtual Garden Live Simulation (Watering Timers)
// ==========================================================================

function startGardenTimers() {
  setInterval(() => {
    state.garden.forEach(plant => {
      if (plant.timeRemaining > 0) {
        plant.timeRemaining--;
      }
    });
    renderGarden();
  }, 1000);
}

window.waterPlant = function(plantId) {
  const plant = state.garden.find(p => p.id === plantId);
  if (plant) {
    plant.timeRemaining = plant.waterSeconds;
    renderGarden();
  }
};

// ==========================================================================
// Helper Utility Functions
// ==========================================================================
function getLightLabel(lightToken) {
  const mappings = {
    'low': 'Low light',
    'medium': 'Medium indirect',
    'bright-indirect': 'Bright indirect'
  };
  return mappings[lightToken] || lightToken;
}
