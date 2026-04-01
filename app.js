/**
 * ==========================================
 * NOVANEST STORE - E-COMMERCE APPLICATION
 * Main JavaScript File
 * ==========================================
 */

// ==========================================
// PRODUCT DATA (JavaScript Array - NOT JSON)
// ==========================================
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Headphones",
    price: 12999,
    originalPrice: 18999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400",
    rating: 4.5,
    reviews: 128,
    badge: "Best Seller",
    description: "Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Comfortable over-ear design perfect for long listening sessions.",
    features: ["Active Noise Cancellation", "30-hour Battery", "Bluetooth 5.0", "Foldable Design"]
  },
  {
    id: 2,
    name: "Smart Watch Pro",
    price: 24999,
    originalPrice: 32999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400",
    rating: 4.8,
    reviews: 256,
    badge: "New",
    description: "Advanced fitness tracking smartwatch with heart rate monitor, GPS, and water resistance. Stay connected and track your health goals effortlessly.",
    features: ["Heart Rate Monitor", "GPS Tracking", "Water Resistant", "7-day Battery"]
  },
  {
    id: 3,
    name: "Men's Casual Sneakers",
    price: 8999,
    originalPrice: 12999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
    rating: 4.3,
    reviews: 89,
    badge: "Sale",
    description: "Stylish and comfortable casual sneakers perfect for everyday wear. Breathable material with cushioned sole for all-day comfort.",
    features: ["Breathable Material", "Cushioned Sole", "Non-slip", "Lightweight"]
  },
  {
    id: 4,
    name: "Laptop Backpack",
    price: 5999,
    originalPrice: 7999,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
    rating: 4.6,
    reviews: 167,
    badge: "",
    description: "Durable laptop backpack with multiple compartments, USB charging port, and water-resistant material. Fits laptops up to 15.6 inches.",
    features: ["USB Charging Port", "Water Resistant", "Multiple Pockets", "Padded Straps"]
  },
  {
    id: 5,
    name: "4K Webcam",
    price: 15999,
    originalPrice: 21999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400",
    rating: 4.4,
    reviews: 78,
    badge: "Hot",
    description: "Professional 4K webcam with auto-focus and noise-canceling microphone. Perfect for video conferencing and streaming.",
    features: ["4K Resolution", "Auto Focus", "Noise Canceling Mic", "Wide Angle"]
  },
  {
    id: 6,
    name: "Women's Summer Dress",
    price: 6999,
    originalPrice: 9999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400",
    rating: 4.7,
    reviews: 134,
    badge: "New",
    description: "Elegant summer dress made from lightweight, breathable fabric. Perfect for casual outings and special occasions.",
    features: ["Lightweight Fabric", "Breathable", "Easy Care", "Stylish Design"]
  },
  {
    id: 7,
    name: "Portable Power Bank 20000mAh",
    price: 7999,
    originalPrice: 10999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1609592424308-646c4b0953eb?w=400",
    rating: 4.5,
    reviews: 312,
    badge: "Best Seller",
    description: "High-capacity power bank with fast charging support. Charge multiple devices simultaneously on the go.",
    features: ["20000mAh Capacity", "Fast Charging", "Dual USB Ports", "LED Display"]
  },
  {
    id: 8,
    name: "Leather Wallet",
    price: 3999,
    originalPrice: 5499,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400",
    rating: 4.6,
    reviews: 95,
    badge: "",
    description: "Genuine leather wallet with multiple card slots and bill compartments. Sleek design that fits comfortably in your pocket.",
    features: ["Genuine Leather", "RFID Blocking", "Multiple Slots", "Slim Design"]
  },
  {
    id: 9,
    name: "Wireless Mouse",
    price: 3499,
    originalPrice: 4999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400",
    rating: 4.2,
    reviews: 203,
    badge: "Sale",
    description: "Ergonomic wireless mouse with precision tracking and long battery life. Comfortable design for extended use.",
    features: ["Ergonomic Design", "Precision Tracking", "Long Battery", "Silent Click"]
  },
  {
    id: 10,
    name: "Sunglasses UV400",
    price: 4999,
    originalPrice: 6999,
    category: "fashion",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400",
    rating: 4.4,
    reviews: 156,
    badge: "",
    description: "Stylish sunglasses with UV400 protection. Polarized lenses reduce glare and protect your eyes from harmful rays.",
    features: ["UV400 Protection", "Polarized Lenses", "Lightweight Frame", "Case Included"]
  },
  {
    id: 11,
    name: "Phone Case Premium",
    price: 2499,
    originalPrice: 3499,
    category: "accessories",
    image: "https://images.unsplash.com/photo-1603313011101-320f26a4f6f6?w=400",
    rating: 4.3,
    reviews: 412,
    badge: "Hot",
    description: "Premium phone case with military-grade drop protection. Slim design that doesn't add bulk to your device.",
    features: ["Drop Protection", "Slim Design", "Wireless Charging", "Anti-slip"]
  },
  {
    id: 12,
    name: "Bluetooth Speaker",
    price: 9999,
    originalPrice: 13999,
    category: "electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    rating: 4.7,
    reviews: 189,
    badge: "New",
    description: "Portable Bluetooth speaker with powerful bass and 360-degree sound. Waterproof design perfect for outdoor adventures.",
    features: ["360° Sound", "Waterproof IPX7", "20-hour Battery", "Bass Boost"]
  }
];

