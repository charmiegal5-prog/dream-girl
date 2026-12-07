
// DREAM GIRL SHOPPING CART

let cart = [];

function updateCart() {
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const cartItems = document.getElementById("cart-items");

    if (!cartCount || !cartTotal || !cartItems) return;

    cartCount.textContent = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    cartTotal.textContent = "KSh " + cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    ).toLocaleString();

    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
        const div = document.createElement("div");

        div.innerHTML = `
            <p>
                ${item.name} x ${item.quantity}
                - KSh ${(item.price * item.quantity).toLocaleString()}
                <button onclick="removeFromCart(${index})">
                    Remove
                </button>
            </p>
        `;

        cartItems.appendChild(div);
    });
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

document.querySelectorAll(".add-to-cart").forEach(button => {
    button.addEventListener("click", function() {
        const name = this.dataset.name;
        const price = Number(this.dataset.price);

        const existing = cart.find(item => item.name === name);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();
        alert(name + " added to your cart!");
    });
});

// CONTACT FORM

document.getElementById("contactForm")
.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Thank you for contacting Dream Girl!");
    this.reset();
});
