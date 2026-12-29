
window.SELLBAY_PRODUCTS = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "Electronics",
        price: 3500,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "Electronics",
        price: 4200,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"
    },
    {
        id: 3,
        name: "Casual Sneakers",
        category: "Fashion",
        price: 5000,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 4,
        name: "Travel Backpack",
        category: "Accessories",
        price: 2800,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"
    },
    {
        id: 5,
        name: "Digital Camera",
        category: "Electronics",
        price: 12500,
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600"
    },
    {
        id: 6,
        name: "Classic Sunglasses",
        category: "Accessories",
        price: 1800,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600"
    },
    {
        id: 7,
        name: "Running Shoes",
        category: "Fashion",
        price: 4500,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"
    },
    {
        id: 8,
        name: "Bluetooth Speaker",
        category: "Electronics",
        price: 3200,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"
    }
];


// ===================================
// GET PRODUCT ID FROM URL
// ===================================

const urlParams = new URLSearchParams(window.location.search);

const productId = Number(urlParams.get("id"));


// ===================================
// PRODUCT DESCRIPTIONS
// ===================================

const productDescriptions = {
    1: "Enjoy clear, immersive sound with these wireless headphones. Ideal for music, entertainment and everyday use.",
    2: "Keep track of your daily activities and stay connected with this stylish smart watch.",
    3: "A comfortable and stylish pair of sneakers suitable for everyday casual wear.",
    4: "Carry your essentials conveniently with this practical travel backpack.",
    5: "Capture your favourite moments with this digital camera, designed for everyday photography.",
    6: "Complete your look with these classic sunglasses, suitable for everyday outings.",
    7: "Stay comfortable during your workouts and daily activities with these running shoes.",
    8: "Enjoy your favourite music wherever you go with this portable Bluetooth speaker."
};


// ===================================
// FIND THE SELECTED PRODUCT
// ===================================

const selectedProduct = window.SELLBAY_PRODUCTS.find(
    product => product.id === productId
);

const detailsContainer = document.getElementById("product-details");


// ===================================
// DISPLAY PRODUCT DETAILS
// ===================================

function displayProductDetails() {

    if (!selectedProduct) {

        detailsContainer.innerHTML = `
            <div class="product-not-found">
                <h2>Product Not Found</h2>
                <p>Sorry, we could not find the product you requested.</p>
                <a href="index.html">Return to Shopping</a>
            </div>
        `;

        return;
    }

    detailsContainer.innerHTML = `

        <div class="product-details-image">
            <img
                src="${selectedProduct.image}"
                alt="${selectedProduct.name}"
            >
        </div>

        <div class="product-details-info">

            <p class="product-category">
                ${selectedProduct.category}
            </p>

            <h1>${selectedProduct.name}</h1>

            <p class="product-details-price">
                KSh ${selectedProduct.price.toLocaleString("en-KE")}
            </p>

            <p class="product-description">
                ${productDescriptions[selectedProduct.id] || "A quality product available at SellBay."}
            </p>

            <div class="quantity-selector">

                <label for="product-quantity">
                    Quantity:
                </label>

                <input
                    type="number"
                    id="product-quantity"
                    value="1"
                    min="1"
                    max="99"
                >

            </div>

            <button
                id="details-add-to-cart"
                class="details-add-btn"
            >
                Add to Cart
            </button>

            <p id="cart-feedback" class="cart-feedback"></p>

        </div>

    `;

}


// ===================================
// ADD SELECTED QUANTITY TO CART
// ===================================

function addProductToCart() {

    const quantityInput =
        document.getElementById("product-quantity");

    const quantity = Number(quantityInput.value);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {

        quantityInput.value = 1;

        alert("Please enter a quantity between 1 and 99.");

        return;
    }

    for (let i = 0; i < quantity; i++) {

        window.SellBayCart.add(selectedProduct.id);

    }

    document.getElementById("cart-feedback").textContent =
        `${quantity} item(s) added to your cart!`;

}


// ===================================
// INITIALISE PRODUCT PAGE
// ===================================

displayProductDetails();

if (selectedProduct) {

    document
        .getElementById("details-add-to-cart")
        .addEventListener("click", addProductToCart);

}
