
function orderArt(artwork) {
    const message = `Hello! I would like to order ${artwork}.`;

    // Replace with your WhatsApp number.
    const phone = "91XXXXXXXXXX";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
}

document.getElementById("orderForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const type = document.getElementById("type").value;
    const details = document.getElementById("details").value;

    const message = `Hello! I want a customised painting.

Name: ${name}
Email: ${email}
Artwork: ${type}
Details: ${details}`;

    const phone = "91XXXXXXXXXX";

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );
});
let cart = [];

function addToCart(name, price) {

    cart.push({name, price});

    updateCart();

    alert(name + " added to cart!");
}

function updateCart() {

    document.getElementById("cartCount").innerText =
        cart.length;

    let total = cart.reduce((sum, item) =>
        sum + item.price, 0);

    document.getElementById("cartTotal").innerText = total;
}

function filterArt(category) {

    let products = document.querySelectorAll(".product");

    products.forEach(product => {

        if (category === "all" ||
            product.dataset.category === category) {

            product.style.display = "block";

        } else {

            product.style.display = "none";
        }
    });
}

function checkout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hello! I want to order:\n\n";

    cart.forEach(item => {
        message += `${item.name} - ₹${item.price}\n`;
    });

    let total = cart.reduce((sum, item) =>
        sum + item.price, 0);

    message += `\nTotal: ₹${total}`;

    let phone = "91XXXXXXXXXX";

    window.open(
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(message),
        "_blank"
    );
}