// Order Success page functions
document.addEventListener('DOMContentLoaded', function() {
    displayOrderDetails();
});

function displayOrderDetails() {
    const orderDetails = JSON.parse(sessionStorage.getItem('orderDetails'));

    if (!orderDetails) {
        // If no order details, redirect to home
        window.location.href = 'index.html';
        return;
    }

    // Display Order ID
    document.getElementById('orderId').textContent = orderDetails.orderId;

    // Display Order Date
    const orderDate = new Date(orderDetails.date).toLocaleDateString();
    document.getElementById('orderDate').textContent = orderDate;

    // Display Payment Method
    document.getElementById('paymentMethod').textContent = orderDetails.paymentMethod.charAt(0).toUpperCase() + orderDetails.paymentMethod.slice(1);

    // Display Delivery Address
    const address = orderDetails.deliveryAddress;
    document.getElementById('deliveryAddress').innerHTML = `
        ${address.address}
    `;

    // Display Ordered Products
    const productsContainer = document.getElementById('orderedProducts');
    let subtotal = 0;
    orderDetails.products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'd-flex align-items-center py-3 border-bottom';
        const itemTotal = product.price * product.quantity;
        subtotal += itemTotal;

        // Get full product details from products array
        const fullProduct = products.find(p => p.id === product.id) || product;

        productDiv.innerHTML = `
            <div class="d-flex align-items-center flex-grow-1">
                <img src="${fullProduct.images ? fullProduct.images[0] : 'placeholder.jpg'}" alt="${product.name}" class="me-3" style="width: 60px; height: 60px; object-fit: cover; border-radius: 5px;">
                <div class="flex-grow-1">
                    <h6 class="my-0">${product.name}</h6>
                    <p class="mb-1 text-muted small">${fullProduct.description ? fullProduct.description.substring(0, 100) + '...' : ''}</p>
                    <small class="text-muted">Category: ${fullProduct.category || 'N/A'} | Rating: ${fullProduct.rating || 'N/A'} (${fullProduct.reviews || 0} reviews)</small><br>
                    <small class="text-muted">Quantity: ${product.quantity} | Unit Price: $${product.price.toFixed(2)}</small>
                </div>
            </div>
            <div class="text-end">
                <span class="fw-bold">$${itemTotal.toFixed(2)}</span>
            </div>
        `;
        productsContainer.appendChild(productDiv);
    });

    // Calculate shipping and tax like in checkout
    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const totalAmount = subtotal + shipping + tax;

    // Display amounts
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('totalAmount').textContent = `$${totalAmount.toFixed(2)}`;

    // Generate Tracking Number (for demo purposes)
    const trackingNumber = 'TRK-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    document.getElementById('trackingNumber').textContent = trackingNumber;

    // Clear the session storage after displaying
    sessionStorage.removeItem('orderDetails');
}

function trackOrder() {
    const trackingNumber = document.getElementById('trackingNumber').textContent;
    alert(`Tracking your order with number: ${trackingNumber}\n\nYour order is being processed and will be shipped soon. You will receive an email update when it ships.`);
}
