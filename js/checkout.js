
// ===================================
// SELLBAY CHECKOUT
// ===================================

const checkoutItems = document.getElementById("checkout-items");
const checkoutForm = document.getElementById("checkout-form");

const deliveryFee = 300;

function formatPrice(amount) {
    return `KSh ${amount.toLocaleString("en-KE")}`;
}


// ===================================
// LOAD ORDER SUMMARY
// ===================================

function loadCheckoutSummary() {

    const cart = window.SellBayCart.getCart();

    checkoutItems.innerHTML = "";

    let subtotal = 0;

    if (!cart || cart.length === 0) {

        checkoutItems.innerHTML = "<p>Your cart is empty.</p>";

        document.getElementById("checkout-subtotal").textContent = formatPrice(0);
        document.getElementById("checkout-delivery").textContent = formatPrice(0);
        document.getElementById("checkout-total").textContent = formatPrice(0);

        checkoutForm.querySelector("button[type='submit']").disabled = true;

        return;

    }

    cart.forEach(item => {

        const product = window.SELLBAY_PRODUCTS.find(
            product => product.id === item.id
        );

        if (!product) return;

        const itemTotal = product.price * item.quantity;

        subtotal += itemTotal;

        const itemElement = document.createElement("div");

        itemElement.className = "checkout-item";

        const name = document.createElement("span");
        name.textContent = `${product.name} × ${item.quantity}`;

        const price = document.createElement("strong");
        price.textContent = formatPrice(itemTotal);

        itemElement.appendChild(name);
        itemElement.appendChild(price);

        checkoutItems.appendChild(itemElement);

    });

    const delivery = subtotal > 0 ? deliveryFee : 0;
    const total = subtotal + delivery;

    document.getElementById("checkout-subtotal").textContent =
        formatPrice(subtotal);

    document.getElementById("checkout-delivery").textContent =
        formatPrice(delivery);

    document.getElementById("checkout-total").textContent =
        formatPrice(total);

}


// ===================================
// HANDLE DEMO ORDER SUBMISSION
// ===================================

checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const cart = window.SellBayCart.getCart();

    if (!cart || cart.length === 0) {

        alert("Your cart is empty. Add products before checking out.");

        return;

    }

    const paymentMethod = document.querySelector(
        'input[name="payment-method"]:checked'
    );

    if (!paymentMethod) return;

    const customer = {
        name: document.getElementById("customer-name").value.trim(),
        phone: document.getElementById("customer-phone").value.trim(),
        county: document.getElementById("customer-county").value.trim(),
        town: document.getElementById("customer-town").value.trim(),
        estate: document.getElementById("customer-estate").value.trim(),
        address: document.getElementById("customer-address").value.trim(),
        paymentMethod: paymentMethod.value
    };

    const order = {
        customer: customer,
        items: cart,
        paymentMethod: customer.paymentMethod,
        createdAt: new Date().toISOString()
    };

    const feedback = document.getElementById("order-feedback");

    feedback.textContent =
        "Demo order details validated successfully. No payment has been made and no actual order has been submitted.";

    console.log("SellBay demo order:", order);

});


// ===================================
// INITIALISE CHECKOUT
// ===================================

loadCheckoutSummary();
