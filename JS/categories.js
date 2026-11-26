/* =================================
   FLAVORHUB CATEGORIES JAVASCRIPT
================================= */

console.log("FlavorHub Categories Javascript Connected Successfully!");


// =================================
// ELEMENTS
// =================================

const categoryCards =
    document.querySelectorAll(".category-card");

const logoutButton =
    document.getElementById("logoutButton");


// =================================
// CATEGORY SELECTION
// =================================

categoryCards.forEach(function (card) {

    card.addEventListener("click", function () {

        const selectedCategory =
            card.dataset.category;

        localStorage.setItem(
            "selectedCategory",
            selectedCategory
        );

        window.location.href =
            "foods.html";

    });

});


// =================================
// LOGOUT
// =================================

logoutButton.addEventListener(
    "click",
    function () {

        localStorage.removeItem("userEmail");

        localStorage.removeItem("userRole");

        localStorage.removeItem("selectedCategory");

        window.location.href =
            "../login.html";

    }
);