// Categories data
const categories = [
  { id: 'electronics', name: 'Electronics', icon: 'fa-laptop', image: 'https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?w=400' },
  { id: 'fashion', name: 'Fashion', icon: 'fa-tshirt', image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400' },
  { id: 'accessories', name: 'Accessories', icon: 'fa-headphones', image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=400' },
  { id: 'home', name: 'Home & Living', icon: 'fa-home', image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400' },
  { id: 'sports', name: 'Sports', icon: 'fa-running', image: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=400' },
  { id: 'beauty', name: 'Beauty', icon: 'fa-spa', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400' }
];

// Hero slides data
const heroSlides = [
  {
    title: "Summer Sale is Here!",
    subtitle: "Up to 50% off on selected items",
    cta: "Shop Now",
    image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600"
  },
  {
    title: "New Electronics Collection",
    subtitle: "Discover the latest gadgets and accessories",
    cta: "Explore",
    image: "https://images.unsplash.com/photo-1550009158-9ebf69056955?w=600"
  },
  {
    title: "Fashion for Everyone",
    subtitle: "Trendy styles at unbeatable prices",
    cta: "View Collection",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
  }
];

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Format price to Naira
function formatPrice(price) {
  return '₦' + price.toLocaleString('en-NG');
}

// Generate star rating HTML
function generateStars(rating) {
  let stars = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      stars += '<i class="fas fa-star"></i>';
    } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
      stars += '<i class="fas fa-star-half-alt"></i>';
    } else {
      stars += '<i class="far fa-star"></i>';
    }
  }
  return stars;
}

// Generate unique ID
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Show notification
function showNotification(message, type = 'success') {
  const notification = document.createElement('div');
  notification.className = `notification ${type}`;
  notification.innerHTML = `
    <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
    <div class="notification-content">
      <h4>${type === 'success' ? 'Success!' : 'Error!'}</h4>
      <p>${message}</p>
    </div>
  `;
  document.body.appendChild(notification);
  
  setTimeout(() => notification.classList.add('show'), 100);
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 400);
  }, 3000);
}

// ==========================================
// LOCAL STORAGE FUNCTIONS
// ==========================================

// Initialize localStorage
function initLocalStorage() {
  if (!localStorage.getItem('cart')) {
    localStorage.setItem('cart', JSON.stringify([]));
  }
  if (!localStorage.getItem('orders')) {
    localStorage.setItem('orders', JSON.stringify([]));
  }
  if (!localStorage.getItem('admin')) {
    localStorage.setItem('admin', JSON.stringify(null));
  }
  if (!localStorage.getItem('isLoggedIn')) {
    localStorage.setItem('isLoggedIn', 'false');
  }
  if (!localStorage.getItem('customProducts')) {
    localStorage.setItem('customProducts', JSON.stringify([]));
  }
}

// Get all products (default + custom)
function getAllProducts() {
  const customProducts = JSON.parse(localStorage.getItem('customProducts') || '[]');
  return [...products, ...customProducts];
}

// Get total products count
function getTotalProductsCount() {
  const customProducts = JSON.parse(localStorage.getItem('customProducts') || '[]');
  return products.length + customProducts.length;
}

// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem('cart')) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

// Get orders from localStorage
function getOrders() {
  return JSON.parse(localStorage.getItem('orders')) || [];
}

