
// ===================================
// SELLBAY PRODUCT CATALOGUE
// ===================================

const products = [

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
// DISPLAY PRODUCTS
// ===================================

const productContainer = document.getElementById("product-container");

function displayProducts(productList) {

    productContainer.innerHTML = "";

    if (productList.length === 0) {
        productContainer.innerHTML = "<p>No products found.</p>";
        return;
    }

    productList.forEach(product => {

        const productCard = document.createElement("div");

        productCard.className = "product-card";

        productCard.innerHTML = `
            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
            >

            <p class="product-category">${product.category}</p>

            <h3>${product.name}</h3>

            <p class="product-price">
                KSh ${product.price.toLocaleString("en-KE")}
            </p>

            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(productCard);

    });

}


// ===================================
// SHOPPING CART
// ===================================

let cart = [];

function addToCart(productId) {

    const product = products.find(item => item.id === productId);

    if (!product) return;

    cart.push(product);

    updateCartCount();

    alert(`${product.name} added to your cart!`);

}


function updateCartCount() {

    const cartCount = document.getElementById("cart-count");

    cartCount.textContent = cart.length;

}


// ===================================
// PRODUCT FILTERING
// ===================================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const category = button.dataset.category;

        if (category === "All") {

            displayProducts(products);

        } else {

            const filteredProducts = products.filter(
                product => product.category === category
            );

            displayProducts(filteredProducts);

        }

    });

});


// ===================================
// PRODUCT SEARCH
// ===================================

const searchInput = document.querySelector(".search-bar");

searchInput.addEventListener("input", () => {

    const searchTerm = searchInput.value.toLowerCase();

    const filteredProducts = products.filter(product =>

        product.name.toLowerCase().includes(searchTerm) ||

        product.category.toLowerCase().includes(searchTerm)

    );

    displayProducts(filteredProducts);

});


// ===================================
// INITIALIZE WEBSITE
// ===================================

displayProducts(products);
