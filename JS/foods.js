/* =================================
   FLAVORHUB CUSTOMER FOODS
================================= */

console.log(
    "FlavorHub Customer Foods Javascript Connected Successfully!"
);


// =====================================================
// ELEMENTS
// =====================================================

const foodGrid =
    document.getElementById("foodGrid");

const searchInput =
    document.getElementById("searchInput");

const noResults =
    document.getElementById("noResults");

const categoryButtons =
    document.querySelectorAll(".filter-button");

const logoutButton =
    document.getElementById("logoutButton");

const viewOrderButton =
    document.getElementById("viewOrderButton");


// =====================================================
// CATEGORY ORDER
// =====================================================

const categoryOrder = [
    "Indian",
    "Chinese",
    "Italian",
    "Fast Food",
    "Beverage",
    "Desserts"
];


// =====================================================
// FOODS
// =====================================================

let foods = [];


// =====================================================
// QUANTITY DATA
// =====================================================

let quantities = {};


// =====================================================
// LOAD QUANTITIES
// =====================================================

function loadQuantities() {

    const savedQuantities =
        JSON.parse(
            localStorage.getItem("foodQuantities")
        );

    if (
        savedQuantities &&
        typeof savedQuantities === "object"
    ) {

        quantities = savedQuantities;

    } else {

        quantities = {};

    }

}


// =====================================================
// SAVE QUANTITIES
// =====================================================

function saveQuantities() {

    localStorage.setItem(
        "foodQuantities",
        JSON.stringify(quantities)
    );

}


// =====================================================
// GET FOOD QUANTITY
// =====================================================

function getQuantity(foodId) {

    const id =
        String(foodId);

    if (
        quantities[id] === undefined
    ) {

        quantities[id] = 0;

    }

    return quantities[id];

}


// =====================================================
// LOAD FOODS FROM API
// =====================================================

async function loadFoods() {

    try {

        const response =
            await fetch(
                "http://localhost:3000/api/foods"
            );

        const data =
            await response.json();

        if (!response.ok) {

            throw new Error(
                data.message ||
                "Failed to load foods."
            );

        }

        foods =
            Array.isArray(data)
                ? data
                : [];

        loadQuantities();

        displayFoods();

    } catch (error) {

        console.error(
            "Error loading customer foods:",
            error
        );

        foods = [];

        foodGrid.innerHTML = "";

        noResults.style.display =
            "block";

        alert(
            "Unable to load foods. Please make sure the backend is running."
        );

    }

}


// =====================================================
// SORT BY CATEGORY
// =====================================================

function sortFoodsByCategory(foodList) {

    return foodList.sort(function (a, b) {

        const categoryA =
            categoryOrder.indexOf(
                a.category
            );

        const categoryB =
            categoryOrder.indexOf(
                b.category
            );

        const safeCategoryA =
            categoryA === -1
                ? 999
                : categoryA;

        const safeCategoryB =
            categoryB === -1
                ? 999
                : categoryB;

        if (
            safeCategoryA !==
            safeCategoryB
        ) {

            return (
                safeCategoryA -
                safeCategoryB
            );

        }

        return (
            Number(a.id) -
            Number(b.id)
        );

    });

}


// =====================================================
// IMAGE SOURCE
// =====================================================

function getImageSource(image) {

    if (!image) {

        return "../Images/food-placeholder.jpg";

    }

    const imageValue =
        String(image);

    if (
        imageValue.startsWith(
            "data:image/"
        )
    ) {

        return imageValue;

    }

    if (
        imageValue.startsWith("http://") ||
        imageValue.startsWith("https://")
    ) {

        return imageValue;

    }

    if (
        imageValue.startsWith("../Images/")
    ) {

        const fileName =
            imageValue.replace(
                "../Images/",
                ""
            );

        return (
            "http://localhost:3000/Images/" +
            fileName
        );

    }

    if (
        imageValue.startsWith("/Images/")
    ) {

        const fileName =
            imageValue.replace(
                "/Images/",
                ""
            );

        return (
            "http://localhost:3000/Images/" +
            fileName
        );

    }

    if (
        imageValue.startsWith("./Images/")
    ) {

        const fileName =
            imageValue.replace(
                "./Images/",
                ""
            );

        return (
            "http://localhost:3000/Images/" +
            fileName
        );

    }

    return (
        "http://localhost:3000/Images/" +
        imageValue
    );

}


