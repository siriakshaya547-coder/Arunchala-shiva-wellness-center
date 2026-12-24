
/* ==========================================
   SRI ARUNCHALA SHIVA
   SMART WELLNESS CENTER
========================================== */

// WHATSAPP NUMBER
const whatsappNumber = "919951611004";

// ==========================================
// PRODUCT DETAILS
// ==========================================

const products = [
    {
        id: 1,
        name: "ZENAGE",
        category: "Prime Formulas",
        price: 9000,
        mrp: 10000,
        image: "images/zenage.jpg.jpeg"
    },
    {
        id: 2,
        name: "FOR HER",
        category: "Women Care",
        price: 2250,
        mrp: 2475,
        image: "images/Forher.jpg.jpeg"
    },
    {
        id: 3,
        name: "DEFENCE & DETOX KIT",
        category: "Health Care",
        price: 3600,
        mrp: 4050,
        image: "images/detox.jpg.jpeg"
    },
    {
        id: 4,
        name: "KIDLIGENT LIQUID COMBO",
        category: "Kids Care",
        price: 2250,
        mrp: 2520,
        image: "images/kidligent.jpg.jpeg"
    },
    {
        id: 5,
        name: "AURA STRESS FREE COFFEE",
        category: "Prime Formulas",
        price: 1620,
        mrp: 1899,
        image: "images/coffee.jpg.jpeg"
    },
    {
        id: 6,
        name: "PLUMUNE",
        category: "Health Care",
        price: 1215,
        mrp: 1350,
        image: "images/plumune.jpg.jpeg"
    },
    {
        id: 7,
        name: "REYONIQUE",
        category: "Women Care",
        price: 1800,
        mrp: 2100,
        image: "images/reyonique.jpg.jpeg"
    },
    {
        id: 8,
        name: "VITAIN PLUS",
        category: "Health Care",
        price: 900,
        mrp: 999,
        image: "images/vitain.jpg.jpeg"
    },
    {
        id: 9,
        name: "WEIZAP",
        category: "Prime Formulas",
        price: 1620,
        mrp: 1800,
        image: "images/weizap.jpg.jpeg"
    }
];

// ==========================================
// CART
// ==========================================

let cart = [];

// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts(productList = products) {

    const productGrid = document.getElementById("product-grid");

    if (!productGrid) return;

    if (productList.length === 0) {
        productGrid.innerHTML =
            '<p class="no-products">No products found.</p>';
        return;
    }

    productGrid.innerHTML = productList.map(product => {

        const discount = Math.round(
            ((product.mrp - product.price) / product.mrp) * 100
        );

        return `
            <div class="product-card">

                <div class="product-image">

                    <span class="discount">
                        ${discount}% OFF
                    </span>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        onerror="this.style.display='none'"
                    >

                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>${product.name}</h3>

                    <div class="price-row">

                        <span class="price">
                            ₹${product.price.toLocaleString("en-IN")}
                        </span>

                        <span class="old-price">
                            ₹${product.mrp.toLocaleString("en-IN")}
                        </span>

                    </div>

                    <button
                        class="add-cart"
                        onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>

                </div>

            </div>
        `;

    }).join("");
}

// ==========================================
// CATEGORY FILTER
// ==========================================

function filterProducts(category, button) {

    const filteredProducts = category === "All"
        ? products
        : products.filter(product =>
            product.category === category
        );

    displayProducts(filteredProducts);

    document.querySelectorAll(".category-buttons button")
        .forEach(btn => btn.classList.remove("active"));

    if (button) {
        button.classList.add("active");
    }
}

// ==========================================
// ADD TO CART
// ==========================================

function addToCart(productId) {

    const product = products.find(
        item => item.id === productId
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    updateCart();

    alert(product.name + " added to cart!");
}

// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    const totalQuantity = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalAmount = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    if (cartCount) {
        cartCount.textContent = totalQuantity;
    }

    if (cartTotal) {
        cartTotal.textContent =
            "₹" + totalAmount.toLocaleString("en-IN");
    }

    if (!cartItems) return;

    if (cart.length === 0) {

        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty.</p>';

        return;
    }

    cartItems.innerHTML = cart.map(item => `

        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>

                <p>
                    ₹${(item.price * item.quantity).toLocaleString("en-IN")}
                </p>
            </div>

            <div class="quantity-controls">

                <button onclick="changeQuantity(${item.id}, -1)">
                    −
                </button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">
                    +
                </button>

            </div>

        </div>

    `).join("");
}

// ==========================================
// CHANGE PRODUCT QUANTITY
// ==========================================

function changeQuantity(productId, change) {

    const item = cart.find(
        product => product.id === productId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(
            product => product.id !== productId
        );
    }

    updateCart();
}

// ==========================================
// OPEN AND CLOSE CART
// ==========================================

