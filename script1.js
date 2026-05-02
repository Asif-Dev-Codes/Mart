// ========================
// PRODUCTS - LUXURY COLLECTION
// ========================
let products = [
    {
        id: 1,
        name: "Royal Oak Chronograph",
        price: 12500,
        image: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?w=600&auto=format",
        description: "18K rose gold case, blue dial with “Grande Tapisserie” pattern, self-winding movement."
    },
    {
        id: 2,
        name: "Diamond Halo Engagement Ring",
        price: 8900,
        image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=600&auto=format",
        description: "2.0 carat round brilliant diamond with micro-pavé halo in platinum."
    },
    {
        id: 3,
        name: "Limited Edition Leather Tote",
        price: 3250,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format",
        description: "Hand-stitched Italian full-grain leather, 24k gold-plated hardware."
    },
    {
        id: 4,
        name: "South Sea Pearl Necklace",
        price: 5400,
        image: "https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=600&auto=format",
        description: "18-inch strand of 12-14mm golden South Sea pearls with diamond clasp."
    },
    {
        id: 5,
        name: "Skeleton Tourbillon Watch",
        price: 28700,
        image: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=600&auto=format",
        description: "Hand-wound skeleton movement, titanium case, sapphire crystal exhibition back."
    },
    {
        id: 6,
        name: "Cashmere & Silk Shawl",
        price: 950,
        image: "https://images.unsplash.com/photo-1601924582970-9238bcb495d9?w=600&auto=format",
        description: "70% cashmere, 30% silk, hand-rolled edges, limited edition artisan print."
    },
    {
        id: 7,
        name: "Cognac Leather Briefcase",
        price: 2100,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format",
        description: "Full-grain vegetable-tanned leather, solid brass locks, made in Italy."
    },
    {
        id: 8,
        name: "Emerald Cut Diamond Earrings",
        price: 6750,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&auto=format",
        description: "1.5 ct total weight emerald-cut diamonds set in 18K white gold."
    },
    {
        id: 9,
        name: "Automatic Moonphase Watch",
        price: 9800,
        image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&auto=format",
        description: "Moonphase complication, alligator leather strap, 40mm steel case."
    },
    {
        id: 10,
        name: "Saffiano Leather Wallet",
        price: 450,
        image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format",
        description: "Cross-grain textured leather, 8 card slots, RFID blocking."
    },
    {
        id: 11,
        name: "Ruby & Diamond Bracelet",
        price: 4200,
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&auto=format",
        description: "3 carat Burmese rubies with brilliant-cut diamonds in platinum."
    },
    {
        id: 12,
        name: "Vintage Chronograph Watch",
        price: 5600,
        image: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&auto=format",
        description: "Manual winding, reverse panda dial, brown leather strap."
    },
    {
        id: 13,
        name: "Monogram Canvas Travel Bag",
        price: 2450,
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format",
        description: "Coated canvas with natural cowhide leather trim, spacious interior."
    },
    {
        id: 14,
        name: "Sapphire Pendant Necklace",
        price: 3150,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&auto=format",
        description: "7 carat cushion-cut blue sapphire in 18K white gold setting."
    },
    {
        id: 15,
        name: "Dual Time Zone Watch",
        price: 7300,
        image: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&auto=format",
        description: "GMT function, ceramic bezel, automatic movement."
    },
    {
        id: 16,
        name: "Silk Twilly Scarf",
        price: 195,
        image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format",
        description: "100% silk, hand-rolled edges, exclusive horse motif design."
    },
    {
        id: 17,
        name: "Sterling Silver Cufflinks",
        price: 380,
        image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&auto=format",
        description: "Black onyx inlay, rhodium plated, classic oval shape."
    },
    {
        id: 18,
        name: "Rose Gold Aviator Sunglasses",
        price: 620,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format",
        description: "Polarized lenses, lightweight titanium frame, UV400 protection."
    },
    {
        id: 19,
        name: "Ceramic Dive Watch",
        price: 4800,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format",
        description: "300m water resistance, helium escape valve, luminous markers."
    },
    {
        id: 20,
        name: "Quilted Leather Crossbody",
        price: 1490,
        image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&auto=format",
        description: "Diamond quilting, adjustable chain strap, interior zip pocket."
    },
    {
        id: 21,
        name: "Opal & Diamond Ring",
        price: 2900,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format",
        description: "Ethiopian opal with diamond accents in 14K yellow gold."
    },
    {
        id: 22,
        name: "Minimalist Dress Watch",
        price: 1950,
        image: "https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8ZWxlZ2FudCUyMHdhdGNofGVufDB8fDB8fHww&w=600&auto=format",
        description: "Ultra-thin quartz movement, sunburst dial, Italian leather strap."
    },
    {
        id: 23,
        name: "Leather Gloves (Cashmere Lined)",
        price: 320,
        image: "https://media.istockphoto.com/id/1313976199/photo/close-up-on-male-hand-gripping-gearstick-of-a-manual-car-with-brown-leather-driver-gloves-on.webp?a=1&b=1&s=612x612&w=0&k=20&c=J2tL_EbxFqtDd5O3aGAkmhOdAGRUjRKtZS0Pd0DHYM0=&auto=format",
        description: "Lambskin leather, 100% cashmere lining, touchscreen compatible."
    },
    {
        id: 24,
        name: "Diamond Tennis Bracelet",
        price: 11200,
        image: "https://media.istockphoto.com/id/1011440748/photo/fancy-solitaire-american-diamond-bracelet-macro-closeup-image-with-black-background.webp?a=1&b=1&s=612x612&w=0&k=20&c=2BCi84vU3oGtzfwWcjZTVslzpwyZhkXYKU4HoadqnkQ=&auto=format",
        description: "5 carat total weight, round brilliant diamonds, 18K white gold."
    },
    {
        id: 25,
        name: "Pilot’s Chronograph Watch",
        price: 6400,
        image: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&auto=format",
        description: "Slide rule bezel, automatic movement, 46mm case."
    }
];

