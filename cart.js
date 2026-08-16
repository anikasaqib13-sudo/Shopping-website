let cart =
    JSON.parse(
        localStorage.getItem("luxoraCart")
    ) || [];


let discountAmount = 0;


/* =========================================
   DISPLAY CART
========================================= */

function displayCart() {

    const cartItems =
        document.getElementById("cartItems");

    const cartLayout =
        document.getElementById("cartLayout");

    const emptyCart =
        document.getElementById("emptyCart");


    if (cart.length === 0) {

        cartLayout.style.display = "none";

        emptyCart.style.display = "block";

        document.getElementById(
            "cartItemText"
        ).textContent =
            "Your shopping bag is currently empty.";

        updateCartCount();

        return;
    }


    cartLayout.style.display = "grid";

    emptyCart.style.display = "none";


    document.getElementById(
        "cartItemText"
    ).textContent =
        `${getTotalItems()} item(s) in your shopping bag.`;


    cartItems.innerHTML = "";


    cart.forEach(item => {

        const cartItem =
            document.createElement("div");

        cartItem.className = "cart-item";


        cartItem.innerHTML = `

            <div class="cart-product-image ${item.type}">

                <i class="fa-solid ${item.icon}"></i>

            </div>


            <div class="cart-product-info">

                <span class="cart-category">

                    ${item.category}

                </span>

                <h3>

                    ${item.name}

                </h3>

                <div class="cart-product-price">

                    Rs. ${item.price.toLocaleString()}

                </div>

                <small>

                    Price per item

                </small>

            </div>


            <div class="cart-actions">

                <div class="quantity-control">

                    <button
                        onclick="decreaseQuantity(${item.id})">

                        <i class="fa-solid fa-minus"></i>

                    </button>


                    <span>

                        ${item.quantity}

                    </span>


                    <button
                        onclick="increaseQuantity(${item.id})">

                        <i class="fa-solid fa-plus"></i>

                    </button>

                </div>


                <button
                    class="remove-btn"
                    onclick="removeItem(${item.id})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </div>

        `;


        cartItems.appendChild(cartItem);

    });


    calculateTotal();

    updateCartCount();

}


/* =========================================
   INCREASE
========================================= */

function increaseQuantity(id) {

    const item =
        cart.find(
            product => product.id === id
        );


    if (item) {

        item.quantity++;

    }


    saveCart();

}


/* =========================================
   DECREASE
========================================= */

function decreaseQuantity(id) {

    const item =
        cart.find(
            product => product.id === id
        );


    if (!item) return;


    if (item.quantity > 1) {

        item.quantity--;

    } else {

        removeItem(id);

        return;

    }


    saveCart();

}


/* =========================================
   REMOVE
========================================= */

function removeItem(id) {

    cart =
        cart.filter(
            product => product.id !== id
        );


    saveCart();

}


/* =========================================
   SAVE
========================================= */

function saveCart() {

    localStorage.setItem(
        "luxoraCart",
        JSON.stringify(cart)
    );


    displayCart();

}


/* =========================================
   TOTAL ITEMS
========================================= */

function getTotalItems() {

    return cart.reduce(
        (total, item) =>
            total + item.quantity,
        0
    );

}


/* =========================================
   CALCULATE TOTAL
========================================= */

function calculateTotal() {

    const subtotal =
        cart.reduce(
            (total, item) =>
                total +
                item.price *
                item.quantity,
            0
        );


    const shipping =
        subtotal >= 10000
            ? 0
            : 200;


    const total =
        subtotal +
        shipping -
        discountAmount;


    document.getElementById(
        "subtotal"
    ).textContent =
        `Rs. ${subtotal.toLocaleString()}`;


    document.getElementById(
        "shipping"
    ).textContent =
        shipping === 0
            ? "FREE"
            : `Rs. ${shipping}`;


    document.getElementById(
        "discount"
    ).textContent =
        `- Rs. ${discountAmount.toLocaleString()}`;


    document.getElementById(
        "total"
    ).textContent =
        `Rs. ${Math.max(total, 0).toLocaleString()}`;

}


/* =========================================
   COUPON
========================================= */

document.getElementById(
    "couponBtn"
).addEventListener(
    "click",
    applyCoupon
);


function applyCoupon() {

    const input =
        document.getElementById(
            "couponInput"
        );


    const message =
        document.getElementById(
            "couponMessage"
        );


    const code =
        input.value
            .trim()
            .toUpperCase();


    const subtotal =
        cart.reduce(
            (total, item) =>
                total +
                item.price *
                item.quantity,
            0
        );


    if (code === "LUXORA10") {

        discountAmount =
            Math.round(
                subtotal * 0.10
            );


        message.textContent =
            "✓ Coupon applied! You saved 10%.";

        message.className =
            "coupon-message coupon-success";


        calculateTotal();

    } else if (code === "") {

        discountAmount = 0;

        message.textContent =
            "Please enter a coupon code.";

        message.className =
            "coupon-message coupon-error";


    } else {

        discountAmount = 0;

        message.textContent =
            "Invalid coupon code.";

        message.className =
            "coupon-message coupon-error";


        calculateTotal();

    }

}


/* =========================================
   CHECKOUT
========================================= */

document.getElementById(
    "checkoutBtn"
).addEventListener(
    "click",
    () => {

        if (cart.length === 0) {

            alert(
                "Your cart is empty."
            );

            return;

        }


        localStorage.setItem(
            "luxoraDiscount",
            discountAmount
        );


        window.location.href =
            "checkout.html";

    }
);


/* =========================================
   CART COUNT
========================================= */

function updateCartCount() {

    const count =
        getTotalItems();


    const cartCounter =
        document.querySelector(
            ".cart-count"
        );


    if (cartCounter) {

        cartCounter.textContent =
            count;

    }

}


/* =========================================
   DARK MODE
========================================= */

const themeBtn =
    document.getElementById(
        "themeBtn"
    );


themeBtn.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );


        const icon =
            themeBtn.querySelector(
                "i"
            );


        if (
            document.body.classList.contains(
                "dark"
            )
        ) {

            icon.classList.replace(
                "fa-moon",
                "fa-sun"
            );

        } else {

            icon.classList.replace(
                "fa-sun",
                "fa-moon"
            );

        }

    }
);


/* =========================================
   START
========================================= */

displayCart();