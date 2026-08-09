/* =========================================
   TASK 5
   FULL-STACK DEPLOYMENT & PROJECT ARCHITECTURE
   ========================================= */


/* PRODUCT DATA */

const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 49.99,
        icon: "🎧",
        description: "Comfortable wireless headphones."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 79.99,
        icon: "⌚",
        description: "Modern smartwatch for everyday use."
    },
    {
        id: 3,
        name: "Laptop",
        category: "electronics",
        price: 599.99,
        icon: "💻",
        description: "Powerful laptop for work and study."
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "fashion",
        price: 59.99,
        icon: "👟",
        description: "Comfortable shoes for everyday use."
    },
    {
        id: 5,
        name: "Backpack",
        category: "fashion",
        price: 39.99,
        icon: "🎒",
        description: "Stylish backpack for students."
    },
    {
        id: 6,
        name: "T-Shirt",
        category: "fashion",
        price: 24.99,
        icon: "👕",
        description: "Comfortable casual t-shirt."
    },
    {
        id: 7,
        name: "Table Lamp",
        category: "home",
        price: 29.99,
        icon: "💡",
        description: "Simple and modern table lamp."
    },
    {
        id: 8,
        name: "Coffee Maker",
        category: "home",
        price: 69.99,
        icon: "☕",
        description: "Easy-to-use coffee maker."
    }
];


/* APPLICATION STATE */

let cart = JSON.parse(
    localStorage.getItem("shopEasyCart")
) || [];


/* HTML ELEMENTS */

const productsGrid =
    document.getElementById("productsGrid");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const cartButton =
    document.getElementById("cartButton");

const cartCount =
    document.getElementById("cartCount");

const cartModal =
    document.getElementById("cartModal");

const closeCart =
    document.getElementById("closeCart");

const cartItems =
    document.getElementById("cartItems");

const cartTotal =
    document.getElementById("cartTotal");

const checkoutButton =
    document.getElementById("checkoutButton");

const contactForm =
    document.getElementById("contactForm");

const formMessage =
    document.getElementById("formMessage");


/* =========================================
   CLIENT-SIDE ROUTING
   ========================================= */

function showPage(route) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function (page) {
        page.classList.add("hidden");
    });


    const selectedPage =
        document.getElementById(route + "Page");


    if (selectedPage) {
        selectedPage.classList.remove("hidden");
    }


    if (route === "products") {
        renderProducts();
    }


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* NAVIGATION */

document.addEventListener(
    "click",
    function (event) {

        const link =
            event.target.closest("[data-route]");

        if (!link) {
            return;
        }

        event.preventDefault();

        const route =
            link.dataset.route;

        window.location.hash = route;

        showPage(route);
    }
);


/* HANDLE PAGE LOAD */

function loadRoute() {

    let route =
        window.location.hash.substring(1);

    if (
        route !== "home" &&
        route !== "products" &&
        route !== "about" &&
        route !== "contact"
    ) {
        route = "home";
    }

    showPage(route);
}


window.addEventListener(
    "hashchange",
    loadRoute
);


/* =========================================
   DISPLAY PRODUCTS
   ========================================= */

function renderProducts() {

    const searchText =
        searchInput.value
            .toLowerCase()
            .trim();

    const selectedCategory =
        categoryFilter.value;


    const filteredProducts =
        products.filter(
            function (product) {

                const matchesSearch =
                    product.name
                        .toLowerCase()
                        .includes(searchText);

                const matchesCategory =
                    selectedCategory === "all" ||
                    product.category === selectedCategory;

                return (
                    matchesSearch &&
                    matchesCategory
                );
            }
        );


    productsGrid.innerHTML = "";


    if (filteredProducts.length === 0) {

        productsGrid.innerHTML =
            "<p>No products found.</p>";

        return;
    }


    filteredProducts.forEach(
        function (product) {

            const card =
                document.createElement("article");

            card.className =
                "product-card";


            card.innerHTML = `
                <div class="product-image">
                    ${product.icon}
                </div>

                <div class="product-info">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3>
                        ${product.name}
                    </h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-bottom">

                        <span class="product-price">
                            $${product.price.toFixed(2)}
                        </span>

                        <button
                            class="add-cart"
                            data-id="${product.id}"
                            type="button"
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>
            `;


            productsGrid.appendChild(card);
        }
    );
}


/* SEARCH */

searchInput.addEventListener(
    "input",
    renderProducts
);


/* CATEGORY FILTER */

categoryFilter.addEventListener(
    "change",
    renderProducts
);


/* =========================================
   SHOPPING CART
   ========================================= */


/* SAVE CART */

function saveCart() {

    localStorage.setItem(
        "shopEasyCart",
        JSON.stringify(cart)
    );
}


/* ADD PRODUCT TO CART */

productsGrid.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(".add-cart");

        if (!button) {
            return;
        }


        const productId =
            Number(button.dataset.id);


        const product =
            products.find(
                function (item) {
                    return item.id === productId;
                }
            );


        if (!product) {
            return;
        }


        cart.push(product);

        saveCart();

        updateCartCount();

        alert(
            product.name +
            " added to cart!"
        );
    }
);


/* CART COUNT */

function updateCartCount() {

    cartCount.textContent =
        cart.length;
}


/* SHOW CART */

cartButton.addEventListener(
    "click",
    function () {

        renderCart();

        cartModal.classList.remove(
            "hidden"
        );

        cartModal.setAttribute(
            "aria-hidden",
            "false"
        );
    }
);


/* CLOSE CART */

closeCart.addEventListener(
    "click",
    function () {

        cartModal.classList.add(
            "hidden"
        );

        cartModal.setAttribute(
            "aria-hidden",
            "true"
        );
    }
);


/* RENDER CART */

function renderCart() {

    cartItems.innerHTML = "";


    if (cart.length === 0) {

        cartItems.innerHTML =
            "<p>Your cart is empty.</p>";

        cartTotal.textContent =
            "$0.00";

        return;
    }


    let total = 0;


    cart.forEach(
        function (product, index) {

            total += product.price;


            const item =
                document.createElement("div");

            item.className =
                "cart-item";


            item.innerHTML = `
                <div>
                    <strong>
                        ${product.name}
                    </strong>

                    <p>
                        $${product.price.toFixed(2)}
                    </p>
                </div>

                <button
                    class="remove-cart"
                    data-index="${index}"
                    type="button"
                >
                    Remove
                </button>
            `;


            cartItems.appendChild(item);
        }
    );


    cartTotal.textContent =
        "$" + total.toFixed(2);
}


/* REMOVE FROM CART */

cartItems.addEventListener(
    "click",
    function (event) {

        const button =
            event.target.closest(
                ".remove-cart"
            );

        if (!button) {
            return;
        }


        const index =
            Number(button.dataset.index);


        cart.splice(index, 1);

        saveCart();

        updateCartCount();

        renderCart();
    }
);


/* CHECKOUT */

checkoutButton.addEventListener(
    "click",
    function () {

        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;
        }


        alert(
            "Thank you for your order!"
        );


        cart = [];

        saveCart();

        updateCartCount();

        renderCart();
    }
);


/* =========================================
   CONTACT FORM
   ========================================= */

contactForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const name =
            document.getElementById(
                "name"
            ).value.trim();


        if (name === "") {
            return;
        }


        formMessage.textContent =
            "Thank you, " +
            name +
            "! Your message has been received.";


        contactForm.reset();
    }
);


/* =========================================
   INITIALIZE APPLICATION
   ========================================= */

updateCartCount();

loadRoute();