// ========================
// CART & APP STATE
// ========================
let cart = [];

// DOM Elements
const pages = document.querySelectorAll('.page');
const navLinks = document.querySelectorAll('nav a, .nav-icons a, .logo, .btn');
const cartCount = document.querySelector('.cart-count');
const productsGrid = document.querySelectorAll('.products-grid');
const cartItemsContainer = document.querySelector('.cart-items');
const adminProductsContainer = document.getElementById('admin-products');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('nav ul');

// ========================
// INITIALIZATION (FORCED HARDCODED PRODUCTS)
// ========================
//=====================================================

function initApp() {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('luxoraCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }

     const savedProducts = localStorage.getItem('luxoraProducts');
    if (savedProducts) {
        products = JSON.parse(savedProducts);
    } else {
        // First time – store the hardcoded list
        localStorage.setItem('luxoraProducts', JSON.stringify(products));
    }

    // IMPORTANT: ALWAYS use the hardcoded products array (ignore any saved products)
    // This ensures any changes you make to the products array appear immediately.
    // Save the current (hardcoded) array to localStorage for future reference.
    localStorage.setItem('luxoraProducts', JSON.stringify(products));

    // Render UI
    renderFeaturedProducts();
    renderAllProducts();
    renderAdminProducts();
    setupEventListeners();
    showPage('home');
}

// ========================
// RENDERING FUNCTIONS
// ========================
function renderFeaturedProducts() {
    const grid = productsGrid[0];
    if (!grid) return;
    const featured = products.slice(0, 4);
    grid.innerHTML = '';
    featured.forEach(p => grid.innerHTML += createProductCard(p));
    addCartEventListeners();
}

function renderAllProducts() {
    const grid = productsGrid[1];
    if (!grid) return;
    grid.innerHTML = '';
    products.forEach(p => grid.innerHTML += createProductCard(p));
    addCartEventListeners();
}

function createProductCard(p) {
    return `
        <div class="product-card">
            <div class="product-img">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
            </div>
            <div class="product-info">
                <h3 class="product-name">${p.name}</h3>
                <div class="product-price">$${p.price.toFixed(2)}</div>
                <p class="product-description">${p.description}</p>
                <button class="add-to-cart" data-id="${p.id}">Add to Cart</button>
            </div>
        </div>
    `;
}

function addCartEventListeners() {
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(e.target.getAttribute('data-id'));
            addToCart(id);
        });
    });
}

