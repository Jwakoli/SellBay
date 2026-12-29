
// ===================================
// NAVIGATE FROM CART TO CHECKOUT
// ===================================

const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {

    checkoutButton.addEventListener("click", function() {

        const itemCount = window.SellBayCart.getItemCount();

        if (itemCount === 0) {

            alert("Your cart is empty.");

            return;

        }

        window.location.href = "checkout.html";

    });

}
