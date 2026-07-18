// Load all cart items from the Flask backend
async function loadCart() {

    try {

        const response = await fetch("http://127.0.0.1:5000/cart");

        const items = await response.json();

        const container = document.getElementById("cart-container");

        const totalPrice = document.getElementById("total-price");

        container.innerHTML = "";

        let total = 0;

        if (items.length === 0) {

            container.innerHTML = "<h3>Your cart is empty.</h3>";

            totalPrice.innerHTML = "Grand Total: ₹0";

            return;

        }

        items.forEach(item => {

            total += item.price * item.quantity;

            container.innerHTML += `

                <div class="cart-item">

                    <h3>${item.product_name}</h3>

                    <p><strong>Price:</strong> ₹${item.price}</p>

                    <p><strong>Quantity:</strong> ${item.quantity}</p>

                    <p><strong>Subtotal:</strong> ₹${item.price * item.quantity}</p>

                    <button onclick="removeItem(${item.cart_id})">
                        Remove
                    </button>

                    <hr>

                </div>

            `;

        });

        totalPrice.innerHTML = "Grand Total: ₹" + total;

    }

    catch(error){

        console.log(error);

    }

}

// Remove an item from the cart
async function removeItem(cartId){

    const response = await fetch(
        "http://127.0.0.1:5000/cart/" + cartId,
        {
            method: "DELETE"
        }
    );

    const data = await response.json();

    alert(data.message);

    // Reload cart after deleting
    loadCart();

}

// Load cart automatically when page opens
loadCart();
async function placeOrder(){

    const response = await fetch(
        "http://127.0.0.1:5000/place-order",
        {
            method:"POST"
        }
    );

    const data = await response.json();

    alert(data.message);

    loadCart();

}
document
.getElementById("place-order")
.addEventListener("click", placeOrder);