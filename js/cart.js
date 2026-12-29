
// ===================================
// SELLBAY CENTRAL CART SYSTEM
// ===================================

const SellBayCart = (() => {

    const STORAGE_KEY = "sellbay-cart";

    // Load saved cart safely
    function getCart() {

        try {

            const savedCart = JSON.parse(
                localStorage.getItem(STORAGE_KEY)
            );

            if (!Array.isArray(savedCart)) return [];

            return savedCart.filter(item =>
                Number.isInteger(item.id) &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0 &&
                window.SELLBAY_PRODUCTS.some(
                    product => product.id === item.id
                )
            );

        } catch (error) {

            console.error("Could not load cart:", error);

            return [];

        }

    }


    let cart = getCart();


    // Save cart
    function saveCart() {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(cart)
        );

        updateCartCount();

    }


    // Calculate number of products
    function getItemCount() {

        return cart.reduce(
            (total, item) => total + item.quantity,
            0
        );

    }


    // Update navigation cart count
    function updateCartCount() {

        const countElement =
            document.getElementById("cart-count");

        if (countElement) {
            countElement.textContent = getItemCount();
        }

    }


    // Add product
    function add(productId) {

        const product = window.SELLBAY_PRODUCTS.find(
            item => item.id === Number(productId)
        );

        if (!product) return;

        const existingItem = cart.find(
            item => item.id === product.id
        );

        if (existingItem) {

            existingItem.quantity++;

        } else {

            cart.push({
                id: product.id,
                quantity: 1
            });

        }

        saveCart();

        alert(`${product.name} added to your cart!`);

    }


    // Change quantity
    function changeQuantity(productId, amount) {

        const item = cart.find(
            item => item.id === Number(productId)
        );

        if (!item) return;

        item.quantity += amount;

        if (item.quantity <= 0) {

            cart = cart.filter(
                item => item.id !== Number(productId)
            );

        }

        saveCart();
        renderCart();

    }


    // Remove product
    function remove(productId) {

        cart = cart.filter(
            item => item.id !== Number(productId)
        );

        saveCart();
        renderCart();

    }


    // Render shopping cart
    function renderCart() {

        const container =
            document.getElementById("cart-items");

        if (!container) return;

        container.innerHTML = "";

        if (cart.length === 0) {

            container.innerHTML = `
                <div class="empty-cart">
                    <h3>Your cart is empty.</h3>
                    <p>Looks like you haven't added anything yet.</p>
                    <a href="index.html">Start Shopping</a>
                </div>
            `;

            updateSummary();
            return;

        }


        cart.forEach(item => {

            const product = window.SELLBAY_PRODUCTS.find(
                p => p.id === item.id
            );

            if (!product) return;

            const element = document.createElement("div");

            element.className = "cart-item";

            element.innerHTML = `

                <img
                    src="${product.image}"
                    alt="${product.name}"
                    class="cart-product-image"
                >

                <div class="cart-product-details">

                    <h3>${product.name}</h3>

                    <p>${product.category}</p>

                    <strong>
                        KSh ${product.price.toLocaleString("en-KE")}
                    </strong>

                    <div class="quantity-controls">

                        <button data-action="decrease"
                            data-id="${product.id}">-</button>

                        <span>${item.quantity}</span>

                        <button data-action="increase"
                            data-id="${product.id}">+</button>

                    </div>

                </div>

                <div class="cart-item-actions">

                    <strong>
                        KSh ${(product.price * item.quantity)
                            .toLocaleString("en-KE")}
                    </strong>

                    <button class="remove-btn"
                        data-action="remove"
                        data-id="${product.id}">
                        Remove
                    </button>

                </div>

            `;

            container.appendChild(element);

        });

        updateSummary();

    }


    // Cart calculations
    function updateSummary() {

        let subtotal = 0;

        cart.forEach(item => {

            const product = window.SELLBAY_PRODUCTS.find(
                p => p.id === item.id
            );

            if (product) {
                subtotal += product.price * item.quantity;
            }

        });

        const delivery = subtotal > 0 ? 300 : 0;

        document.getElementById("cart-subtotal").textContent =
            `KSh ${subtotal.toLocaleString("en-KE")}`;

        document.getElementById("delivery-fee").textContent =
            `KSh ${delivery.toLocaleString("en-KE")}`;

        document.getElementById("cart-total").textContent =
            `KSh ${(subtotal + delivery).toLocaleString("en-KE")}`;

        const countElement =
            document.getElementById("cart-item-count");

        countElement.textContent =
            `${getItemCount()} ${getItemCount() === 1 ? "item" : "items"}`;

    }


    // Handle cart buttons
    document.addEventListener("click", event => {

        const button = event.target.closest("[data-action]");

        if (!button) return;

        const productId = Number(button.dataset.id);

        switch (button.dataset.action) {

            case "increase":
                changeQuantity(productId, 1);
                break;

            case "decrease":
                changeQuantity(productId, -1);
                break;

            case "remove":
                remove(productId);
                break;

        }

    });


    // Initialize
    updateCartCount();
    renderCart();


    return {
        add,
        getCart,
        getItemCount,
        updateCartCount
    };

})();


// Make cart available to the homepage
window.SellBayCart = SellBayCart;
