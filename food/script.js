
// =====================================
// 1. FOOD MENU DATABASE
// =====================================

const foods = [
    // PIZZA
    {
        id: 1, name: "Margherita Pizza",
        category: "Pizza", price: 249,
        description: "Classic cheese pizza with fresh tomatoes.",
        image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=500"
    },
    {
        id: 2, name: "Farmhouse Pizza",
        category: "Pizza", price: 349,
        description: "Loaded with capsicum, onion and olives.",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500"
    },

    // BURGER
    {
        id: 3, name: "Classic Burger",
        category: "Burger", price: 149,
        description: "Crispy patty with fresh lettuce and cheese.",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
    },
    {
        id: 4, name: "Cheese Burger",
        category: "Burger", price: 199,
        description: "Juicy burger loaded with melted cheese.",
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500"
    },

    // SALAD
    {
        id: 5, name: "Greek Salad",
        category: "Salad", price: 179,
        description: "Fresh cucumber, tomato and olives.",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500"
    },
    {
        id: 6, name: "Caesar Salad",
        category: "Salad", price: 199,
        description: "Fresh greens with creamy dressing.",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500"
    },

    // SANDWICH
    {
        id: 7, name: "Veg Sandwich",
        category: "Sandwich", price: 99,
        description: "Grilled sandwich with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
        id: 8, name: "Cheese Sandwich",
        category: "Sandwich", price: 139,
        description: "Toasted bread filled with cheese.",
        image: "https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=500"
    },

    // DESSERTS
    {
        id: 9, name: "Chocolate Cake",
        category: "Desserts", price: 149,
        description: "Rich and soft chocolate dessert.",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
    },
    {
        id: 10, name: "Ice Cream",
        category: "Desserts", price: 89,
        description: "Delicious creamy vanilla ice cream.",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"
    },

    // SOUTH INDIAN
    {
        id: 11, name: "Masala Dosa",
        category: "South Indian", price: 120,
        description: "Crispy dosa served with chutney and sambar.",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },
    {
        id: 12, name: "Idli Sambar",
        category: "South Indian", price: 80,
        description: "Soft steamed idlis with hot sambar.",
        image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500"
    },

    // STREET FOOD
    {
        id: 13, name: "Pav Bhaji",
        category: "Street Food", price: 110,
        description: "Spicy mashed vegetables with butter pav.",
        image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500"
    },
    {
        id: 14, name: "Samosa",
        category: "Street Food", price: 40,
        description: "Crispy pastry filled with spiced potatoes.",
        image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500"
    },

    // MAIN COURSE
    {
        id: 15, name: "Paneer Butter Masala",
        category: "Main Course", price: 249,
        description: "Paneer cooked in rich creamy tomato gravy.",
        image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
        id: 16, name: "Veg Biryani",
        category: "Main Course", price: 199,
        description: "Aromatic rice cooked with fresh vegetables.",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d51a?w=500"
    }
];


// =====================================
// 2. CART DATABASE
// =====================================

// Save cart in local storage so it stays
// available after refreshing the page.

let cart = [];

try {
    const savedCart = JSON.parse(
        localStorage.getItem("cravehouse_cart")
    );

    if (Array.isArray(savedCart)) {
        cart = savedCart.filter(item =>
            foods.some(food =>
                food.id === item.id
            ) &&
            Number.isInteger(item.quantity) &&
            item.quantity > 0
        );
    }
} catch (error) {
    cart = [];
}

let selectedCategory = "All";


// =====================================
// 3. PAGE NAVIGATION
// =====================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");

    if (pageId === "menu") {
        displayFood();
    }

    if (pageId === "cart") {
        displayCart();
    }

    if (pageId === "checkout") {
        displayCheckout();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =====================================
// 4. DISPLAY FOOD ITEMS
// =====================================

function displayFood() {

    const container = document.getElementById("food-container");

    const searchText = document
        .getElementById("search-input")
        .value.toLowerCase().trim();

    const filteredFoods = foods.filter(food => {

        const matchesCategory =
            selectedCategory === "All" ||
            food.category === selectedCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText) ||
            food.description.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    if (filteredFoods.length === 0) {
        container.innerHTML =
            `<div class="no-food">
                <h2>No Food Found 😕</h2>
                <p>Try searching for something else.</p>
            </div>`;

        return;
    }

    container.innerHTML = filteredFoods.map(food => `

        <div class="food-card">

            <img src="${food.image}"
                 alt="${food.name}"
                 loading="lazy"
                 onerror="this.src='https://placehold.co/500x300?text=Food'">

            <div class="food-info">

                <span class="food-category">
                    ${food.category}
                </span>

                <h3>${food.name}</h3>

                <p>${food.description}</p>

                <div class="food-bottom">

                    <span class="price">
                        ₹${food.price}
                    </span>

                    <button class="add-btn"
                            onclick="addToCart(${food.id})">
                        + Add
                    </button>

                </div>

            </div>

        </div>

    `).join("");
}


// =====================================
// 5. FILTER FOOD BY CATEGORY
// =====================================

function filterCategory(category, button) {

    selectedCategory = category;

    document.querySelectorAll(".category").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayFood();
}


// =====================================
// 6. ADD FOOD TO CART
// =====================================

function addToCart(foodId) {

    const existingItem = cart.find(item =>
        item.id === foodId
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            id: foodId,
            quantity: 1
        });

    }

    saveCart();

    alert("Food added to your cart! 🛒");
}


// =====================================
// 7. SAVE CART
// =====================================

