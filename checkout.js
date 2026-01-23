// Checkout page functions
document.addEventListener('DOMContentLoaded', function() {
    displayOrderSummary();
    setupPaymentMethodHandlers();
    loadShippingDetails();
    // Initialize button visibility based on default selection (COD)
    showPaymentFields('cod');
});

function setupPaymentMethodHandlers() {
    console.log('Setting up payment method handlers');
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    paymentMethods.forEach(method => {
        method.addEventListener('click', function() {
            console.log('Payment method clicked: ' + this.value);
            showPaymentFields(this.value);
        });
    });
}

function showPaymentFields(method) {
    const upiFields = document.getElementById('upiFields');
    const cardFields = document.getElementById('cardFields');
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    const payNowBtn = document.getElementById('payNowBtn');

    if (method === 'upi') {
        upiFields.style.display = 'block';
        cardFields.style.display = 'none';
        placeOrderBtn.style.display = 'none';
        payNowBtn.style.display = 'block';
    } else if (method === 'card') {
        upiFields.style.display = 'none';
        cardFields.style.display = 'block';
        placeOrderBtn.style.display = 'none';
        payNowBtn.style.display = 'block';
    } else {
        upiFields.style.display = 'none';
        cardFields.style.display = 'none';
        placeOrderBtn.style.display = 'block';
        payNowBtn.style.display = 'none';
    }
}

function displayOrderSummary() {
    const cart = getCart();
    const orderItems = document.getElementById('orderItems');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const taxElement = document.getElementById('tax');
    const totalElement = document.getElementById('total');

    orderItems.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'd-flex justify-content-between mb-2';
        itemDiv.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        `;
        orderItems.appendChild(itemDiv);
        subtotal += item.price * item.quantity;
    });

    const shipping = subtotal > 50 ? 0 : 5.99;
    const tax = subtotal * 0.08;
    const total = subtotal + shipping + tax;

    subtotalElement.textContent = `$${subtotal.toFixed(2)}`;
    shippingElement.textContent = `$${shipping.toFixed(2)}`;
    taxElement.textContent = `$${tax.toFixed(2)}`;
    totalElement.textContent = `$${total.toFixed(2)}`;
}

function placeOrder() {
    const shippingForm = document.getElementById('shippingForm');
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    if (!shippingForm.checkValidity()) {
        alert('Please fill in all required shipping fields.');
        return;
    }

    // Save shipping details
    saveShippingDetails();

    if (paymentMethod === 'upi') {
        const upiId = document.getElementById('upiId').value.trim();
        if (!upiId) {
            alert('Please enter your UPI ID.');
            return;
        }
    } else if (paymentMethod === 'card') {
        const cardNumber = document.getElementById('cardNumber').value.trim();
        const expiryDate = document.getElementById('expiryDate').value.trim();
        const cvv = document.getElementById('cvv').value.trim();
        const cardName = document.getElementById('cardName').value.trim();
        if (!cardNumber || !expiryDate || !cvv || !cardName) {
            alert('Please fill in all card details.');
            return;
        }
    }

    // Store order details for success page and order history
    const orderDetails = {
        orderId: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
        date: new Date().toISOString(),
        deliveryAddress: {
            address: document.getElementById('address').value
        },
        products: getCart(),
        paymentMethod: paymentMethod,
        status: 'Confirmed'
    };
    sessionStorage.setItem('orderDetails', JSON.stringify(orderDetails));

    // Save order to order history
    const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    orderHistory.push(orderDetails);
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    // In a real application, you would send this data to a server
    // Clear the cart
    localStorage.removeItem('cart');

    // Redirect to order success page
    console.log('Redirecting to order-success.html');
    window.location.href = 'order-success.html';
}

function loadShippingDetails() {
    const savedDetails = localStorage.getItem('shippingDetails');
    if (savedDetails) {
        const details = JSON.parse(savedDetails);
        document.getElementById('address').value = details.address || '';
    }

    // Disable inputs by default
    document.getElementById('address').disabled = true;
}

function saveShippingDetails() {
    const shippingDetails = {
        address: document.getElementById('address').value
    };
    localStorage.setItem('shippingDetails', JSON.stringify(shippingDetails));
}

function toggleEditAddress() {
    const addressInput = document.getElementById('address');
    const editBtn = document.getElementById('editAddressBtn');
    const isEditing = editBtn.textContent === 'Save';

    if (isEditing) {
        // Save the details
        saveShippingDetails();
        editBtn.textContent = 'Edit';
        addressInput.disabled = true;
    } else {
        // Enable editing
        editBtn.textContent = 'Save';
        addressInput.disabled = false;
    }
}