// Save order to localStorage
function saveOrder(order) {
  const orders = getOrders();
  orders.push(order);
  localStorage.setItem('orders', JSON.stringify(orders));
}

// Update order status
function updateOrderStatus(orderId, status) {
  const orders = getOrders();
  const orderIndex = orders.findIndex(o => o.id === orderId);
  if (orderIndex !== -1) {
    orders[orderIndex].status = status;
    localStorage.setItem('orders', JSON.stringify(orders));
    return true;
  }
  return false;
}

// Get admin data
function getAdmin() {
  return JSON.parse(localStorage.getItem('admin'));
}

// Save admin data
function saveAdmin(admin) {
  localStorage.setItem('admin', JSON.stringify(admin));
}

// Check if admin is logged in
function isAdminLoggedIn() {
  return localStorage.getItem('isLoggedIn') === 'true';
}

// Set login status
function setLoginStatus(status) {
  localStorage.setItem('isLoggedIn', status.toString());
}

// ==========================================
// CART FUNCTIONS
// ==========================================

// Add item to cart
function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const allProducts = getAllProducts();
  const product = allProducts.find(p => p.id === productId);
  
  if (!product) return false;
  
  const existingItem = cart.find(item => item.id === productId);
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: quantity
    });
  }
  
  saveCart(cart);
  showNotification(`${product.name} added to cart!`);
  return true;
}

// Remove item from cart
function removeFromCart(productId) {
  let cart = getCart();
  cart = cart.filter(item => item.id !== productId);
  saveCart(cart);
  showNotification('Item removed from cart');
  renderCart();
}

// Update cart item quantity
function updateCartQuantity(productId, quantity) {
  const cart = getCart();
  const item = cart.find(item => item.id === productId);
  
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    item.quantity = quantity;
    saveCart(cart);
    renderCart();
  }
}

// Clear cart
function clearCart() {
  localStorage.setItem('cart', JSON.stringify([]));
  updateCartCount();
  renderCart();
  showNotification('Cart cleared');
}

