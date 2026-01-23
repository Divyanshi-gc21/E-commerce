// Home page specific JS
document.addEventListener('DOMContentLoaded', function() {
    const productCards = document.getElementById('productCards');
    const featuredProducts = products.slice(0, 4); // Show first 4 products

    featuredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'col-lg-3 col-md-4 mb-4';
        card.innerHTML = `
            <div class="card" onclick="window.location.href='product.html?id=${product.id}'">
                <img src="${product.images[0]}" class="card-img-top" alt="${product.name}">
                <div class="card-body">
                    <h5 class="card-title">${product.name}</h5>
                    <p class="card-text">${product.description}</p>
                    <p class="card-text"><strong>$${product.price}</strong></p>
                    <div class="mb-2">
                        <span class="text-warning">${'★'.repeat(Math.floor(product.rating))}</span> ${product.rating}
                    </div>
                    <div class="d-flex justify-content-between">
                        <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">Add to Cart</button>
                        <button class="${getWishlist().includes(product.id) ? 'btn btn-secondary' : 'btn btn-outline-secondary'}" id="wishlist-btn-${product.id}" onclick="event.stopPropagation(); addToWishlist(${product.id})">Wishlist</button>
                    </div>
                </div>
            </div>
        `;
        productCards.appendChild(card);
    });
});