function toggleCart() {

    const sidebar = document.getElementById("cart-sidebar");
    const overlay = document.getElementById("cart-overlay");

    if (!sidebar || !overlay) return;

    sidebar.classList.toggle("show");
    overlay.classList.toggle("show");
}

// ==========================================
// WEBSITE ORDER FORM
// ==========================================

function openOrderForm() {

    const sidebar = document.getElementById("cart-sidebar");
    const overlay = document.getElementById("cart-overlay");
    const orderModal = document.getElementById("order-modal");

    // Check whether cart is empty
    if (cart.length === 0) {
        alert("Please add a product to your cart first!");
        return;
    }

    if (!orderModal) {
        console.error("Order form not found in HTML.");
        alert("Customer details form could not be opened.");
        return;
    }

    // Close cart
    if (sidebar) {
        sidebar.classList.remove("show");
    }

    if (overlay) {
        overlay.classList.remove("show");
    }

    // Open customer details popup
    orderModal.classList.add("show");

    // Clear previous message
    const message = document.getElementById("order-message");

    if (message) {
        message.textContent = "";
    }
}

// ==========================================
// CLOSE WEBSITE ORDER FORM
// ==========================================

function closeOrderForm() {

    const orderModal = document.getElementById("order-modal");

    if (orderModal) {
        orderModal.classList.remove("show");
    }
}

// ==========================================
// SUBMIT WEBSITE ORDER TO MYSQL
// ==========================================

async function submitWebsiteOrder(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    const message = document.getElementById("order-message");
    const submitButton = document.getElementById("place-order-button");

    if (!name || !phone || !address) {

        message.textContent = "Please fill in all details.";
        message.style.color = "red";

        return;
    }

    if (!/^[0-9]{10,15}$/.test(phone)) {

        message.textContent = "Please enter a valid mobile number.";
        message.style.color = "red";

        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Placing Order...";

    message.textContent = "Please wait...";
    message.style.color = "#078575";

    const orderData = {

        customer_name: name,
        phone: phone,
        address: address,

        items: cart.map(item => ({
            id: item.id,
            quantity: item.quantity
        }))

    };

    try {

        const response = await fetch("/api/orders", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(orderData)

        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Unable to place order.");
        }

        message.textContent =
            "Order placed successfully! Order ID: " +
            (result.orderId ?? result.order_id ?? "");

        message.style.color = "green";

        alert(
            "Thank you, " + name +
            "! Your order has been placed successfully."
        );

        // Clear cart after successful order
        cart = [];

        updateCart();

        // Reset form
        document.getElementById("website-order-form").reset();

        // Close popup
        closeOrderForm();

    } catch (error) {

        console.error("Order Error:", error);

        message.textContent =
            error.message || "Something went wrong. Please try again.";

        message.style.color = "red";

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Confirm Order";

    }
}

// ==========================================
// WHATSAPP CHECKOUT
// ==========================================

function checkoutWhatsApp() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello! I would like to place an order.\n\n";

    let total = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        message +=
            item.name +
            " - Quantity: " + item.quantity +
            " - ₹" + itemTotal.toLocaleString("en-IN") +
            "\n";

    });

    message +=
        "\nTotal Amount: ₹" +
        total.toLocaleString("en-IN");

    message += "\n\nPlease share the ordering details.";

    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank");

}

// ==========================================
// MOBILE MENU
// ==========================================

function toggleMenu() {

    const navigation = document.getElementById("navigation");

    if (navigation) {
        navigation.classList.toggle("show");
    }
}

// ==========================================
// BANNER SLIDER
// ==========================================

const banners = [

    {
        title: "Welcome to Sri Arunchala Shiva",
        description: "Discover wellness products for your everyday lifestyle."
    },

    {
        title: "Explore Our Product Collection",
        description: "Find your favourite products and order conveniently."
    },

    {
        title: "Your Wellness Journey Starts Here",
        description: "Explore our collection and contact us for support."
    }

];

let currentBanner = 0;

function showBanner() {

    const title = document.getElementById("banner-title");
    const description = document.getElementById("banner-description");

    if (!title || !description) return;

    title.textContent = banners[currentBanner].title;
    description.textContent = banners[currentBanner].description;

}

function nextBanner() {

    currentBanner = (currentBanner + 1) % banners.length;

    showBanner();

}

// ==========================================
// CLOSE ORDER MODAL ON BACKGROUND CLICK
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    displayProducts();

    updateCart();

    showBanner();

    // Change banner automatically
    setInterval(nextBanner, 5000);

    const orderModal = document.getElementById("order-modal");

    if (orderModal) {

        orderModal.addEventListener("click", function (event) {

            if (event.target === orderModal) {
                closeOrderForm();
            }

        });

    }

});
function toggleSideMenu() {
    document.getElementById("side-menu").classList.toggle("active");
    document.getElementById("side-menu-overlay").classList.toggle("active");
}

function closeSideMenu() {
    document.getElementById("side-menu").classList.remove("active");
    document.getElementById("side-menu-overlay").classList.remove("active");
}