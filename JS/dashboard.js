/* =================================
   FLAVORHUB MANAGER DASHBOARD
================================= */

console.log(
    "FlavorHub Manager Dashboard Javascript Connected Successfully!"
);


// ==============================
// CHECK MANAGER LOGIN
// ==============================

const userEmail =
    localStorage.getItem("userEmail");

const userRole =
    localStorage.getItem("userRole");


if (!userEmail || userRole !== "manager") {

    window.location.href =
        "../login.html";
}


// ==============================
// DISPLAY MANAGER INFORMATION
// ==============================

const managerEmail =
    document.getElementById("managerEmail");

const managerName =
    document.getElementById("managerName");


if (userEmail) {

    managerEmail.innerText =
        userEmail;


    const emailName =
        userEmail.split("@")[0];


    managerName.innerText =
        emailName + ".";
}


// ==============================
// GET FOOD DATA
// ==============================

const foods =
    JSON.parse(
        localStorage.getItem("foods")
    ) || [];


// ==============================
// CALCULATE STATISTICS
// ==============================

const totalFoods =
    foods.length;


const categories =
    new Set(
        foods.map(function (food) {
            return food.category;
        })
    );


const totalCategories =
    categories.size;


const availableFoods =
    foods.filter(function (food) {
        return food.availability === "Available";
    }).length;


const outOfStockFoods =
    foods.filter(function (food) {
        return food.availability === "Out of Stock";
    }).length;


// ==============================
// DISPLAY STATISTICS
// ==============================

document.getElementById(
    "totalFoods"
).innerText = totalFoods;


document.getElementById(
    "totalCategories"
).innerText = totalCategories;


document.getElementById(
    "availableFoods"
).innerText = availableFoods;


document.getElementById(
    "outOfStockFoods"
).innerText = outOfStockFoods;


// ==============================
// LOGOUT
// ==============================

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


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