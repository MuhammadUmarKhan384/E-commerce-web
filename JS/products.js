document.addEventListener("DOMContentLoaded", function () {
    console.log('products.js loaded');
    // HTML uses id="product-container" (singular) — match that id
    const productsContainer = document.getElementById("product-container");

    if (!productsContainer) {
        console.warn('products.js: #product-container not found in DOM. Stopping script.');
        return;
    }

    fetch("https://fakestoreapi.com/products")
        .then(res => res.json())
        .then(products => {
            productsContainer.innerHTML = products.map(product => `
                <article class="card product-card">
                    <img src="${product.image}" alt="${product.title}">
                    <h3>${product.title.substring(0, 25)}...</h3>
                    <p class="muted">$${product.price}</p>
                    <button class="btn primary see-details" data-id="${product.id}">See Details</button>
                </article>
            `).join("");

            document.querySelectorAll(".see-details").forEach(btn => {
                btn.addEventListener("click", function () {
                    const productId = this.getAttribute("data-id");
                    window.location.href = `product.html?id=${productId}`;
                });
            });
        })
        .catch(err => {
            productsContainer.innerHTML = `<p style="color:red;">Failed to load products.</p>`;
            console.error(err);
        });
});