// Calculate cart total
function calculateCartTotal() {
  const cart = getCart();
  return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Update cart count in navbar
function updateCartCount() {
  const cart = getCart();
  const count = cart.reduce((total, item) => total + item.quantity, 0);
  const cartCountElements = document.querySelectorAll('.cart-count');
  cartCountElements.forEach(el => {
    el.textContent = count;
    el.style.display = count > 0 ? 'flex' : 'none';
  });
}

// ==========================================
// RENDER FUNCTIONS
// ==========================================

// Render products grid
function renderProducts(containerId, productList = products, limit = null) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const displayProducts = limit ? productList.slice(0, limit) : productList;
  
  container.innerHTML = displayProducts.map(product => `
    <div class="product-card" data-id="${product.id}">
      ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
      <div class="product-image">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
        <div class="product-actions">
          <button class="product-action-btn" onclick="viewProduct(${product.id})" title="View Details">
            <i class="fas fa-eye"></i>
          </button>
          <button class="product-action-btn" onclick="addToCart(${product.id})" title="Add to Cart">
            <i class="fas fa-shopping-cart"></i>
          </button>
        </div>
      </div>
      <div class="product-info">
        <h3 class="product-name">${product.name}</h3>
        <div class="product-price">
          ${formatPrice(product.price)}
          ${product.originalPrice ? `<span class="original">${formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <div class="product-rating">
          ${generateStars(product.rating)}
          <span>(${product.reviews})</span>
        </div>
        <button class="btn-add-cart" onclick="addToCart(${product.id})">
          <i class="fas fa-shopping-cart"></i> Add to Cart
        </button>
      </div>
    </div>
  `).join('');
}

// Render categories
function renderCategories(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  container.innerHTML = categories.map(cat => `
    <div class="category-card" onclick="filterByCategory('${cat.id}')">
      <i class="fas ${cat.icon}"></i>
      <h3>${cat.name}</h3>
    </div>
  `).join('');
}

// Render cart
function renderCart() {
  const cartItemsContainer = document.getElementById('cart-items');
  const cartSummaryContainer = document.getElementById('cart-summary');
  const emptyCartContainer = document.getElementById('empty-cart');
  
  if (!cartItemsContainer) return;
  
  const cart = getCart();
  
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '';
    if (cartSummaryContainer) cartSummaryContainer.style.display = 'none';
    if (emptyCartContainer) emptyCartContainer.style.display = 'block';
    return;
  }
  
  if (emptyCartContainer) emptyCartContainer.style.display = 'none';
  if (cartSummaryContainer) cartSummaryContainer.style.display = 'block';
  
  cartItemsContainer.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="cart-item-image">
        <img src="${item.image}" alt="${item.name}">
      </div>
      <div class="cart-item-details">
        <h3>${item.name}</h3>
        <p class="price">${formatPrice(item.price)}</p>
      </div>
      <div class="cart-item-quantity">
        <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
        <span>${item.quantity}</span>
        <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
      </div>
      <div class="cart-item-total">${formatPrice(item.price * item.quantity)}</div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
  
  // Update summary
  const subtotal = calculateCartTotal();
  const shipping = subtotal > 50000 ? 0 : 2500;
  const total = subtotal + shipping;
  
  document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('cart-shipping').textContent = formatPrice(shipping);
  document.getElementById('cart-total').textContent = formatPrice(total);
}

// Render order summary for checkout
function renderOrderSummary() {
  const container = document.getElementById('order-summary-items');
  if (!container) return;
  
  const cart = getCart();
  
  container.innerHTML = cart.map(item => `
    <div class="order-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="order-item-info">
        <h4>${item.name}</h4>
        <p class="qty">Qty: ${item.quantity}</p>
      </div>
      <div class="order-item-price">${formatPrice(item.price * item.quantity)}</div>
    </div>
  `).join('');
  
  const subtotal = calculateCartTotal();
  const shipping = subtotal > 50000 ? 0 : 2500;
  const total = subtotal + shipping;
  
  document.getElementById('checkout-subtotal').textContent = formatPrice(subtotal);
  document.getElementById('checkout-shipping').textContent = formatPrice(shipping);
  document.getElementById('checkout-total').textContent = formatPrice(total);
}

// Render user orders
function renderUserOrders() {
  const container = document.getElementById('orders-container');
  const emptyContainer = document.getElementById('empty-orders');
  
  if (!container) return;
  
  const orders = getOrders().reverse(); // Show newest first
  
  if (orders.length === 0) {
    container.innerHTML = '';
    if (emptyContainer) emptyContainer.style.display = 'block';
    return;
  }
  
  if (emptyContainer) emptyContainer.style.display = 'none';
  
  container.innerHTML = orders.map(order => `
    <div class="order-card">
      <div class="order-header">
        <div class="order-info">
          <h3>Order #${order.id.slice(-8).toUpperCase()}</h3>
          <p class="order-date">${new Date(order.date).toLocaleDateString('en-NG', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
        </div>
        <span class="order-status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span>
      </div>
      <div class="order-products">
        ${order.items.map(item => `
          <div class="order-product">
            <img src="${item.image}" alt="${item.name}">
            <div class="order-product-info">
              <h4>${item.name}</h4>
              <p class="qty">Quantity: ${item.quantity}</p>
            </div>
            <div class="order-product-price">${formatPrice(item.price * item.quantity)}</div>
          </div>
        `).join('')}
      </div>
      <div class="order-footer">
        <div class="order-total">
          <span>Total:</span>
          <strong>${formatPrice(order.total)}</strong>
        </div>
      </div>
      <div class="order-tracking">
        <h4>Track Your Order</h4>
        <div class="tracking-steps">
          <div class="tracking-step completed">
            <div class="step-icon"><i class="fas fa-check"></i></div>
            <span class="step-label">Order Placed</span>
          </div>
          <div class="tracking-step ${order.status === 'processing' || order.status === 'completed' ? 'completed' : order.status === 'pending' ? 'active' : ''}">
            <div class="step-icon"><i class="fas fa-cog"></i></div>
            <span class="step-label">Processing</span>
          </div>
          <div class="tracking-step ${order.status === 'completed' ? 'completed' : ''}">
            <div class="step-icon"><i class="fas fa-box"></i></div>
            <span class="step-label">Completed</span>
          </div>
        </div>
      </div>
    </div>
  `).join('');
}

// Render admin orders
function renderAdminOrders() {
  const tbody = document.getElementById('admin-orders-tbody');
  if (!tbody) return;
  
  const orders = getOrders().reverse();
  
  if (orders.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center">No orders yet</td></tr>';
    return;
  }
  
  tbody.innerHTML = orders.map(order => `
    <tr>
      <td>#${order.id.slice(-8).toUpperCase()}</td>
      <td>${new Date(order.date).toLocaleDateString('en-NG')}</td>
      <td>${order.items.length} item(s)</td>
      <td>${formatPrice(order.total)}</td>
      <td><span class="status ${order.status}">${order.status.charAt(0).toUpperCase() + order.status.slice(1)}</span></td>
      <td>
        <button class="btn-view" onclick="viewOrderDetails('${order.id}')">
          <i class="fas fa-eye"></i> View
        </button>
        ${order.status !== 'completed' ? `
          <button class="btn-update-status" onclick="adminUpdateStatus('${order.id}', '${order.status === 'pending' ? 'processing' : 'completed'}')">
            <i class="fas fa-check"></i> ${order.status === 'pending' ? 'Process' : 'Complete'}
          </button>
        ` : ''}
      </td>
    </tr>
  `).join('');
}

// Render admin stats
function renderAdminStats() {
  const orders = getOrders();
  const totalOrders = orders.length;
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const totalProducts = getTotalProductsCount();
  
  const totalOrdersEl = document.getElementById('stat-total-orders');
  const totalRevenueEl = document.getElementById('stat-total-revenue');
  const pendingOrdersEl = document.getElementById('stat-pending-orders');
  const completedOrdersEl = document.getElementById('stat-completed-orders');
  const totalProductsEl = document.getElementById('stat-total-products');
  
  if (totalOrdersEl) totalOrdersEl.textContent = totalOrders;
  if (totalRevenueEl) totalRevenueEl.textContent = formatPrice(totalRevenue);
  if (pendingOrdersEl) pendingOrdersEl.textContent = pendingOrders;
  if (completedOrdersEl) completedOrdersEl.textContent = completedOrders;
  if (totalProductsEl) totalProductsEl.textContent = totalProducts;
}

// ==========================================
// NAVIGATION FUNCTIONS
// ==========================================

// View product details
function viewProduct(productId) {
  localStorage.setItem('selectedProduct', productId);
  window.location.href = 'product-details.html';
}

// Filter by category
function filterByCategory(categoryId) {
  localStorage.setItem('selectedCategory', categoryId);
  window.location.href = 'products.html';
}

// ==========================================
// HERO SLIDER
// ==========================================

let currentSlide = 0;
let slideInterval;

function initHeroSlider() {
  const slider = document.getElementById('hero-slider');
  if (!slider) return;
  
  // Render slides
  slider.innerHTML = heroSlides.map((slide, index) => `
    <div class="slide ${index === 0 ? 'active' : ''}">
      <div class="slide-content">
        <h2>${slide.title}</h2>
        <p>${slide.subtitle}</p>
        <a href="products.html" class="btn-primary">
          ${slide.cta} <i class="fas fa-arrow-right"></i>
        </a>
      </div>
      <img src="${slide.image}" alt="${slide.title}" class="slide-image">
    </div>
  `).join('') + `
    <div class="slider-dots">
      ${heroSlides.map((_, index) => `
        <span class="dot ${index === 0 ? 'active' : ''}" onclick="goToSlide(${index})"></span>
      `).join('')}
    </div>
  `;
  
  // Start auto-slide
  startSlideInterval();
}

function goToSlide(index) {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  
  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  
  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  
  currentSlide = index;
  resetSlideInterval();
}

function nextSlide() {
  const next = (currentSlide + 1) % heroSlides.length;
  goToSlide(next);
}

function startSlideInterval() {
  slideInterval = setInterval(nextSlide, 5000);
}

function resetSlideInterval() {
  clearInterval(slideInterval);
  startSlideInterval();
}

// ==========================================
// CHECKOUT FUNCTIONS
// ==========================================

function placeOrder() {
  const cart = getCart();
  
  if (cart.length === 0) {
    showNotification('Your cart is empty!', 'error');
    return;
  }
  
  // Get form values
  const fullName = document.getElementById('fullName')?.value;
  const email = document.getElementById('email')?.value;
  const phone = document.getElementById('phone')?.value;
  const address = document.getElementById('address')?.value;
  const city = document.getElementById('city')?.value;
  
  if (!fullName || !email || !phone || !address || !city) {
    showNotification('Please fill in all required fields', 'error');
    return;
  }
  
  // Calculate totals
  const subtotal = calculateCartTotal();
  const shipping = subtotal > 50000 ? 0 : 2500;
  const total = subtotal + shipping;
  
  // Create order object
  const order = {
    id: generateId(),
    date: new Date().toISOString(),
    customer: { fullName, email, phone, address, city },
    items: [...cart],
    subtotal,
    shipping,
    total,
    status: 'pending',
    paymentMethod: 'Bank Transfer'
  };
  
  // Save order
  saveOrder(order);
  
  // Clear cart
  clearCart();
  
  // Show success and redirect
  showNotification('Order placed successfully!');
  setTimeout(() => {
    window.location.href = 'user-orders.html';
  }, 1500);
}

// ==========================================
// ADMIN FUNCTIONS
// ==========================================

function adminSignup(event) {
  event.preventDefault();
  
  const name = document.getElementById('adminName').value;
  const email = document.getElementById('adminEmail').value;
  const password = document.getElementById('adminPassword').value;
  const confirmPassword = document.getElementById('adminConfirmPassword').value;
  
  if (password !== confirmPassword) {
    showNotification('Passwords do not match!', 'error');
    return;
  }
  
  const admin = { name, email, password };
  saveAdmin(admin);
  setLoginStatus(true);
  
  showNotification('Account created successfully!');
  setTimeout(() => {
    window.location.href = 'admin-dashboard.html';
  }, 1500);
}

function adminLogin(event) {
  event.preventDefault();
  
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  
  const admin = getAdmin();
  
  if (!admin) {
    showNotification('No admin account found. Please sign up first.', 'error');
    return;
  }
  
  if (admin.email === email && admin.password === password) {
    setLoginStatus(true);
    showNotification('Login successful!');
    setTimeout(() => {
      window.location.href = 'admin-dashboard.html';
    }, 1500);
  } else {
    showNotification('Invalid email or password!', 'error');
  }
}

function adminLogout() {
  setLoginStatus(false);
  showNotification('Logged out successfully');
  setTimeout(() => {
    window.location.href = 'login.html';
  }, 1000);
}

function adminUpdateStatus(orderId, newStatus) {
  if (updateOrderStatus(orderId, newStatus)) {
    showNotification(`Order status updated to ${newStatus}`);
    renderAdminOrders();
    renderAdminStats();
  }
}

function viewOrderDetails(orderId) {
  const orders = getOrders();
  const order = orders.find(o => o.id === orderId);
  
  if (order) {
    alert(`Order Details:\n\nOrder ID: #${order.id.slice(-8).toUpperCase()}\nDate: ${new Date(order.date).toLocaleString()}\nCustomer: ${order.customer.fullName}\nEmail: ${order.customer.email}\nPhone: ${order.customer.phone}\nAddress: ${order.customer.address}, ${order.customer.city}\n\nItems:\n${order.items.map(i => `- ${i.name} x${i.quantity} = ${formatPrice(i.price * i.quantity)}`).join('\n')}\n\nTotal: ${formatPrice(order.total)}\nStatus: ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}`);
  }
}

// ==========================================
// SEARCH FUNCTION
// ==========================================

function searchProducts(query) {
  if (!query) return;
  
  query = query.toLowerCase();
  const allProducts = getAllProducts();
  const filtered = allProducts.filter(p => 
    p.name.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );
  
  localStorage.setItem('searchResults', JSON.stringify(filtered));
  localStorage.setItem('searchQuery', query);
  window.location.href = 'products.html';
}

// ==========================================
// PRELOADER
// ==========================================

function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 800);
  });
}

