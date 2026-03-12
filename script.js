/* ============================================================
   Hamza Amirni Store – script.js
   Full E-Commerce Store JavaScript  |  Devise : MAD (Dirham)
   ============================================================ */

"use strict";

/* ============================================================
   1. PRODUCTS DATA
   ============================================================ */
const products = [
  {
    id: 1,
    name: "Écouteurs Sans Fil Pro X",
    category: "electronics",
    categoryLabel: "Électronique",
    price: 899,
    oldPrice: 1299,
    discount: 31,
    rating: 4.8,
    reviews: 324,
    badge: "sale",
    badgeLabel: "Solde",
    emoji: "🎧",
  },
  {
    id: 2,
    name: "Montre Connectée Sport Elite",
    category: "electronics",
    categoryLabel: "Électronique",
    price: 1499,
    oldPrice: null,
    discount: null,
    rating: 4.6,
    reviews: 198,
    badge: "new",
    badgeLabel: "Nouveau",
    emoji: "⌚",
  },
  {
    id: 3,
    name: "Veste en Cuir Premium",
    category: "fashion",
    categoryLabel: "Mode",
    price: 1999,
    oldPrice: 2800,
    discount: 29,
    rating: 4.7,
    reviews: 87,
    badge: "hot",
    badgeLabel: "Tendance",
    emoji: "🧥",
  },
  {
    id: 4,
    name: "Baskets Running Ultra",
    category: "sport",
    categoryLabel: "Sport",
    price: 1199,
    oldPrice: 1599,
    discount: 25,
    rating: 4.9,
    reviews: 512,
    badge: "sale",
    badgeLabel: "Solde",
    emoji: "👟",
  },
  {
    id: 5,
    name: "Lampe de Bureau LED Intelligente",
    category: "home",
    categoryLabel: "Maison",
    price: 459,
    oldPrice: null,
    discount: null,
    rating: 4.4,
    reviews: 143,
    badge: "new",
    badgeLabel: "Nouveau",
    emoji: "💡",
  },
  {
    id: 6,
    name: "Sérum Visage Anti-Âge",
    category: "beauty",
    categoryLabel: "Beauté",
    price: 349,
    oldPrice: 499,
    discount: 30,
    rating: 4.5,
    reviews: 267,
    badge: "hot",
    badgeLabel: "Tendance",
    emoji: "✨",
  },
  {
    id: 7,
    name: "Enceinte Bluetooth Portable",
    category: "electronics",
    categoryLabel: "Électronique",
    price: 599,
    oldPrice: 799,
    discount: 25,
    rating: 4.3,
    reviews: 189,
    badge: null,
    badgeLabel: null,
    emoji: "🔊",
  },
  {
    id: 8,
    name: "Tapis de Yoga Premium",
    category: "sport",
    categoryLabel: "Sport",
    price: 299,
    oldPrice: null,
    discount: null,
    rating: 4.6,
    reviews: 94,
    badge: "new",
    badgeLabel: "Nouveau",
    emoji: "🧘",
  },
  {
    id: 9,
    name: "Sac à Main Élégant",
    category: "fashion",
    categoryLabel: "Mode",
    price: 899,
    oldPrice: 1200,
    discount: 25,
    rating: 4.8,
    reviews: 156,
    badge: null,
    badgeLabel: null,
    emoji: "👜",
  },
  {
    id: 10,
    name: "Cafetière Automatique Deluxe",
    category: "home",
    categoryLabel: "Maison",
    price: 799,
    oldPrice: 999,
    discount: 20,
    rating: 4.7,
    reviews: 421,
    badge: "sale",
    badgeLabel: "Solde",
    emoji: "☕",
  },
  {
    id: 11,
    name: "Parfum Luxe Collection Or",
    category: "beauty",
    categoryLabel: "Beauté",
    price: 649,
    oldPrice: null,
    discount: null,
    rating: 4.9,
    reviews: 73,
    badge: "limited",
    badgeLabel: "Limité",
    emoji: "🌸",
  },
  {
    id: 12,
    name: "Vélo d'Appartement Connecté",
    category: "sport",
    categoryLabel: "Sport",
    price: 3499,
    oldPrice: 4999,
    discount: 30,
    rating: 4.5,
    reviews: 62,
    badge: "sale",
    badgeLabel: "Solde",
    emoji: "🚴",
  },
  {
    id: 13,
    name: "Clavier Mécanique RGB",
    category: "electronics",
    categoryLabel: "Électronique",
    price: 1099,
    oldPrice: 1399,
    discount: 21,
    rating: 4.6,
    reviews: 238,
    badge: null,
    badgeLabel: null,
    emoji: "⌨️",
  },
  {
    id: 14,
    name: "Coussin Décoratif Velours",
    category: "home",
    categoryLabel: "Maison",
    price: 199,
    oldPrice: null,
    discount: null,
    rating: 4.2,
    reviews: 55,
    badge: "new",
    badgeLabel: "Nouveau",
    emoji: "🛋️",
  },
  {
    id: 15,
    name: "Lunettes de Soleil Aviateur",
    category: "fashion",
    categoryLabel: "Mode",
    price: 499,
    oldPrice: 699,
    discount: 29,
    rating: 4.4,
    reviews: 112,
    badge: null,
    badgeLabel: null,
    emoji: "🕶️",
  },
  {
    id: 16,
    name: "Palette Maquillage Professionnelle",
    category: "beauty",
    categoryLabel: "Beauté",
    price: 449,
    oldPrice: 599,
    discount: 25,
    rating: 4.7,
    reviews: 308,
    badge: "hot",
    badgeLabel: "Tendance",
    emoji: "💄",
  },
];

