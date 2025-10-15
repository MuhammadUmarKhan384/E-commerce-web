document.addEventListener("DOMContentLoaded", function () {
    console.log('product.js loaded');
    const params = new URLSearchParams(window.location.search);
    const productId = params.get("id");
    const detailContainer = document.getElementById("product-detail");

    if (!detailContainer) {
        console.warn('product.js: #product-detail element not found in DOM.');
        return;
    }

    if (!productId) {
        detailContainer.innerHTML = "<p>No product found.</p>";
        return;
    }

    fetch(`https://fakestoreapi.com/products/${productId}`)
        .then(res => res.json())
        .then(product => {
            detailContainer.innerHTML = `
                <div class="detail-card">
                    <div class="detail-left">
                        <img src="${product.image}" alt="${product.title}">
                    </div>
                    <div class="detail-right">
                        <h2>${product.title}</h2>
                        <p class="muted">${product.category.toUpperCase()}</p>
                        <p>${product.description}</p>
                        <h3 class="price">$${product.price}</h3>
                        <button class="btn primary">Add to Cart</button>
                    </div>
                </div>
            `;
        })
        .catch(err => {
            detailContainer.innerHTML = "<p style='color:red;'>Error loading product details.</p>";
            console.error(err);
        });
});