// ==========================================
// SCROLL TO TOP
// ==========================================

function initScrollToTop() {
  const scrollBtn = document.getElementById('scrollTop');
  if (!scrollBtn) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });
  
  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==========================================
// MOBILE MENU
// ==========================================

function initMobileMenu() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  
  if (!menuBtn || !navLinks) return;
  
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// ==========================================
// PAGE INITIALIZATION
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  // Initialize localStorage
  initLocalStorage();
  
  // Initialize preloader
  initPreloader();
  
  // Update cart count
  updateCartCount();
  
  // Initialize scroll to top
  initScrollToTop();
  
  // Initialize mobile menu
  initMobileMenu();
  
  // Page-specific initialization
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  
  switch(currentPage) {
    case 'index.html':
    case '':
      initHeroSlider();
      renderCategories('categories-grid');
      // Products are now static HTML on index page
      break;
      
    case 'products.html':
      // Check for category filter
      const selectedCategory = localStorage.getItem('selectedCategory');
      const searchQuery = localStorage.getItem('searchQuery');
      const searchResults = JSON.parse(localStorage.getItem('searchResults') || '[]');
      const allProducts = getAllProducts();
      
      if (searchQuery && searchResults.length > 0) {
        document.getElementById('products-title').textContent = `Search Results: "${searchQuery}"`;
        renderProducts('products-grid', searchResults);
        localStorage.removeItem('searchQuery');
        localStorage.removeItem('searchResults');
      } else if (selectedCategory) {
        const filtered = allProducts.filter(p => p.category === selectedCategory);
        const catName = categories.find(c => c.id === selectedCategory)?.name || selectedCategory;
        document.getElementById('products-title').textContent = catName;
        renderProducts('products-grid', filtered);
        localStorage.removeItem('selectedCategory');
      } else {
        renderProducts('products-grid', allProducts);
      }
      break;
      
    case 'product-details.html':
      const productId = parseInt(localStorage.getItem('selectedProduct'));
      const allProds = getAllProducts();
      const product = allProds.find(p => p.id === productId);
      
      if (product) {
        document.getElementById('product-name').textContent = product.name;
        document.getElementById('product-price').textContent = formatPrice(product.price);
        if (product.originalPrice) {
          document.getElementById('product-original-price').textContent = formatPrice(product.originalPrice);
        }
        document.getElementById('product-rating').innerHTML = generateStars(product.rating);
        document.getElementById('product-reviews').textContent = `(${product.reviews} reviews)`;
        document.getElementById('product-description').textContent = product.description;
        document.getElementById('main-image').src = product.image;
        
        // Render features
        const featuresList = document.getElementById('product-features');
        if (featuresList) {
          featuresList.innerHTML = product.features.map(f => `
            <li><i class="fas fa-check"></i> ${f}</li>
          `).join('');
        }
        
        // Setup add to cart button
        const addToCartBtn = document.getElementById('addToCartBtn');
        if (addToCartBtn) {
          addToCartBtn.addEventListener('click', () => {
            const qty = parseInt(document.getElementById('quantity').value) || 1;
            addToCart(product.id, qty);
          });
        }
        
        // Setup buy now button
        const buyNowBtn = document.getElementById('buyNowBtn');
        if (buyNowBtn) {
          buyNowBtn.addEventListener('click', () => {
            const qty = parseInt(document.getElementById('quantity').value) || 1;
            addToCart(product.id, qty);
            window.location.href = 'checkout.html';
          });
        }
        
        // Quantity controls
        const qtyInput = document.getElementById('quantity');
        document.getElementById('qty-minus')?.addEventListener('click', () => {
          if (qtyInput.value > 1) qtyInput.value--;
        });
        document.getElementById('qty-plus')?.addEventListener('click', () => {
          qtyInput.value++;
        });
      }
      break;
      
    case 'cart.html':
      renderCart();
      document.getElementById('clear-cart')?.addEventListener('click', clearCart);
      break;
      
    case 'checkout.html':
      const checkoutCart = getCart();
      if (checkoutCart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        setTimeout(() => {
          window.location.href = 'products.html';
        }, 1500);
      } else {
        renderOrderSummary();
        document.getElementById('placeOrderBtn')?.addEventListener('click', placeOrder);
      }
      break;
      
    case 'user-orders.html':
      renderUserOrders();
      break;
      
    case 'login.html':
      document.getElementById('loginForm')?.addEventListener('submit', adminLogin);
      break;
      
    case 'signup.html':
      document.getElementById('signupForm')?.addEventListener('submit', adminSignup);
      break;
      
    case 'admin-dashboard.html':
      if (!isAdminLoggedIn()) {
        window.location.href = 'login.html';
      } else {
        const admin = getAdmin();
        document.getElementById('admin-name').textContent = admin?.name || 'Admin';
        renderAdminStats();
        renderAdminOrders();
        document.getElementById('logoutBtn')?.addEventListener('click', adminLogout);
      }
      break;
  }
  
  // Search functionality
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  
  if (searchForm && searchInput) {
    searchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      searchProducts(searchInput.value);
    });
  }
});
