# E-Shop - E-Commerce Website

A modern, responsive e-commerce website built with HTML, CSS, and JavaScript. This project provides a complete online shopping experience with product browsing, cart management, checkout, and user authentication.

## Features

- **Product Catalog**: Browse products with categories, search, and filtering options
- **Product Details**: View detailed product information with images and ratings
- **Shopping Cart**: Add, remove, and manage items in the cart
- **Wishlist**: Save favorite products for later
- **User Authentication**: Sign up, login, and user profile management
- **Checkout Process**: Secure checkout with order summary and confirmation
- **Order History**: View past orders in the user profile
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Local Storage**: Persistent data storage for cart, wishlist, and user sessions

## Technologies Used

- **Frontend**: HTML5, CSS3, Bootstrap 5, JavaScript (ES6+)
- **Icons**: Font Awesome
- **Animations**: Canvas Confetti for order success
- **Data Storage**: Browser Local Storage
- **Responsive Framework**: Bootstrap Grid System

## Project Structure

```
E-Shop/
├── index.html              # Home page with featured products
├── product-list.html       # Product catalog with filters
├── product.html            # Individual product details
├── cart.html               # Shopping cart page
├── checkout.html           # Checkout and payment page
├── order-success.html      # Order confirmation page
├── profile.html            # User profile and order history
├── login.html              # User login page
├── signup.html             # User registration page
├── forgot-password.html    # Password recovery
├── reset-password.html     # Password reset
├── verify.html             # Email verification
├── wishlist.html           # User wishlist
├── styles.css              # Custom CSS styles
├── data.js                 # Product data and sample data
├── script.js               # Common JavaScript functions
├── home.js                 # Home page specific scripts
├── product-list.js         # Product list page scripts
├── product.js              # Product details page scripts
├── cart.js                 # Cart management scripts
├── checkout.js             # Checkout process scripts
├── order-success.js        # Order success page scripts
├── wishlist.js             # Wishlist management scripts
├── TODO.md                 # Project tasks and progress
└── README.md               # Project documentation
```

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/e-shop.git
   cd e-shop
   ```

2. Open the project in your browser:
   - Open `index.html` in your web browser
   - No server setup required as it uses local storage

## Usage

1. **Browse Products**: Visit the home page or product list to explore available items
2. **Search & Filter**: Use the search bar and filters to find specific products
3. **Add to Cart**: Click "Add to Cart" on any product to add it to your shopping cart
4. **Manage Cart**: View and modify items in your cart
5. **Checkout**: Proceed to checkout, enter shipping details, and place your order
6. **User Account**: Sign up for an account to access wishlist and order history

## Key Features Explained

### Product Management
- Products are stored in `data.js` with details like name, price, images, ratings, and categories
- Dynamic product display with responsive card layouts
- Product filtering by category, price range, and search terms

### Cart Functionality
- Add/remove products from cart
- Quantity management
- Persistent cart data using local storage
- Cart total calculation

### Checkout Process
- Shipping address input
- Payment method selection (COD, UPI, Card)
- Order summary with all details
- Order confirmation with unique order ID

### User System
- User registration and login
- Profile management
- Order history tracking
- Wishlist functionality

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Future Enhancements

- [ ] Backend integration with database
- [ ] Payment gateway integration
- [ ] User reviews and ratings system
- [ ] Admin panel for product management
- [ ] Email notifications
- [ ] Multi-language support
- [ ] Advanced search and recommendations

## Contact

For questions or support, please contact the development team.
