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

// Initialize cart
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

// Initialize the app
function initApp() {
    // Load cart (same as before)
    const savedCart = localStorage.getItem('luxoraCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }

    // Load previously saved products (including admin-added ones)
    const savedProducts = localStorage.getItem('luxoraProducts');
    if (savedProducts) {
        const oldProducts = JSON.parse(savedProducts);
        // Merge: for each product from hardcoded array, update its properties (price, image, description)
        // but keep any products that exist only in savedProducts (admin-added).
        const merged = [...products]; // start with hardcoded
        oldProducts.forEach(old => {
            const existingIndex = merged.findIndex(p => p.id === old.id);
            if (existingIndex !== -1) {
                // Update hardcoded product with any new fields from hardcoded (image, price, etc.)
                // Actually we want the hardcoded version to take precedence, so do nothing here.
                // But if the product exists only in oldProducts (admin-added), push it.
            } else {
                merged.push(old);
            }
        });
        products = merged;
    } else {
        // First time – save the hardcoded products
        localStorage.setItem('luxoraProducts', JSON.stringify(products));
    }

    // Now products contains both hardcoded (with latest changes) and admin-added items
    // Important: ensure unique IDs when adding new products in admin panel.

    renderFeaturedProducts();
    renderAllProducts();
    renderAdminProducts();
    setupEventListeners();
    showPage('home');
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('data-page');
            if (page) {
                showPage(page);
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                }
            }
        });
    });

    // Hamburger menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Admin panel
    document.getElementById('add-product-toggle').addEventListener('click', () => {
        const form = document.getElementById('add-product-form');
        form.style.display = form.style.display === 'none' ? 'block' : 'none';
    });

    document.getElementById('save-product').addEventListener('click', addNewProduct);

    // Checkout
    document.getElementById('pay-now').addEventListener('click', processPayment);
}

// Show specific page
function showPage(pageName) {
    // Hide all pages
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show requested page
    document.getElementById(pageName).classList.add('active');

    // Special rendering for certain pages
    if (pageName === 'cart') {
        renderCart();
    } else if (pageName === 'checkout') {
        renderCheckout();
    }
}

// Render featured products on home page
function renderFeaturedProducts() {
    const featuredProducts = products.slice(0, 4);
    const grid = productsGrid[0];
    grid.innerHTML = '';

    featuredProducts.forEach(product => {
        grid.innerHTML += createProductCard(product);
    });

    // Add event listeners to add-to-cart buttons
    addCartEventListeners();
}

// Render all products on products page
function renderAllProducts() {
    const grid = productsGrid[1];
    grid.innerHTML = '';

    products.forEach(product => {
        grid.innerHTML += createProductCard(product);
    });

    // Add event listeners to add-to-cart buttons
    addCartEventListeners();
}

// Create product card HTML
function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">$${product.price.toFixed(2)}</div>
                <p class="product-description">${product.description}</p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        </div>
    `;
}

// Add event listeners to add-to-cart buttons
function addCartEventListeners() {
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            addToCart(productId);
        });
    });
}

// Add product to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    // Update localStorage
    localStorage.setItem('luxoraCart', JSON.stringify(cart));

    // Update cart count
    updateCartCount();

    // Show notification
    showNotification(`${product.name} added to cart`);
}

// Update cart count in navbar
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = count;
}

// Render cart page
function renderCart() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Discover our luxury collection and add items to your cart</p>
                <a href="#" class="btn" data-page="products">SHOP NOW</a>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = '';

    cart.forEach(item => {
        cartItemsContainer.innerHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-img">
                    <img src="${item.image}" alt="${item.name}">
                </div>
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
            </div>
        `;
    });

    // Add event listeners for cart actions
    addCartActionListeners();

    // Update cart summary
    updateCartSummary();
}

// Add event listeners for cart actions
function addCartActionListeners() {
    // Quantity buttons
    document.querySelectorAll('.quantity-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const cartItem = e.target.closest('.cart-item');
            const itemId = parseInt(cartItem.getAttribute('data-id'));
            const isPlus = e.target.classList.contains('plus');

            updateCartItemQuantity(itemId, isPlus);
        });
    });

    // Remove buttons
    document.querySelectorAll('.remove-item').forEach(button => {
        button.addEventListener('click', (e) => {
            const cartItem = e.target.closest('.cart-item');
            const itemId = parseInt(cartItem.getAttribute('data-id'));

            removeCartItem(itemId);
        });
    });
}

// Update cart item quantity
function updateCartItemQuantity(itemId, isPlus) {
    const cartItem = cart.find(item => item.id === itemId);
    if (!cartItem) return;

    if (isPlus) {
        cartItem.quantity += 1;
    } else {
        if (cartItem.quantity > 1) {
            cartItem.quantity -= 1;
        } else {
            removeCartItem(itemId);
            return;
        }
    }

    // Update localStorage
    localStorage.setItem('luxoraCart', JSON.stringify(cart));

    // Re-render cart
    renderCart();

    // Update cart count
    updateCartCount();
}

// Remove item from cart
function removeCartItem(itemId) {
    cart = cart.filter(item => item.id !== itemId);

    // Update localStorage
    localStorage.setItem('luxoraCart', JSON.stringify(cart));

    // Re-render cart
    renderCart();

    // Update cart count
    updateCartCount();

    // Show notification
    const product = products.find(p => p.id === itemId);
    if (product) {
        showNotification(`${product.name} removed from cart`);
    }
}