// ========================
// CART FUNCTIONS
// ========================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    localStorage.setItem('luxoraCart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${product.name} added to cart`);
}

function updateCartCount() {
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    cartCount.textContent = count;
}

function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Discover our luxury collection and add items to your cart</p>
                <a href="#" class="btn" data-page="products">SHOP NOW</a>
            </div>`;
        return;
    }
    cartItemsContainer.innerHTML = '';
    cart.forEach(item => {
        cartItemsContainer.innerHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
                <div class="cart-item-details">
                    <div class="cart-item-top">
                        <div>
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                        </div>
                        <button class="remove-item"><i class="fas fa-trash"></i></button>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-selector">
                            <button class="quantity-btn minus">-</button>
                            <span class="quantity">${item.quantity}</span>
                            <button class="quantity-btn plus">+</button>
                        </div>
                    </div>
                </div>
            </div>`;
    });
    addCartActionListeners();
    updateCartSummary();
}

function addCartActionListeners() {
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cartDiv = e.target.closest('.cart-item');
            const id = parseInt(cartDiv.getAttribute('data-id'));
            const isPlus = e.target.classList.contains('plus');
            updateCartItemQuantity(id, isPlus);
        });
    });
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const cartDiv = e.target.closest('.cart-item');
            const id = parseInt(cartDiv.getAttribute('data-id'));
            removeCartItem(id);
        });
    });
}

function updateCartItemQuantity(id, increase) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    if (increase) item.quantity += 1;
    else {
        if (item.quantity > 1) item.quantity -= 1;
        else { removeCartItem(id); return; }
    }
    localStorage.setItem('luxoraCart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function removeCartItem(id) {
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('luxoraCart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function updateCartSummary() {
    const subtotal = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// ========================
// CHECKOUT & PAYMENT
// ========================
function renderCheckout() {
    const container = document.querySelector('.checkout-summary .cart-items');
    container.innerHTML = '';
    if (cart.length === 0) { container.innerHTML = '<p>Your cart is empty</p>'; return; }
    cart.forEach(item => {
        container.innerHTML += `
            <div class="summary-row">
                <span>${item.name} x ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>`;
    });
    const subtotal = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;
    document.getElementById('checkout-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkout-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;
}

function processPayment() {
    const fullName = document.getElementById('fullname')?.value;
    const email = document.getElementById('email')?.value;
    const address = document.getElementById('address')?.value;
    if (!fullName || !email || !address) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    showNotification('Processing payment...');
    setTimeout(() => {
        document.getElementById('order-total').textContent = document.getElementById('checkout-total').textContent;
        document.getElementById('delivery-address').textContent = address;
        document.getElementById('order-num').textContent = Math.floor(1000 + Math.random() * 9000);
        const now = new Date();
        document.getElementById('order-date').textContent = now.toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' });
        cart = [];
        localStorage.removeItem('luxoraCart');
        updateCartCount();
        showPage('thankyou');
        showNotification('Payment processed successfully!');
    }, 2000);
}

// ========================
// ADMIN PANEL
// ========================
function renderAdminProducts() {
    adminProductsContainer.innerHTML = '';
    products.forEach(p => {
        adminProductsContainer.innerHTML += `
            <div class="admin-product-card" data-id="${p.id}">
                <div class="admin-product-img"><img src="${p.image}" alt="${p.name}"></div>
                <div class="admin-product-info">
                    <div class="admin-product-name">${p.name}</div>
                    <div class="admin-product-price">$${p.price.toFixed(2)}</div>
                </div>
                <div class="admin-product-actions">
                    <button class="admin-btn edit-btn" data-id="${p.id}">Edit</button>
                    <button class="admin-btn delete-btn" data-id="${p.id}">Delete</button>
                </div>
            </div>`;
    });
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', e => editProduct(parseInt(e.target.getAttribute('data-id'))));
    });
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', e => deleteProduct(parseInt(e.target.getAttribute('data-id'))));
    });
}

