
// ===================================
// SELLBAY HOMEPAGE
// ===================================

const products = window.SELLBAY_PRODUCTS;

const productContainer =
    document.getElementById("product-container");



// ===================================
// DISPLAY PRODUCTS
// ===================================

function displayProducts(productList) {

    productContainer.innerHTML = "";

    if (productList.length === 0) {

        productContainer.innerHTML =
            "<p>No products found.</p>";

        return;

    }

    productList.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
            >

            <p class="product-category">
                ${product.category}
            </p>

            <h3>${product.name}</h3>

            <p class="product-price">
                KSh ${product.price.toLocaleString("en-KE")}
            </p>

            <a
                href="product.html?id=${product.id}"
                class="view-details-btn"
            >
                View Details
            </a>

            <button data-add-to-cart="${product.id}">
                Add to Cart
            </button>

        `;

        productContainer.appendChild(card);

    });

}



// ===================================
// ADD TO CART BUTTONS
// ===================================

productContainer.addEventListener("click", event => {

    const button = event.target.closest("[data-add-to-cart]");

    if (!button) return;

    const productId = Number(button.dataset.addToCart);

    window.SellBayCart.add(productId);

});


// ===================================
// PRODUCT FILTERING
// ===================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "All") {

            displayProducts(products);

        } else {

            displayProducts(
                products.filter(product =>
                    product.category === category
                )
            );

        }

    });

});


// ===================================
// PRODUCT SEARCH
// ===================================

const searchInput =
    document.querySelector(".search-bar");

searchInput.addEventListener("input", () => {

    const searchTerm = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>

        product.name.toLowerCase().includes(searchTerm) ||

        product.category.toLowerCase().includes(searchTerm)

    );

    displayProducts(filteredProducts);

});


// ===================================
// INITIALIZE HOMEPAGE
// ===================================

displayProducts(products);
