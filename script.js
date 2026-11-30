
// Food Items
const foods = [
    {
        id: 1,
        name: "Cheese Pizza",
        price: 199,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },
    {
        id: 2,
        name: "Burger",
        price: 129,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 3,
        name: "Sandwich",
        price: 99,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        id: 4,
        name: "Pasta",
        price: 159,
        image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500"
    },
    {
        id: 5,
        name: "Biryani",
        price: 219,
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
        id: 6,
        name: "French Fries",
        price: 89,
        image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500"
    }
];

// Shopping Cart
let cart = [];

// Display Food Items
function displayFoods() {
    const foodContainer = document.getElementById("food-container");

    foodContainer.innerHTML = "";

    foods.forEach(food => {
        foodContainer.innerHTML += `
            <div class="food-card">
                <img src="${food.image}" alt="${food.name}">
                <div class="food-info">
                    <h3>${food.name}</h3>
                    <p class="price">₹${food.price}</p>
                    <button class="add-btn"
                        onclick="addToCart(${food.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        `;
    });
}

// Add Food to Cart
function addToCart(id) {
    const food = foods.find(item => item.id === id);

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...food,
            quantity: 1
        });
    }

    displayCart();
}

// Increase Quantity
function increaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity++;
    }

    displayCart();
}

// Decrease Quantity
function decreaseQuantity(id) {
    const item = cart.find(item => item.id === id);

    if (item) {
        item.quantity--;

        if (item.quantity <= 0) {
            removeFromCart(id);
            return;
        }
    }

    displayCart();
}

// Remove Food from Cart
function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);

    displayCart();
}

// Display Cart Items
function displayCart() {
    const cartItems = document.getElementById("cart-items");

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty">Your cart is empty!</p>';
    }

    cart.forEach(item => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <div>
                    <h3>${item.name}</h3>
                    <p>₹${item.price} × ${item.quantity}
                    = ₹${item.price * item.quantity}</p>
                </div>

                <div class="quantity">
                    <button onclick="decreaseQuantity(${item.id})">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="increaseQuantity(${item.id})">+</button>
                </div>

                <button class="remove-btn"
                    onclick="removeFromCart(${item.id})">
                    Remove
                </button>
            </div>
        `;
    });

    calculateTotal();
}

// Calculate Total Amount
function calculateTotal() {
    let subtotal = 0;

    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });

    const delivery = subtotal > 0 ? 40 : 0;
    const total = subtotal + delivery;

    document.getElementById("subtotal").innerText =
        "₹" + subtotal;

    document.getElementById("delivery").innerText =
        "₹" + delivery;

    document.getElementById("total").innerText =
        "₹" + total;
}

// Place Order
document.getElementById("checkout-btn").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Please add some food items first!");
        return;
    }

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    ) + 40;

    alert("Your order has been placed successfully!\nTotal Amount: ₹" + total);

    cart = [];
    displayCart();
});

// Initialize Website
displayFoods();
displayCart();
