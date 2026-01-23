document.addEventListener('DOMContentLoaded', function() {
    // Initialize price range
    const priceRange = document.getElementById('priceRange');
    priceRange.addEventListener('input', updatePriceValue);

    // Initialize category filters
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => {
        cb.addEventListener('change', filterProducts);
    });

    // Initialize sort select
    const sortSelect = document.getElementById('sortSelect');
    sortSelect.addEventListener('change', function() {
        sortProducts(this.value);
        displayProducts(filteredProducts);
    });

    // Initialize search
    const searchForm = document.querySelector('form.d-flex');
    searchForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        searchProducts(searchTerm);
    });

    // Sort by popular by default
    sortProducts('popular');
    displayProducts(filteredProducts);

    // Update price value display
    updatePriceValue();
});