/* ============================================================
   1b. CURRENCY HELPER
   ============================================================ */
/**
 * Format a number as Moroccan Dirham
 * e.g.  1299  →  "1 299 MAD"
 */
function formatPrice(amount) {
  return amount.toLocaleString("fr-MA") + " MAD";
}

/* ============================================================
   2. STATE
   ============================================================ */
let cart = JSON.parse(localStorage.getItem("shopzone_cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("shopzone_wishlist")) || [];
let currentFilter = "all";
let currentSort = "default";
let currentSearch = "";
let toastTimer = null;

/* ============================================================
   3. DOM REFERENCES
   ============================================================ */
const productsGrid = document.getElementById("productsGrid");
const noResults = document.getElementById("noResults");
const cartSidebar = document.getElementById("cartSidebar");
const cartOverlay = document.getElementById("cartOverlay");
const cartToggleBtn = document.getElementById("cartToggle");
const closeCartBtn = document.getElementById("closeCart");
const cartItemsEl = document.getElementById("cartItems");
const cartFooterEl = document.getElementById("cartFooter");
const cartCountEl = document.getElementById("cartCount");
const cartTotalEl = document.getElementById("cartTotal");
const wishlistCountEl = document.getElementById("wishlistCount");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const sortSelect = document.getElementById("sortSelect");
const navLinks = document.querySelectorAll(".nav-links li a");
const hamburger = document.getElementById("hamburger");
const navLinksContainer = document.getElementById("navLinks");
const backToTopBtn = document.getElementById("backToTop");
const toastEl = document.getElementById("toast");
const newsletterForm = document.getElementById("newsletterForm");

/* ============================================================
   4. RENDER PRODUCTS
   ============================================================ */
function getFilteredProducts() {
  let filtered = [...products];

  // Filter by category
  if (currentFilter !== "all") {
    filtered = filtered.filter((p) => p.category === currentFilter);
  }

  // Filter by search
  if (currentSearch.trim() !== "") {
    const q = currentSearch.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q),
    );
  }

  // Sort
  switch (currentSort) {
    case "price-asc":
      filtered.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      filtered.sort((a, b) => b.price - a.price);
      break;
    case "name-asc":
      filtered.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "rating":
      filtered.sort((a, b) => b.rating - a.rating);
      break;
    default:
      break;
  }

  return filtered;
}

