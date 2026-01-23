// Cart display functions
document.addEventListener('DOMContentLoaded', function() {
    displayCart();
});

function displayCart() {
    const cart = getCart();
    const cartItems = document.getElementById('cartItems');
    const totalPrice = document.getElementById('totalPrice');

    if (!cartItems || !totalPrice) return;

    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center">Your cart is empty.</p>';
        totalPrice.textContent = '0.00';
        return;
    }

    let total = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemDiv = document.createElement('div');
        itemDiv.className = 'card mb-3';
        itemDiv.innerHTML = `
            <div class="card-body">
                <div class="row align-items-center">
                    <div class="col-md-2">
                        <img src="${item.images[0]}" class="img-fluid" alt="${item.name}" style="max-height: 80px;">
                    </div>
                    <div class="col-md-4">
                        <h5 class="card-title">${item.name}</h5>
                        <p class="card-text">${item.description}</p>
                    </div>
                    <div class="col-md-2">
                        <p class="card-text"><strong>$${item.price}</strong></p>
                    </div>
                    <div class="col-md-2 mb-3">
                        <div class="input-group" style="max-width: 120px;">
                            <button class="btn btn-outline-secondary btn-sm" style="width: 30px;" onclick="changeQuantity(${item.id}, -1)">-</button>
                            <input type="text" class="form-control text-center" value="${item.quantity}" readonly style="max-width: 40px;">
                            <button class="btn btn-outline-secondary btn-sm" style="width: 30px;" onclick="changeQuantity(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <div class="col-md-2">
                        <button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `;
        cartItems.appendChild(itemDiv);
    });

    totalPrice.textContent = total.toFixed(2);
}

function changeQuantity(productId, delta) {
    const cart = getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart(cart);
            displayCart();
        }
    }
}
