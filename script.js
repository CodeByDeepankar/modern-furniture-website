// Product Data
const products = [
    {
        id: 1,
        name: "Modern Velvet Sofa",
        category: "living-room",
        price: 1299,
        originalPrice: 1599,
        image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500",
        badge: "Sale",
        rating: 4.8,
        reviews: 124
    },
    {
        id: 2,
        name: "Scandinavian Coffee Table",
        category: "living-room",
        price: 449,
        image: "https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=500",
        rating: 4.6,
        reviews: 89
    },
    {
        id: 3,
        name: "Minimalist Floor Lamp",
        category: "living-room",
        price: 299,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500",
        rating: 4.7,
        reviews: 56
    },
    {
        id: 4,
        name: "Luxury King Bed Frame",
        category: "bedroom",
        price: 1899,
        originalPrice: 2299,
        image: "https://images.unsplash.com/photo-1505693416388-b0346efee539?w=500",
        badge: "Sale",
        rating: 4.9,
        reviews: 203
    },
    {
        id: 5,
        name: "Modern Dresser",
        category: "bedroom",
        price: 799,
        image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500",
        rating: 4.5,
        reviews: 67
    },
    {
        id: 6,
        name: "Nightstand Set",
        category: "bedroom",
        price: 349,
        image: "https://images.unsplash.com/photo-1519996529931-28324d1a29b4?w=500",
        rating: 4.4,
        reviews: 45
    },
    {
        id: 7,
        name: "Extendable Dining Table",
        category: "dining",
        price: 1499,
        originalPrice: 1799,
        image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500",
        badge: "Sale",
        rating: 4.8,
        reviews: 156
    },
    {
        id: 8,
        name: "Set of 4 Dining Chairs",
        category: "dining",
        price: 699,
        image: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500",
        rating: 4.6,
        reviews: 98
    },
    {
        id: 9,
        name: "Sideboard Cabinet",
        category: "dining",
        price: 899,
        image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=500",
        rating: 4.7,
        reviews: 72
    },
    {
        id: 10,
        name: "Ergonomic Office Chair",
        category: "office",
        price: 599,
        image: "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?w=500",
        rating: 4.8,
        reviews: 234
    },
    {
        id: 11,
        name: "Standing Desk",
        category: "office",
        price: 899,
        originalPrice: 1099,
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=500",
        badge: "Sale",
        rating: 4.7,
        reviews: 167
    },
    {
        id: 12,
        name: "Bookshelf Unit",
        category: "office",
        price: 499,
        image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?w=500",
        rating: 4.5,
        reviews: 83
    }
];

// Cart State
let cart = [];

// DOM Elements
const productGrid = document.getElementById('productGrid');
const cartBtn = document.getElementById('cartBtn');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const filterBtns = document.querySelectorAll('.filter-btn');
const categoryCards = document.querySelectorAll('.category-card');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    initEventListeners();
});

// Render Products
function renderProducts(productsToRender) {
    productGrid.innerHTML = productsToRender.map(product => `
        <div class="product-card" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="action-btn add-to-wishlist" title="Add to Wishlist">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
                    </button>
                    <button class="action-btn quick-view" title="Quick View">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </button>
                    <button class="action-btn add-to-cart" title="Add to Cart">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category.replace('-', ' ')}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="current-price">$${product.price.toLocaleString()}</span>
                    ${product.originalPrice ? `<span class="original-price">$${product.originalPrice.toLocaleString()}</span>` : ''}
                </div>
                <div class="product-rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    <span>(${product.reviews} reviews)</span>
                </div>
            </div>
        </div>
    `).join('');

    // Add click handlers
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', handleAddToCart);
    });
}

// Event Listeners
function initEventListeners() {
    // Cart
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartFn);
    cartOverlay.addEventListener('click', closeCartFn);

    // Filter
    filterBtns.forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });

    // Categories
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            document.querySelector('[data-filter="' + category + '"]').click();
            document.getElementById('categories').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Newsletter
    document.getElementById('newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Thanks for subscribing!', 'success');
        e.target.reset();
    });

    // Checkout
    document.getElementById('checkoutBtn').addEventListener('click', handleCheckout);

    // Mobile Menu
    document.getElementById('mobileMenuBtn').addEventListener('click', toggleMobileMenu);

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                    document.querySelector('.nav-links').classList.remove('active');
                }
            }
        });
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.category-card, .product-card, .feature-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}

// Filter Products
function handleFilter(e) {
    const filter = e.target.dataset.filter;
    
    // Update active button
    filterBtns.forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');

    // Filter products
    if (filter === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === filter);
        renderProducts(filtered);
    }
}

// Cart Functions
function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCartFn() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ ...product, quantity });
    }

    updateCartUI();
    showToast(`${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Render cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <span class="cart-item-price">$${item.price.toLocaleString()}</span>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
            </div>
        `).join('');
    }

    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toLocaleString()}`;
}

function handleAddToCart(e) {
    const card = e.target.closest('.product-card');
    const productId = parseInt(card.dataset.id || card.querySelector('[data-category]')?.closest('.product-card')?.dataset.id);
    
    // Find product from rendered cards
    const productName = card.querySelector('.product-name').textContent;
    const product = products.find(p => p.name === productName);
    
    if (product) {
        addToCart(product.id);
    }
}

function handleCheckout() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showToast(`Order placed! Total: $${total.toLocaleString()}`, 'success');
    cart = [];
    updateCartUI();
    closeCartFn();
}

// Toast Notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            ${type === 'success' 
                ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
                : '<circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line>'
            }
        </svg>
        <span>${message}</span>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'toastSlide 0.4s ease reverse';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

// Mobile Menu
function toggleMobileMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
    document.querySelector('.mobile-menu-btn').classList.toggle('active');
}