function saveCart() {

    localStorage.setItem(
        "cravehouse_cart",
        JSON.stringify(cart)
    );

    updateCartCount();
}


// =====================================
// 8. UPDATE CART COUNT
// =====================================

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    document.getElementById("cart-count").innerText = count;
}


// =====================================
// 9. CALCULATE TOTAL BILL
// =====================================

function calculateSubtotal() {

    return cart.reduce((total, item) => {

        const food = foods.find(food =>
            food.id === item.id
        );

        return total + food.price * item.quantity;

    }, 0);
}


function calculateDelivery() {

    return cart.length > 0 ? 40 : 0;
}


function calculateTotal() {

    return calculateSubtotal() + calculateDelivery();
}


// =====================================
// 10. DISPLAY SHOPPING CART
// =====================================

function displayCart() {

    const container = document.getElementById("cart-items");

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty-cart">
                <h1>🛒</h1>
                <h2>Your Cart is Empty!</h2>
                <p>Add some delicious food to continue.</p>

                <button class="primary-btn"
                        onclick="showPage('menu')">
                    Explore Menu
                </button>
            </div>
        `;

    } else {

        container.innerHTML = cart.map(item => {

            const food = foods.find(food =>
                food.id === item.id
            );

            return `

                <div class="cart-item">

                    <img src="${food.image}" alt="${food.name}">

                    <div class="cart-item-info">

                        <h3>${food.name}</h3>

                        <p>₹${food.price}</p>

                        <div class="quantity">

                            <button onclick="changeQuantity(${food.id}, -1)">
                                −
                            </button>

                            <strong>${item.quantity}</strong>

                            <button onclick="changeQuantity(${food.id}, 1)">
                                +
                            </button>

                        </div>

                    </div>

                    <button class="remove-btn"
                            onclick="removeItem(${food.id})">
                        Remove
                    </button>

                </div>

            `;

        }).join("");

    }

    document.getElementById("subtotal").innerText =
        "₹" + calculateSubtotal();

    document.getElementById("delivery").innerText =
        "₹" + calculateDelivery();

    document.getElementById("cart-total").innerText =
        "₹" + calculateTotal();
}


// =====================================
// 11. CHANGE FOOD QUANTITY
// =====================================

function changeQuantity(foodId, change) {

    const item = cart.find(item =>
        item.id === foodId
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(item =>
            item.id !== foodId
        );
    }

    saveCart();
    displayCart();
}


// =====================================
// 12. REMOVE FOOD FROM CART
// =====================================

function removeItem(foodId) {

    cart = cart.filter(item =>
        item.id !== foodId
    );

    saveCart();
    displayCart();
}


// =====================================
// 13. CHECKOUT
// =====================================

function goToCheckout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;
    }

    showPage("checkout");
}


// =====================================
// 14. DISPLAY CHECKOUT SUMMARY
// =====================================

function displayCheckout() {

    const container =
        document.getElementById("checkout-items");

    container.innerHTML = cart.map(item => {

        const food = foods.find(food =>
            food.id === item.id
        );

        return `
            <div class="checkout-item">
                <span>${food.name} × ${item.quantity}</span>
                <strong>₹${food.price * item.quantity}</strong>
            </div>
        `;

    }).join("");

    document.getElementById("checkout-subtotal").innerText =
        "₹" + calculateSubtotal();

    document.getElementById("checkout-delivery").innerText =
        "₹" + calculateDelivery();

    document.getElementById("checkout-total").innerText =
        "₹" + calculateTotal();
}


// =====================================
// 15. PLACE ORDER
// =====================================

document.getElementById("checkout-form")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        if (cart.length === 0) {
            alert("Your cart is empty!");
            showPage("menu");
            return;
        }

        const name = document
            .getElementById("customer-name").value.trim();

        const phone = document
            .getElementById("phone").value.trim();

        const address = document
            .getElementById("address").value.trim();

        if (name.length < 2 || !/^[6-9]\d{9}$/.test(phone) ||
            address.length < 10) {

            alert("Please enter valid customer details.");
            return;
        }

        // Generate unique order ID

        const orderId =
            "CH" + Date.now().toString().slice(-8);

        // Create order summary

        const orderedItems = cart.map(item => {

            const food = foods.find(food =>
                food.id === item.id
            );

            return {
                name: food.name,
                price: food.price,
                quantity: item.quantity,
                total: food.price * item.quantity
            };

        });

        const finalAmount = calculateTotal();

        // Save order details for confirmation

        const order = {
            orderId: orderId,
            customerName: name,
            phone: phone,
            address: address,
            items: orderedItems,
            total: finalAmount,
            orderDate: new Date().toLocaleString()
        };

        // Display confirmation

        showConfirmation(order);

        // Clear cart after successful order placement

        cart = [];
        saveCart();

        document.getElementById("checkout-form").reset();

    });


// =====================================
// 16. ORDER CONFIRMATION
// =====================================

function showConfirmation(order) {

    document.getElementById("order-id").innerText =
        order.orderId;

    document.getElementById("confirmed-items").innerHTML =
        order.items.map(item => `

            <div class="checkout-item">
                <span>
                    ${item.name} × ${item.quantity}
                </span>

                <strong>₹${item.total}</strong>
            </div>

        `).join("");

    document.getElementById("confirmed-total").innerText =
        "₹" + order.total;

    showPage("confirmation");

}


// =====================================
// 17. INITIALIZE WEBSITE
// =====================================

updateCartCount();
displayFood();