// Update cart summary
function updateCartSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Render checkout page
function renderCheckout() {
    const checkoutItems = document.querySelector('.checkout-summary .cart-items');
    checkoutItems.innerHTML = '';

    if (cart.length === 0) {
        checkoutItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    cart.forEach(item => {
        checkoutItems.innerHTML += `
            <div class="summary-row">
                <span>${item.name} x ${item.quantity}</span>
                <span>$${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `;
    });

    // Update checkout summary
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const total = subtotal + tax;

    document.getElementById('checkout-subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('checkout-tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('checkout-total').textContent = `$${total.toFixed(2)}`;
}

// Process payment
function processPayment() {
    // Simple validation
    const fullName = document.getElementById('fullname').value;
    const email = document.getElementById('email').value;
    const address = document.getElementById('address').value;

    if (!fullName || !email || !address) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Simulate Stripe payment processing
    showNotification('Processing payment...');

    setTimeout(() => {
        // Save order details
        const orderTotal = document.getElementById('checkout-total').textContent;
        const deliveryAddress = document.getElementById('address').value;

        document.getElementById('order-total').textContent = orderTotal;
        document.getElementById('delivery-address').textContent = deliveryAddress;

        // Generate random order number
        document.getElementById('order-num').textContent = Math.floor(1000 + Math.random() * 9000);

        // Set current date
        const now = new Date();
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        document.getElementById('order-date').textContent = now.toLocaleDateString('en-US', options);

        // Clear cart
        cart = [];
        localStorage.removeItem('luxoraCart');
        updateCartCount();

        // Show thank you page
        showPage('thankyou');

        // Show success notification
        showNotification('Payment processed successfully!');
    }, 2000);
}

// Render admin products
function renderAdminProducts() {
    adminProductsContainer.innerHTML = '';

    products.forEach(product => {
        adminProductsContainer.innerHTML += `
            <div class="admin-product-card" data-id="${product.id}">
                <div class="admin-product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="admin-product-info">
                    <div class="admin-product-name">${product.name}</div>
                    <div class="admin-product-price">$${product.price.toFixed(2)}</div>
                </div>
                <div class="admin-product-actions">
                    <button class="admin-btn edit-btn" data-id="${product.id}">Edit</button>
                    <button class="admin-btn delete-btn" data-id="${product.id}">Delete</button>
                </div>
            </div>
        `;
    });

    // Add event listeners for admin actions
    document.querySelectorAll('.edit-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            editProduct(productId);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-id'));
            deleteProduct(productId);
        });
    });
}

// Add new product
function addNewProduct() {
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const image = document.getElementById('product-image').value;
    const description = document.getElementById('product-description').value;

    if (!name || !price || !image) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    const newProduct = {
        id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
        name,
        price,
        image,
        description
    };

    products.push(newProduct);
    localStorage.setItem('luxoraProducts', JSON.stringify(products));

    // Clear form
    document.getElementById('product-name').value = '';
    document.getElementById('product-price').value = '';
    document.getElementById('product-image').value = '';
    document.getElementById('product-description').value = '';

    // Update products display
    renderAllProducts();
    renderFeaturedProducts();
    renderAdminProducts();

    // Show notification
    showNotification('Product added successfully');
}

// Edit product (placeholder - would show in form)
function editProduct(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // For this demo, we'll just show a notification
    showNotification(`Editing ${product.name}...`);

    // In a real implementation, we would populate the form with product data
    document.getElementById('add-product-form').style.display = 'block';
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-image').value = product.image;
    document.getElementById('product-description').value = product.description;

    // Change button to update
    const saveBtn = document.getElementById('save-product');
    saveBtn.textContent = 'UPDATE PRODUCT';
    saveBtn.onclick = function () {
        updateProduct(productId);
    };
}

// Update product
function updateProduct(productId) {
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const image = document.getElementById('product-image').value;
    const description = document.getElementById('product-description').value;

    if (!name || !price || !image) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        products[productIndex] = {
            id: productId,
            name,
            price,
            image,
            description
        };

        localStorage.setItem('luxoraProducts', JSON.stringify(products));

        // Reset form
        document.getElementById('product-name').value = '';
        document.getElementById('product-price').value = '';
        document.getElementById('product-image').value = '';
        document.getElementById('product-description').value = '';
        document.getElementById('add-product-form').style.display = 'none';

        // Change button back to save
        const saveBtn = document.getElementById('save-product');
        saveBtn.textContent = 'SAVE PRODUCT';
        saveBtn.onclick = addNewProduct;

        // Update products display
        renderAllProducts();
        renderFeaturedProducts();
        renderAdminProducts();

        // Show notification
        showNotification('Product updated successfully');
    }
}

// Delete product
function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    const productIndex = products.findIndex(p => p.id === productId);
    if (productIndex !== -1) {
        const productName = products[productIndex].name;
        products.splice(productIndex, 1);
        localStorage.setItem('luxoraProducts', JSON.stringify(products));

        // Update products display
        renderAllProducts();
        renderFeaturedProducts();
        renderAdminProducts();

        // Show notification
        showNotification(`${productName} deleted successfully`);
    }
}

// Show notification
function showNotification(message, type = 'success') {
    // Remove existing notification if any
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Position notification
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 25px';
    notification.style.background = type === 'success' ? 'rgba(40, 167, 69, 0.9)' : 'rgba(220, 53, 69, 0.9)';
    notification.style.color = 'white';
    notification.style.borderRadius = '8px';
    notification.style.zIndex = '2000';
    notification.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    notification.style.animation = 'slideIn 0.3s ease, fadeOut 0.3s ease 2.7s';

    // Remove notification after animation
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);
