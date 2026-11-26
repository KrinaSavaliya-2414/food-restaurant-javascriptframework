console.log("FlavorHub Manage Foods Javascript Connected Successfully!");


// =====================================================
// ELEMENTS
// =====================================================

const foodTableBody = document.getElementById("foodTableBody");
const emptyMessage = document.getElementById("emptyMessage");
const foodCount = document.getElementById("foodCount");
const logoutButton = document.getElementById("logoutButton");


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
// SORT FOODS BY CATEGORY
// =====================================================

function sortFoodsByCategory(foodList) {

    return foodList.sort(function (a, b) {

        const categoryA =
            categoryOrder.indexOf(a.category);

        const categoryB =
            categoryOrder.indexOf(b.category);

        const safeCategoryA =
            categoryA === -1 ? 999 : categoryA;

        const safeCategoryB =
            categoryB === -1 ? 999 : categoryB;


        // First category order
        if (safeCategoryA !== safeCategoryB) {

            return safeCategoryA - safeCategoryB;

        }


        // Same category → older food first
        return Number(a.id) - Number(b.id);

    });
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


        foods = Array.isArray(data)
            ? data
            : [];


        displayFoods();

    } catch (error) {

        console.error(
            "Error loading foods:",
            error
        );


        foods = [];

        displayFoods();


        alert(
            "Unable to load foods from server. Please make sure the backend is running."
        );

    }

}


// =====================================================
// DISPLAY FOODS
// =====================================================

function displayFoods() {

    foodTableBody.innerHTML = "";

    // Sort before displaying
    foods = sortFoodsByCategory(foods);


    // Update count
    foodCount.innerText =
        foods.length;


    // Empty state
    if (foods.length === 0) {

        emptyMessage.style.display =
            "block";

        return;
    }


    emptyMessage.style.display =
        "none";


    // Create table rows
    foods.forEach(function (food, index) {

        const row =
            document.createElement("tr");


        row.innerHTML = `
            <td>${index + 1}</td>

            <td class="food-name">
                ${food.name}
            </td>

            <td class="food-category">
                ${food.category}
            </td>

            <td class="food-price">
                ₹${food.price}
            </td>

            <td>
                <span class="availability ${
                    food.availability === "Available"
                        ? "available"
                        : "out-stock"
                }">
                    ${food.availability}
                </span>
            </td>

            <td>
                <div class="action-buttons">

                    <button
                        class="edit-button"
                        onclick="editFood(${food.id})">
                        Edit
                    </button>

                    <button
                        class="delete-button"
                        onclick="deleteFood(${food.id})">
                        Delete
                    </button>

                </div>
            </td>
        `;


        foodTableBody.appendChild(row);

    });

}


// =====================================================
// DELETE FOOD
// =====================================================

async function deleteFood(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this food?"
        );


    if (!confirmDelete) {

        return;

    }


    try {

        const response =
            await fetch(
                `http://localhost:3000/api/foods/${id}`,
                {
                    method: "DELETE"
                }
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Failed to delete food."
            );

        }


        // Remove from current displayed list
        foods =
            foods.filter(function (food) {

                return Number(food.id) !==
                    Number(id);

            });


        // Refresh table
        displayFoods();


        alert(
            "Food deleted successfully!"
        );


    } catch (error) {

        console.error(
            "Error deleting food:",
            error
        );


        alert(
            error.message ||
            "Unable to delete food. Please try again."
        );

    }

}


// =====================================================
// EDIT FOOD
// =====================================================

function editFood(id) {

    localStorage.setItem(
        "editFoodId",
        id
    );


    window.location.href =
        "edit-food.html";

}


// =====================================================
// LOGOUT
// =====================================================

logoutButton.addEventListener(
    "click",
    function () {

        localStorage.removeItem(
            "userEmail"
        );

        localStorage.removeItem(
            "userRole"
        );

        window.location.href =
            "../login.html";

    }
);


// =====================================================
// INITIAL LOAD
// =====================================================

loadFoods();