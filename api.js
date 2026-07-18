// Fetch products from Flask API
fetch("http://127.0.0.1:5000/products")
.then(response => response.json())
.then(products => {
    const container = document.getElementById("product-container");
    container.innerHTML = "";
    products.forEach(product => {
        container.innerHTML += `
        <div class="product-card">
            <img src="images/${product.image}" alt="${product.product_name}">
            <h3>${product.product_name}</h3>
            <p>₹${product.price}</p>
            <button
                class="add-to-cart"
                data-product="${product.product_name}">
                Add to Cart
            </button>
        </div>
        `;
    });
})
.catch(error => {

    console.error("Error fetching products:", error);

});