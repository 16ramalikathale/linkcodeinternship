
/* =========================================
   CRAVEHOUSE - COMPLETE JAVASCRIPT
========================================= */

// =========================================
// 1. FOOD DATA
// =========================================

const foods = [
    { id: 1, name: "Classic Burger", category: "Burgers", price: 149, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" },
    { id: 2, name: "Cheese Pizza", category: "Pizza", price: 249, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600" },
    { id: 3, name: "French Fries", category: "Sides", price: 99, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600" },
    { id: 4, name: "Chocolate Cake", category: "Desserts", price: 129, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600" },
    { id: 5, name: "Pasta Alfredo", category: "Pasta", price: 199, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=600" },
    { id: 6, name: "Veg Sandwich", category: "Sandwiches", price: 119, image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600" },
    { id: 7, name: "Cold Coffee", category: "Drinks", price: 89, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600" },
    { id: 8, name: "Farmhouse Pizza", category: "Pizza", price: 299, image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=600" },
    { id: 9, name: "Veg Burger", category: "Burgers", price: 129, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=600" },
    { id: 10, name: "Chocolate Brownie", category: "Desserts", price: 99, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600" },
    { id: 11, name: "Garlic Bread", category: "Sides", price: 109, image: "https://images.unsplash.com/photo-1619531040576-f9416740661c?w=600" },
    { id: 12, name: "Pink Milkshake", category: "Drinks", price: 119, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600" }
];


// =========================================
// 2. LOAD SAVED DATA
// =========================================

function loadData(key, fallback) {
    try {
        const saved = localStorage.getItem(key);
        return saved ? JSON.parse(saved) : fallback;
    } catch (error) {
        console.error("Unable to load saved data:", error);
        return fallback;
    }
}

let cart = loadData("cravehouse-cart", {});
let orders = loadData("cravehouse-orders", []);
let activeCategory = "All";


// =========================================
// 3. HTML ELEMENTS
// =========================================

const foodGrid = document.getElementById("food-grid");
const categoriesContainer = document.getElementById("categories");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const noFoodMessage = document.getElementById("no-food");

const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

const checkoutButton = document.getElementById("checkout-btn");
const checkoutForm = document.getElementById("checkout-form");

const customerName = document.getElementById("customer-name");
const customerPhone = document.getElementById("customer-phone");
const customerAddress = document.getElementById("customer-address");
const paymentMethod = document.getElementById("payment-method");

const checkoutTotal = document.getElementById("checkout-total");

const confirmationDetails = document.getElementById("confirmation-details");
const orderHistory = document.getElementById("order-history");

const themeButton = document.getElementById("theme-toggle");


// =========================================
// 4. SAVE DATA
// =========================================

function saveCart() {
    localStorage.setItem("cravehouse-cart", JSON.stringify(cart));
}

function saveOrders() {
    localStorage.setItem("cravehouse-orders", JSON.stringify(orders));
}


// =========================================
// 5. PAGE NAVIGATION
// =========================================

function showPage(pageId) {

    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    if (pageId === "cart") {
        renderCart();
    }

    if (pageId === "checkout") {
        updateCheckoutTotal();
    }

    if (pageId === "history") {
        renderOrderHistory();
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// =========================================
// 6. DISPLAY CATEGORIES
// =========================================

function renderCategories() {

    categoriesContainer.innerHTML = "";

    const categories = [
        "All",
        ...new Set(foods.map(food => food.category))
    ];

    categories.forEach(category => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "category-btn";
        button.textContent = category;
        button.dataset.category = category;

        if (activeCategory === category) {
            button.classList.add("active");
        }

        categoriesContainer.appendChild(button);
    });
}


// =========================================
// 7. DISPLAY FOOD MENU
// =========================================

function renderFoods() {

    const searchText = searchInput.value.toLowerCase();
    const sortValue = sortSelect.value;

    let filteredFoods = foods.filter(food => {

        const matchesCategory =
            activeCategory === "All" ||
            food.category === activeCategory;

        const matchesSearch =
            food.name.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    if (sortValue === "low") {
        filteredFoods.sort((a, b) => a.price - b.price);
    }

    if (sortValue === "high") {
        filteredFoods.sort((a, b) => b.price - a.price);
    }

    foodGrid.innerHTML = "";

    noFoodMessage.hidden = filteredFoods.length !== 0;

    filteredFoods.forEach(food => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <img src="${food.image}" alt="${food.name}">

            <div class="food-info">
                <h3>${food.name}</h3>
                <p>${food.category}</p>
                <h4>₹${food.price}</h4>

                <button
                    type="button"
                    class="add-btn"
                    data-food-id="${food.id}">
                    Select Item
                </button>
            </div>
        `;

        foodGrid.appendChild(card);
    });
}


// =========================================
// 8. ADD ITEM TO CART
// =========================================

function addToCart(foodId) {

    const food = foods.find(item => item.id === Number(foodId));

    if (!food) {
        alert("Food item not found!");
        return;
    }

    if (cart[foodId]) {
        cart[foodId].quantity++;
    } else {
        cart[foodId] = {
            ...food,
            quantity: 1
        };
    }

    saveCart();
    updateCartCount();
    renderCart();

    alert(food.name + " added to your cart!");
}


// =========================================
// 9. UPDATE CART COUNT
// =========================================

function updateCartCount() {

    const totalItems = Object.values(cart).reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;
}


// =========================================
// 10. DISPLAY CART
// =========================================

function renderCart() {

    const items = Object.values(cart);

    cartItems.innerHTML = "";

    if (items.length === 0) {

        cartItems.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty!</h3>
                <p>Add some delicious food from our menu.</p>
            </div>
        `;

    } else {

        items.forEach(item => {

            const cartItem = document.createElement("div");

            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">

                    <h3>${item.name}</h3>

                    <p>₹${item.price}</p>

                    <div class="quantity-controls">

                        <button
                            type="button"
                            data-cart-action="minus"
                            data-id="${item.id}">−</button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            data-cart-action="plus"
                            data-id="${item.id}">+</button>

                    </div>

                    <button
                        type="button"
                        data-cart-action="remove"
                        data-id="${item.id}">
                        Remove
                    </button>

                </div>
            `;

            cartItems.appendChild(cartItem);
        });
    }

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartTotal.textContent = total;

    updateCheckoutTotal();
}


// =========================================
// 11. CHANGE CART QUANTITY
// =========================================

function changeCartQuantity(foodId, action) {

    if (!cart[foodId]) return;

    if (action === "plus") {
        cart[foodId].quantity++;
    }

    if (action === "minus") {
        cart[foodId].quantity--;
    }

    if (action === "remove" || cart[foodId].quantity <= 0) {
        delete cart[foodId];
    }

    saveCart();
    renderCart();
    updateCartCount();
}


// =========================================
// 12. CHECKOUT TOTAL
// =========================================

function updateCheckoutTotal() {

    const total = Object.values(cart).reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    checkoutTotal.textContent = total;
}


// =========================================
// 13. PLACE ORDER
// =========================================

function placeOrder(event) {

    event.preventDefault();

    if (Object.keys(cart).length === 0) {

        alert("Your cart is empty!");

        showPage("menu");

        return;
    }

    const name = customerName.value.trim();
    const phone = customerPhone.value.trim();
    const address = customerAddress.value.trim();
    const payment = paymentMethod.value;

    if (!name || !phone || !address || !payment) {

        alert("Please fill in all details!");

        return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {

        alert("Enter a valid 10-digit mobile number.");

        return;
    }

    const total = Object.values(cart).reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const newOrder = {
        id: Date.now(),
        name: name,
        phone: phone,
        address: address,
        payment: payment,
        total: total,
        items: Object.values(cart).map(item => ({...item})),
        date: new Date().toLocaleString(),
        status: "Order Placed"
    };

    orders.push(newOrder);

    saveOrders();

    confirmationDetails.innerHTML = `
        <h3>Order ID: ${newOrder.id}</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Total:</strong> ₹${total}</p>
        <p><strong>Payment:</strong> ${payment}</p>
        <p><strong>Status:</strong> Order Placed</p>
    `;

    cart = {};

    saveCart();

    updateCartCount();
    renderCart();
    renderOrderHistory();

    checkoutForm.reset();

    showPage("confirmation");
}


// =========================================
// 14. ORDER HISTORY
// =========================================

function renderOrderHistory() {

    orderHistory.innerHTML = "";

    if (orders.length === 0) {

        orderHistory.innerHTML = `
            <div class="empty-orders">
                <h3>No Orders Yet!</h3>
                <p>Your previous orders will appear here.</p>
            </div>
        `;

        return;
    }

    [...orders].reverse().forEach(order => {

        const orderCard = document.createElement("div");

        orderCard.className = "order-card";

        const itemNames = order.items
            .map(item => `${item.name} × ${item.quantity}`)
            .join(", ");

        orderCard.innerHTML = `
            <h3>Order #${order.id}</h3>
            <p><strong>Date:</strong> ${order.date}</p>
            <p><strong>Items:</strong> ${itemNames}</p>
            <p><strong>Total:</strong> ₹${order.total}</p>
            <p><strong>Payment:</strong> ${order.payment}</p>
            <p><strong>Status:</strong> ${order.status}</p>
        `;

        orderHistory.appendChild(orderCard);
    });
}


// =========================================
// 15. ALL BUTTON EVENTS
// =========================================

document.addEventListener("click", function(event) {

    // Select Item button
    const addButton = event.target.closest("[data-food-id]");

    if (addButton) {
        addToCart(addButton.dataset.foodId);
        return;
    }

    // Category buttons
    const categoryButton = event.target.closest("[data-category]");

    if (categoryButton) {

        activeCategory = categoryButton.dataset.category;

        renderCategories();
        renderFoods();

        return;
    }

    // Cart buttons
    const cartButton = event.target.closest("[data-cart-action]");

    if (cartButton) {

        changeCartQuantity(
            cartButton.dataset.id,
            cartButton.dataset.cartAction
        );

        return;
    }

    // Navigation buttons
    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {

        event.preventDefault();

        showPage(pageButton.dataset.page);

    }
});


// =========================================
// 16. SEARCH
// =========================================

searchInput.addEventListener("input", renderFoods);


// =========================================
// 17. SORT
// =========================================

sortSelect.addEventListener("change", renderFoods);


// =========================================
// 18. CHECKOUT BUTTON
// =========================================

checkoutButton.addEventListener("click", function() {

    if (Object.keys(cart).length === 0) {

        alert("Please add food items to your cart first!");

        return;
    }

    updateCheckoutTotal();

    showPage("checkout");

});


// =========================================
// 19. CHECKOUT FORM
// =========================================

checkoutForm.addEventListener("submit", placeOrder);


// =========================================
// 20. LIGHT AND DARK THEME
// =========================================

function applyTheme(theme) {

    document.body.classList.toggle(
        "dark-theme",
        theme === "dark"
    );

    themeButton.textContent =
        theme === "dark" ? "☀️ Light" : "🌙 Dark";

    localStorage.setItem("cravehouse-theme", theme);
}

// Load saved theme
const savedTheme =
    localStorage.getItem("cravehouse-theme") || "light";

applyTheme(savedTheme);

// Toggle theme
themeButton.addEventListener("click", function() {

    const isDark =
        document.body.classList.contains("dark-theme");

    applyTheme(isDark ? "light" : "dark");

});


// =========================================
// 21. INITIALIZE WEBSITE
// =========================================

function initializeWebsite() {

    renderCategories();

    renderFoods();

    renderCart();

    updateCartCount();

    renderOrderHistory();

    showPage("home");

}

initializeWebsite();

console.log("CraveHouse website loaded successfully!");
