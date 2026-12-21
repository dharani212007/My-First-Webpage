
let cart = [];

let addButtons = document.querySelectorAll(".add-btn");

let cartCount = document.getElementById("cart-count");
let cartItems = document.getElementById("cart-items");
let totalPrice = document.getElementById("total-price");

// Add products to cart
addButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let name = button.getAttribute("data-name");
        let price = Number(button.getAttribute("data-price"));

        let found = cart.find(function(item) {
            return item.name === name;
        });

        if (found) {
            found.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();
    });
});

// Update cart details
function updateCart() {

    cartItems.innerHTML = "";

    let count = 0;
    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function(item, index) {

        count = count + item.quantity;
        total = total + (item.price * item.quantity);

        let div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            ${item.name} - ₹${item.price}
            x ${item.quantity}
            <button class="remove-btn" onclick="removeItem(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(div);
    });

    cartCount.textContent = count;
    totalPrice.textContent = total;
}

// Remove product from cart
function removeItem(index) {

    cart[index].quantity--;

    if (cart[index].quantity === 0) {
        cart.splice(index, 1);
    }

    updateCart();
}

// Search products
let search = document.getElementById("search");

search.addEventListener("input", function() {

    let searchValue = search.value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function(product) {

        let name = product.querySelector("h3").textContent.toLowerCase();

        if (name.includes(searchValue)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});
