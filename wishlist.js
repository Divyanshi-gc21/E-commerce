// Wishlist display functions
document.addEventListener('DOMContentLoaded', function() {
    displayWishlist();
});

function displayWishlist() {
    const wishlist = getWishlist();
    const wishlistItems = document.getElementById('wishlistItems');
    if (!wishlistItems) return;

    wishlistItems.innerHTML = '';

    if (wishlist.length === 0) {
        wishlistItems.innerHTML = '<p class="text-center">Your wishlist is empty.</p>';
        return;
    }

    wishlist.forEach(productId => {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'card mb-3';
        itemDiv.innerHTML = `
            <div class="card-body">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${product.images[0]}" class="img-fluid" alt="${product.name}" style="max-height: 80px;">
                    </div>
                    <div class="col-md-4">
                        <h5 class="card-title">${product.name}</h5>
                        <p class="card-text">${product.description}</p>
                    </div>
                    <div class="col-md-2">
                        <p class="card-text"><strong>$${product.price}</strong></p>
                    </div>
                    <div class="col-md-2">
                        <div class="mb-2">
                            <span class="text-warning">${'★'.repeat(Math.floor(product.rating))}</span> ${product.rating}
                        </div>
                    </div>
                    <div class="col-md-2 d-flex flex-column">
                        <button class="btn btn-primary btn-sm mb-2" style="width: 100px;" onclick="addToCart(${product.id})">Add to Cart</button>
                        <button class="btn btn-danger btn-sm" style="width: 100px;" onclick="removeFromWishlist(${product.id})">Remove</button>
                    </div>
                </div>
            </div>
        `;
        wishlistItems.appendChild(itemDiv);
    });
}
