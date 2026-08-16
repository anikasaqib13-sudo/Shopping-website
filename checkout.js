let cart =
    JSON.parse(
        localStorage.getItem("luxoraCart")
    ) || [];


let discount =
    Number(
        localStorage.getItem("luxoraDiscount")
    ) || 0;


/* =========================================
   LOAD ORDER SUMMARY
========================================= */

function loadCheckout() {

    const container =
        document.getElementById(
            "checkoutProducts"
        );


    if (cart.length === 0) {

        window.location.href =
            "shop.html";

        return;

    }


    container.innerHTML = "";


    cart.forEach(item => {

        const product =
            document.createElement("div");


        product.className =
            "checkout-product";


        product.innerHTML = `

            <div
                class="checkout-product-image ${item.type}">

                <i class="fa-solid ${item.icon}"></i>

            </div>


            <div class="checkout-product-info">

                <strong>
                    ${item.name}
                </strong>

                <small>
                    Qty: ${item.quantity}
                </small>

            </div>


            <span class="checkout-product-price">

                Rs.
                ${(item.price * item.quantity)
                    .toLocaleString()}

            </span>

        `;


        container.appendChild(product);

    });


    calculateSummary();

    updateCartCount();

}


/* =========================================
   CALCULATE
========================================= */

function calculateSummary() {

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
        Math.max(
            subtotal +
            shipping -
            discount,
            0
        );


    document.getElementById(
        "checkoutSubtotal"
    ).textContent =
        `Rs. ${subtotal.toLocaleString()}`;


    document.getElementById(
        "checkoutShipping"
    ).textContent =
        shipping === 0
            ? "FREE"
            : `Rs. ${shipping}`;


    document.getElementById(
        "checkoutDiscount"
    ).textContent =
        `- Rs. ${discount.toLocaleString()}`;


    document.getElementById(
        "checkoutTotal"
    ).textContent =
        `Rs. ${total.toLocaleString()}`;

}


/* =========================================
   CART COUNT
========================================= */

function updateCartCount() {

    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    const counter =
        document.querySelector(
            ".cart-count"
        );


    if (counter) {

        counter.textContent =
            count;

    }

}


/* =========================================
   PAYMENT UI
========================================= */

document
    .querySelectorAll(".payment-option")
    .forEach(option => {

        option.addEventListener(
            "click",
            () => {

                document
                    .querySelectorAll(
                        ".payment-option"
                    )
                    .forEach(item => {

                        item.classList.remove(
                            "active"
                        );

                    });


                option.classList.add(
                    "active"
                );

            }
        );

    });


/* =========================================
   PLACE ORDER
========================================= */

document.getElementById(
    "placeOrderBtn"
).addEventListener(
    "click",
    placeOrder
);


function placeOrder() {

    const form =
        document.getElementById(
            "checkoutForm"
        );


    if (!form.checkValidity()) {

        form.reportValidity();

        return;

    }


    const name =
        document.getElementById(
            "fullName"
        ).value.trim();


    const phone =
        document.getElementById(
            "phone"
        ).value.trim();


    const email =
        document.getElementById(
            "email"
        ).value.trim();


    const city =
        document.getElementById(
            "city"
        ).value;


    const address =
        document.getElementById(
            "address"
        ).value.trim();


    const landmark =
        document.getElementById(
            "landmark"
        ).value.trim();


    const postal =
        document.getElementById(
            "postal"
        ).value.trim();


    const payment =
        document.querySelector(
            'input[name="payment"]:checked'
        ).value;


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
        Math.max(
            subtotal +
            shipping -
            discount,
            0
        );


    /* Generate Order ID */

    const orderId =
        "LX-" +
        Date.now()
            .toString()
            .slice(-8);


    /* Create Order */

    const order = {

        id: orderId,

        customer: {

            name: name,

            phone: phone,

            email: email,

            city: city,

            address: address,

            landmark: landmark,

            postal: postal

        },

        payment: payment,

        products: cart,

        subtotal: subtotal,

        shipping: shipping,

        discount: discount,

        total: total,

        status: "Order Placed",

        date:
            new Date().toLocaleString()

    };


    /* Save Order */

    localStorage.setItem(
        "luxoraOrder",
        JSON.stringify(order)
    );


    /* Save order history */

    let orders =
        JSON.parse(
            localStorage.getItem(
                "luxoraOrders"
            )
        ) || [];


    orders.unshift(order);


    localStorage.setItem(
        "luxoraOrders",
        JSON.stringify(orders)
    );


    /* Empty Cart */

    localStorage.removeItem(
        "luxoraCart"
    );


    localStorage.removeItem(
        "luxoraDiscount"
    );


    /* Show Success */

    document.getElementById(
        "checkoutPage"
    ).style.display = "none";


    const success =
        document.getElementById(
            "orderSuccess"
        );


    success.style.display =
        "block";


    document.getElementById(
        "orderNumber"
    ).textContent =
        orderId;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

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

loadCheckout();