// Common functions
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function addToCart(productId) {
    const cart = getCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += 1;
    } else {
        const product = products.find(p => p.id === productId);
        cart.push({ ...product, quantity: 1 });
    }
    saveCart(cart);
}

function getWishlist() {
    return JSON.parse(localStorage.getItem('wishlist')) || [];
}

function saveWishlist(wishlist) {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function addToWishlist(productId) {
    const wishlist = getWishlist();
    const button = document.getElementById(`wishlist-btn-${productId}`);
    if (wishlist.includes(productId)) {
        // Remove from wishlist
        const updatedWishlist = wishlist.filter(id => id !== productId);
        saveWishlist(updatedWishlist);
        if (button) {
            button.className = 'btn btn-outline-secondary';
        }
    } else {
        // Add to wishlist
        wishlist.push(productId);
        saveWishlist(wishlist);
        if (button) {
            button.className = 'btn btn-secondary';
        }
    }
    if (typeof displayWishlist === 'function') {
        displayWishlist();
    }
}

// User management functions
function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

function signUpUser(name, email, password, phone) {
    const users = getUsers();
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        return false; // User already exists
    }
    const user = {
        name: name,
        email: email,
        phone: phone
    };
    users.push(user);
    saveUsers(users);
    localStorage.setItem('currentUser', JSON.stringify(user));
    return true;
}

function loginUser(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        return true;
    }
    return false; // User not found
}

function logoutUser() {
    localStorage.removeItem('currentUser');
}

function getCurrentUser() {
    return JSON.parse(localStorage.getItem('currentUser'));
}

function isLoggedIn() {
    return getCurrentUser() !== null;
}

// Product display and filtering functions
let filteredProducts = [...products];
let searchTerm = '';

function displayProducts(productsToDisplay) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    productGrid.innerHTML = '';
    productsToDisplay.forEach(product => {
        const card = document.createElement('div');
        card.className = 'col-md-3 mb-4';
        card.innerHTML = `
            <div class="card h-100" onclick="window.location.href='product.html?id=${product.id}'">
                <img src="${product.images[0]}" class="card-img-top" alt="${product.name}" style="height: 200px; object-fit: cover;">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <p class="card-text"><strong>$${product.price}</strong></p>
                    <div class="mb-2">
                        <span class="text-warning">${'★'.repeat(Math.floor(product.rating))}</span> ${product.rating} (${product.reviews} reviews)
                    </div>
                    <div class="mt-auto d-flex justify-content-between">
                        <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                        <button class="${getWishlist().includes(product.id) ? 'btn btn-secondary' : 'btn btn-outline-secondary'}" id="wishlist-btn-${product.id}" onclick="event.stopPropagation(); addToWishlist(${product.id})">Wishlist</button>
                    </div>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function filterProducts() {
    const checkedCategories = Array.from(document.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
    const maxPrice = document.getElementById('priceRange').value;
    filteredProducts = products.filter(product => {
        const categoryMatch = checkedCategories.length === 0 || checkedCategories.includes(product.category);
        const priceMatch = product.price <= maxPrice;
        const searchMatch = searchTerm === '' || product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
        return categoryMatch && priceMatch && searchMatch;
    });
    displayProducts(filteredProducts);
}

function sortProducts(sortType) {
    switch (sortType) {
        case 'price-low':
            filteredProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredProducts.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
        default:
            filteredProducts.sort((a, b) => b.reviews - a.reviews);
            break;
    }
}

function updatePriceValue() {
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    if (priceRange && priceValue) {
        priceValue.textContent = `$${priceRange.value}`;
        filterProducts();
    }
}

function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
    if (typeof displayCart === 'function') {
        displayCart();
    }
}

function removeFromWishlist(productId) {
    const wishlist = getWishlist();
    const updatedWishlist = wishlist.filter(id => id !== productId);
    saveWishlist(updatedWishlist);
    if (typeof displayWishlist === 'function') {
        displayWishlist();
    }
}

function searchProducts(term) {
    searchTerm = term;
    filterProducts();
}
