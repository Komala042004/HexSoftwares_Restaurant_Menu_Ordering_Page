let cart = [];

// Add item to cart
function addToCart(name, price) {

    let existingItem = cart.find(item => item.name === name);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}


// Display cart
function displayCart() {

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";
        totalElement.innerText = "Total: ₹0";

        return;
    }

    let total = 0;

    cart.forEach((item, index) => {

        let itemTotal = item.price * item.quantity;

        total += itemTotal;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>
                <strong>${item.name}</strong>
                <br>
                ₹${item.price} × ${item.quantity}
            </div>

            <div class="quantity-controls">

                <button onclick="decreaseQuantity(${index})">
                    -
                </button>

                <span>${item.quantity}</span>

                <button onclick="increaseQuantity(${index})">
                    +
                </button>

            </div>

            <strong>₹${itemTotal}</strong>

            <button onclick="removeItem(${index})">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);
    });

    totalElement.innerText = "Total: ₹" + total;
}


// Increase quantity
function increaseQuantity(index) {

    cart[index].quantity++;

    displayCart();
}


// Decrease quantity
function decreaseQuantity(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

    } else {

        cart.splice(index, 1);

    }

    displayCart();
}


// Remove item
function removeItem(index) {

    cart.splice(index, 1);

    displayCart();
}


// Place order
function placeOrder() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    alert("🎉 Your order has been placed successfully!");

    cart = [];

    displayCart();
}