function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  let html = "";
  for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
  if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
  for (let i = 0; i < empty; i++) html += '<i class="fa-regular fa-star"></i>';
  return html;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  filtered.forEach((product, index) => {
    const inWishlist = wishlist.includes(product.id);
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${index * 0.07}s`;

    card.innerHTML = `
      ${
        product.badge
          ? `<span class="product-badge badge-${product.badge}">${product.badgeLabel}</span>`
          : ""
      }
      <button class="card-wishlist ${inWishlist ? "active" : ""}"
              data-id="${product.id}"
              title="${inWishlist ? "Retirer des favoris" : "Ajouter aux favoris"}">
        <i class="fa-${inWishlist ? "solid" : "regular"} fa-heart"></i>
      </button>

      <div class="product-img-wrap">
        <span>${product.emoji}</span>
      </div>

      <div class="product-body">
        <p class="product-category">${product.categoryLabel}</p>
        <h3 class="product-name">${product.name}</h3>

        <div class="product-stars">
          <span class="stars">${renderStars(product.rating)}</span>
          <span class="rating-count">(${product.reviews})</span>
        </div>

        <div class="product-pricing">
          <span class="price-current">${formatPrice(product.price)}</span>
          ${
            product.oldPrice
              ? `<span class="price-old">${formatPrice(product.oldPrice)}</span>
                 <span class="price-discount">-${product.discount}%</span>`
              : ""
          }
        </div>

        <button class="btn-add-cart" data-id="${product.id}">
          <i class="fa-solid fa-cart-plus"></i>
          Ajouter au panier
        </button>
      </div>
    `;

    productsGrid.appendChild(card);
  });

  // Attach card events
  productsGrid.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", () =>
      addToCart(parseInt(btn.dataset.id), btn),
    );
  });

  productsGrid.querySelectorAll(".card-wishlist").forEach((btn) => {
    btn.addEventListener("click", () =>
      toggleWishlist(parseInt(btn.dataset.id), btn),
    );
  });
}

/* ============================================================
   5. CART LOGIC
   ============================================================ */
function addToCart(id, btn) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  const existing = cart.find((item) => item.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      qty: 1,
      emoji: product.emoji,
    });
  }

  saveCart();
  updateCartUI();
  renderCartItems();

  // Button feedback
  if (btn) {
    btn.classList.add("added");
    btn.innerHTML = '<i class="fa-solid fa-check"></i> Ajouté !';
    setTimeout(() => {
      btn.classList.remove("added");
      btn.innerHTML = '<i class="fa-solid fa-cart-plus"></i> Ajouter au panier';
    }, 1500);
  }

  showToast(`✅ "${product.name}" ajouté au panier !`, "success");
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  updateCartUI();
  renderCartItems();
  showToast("🗑️ Article retiré du panier.", "");
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
    return;
  }
  saveCart();
  updateCartUI();
  renderCartItems();
}

function saveCart() {
  localStorage.setItem("shopzone_cart", JSON.stringify(cart));
}

function updateCartUI() {
  const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  // Header badge
  cartCountEl.textContent = totalQty;
  cartTotalEl.textContent = formatPrice(totalPrice);

  // Mobile bottom nav badge
  const mobBadge = document.getElementById("mobCartBadge");
  if (mobBadge) {
    mobBadge.textContent = totalQty;
    mobBadge.style.display = totalQty > 0 ? "flex" : "none";
  }

  if (cart.length > 0) {
    cartFooterEl.style.display = "block";
  } else {
    cartFooterEl.style.display = "none";
  }

  // Animate badge
  cartCountEl.classList.remove("pulse");
  void cartCountEl.offsetWidth; // reflow
  cartCountEl.classList.add("pulse");
}

function renderCartItems() {
  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <i class="fa-solid fa-box-open"></i>
        <p>Votre panier est vide</p>
      </div>`;
    return;
  }

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item" data-id="${item.id}">
      <div class="cart-item-img">${item.emoji}</div>
      <div class="cart-item-info">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">${formatPrice(item.price * item.qty)}</p>
        <div class="cart-item-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </div>
      <button class="cart-item-remove" data-id="${item.id}" title="Supprimer">
        <i class="fa-solid fa-trash-can"></i>
      </button>
    </div>
  `,
    )
    .join("");

  // Attach cart item events
  cartItemsEl.querySelectorAll(".qty-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id);
      const action = btn.dataset.action;
      changeQty(id, action === "inc" ? 1 : -1);
    });
  });

  cartItemsEl.querySelectorAll(".cart-item-remove").forEach((btn) => {
    btn.addEventListener("click", () =>
      removeFromCart(parseInt(btn.dataset.id)),
    );
  });
}

function openCart() {
  cartSidebar.classList.add("open");
  cartOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeCart() {
  cartSidebar.classList.remove("open");
  cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

/* ============================================================
   6. WISHLIST LOGIC
   ============================================================ */
function toggleWishlist(id, btn) {
  const product = products.find((p) => p.id === id);
  if (!product) return;

  if (wishlist.includes(id)) {
    wishlist = wishlist.filter((wid) => wid !== id);
    btn.classList.remove("active");
    btn.title = "Ajouter aux favoris";
    btn.innerHTML = '<i class="fa-regular fa-heart"></i>';
    showToast(`💔 "${product.name}" retiré des favoris.`, "");
  } else {
    wishlist.push(id);
    btn.classList.add("active");
    btn.title = "Retirer des favoris";
    btn.innerHTML = '<i class="fa-solid fa-heart"></i>';
    showToast(`❤️ "${product.name}" ajouté aux favoris !`, "success");
  }

  saveWishlist();
  updateWishlistUI();
}

function saveWishlist() {
  localStorage.setItem("shopzone_wishlist", JSON.stringify(wishlist));
}

function updateWishlistUI() {
  wishlistCountEl.textContent = wishlist.length;
}

/* ============================================================
   7. SEARCH
   ============================================================ */
function handleSearch() {
  currentSearch = searchInput.value;
  renderProducts();
  if (currentSearch.trim() !== "") {
    scrollToProducts();
  }
}

searchInput.addEventListener("input", () => {
  currentSearch = searchInput.value;
  renderProducts();
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSearch();
});

searchBtn.addEventListener("click", handleSearch);

/* ============================================================
   8. FILTER (NAV LINKS)
   ============================================================ */
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const filter = link.dataset.filter;
    if (!filter) return;

    currentFilter = filter;

    // Update active state
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");

    renderProducts();
    scrollToProducts();

    // Close mobile menu if open
    navLinksContainer.classList.remove("open");
  });
});

/* ============================================================
   9. SORT
   ============================================================ */
sortSelect.addEventListener("change", () => {
  currentSort = sortSelect.value;
  renderProducts();
});

/* ============================================================
   10. RESET FILTERS
   ============================================================ */
function resetFilters() {
  currentFilter = "all";
  currentSort = "default";
  currentSearch = "";
  searchInput.value = "";
  sortSelect.value = "default";
  navLinks.forEach((l) => l.classList.remove("active"));
  document.querySelector('[data-filter="all"]').classList.add("active");
  renderProducts();
}

/* ============================================================
   11. SCROLL TO PRODUCTS
   ============================================================ */
function scrollToProducts() {
  const section = document.getElementById("productsSection");
  if (section) {
    const offset = section.getBoundingClientRect().top + window.scrollY - 100;
    window.scrollTo({ top: offset, behavior: "smooth" });
  }
}

/* ============================================================
   12. DRAWER MENU (Beautiful Mobile Menu)
   ============================================================ */
const drawerMenu = document.getElementById("drawerMenu");
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerClose = document.getElementById("drawerClose");
const drawerSearchInput = document.getElementById("drawerSearchInput");

function openDrawer() {
  drawerMenu.classList.add("open");
  drawerOverlay.classList.add("active");
  hamburger.classList.add("open");
  document.body.style.overflow = "hidden";
  // focus search after animation
  setTimeout(() => drawerSearchInput && drawerSearchInput.focus(), 380);
}

function closeDrawer() {
  drawerMenu.classList.remove("open");
  drawerOverlay.classList.remove("active");
  hamburger.classList.remove("open");
  document.body.style.overflow = "";
}

// Toggle on hamburger click
hamburger.addEventListener("click", (e) => {
  e.stopPropagation();
  drawerMenu.classList.contains("open") ? closeDrawer() : openDrawer();
});

// Close on overlay click
drawerOverlay.addEventListener("click", closeDrawer);

// Close button inside drawer
if (drawerClose) drawerClose.addEventListener("click", closeDrawer);

// Close on Escape key (extend existing keydown listener)
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeDrawer();
    closeCart();
  }
});

// Drawer search → sync with main search input and filter
if (drawerSearchInput) {
  drawerSearchInput.addEventListener("input", () => {
    currentSearch = drawerSearchInput.value;
    if (searchInput) searchInput.value = drawerSearchInput.value;
    renderProducts();
    if (currentSearch.trim() !== "") scrollToProducts();
  });
  drawerSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      closeDrawer();
      scrollToProducts();
    }
  });
}

// Drawer category links
document.querySelectorAll(".drawer-link[data-filter]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const filter = link.dataset.filter;
    if (!filter) return;

    currentFilter = filter;

    // Update active state on drawer links
    document.querySelectorAll(".drawer-link[data-filter]").forEach((l) => {
      l.classList.remove("active");
    });
    link.classList.add("active");

    // Sync desktop nav active state
    navLinks.forEach((l) => {
      l.classList.toggle("active", l.dataset.filter === filter);
    });

    renderProducts();
    closeDrawer();
    scrollToProducts();
  });
});

// Mobile bottom-nav "Menu" button → opens drawer
const mobMenuBtn = document.getElementById("mobMenu");
if (mobMenuBtn) {
  mobMenuBtn.addEventListener("click", () => {
    drawerMenu.classList.contains("open") ? closeDrawer() : openDrawer();
  });
}

/* ============================================================
   12b. MOBILE BOTTOM NAV – Active state on scroll
   ============================================================ */
function updateMobileNavActive() {
  const mobHome = document.getElementById("mobHome");
  const mobProducts = document.getElementById("mobProducts");
  const mobMenu = document.getElementById("mobMenu");
  if (!mobHome) return;

  const productSection = document.getElementById("productsSection");
  const scrollY = window.scrollY;

  // Remove active from all
  [mobHome, mobProducts, mobMenu].forEach((el) => {
    if (el) el.classList.remove("active");
  });

  if (productSection) {
    const prodTop = productSection.getBoundingClientRect().top + scrollY - 120;
    if (scrollY >= prodTop) {
      mobProducts.classList.add("active");
    } else {
      mobHome.classList.add("active");
    }
  } else {
    mobHome.classList.add("active");
  }
}

window.addEventListener("scroll", updateMobileNavActive, { passive: true });
updateMobileNavActive();

/* ============================================================
   13. BACK TO TOP
   ============================================================ */
window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ============================================================
   14. TOAST NOTIFICATIONS
   ============================================================ */
function showToast(message, type = "") {
  toastEl.textContent = message;
  toastEl.className = "toast show";
  if (type) toastEl.classList.add(type);

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove("show");
  }, 3000);
}

/* ============================================================
   15. NEWSLETTER
   ============================================================ */
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const emailInput = newsletterForm.querySelector("input[type='email']");
  if (emailInput.value) {
    showToast(
      `🎉 Merci ! Vous êtes abonné(e) avec ${emailInput.value}`,
      "success",
    );
    emailInput.value = "";
  }
});

/* ============================================================
   16. CART TOGGLE EVENTS
   ============================================================ */
cartToggleBtn.addEventListener("click", openCart);
closeCartBtn.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

// Close cart with Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCart();
});

/* ============================================================
   17. STICKY HEADER SHADOW ENHANCEMENT
   ============================================================ */
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (window.scrollY > 10) {
    header.style.boxShadow = "0 4px 30px rgba(0,0,0,0.12)";
  } else {
    header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.08)";
  }
});

/* ============================================================
   18. BADGE PULSE ANIMATION (CSS class toggle)
   ============================================================ */
const style = document.createElement("style");
style.textContent = `
  @keyframes badgePulse {
    0%   { transform: scale(1); }
    40%  { transform: scale(1.35); }
    100% { transform: scale(1); }
  }
  .badge.pulse { animation: badgePulse 0.4s ease; }
`;
document.head.appendChild(style);

/* ============================================================
   19. CACHE VERSION GUARD
   Clears old localStorage data when the store version changes
   (e.g. currency switch from EUR to MAD)
   ============================================================ */
const STORE_VERSION = "2.0-MAD";

if (localStorage.getItem("shopzone_version") !== STORE_VERSION) {
  localStorage.removeItem("shopzone_cart");
  localStorage.removeItem("shopzone_wishlist");
  localStorage.setItem("shopzone_version", STORE_VERSION);
  // Reload fresh state
  cart = [];
  wishlist = [];
}

/* ============================================================
   20. INIT
   ============================================================ */
function init() {
  renderProducts();
  renderCartItems();
  updateCartUI();
  updateWishlistUI();
}

init();
