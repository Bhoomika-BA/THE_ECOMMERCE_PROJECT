async function loadProducts() {

    const response =
        await fetch("http://127.0.0.1:5000/products");

    const products = await response.json();

    const container =
        document.getElementById("product-container");

    container.innerHTML = "";

    products.forEach(product => {

        container.innerHTML += `
            <div class="product-card">

                <img src="images/${product.image}"
                     alt="${product.product_name}">

                <h3>${product.product_name}</h3>

                <p>₹${product.price}</p>

                <button onclick="addToCart(${product.product_id},
                    '${product.product_name}',
                    ${product.price})">

                    Add to Cart

                </button>

            </div>
        `;
    });
}

function addToCart(id, name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        id: id,
        name: name,
        price: Number(price)
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    // Update cart number immediately
    let counter = document.getElementById("cart-count");

    if (counter) {
        counter.textContent = cart.length;
    }

    alert(name + " added to cart!");
}

// Load cart count when page opens
function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let counter = document.getElementById("cart-count");

    if (counter) {
        counter.textContent = cart.length;
    }
}

loadProducts();
updateCartCount();
fetch("http://127.0.0.1:5000/products")
.then(response => response.json())
.then(data => {
    console.log(data);
})
.catch(error => console.error(error));