// =====================================================
// CREATE FOOD CARD
// =====================================================

function createFoodCard(food) {

    const article =
        document.createElement("article");

    article.className =
        "food-card";

    article.setAttribute(
        "data-name",
        food.name
    );

    article.setAttribute(
        "data-category",
        food.category
    );

    const imageSource =
        getImageSource(food.image);

    const quantity =
        getQuantity(food.id);

    article.innerHTML = `

        <div class="food-image">

            <img
                src="${imageSource}"
                alt="${food.name}"
                onerror="this.src='../Images/food-placeholder.jpg';"
            >

            <span>FH</span>

        </div>


        <div class="food-info">

            <div class="food-top">

                <span class="food-category">
                    ${food.category}
                </span>

                <span class="food-price">
                    ₹${food.price}
                </span>

            </div>


            <h3>
                ${food.name}
            </h3>


            <p>
                ${
                    food.description ||
                    "Delicious food from FlavorHub."
                }
            </p>


            <button
                class="details-button"
                data-food-id="${food.id}">

                View Details →

            </button>


            <div
                class="quantity-control"
                data-food-id="${food.id}">

                <button
                    type="button"
                    class="quantity-minus"
                    data-food-id="${food.id}">
                    −
                </button>


                <span
                    class="quantity-value"
                    data-food-id="${food.id}">
                    ${quantity}
                </span>


                <button
                    type="button"
                    class="quantity-plus"
                    data-food-id="${food.id}">
                    +
                </button>

            </div>

        </div>

    `;

    return article;

}


// =====================================================
// UPDATE QUANTITY DISPLAY
// =====================================================

function updateQuantityDisplay(foodId) {

    const quantityElements =
        document.querySelectorAll(
            `.quantity-value[data-food-id="${foodId}"]`
        );

    const quantity =
        getQuantity(foodId);

    quantityElements.forEach(
        function (element) {

            element.textContent =
                quantity;

        }
    );

}


// =====================================================
// INCREASE QUANTITY
// =====================================================

function increaseQuantity(foodId) {

    const id =
        String(foodId);

    const currentQuantity =
        getQuantity(id);

    quantities[id] =
        currentQuantity + 1;

    saveQuantities();

    updateQuantityDisplay(id);

    console.log(
        "Quantity increased:",
        id,
        quantities[id]
    );

}


// =====================================================
// DECREASE QUANTITY
// =====================================================

function decreaseQuantity(foodId) {

    const id =
        String(foodId);

    const currentQuantity =
        getQuantity(id);

    if (
        currentQuantity <= 0
    ) {

        return;

    }

    quantities[id] =
        currentQuantity - 1;

    saveQuantities();

    updateQuantityDisplay(id);

    console.log(
        "Quantity decreased:",
        id,
        quantities[id]
    );

}


// =====================================================
// DISPLAY FOODS
// =====================================================