let currentEditId = null;
function addNewProduct() {
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const image = document.getElementById('product-image').value;
    const desc = document.getElementById('product-description').value;
    if (!name || !price || !image) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    if (currentEditId) {
        updateProduct(currentEditId);
        return;
    }
    const newId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;
    products.push({ id: newId, name, price, image, description: desc });
    localStorage.setItem('luxoraProducts', JSON.stringify(products));
    clearAdminForm();
    renderAllProducts();
    renderFeaturedProducts();
    renderAdminProducts();
    showNotification('Product added');
}

function editProduct(id) {
    const prod = products.find(p => p.id === id);
    if (!prod) return;
    currentEditId = id;
    document.getElementById('product-name').value = prod.name;
    document.getElementById('product-price').value = prod.price;
    document.getElementById('product-image').value = prod.image;
    document.getElementById('product-description').value = prod.description;
    document.getElementById('add-product-form').style.display = 'block';
    const saveBtn = document.getElementById('save-product');
    saveBtn.textContent = 'UPDATE PRODUCT';
    saveBtn.onclick = () => addNewProduct();
}

function updateProduct(id) {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return;
    products[index] = {
        id,
        name: document.getElementById('product-name').value,
        price: parseFloat(document.getElementById('product-price').value),
        image: document.getElementById('product-image').value,
        description: document.getElementById('product-description').value
    };
    localStorage.setItem('luxoraProducts', JSON.stringify(products));
    clearAdminForm();
    renderAllProducts();
    renderFeaturedProducts();
    renderAdminProducts();
    showNotification('Product updated');
}

function deleteProduct(id) {
    if (!confirm('Delete this product?')) return;
    const productName = products.find(p => p.id === id)?.name;
    products = products.filter(p => p.id !== id);
    localStorage.setItem('luxoraProducts', JSON.stringify(products));
    renderAllProducts();
    renderFeaturedProducts();
    renderAdminProducts();
    showNotification(`${productName} deleted`);
}

function clearAdminForm() {
    document.getElementById('product-name').value = '';
    document.getElementById('product-price').value = '';
    document.getElementById('product-image').value = '';
    document.getElementById('product-description').value = '';
    document.getElementById('add-product-form').style.display = 'none';
    currentEditId = null;
    const saveBtn = document.getElementById('save-product');
    saveBtn.textContent = 'SAVE PRODUCT';
    saveBtn.onclick = () => addNewProduct();
}

// ========================
// NAVIGATION & HELPERS
// ========================
function showPage(pageName) {
    pages.forEach(p => p.classList.remove('active'));
    document.getElementById(pageName).classList.add('active');
    if (pageName === 'cart') renderCart();
    if (pageName === 'checkout') renderCheckout();
}

function setupEventListeners() {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page) { showPage(page); navMenu?.classList.remove('active'); }
        });
    });
    hamburger?.addEventListener('click', () => navMenu?.classList.toggle('active'));
    document.getElementById('add-product-toggle')?.addEventListener('click', () => {
        const form = document.getElementById('add-product-form');
        if (form) form.style.display = form.style.display === 'none' ? 'block' : 'none';
    });
    document.getElementById('pay-now')?.addEventListener('click', processPayment);
}

function showNotification(msg, type = 'success') {
    const old = document.querySelector('.notification');
    if (old) old.remove();
    const n = document.createElement('div');
    n.className = `notification ${type}`;
    n.textContent = msg;
    Object.assign(n.style, {
        position: 'fixed', top: '20px', right: '20px', padding: '15px 25px',
        background: type === 'success' ? 'rgba(40,167,69,0.9)' : 'rgba(220,53,69,0.9)',
        color: 'white', borderRadius: '8px', zIndex: '2000', boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        animation: 'slideIn 0.3s ease, fadeOut 0.3s ease 2.7s'
    });
    document.body.appendChild(n);
    setTimeout(() => n.remove(), 3000);
}

// Start the app
document.addEventListener('DOMContentLoaded', initApp);