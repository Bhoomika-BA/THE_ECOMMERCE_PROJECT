// ======================================
// ShopEase JavaScript
// ======================================
// Get cart count from Local Storage
let cartCount = localStorage.getItem("cartCount");
// If no cart count exists, start from 0
if (cartCount === null) {
    cartCount = 0;
}
// Convert cartCount to Number
cartCount = Number(cartCount);
// Find cart counter
const cartCounter = document.getElementById("cart-count");
// Display saved cart count
if (cartCounter) {
    cartCounter.textContent = cartCount;
}
// ===============================
// Shop Now Button
// ===============================
const shopButton = document.getElementById("shopNowBtn");
if (shopButton) {
    shopButton.addEventListener("click", function () {
        alert("Welcome! Let's start shopping.");
    });
}
// ===============================
// Add to Cart
// ===============================
const buttons = document.querySelectorAll(".add-to-cart");
buttons.forEach(button => {
    button.addEventListener("click", function () {
        cartCount++;
        // Update Cart Counter
        if (cartCounter) {
            cartCounter.textContent = cartCount;
        }
        // Save in Local Storage
        localStorage.setItem("cartCount", cartCount);
        // Product Name
        const productName = this.dataset.product;
        alert(productName + " added to cart!");
    });
});
// ===============================
// Clear Cart
// ===============================
const clearButton = document.getElementById("clear-cart");
if (clearButton) {
    clearButton.addEventListener("click", function () {
        localStorage.removeItem("cartCount");
        cartCount = 0;
        if (cartCounter) {
            cartCounter.textContent = cartCount;
        }
        alert("Cart Cleared Successfully!");
    });
}
// ===============================
// Offer Function
// ===============================
function showOffer() {
    console.log("Today's Offer: 20% OFF on all products!");
}
// Call the function
showOffer();
// ===============================
// Change Browser Title
// ===============================
document.title = "ShopEase - Online Shopping";