function displayFoods() {

    foodGrid.innerHTML = "";

    const searchText =
        searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";

    const activeButton =
        document.querySelector(
            ".filter-button.active"
        );

    const selectedCategory =
        activeButton
            ? activeButton.getAttribute(
                "data-category"
            )
            : "All";

    const sortedFoods =
        sortFoodsByCategory(
            [...foods]
        );

    const filteredFoods =
        sortedFoods.filter(
            function (food) {

                const matchesCategory =
                    selectedCategory === "All" ||
                    food.category === selectedCategory;

                const matchesSearch =
                    String(food.name)
                        .toLowerCase()
                        .includes(searchText) ||

                    String(food.category)
                        .toLowerCase()
                        .includes(searchText) ||

                    String(
                        food.description || ""
                    )
                        .toLowerCase()
                        .includes(searchText);

                const isAvailable =
                    food.availability !==
                    "Out of Stock";

                return (
                    matchesCategory &&
                    matchesSearch &&
                    isAvailable
                );

            }
        );


    // =================================================
    // NO RESULTS
    // =================================================

    if (
        filteredFoods.length === 0
    ) {

        noResults.style.display =
            "block";

        return;

    }

    noResults.style.display =
        "none";


    // =================================================
    // CREATE CARDS
    // =================================================

    filteredFoods.forEach(
        function (food) {

            const card =
                createFoodCard(food);

            foodGrid.appendChild(card);

        }
    );


    // =================================================
    // DETAILS BUTTONS
    // =================================================

    const detailsButtons =
        document.querySelectorAll(
            ".details-button"
        );

    detailsButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const foodId =
                        button.getAttribute(
                            "data-food-id"
                        );

                    localStorage.setItem(
                        "selectedFoodId",
                        foodId
                    );

                    window.location.href =
                        `food-details.html?id=${foodId}`;

                }
            );

        }
    );


    // =================================================
    // PLUS BUTTONS
    // =================================================

    const plusButtons =
        document.querySelectorAll(
            ".quantity-plus"
        );

    plusButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const foodId =
                        button.getAttribute(
                            "data-food-id"
                        );

                    increaseQuantity(
                        foodId
                    );

                }
            );

        }
    );


    // =================================================
    // MINUS BUTTONS
    // =================================================

    const minusButtons =
        document.querySelectorAll(
            ".quantity-minus"
        );

    minusButtons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const foodId =
                        button.getAttribute(
                            "data-food-id"
                        );

                    decreaseQuantity(
                        foodId
                    );

                }
            );

        }
    );

}


// =====================================================
// CATEGORY FROM CATEGORIES PAGE
// =====================================================

const savedCategory =
    localStorage.getItem(
        "selectedCategory"
    );

if (savedCategory) {

    const matchingButton =
        Array.from(
            categoryButtons
        ).find(
            function (button) {

                return (
                    button.getAttribute(
                        "data-category"
                    ) ===
                    savedCategory
                );

            }
        );

    if (matchingButton) {

        categoryButtons.forEach(
            function (button) {

                button.classList.remove(
                    "active"
                );

            }
        );

        matchingButton.classList.add(
            "active"
        );

    }

}


// =====================================================
// SEARCH
// =====================================================

if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            displayFoods();

        }
    );

}


// =====================================================
// CATEGORY FILTER BUTTONS
// =====================================================

categoryButtons.forEach(
    function (button) {

        button.addEventListener(
            "click",
            function () {

                categoryButtons.forEach(
                    function (btn) {

                        btn.classList.remove(
                            "active"
                        );

                    }
                );

                button.classList.add(
                    "active"
                );

                if (searchInput) {

                    searchInput.value =
                        "";

                }

                localStorage.setItem(
                    "selectedCategory",
                    button.getAttribute(
                        "data-category"
                    )
                );

                displayFoods();

            }
        );

    }
);


// =====================================================
// VIEW ORDER
// =====================================================

if (viewOrderButton) {

    viewOrderButton.addEventListener(
        "click",
        function () {

            const hasSelectedFood =
                Object.values(
                    quantities
                ).some(
                    function (quantity) {

                        return Number(quantity) > 0;

                    }
                );


            if (!hasSelectedFood) {

                alert(
                    "Please select at least one food before viewing your order."
                );

                return;

            }


            window.location.href =
                "bill.html";

        }
    );

}


// =====================================================
// LOGOUT
// =====================================================

if (logoutButton) {

    logoutButton.addEventListener(
        "click",
        function () {

            localStorage.removeItem(
                "userEmail"
            );

            localStorage.removeItem(
                "userRole"
            );

            localStorage.removeItem(
                "selectedCategory"
            );

            localStorage.removeItem(
                "selectedFoodId"
            );

            localStorage.removeItem(
                "foodQuantities"
            );

            window.location.href =
                "../login.html";

        }
    );

}


// =====================================================
// INITIAL LOAD
// =====================================================

loadFoods();