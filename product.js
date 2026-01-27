document.addEventListener('DOMContentLoaded', function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    currentProduct = products.find(p => p.id === productId);

    if (currentProduct) {
        displayProductDetail(currentProduct);
        displayRelatedProducts(currentProduct);
    } else {
        document.querySelector('.container').innerHTML = '<h2>Product not found</h2>';
    }
});

function displayProductDetail(product) {
    // Product Image Gallery
    const gallery = document.getElementById('productImageGallery');
    gallery.innerHTML = `
        <img src="${product.images[0]}" class="img-fluid" alt="${product.name}">
    `;

    // Product Info
    const info = document.getElementById('productInfo');
    info.innerHTML = `
        <h2>${product.name}</h2>
        <p class="text-muted">${product.category}</p>
    `;

    // Price & Offers
    const priceOffers = document.getElementById('priceOffers');
    let offerText = '';
    if (product.price > 100) {
        offerText = 'Free shipping on this item';
    } else if (product.category === 'electronics') {
        offerText = 'Extended warranty available';
    } else {
        offerText = 'Free shipping on orders over $50';
    }
    priceOffers.innerHTML = `
        <h3 class="text-success">$${product.price}</h3>
        <p>${offerText}</p>
    `;

    // Rating & Reviews
    const ratingReviews = document.getElementById('ratingReviews');
    ratingReviews.innerHTML = `
        <div class="d-flex align-items-center">
            <div class="me-2">
                ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
            </div>
            <span>${product.rating} (${product.reviews} reviews)</span>
        </div>
    `;

    // Description
    document.getElementById('productDescription').textContent = product.description;

    // Product Details
    const detailsContainer = document.getElementById('productDetails');
    if (product.details) {
        let detailsHtml = '<h4>Product Details</h4><table class="table table-striped"><tbody>';
        for (const [key, value] of Object.entries(product.details)) {
            if (key !== 'features') {
                if (Array.isArray(value)) {
                    detailsHtml += `<tr><td><strong>${key}</strong></td><td>${value.join(', ')}</td></tr>`;
                } else {
                    detailsHtml += `<tr><td><strong>${key}</strong></td><td>${value}</td></tr>`;
                }
            }
        }
        detailsHtml += '</tbody></table>';
        detailsContainer.innerHTML = detailsHtml;
    } else {
        detailsContainer.innerHTML = '';
    }
}

function displayRelatedProducts(product) {
    const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
    const relatedContainer = document.getElementById('relatedProducts');

    related.forEach(p => {
        const card = document.createElement('div');
        card.className = 'col-md-3 mb-3';
        card.innerHTML = `
            <div class="card h-100">
                <img src="${p.images[0]}" class="card-img-top" alt="${p.name}">
                <div class="card-body">
                    <h6 class="card-title">${p.name}</h6>
                    <p class="card-text">$${p.price}</p>
                    <a href="product.html?id=${p.id}" class="btn btn-primary btn-sm">View Details</a>
                </div>
            </div>
        `;
        relatedContainer.appendChild(card);
    });
}

function buyNow() {
    if (!isLoggedIn()) {
        if (getUsers().length === 0) {
            window.location.href = 'signup.html';
        } else {
            window.location.href = 'login.html';
        }
    } else {
        window.location.href = 'checkout.html';
    }
}
