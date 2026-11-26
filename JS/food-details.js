 /* =================================
    FLAVORHUB FOOD DETAILS
 ================================= */

console.log(
    "FlavorHub Food Details Javascript Connected Successfully!"
);


// =====================================================
// ELEMENTS
// =====================================================

const foodImage =
    document.getElementById("foodImage");

const foodName =
    document.getElementById("foodName");

const foodCategory =
    document.getElementById("foodCategory");

const foodPrice =
    document.getElementById("foodPrice");

const foodDescription =
    document.getElementById("foodDescription");

const infoCategory =
    document.getElementById("infoCategory");

const infoAvailability =
    document.getElementById("infoAvailability");

const backButton =
    document.querySelector(".back-button");

const backToMenuButton =
    document.getElementById(
        "backToMenuButton"
    );

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


// =====================================================
// GET FOOD ID FROM URL
// =====================================================

const urlParams =
    new URLSearchParams(
        window.location.search
    );

const foodId =
    urlParams.get("id");


// =====================================================
// IMAGE SOURCE
// =====================================================

function getImageSource(image) {

    if (!image) {

        return "../Images/food-placeholder.jpg";

    }


    const imageValue =
        String(image);


    // =================================================
    // BASE64 IMAGE
    // =================================================

    if (
        imageValue.startsWith(
            "data:image/"
        )
    ) {

        return imageValue;

    }


    // =================================================
    // FULL URL
    // =================================================

    if (
        imageValue.startsWith(
            "http://"
        ) ||
        imageValue.startsWith(
            "https://"
        )
    ) {

        return imageValue;

    }


    // =================================================
    // ../Images/example.jpg
    // =================================================

    if (
        imageValue.startsWith(
            "../Images/"
        )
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


    // =================================================
    // /Images/example.jpg
    // =================================================

    if (
        imageValue.startsWith(
            "/Images/"
        )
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


    // =================================================
    // ./Images/example.jpg
    // =================================================

    if (
        imageValue.startsWith(
            "./Images/"
        )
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


    // =================================================
    // FILENAME ONLY
    // =================================================

    return (
        "http://localhost:3000/Images/" +
        imageValue
    );

}


// =====================================================
// LOAD FOOD DETAILS FROM API
// =====================================================

async function loadFoodDetails() {

    if (!foodId) {

        showFoodNotFound();

        return;

    }


    try {

        const response =
            await fetch(
                `http://localhost:3000/api/foods/${foodId}`
            );


        const food =
            await response.json();


        if (!response.ok) {

            throw new Error(
                food.message ||
                "Food not found."
            );

        }


        displayFoodDetails(
            food
        );


    } catch (error) {

        console.error(
            "Error loading food details:",
            error
        );


        showFoodNotFound();

    }

}


// =====================================================
// DISPLAY FOOD DETAILS
// =====================================================

function displayFoodDetails(food) {

    foodName.textContent =
        food.name || "Food";


    foodCategory.textContent =
        food.category || "—";


    foodPrice.textContent =
        "₹" + food.price;


    foodDescription.textContent =
        food.description ||
        "Delicious food from FlavorHub.";


    infoCategory.textContent =
        food.category || "—";


    // =================================================
    // FOOD IMAGE
    // =================================================

    foodImage.src =
        getImageSource(
            food.image
        );


    foodImage.alt =
        food.name || "Food";


    foodImage.onerror =
        function () {

            this.src =
                "../Images/food-placeholder.jpg";

        };


    // =================================================
    // AVAILABILITY
    // =================================================

    if (
        food.availability ===
        "Out of Stock"
    ) {

        console.log(
            "This food is currently out of stock."
        );


        if (infoAvailability) {

            infoAvailability.textContent =
                "Out of Stock";

        }


        if (backToMenuButton) {

            backToMenuButton.disabled =
                false;

        }

    } else {

        if (infoAvailability) {

            infoAvailability.textContent =
                "Available";

        }

    }

}


// =====================================================
// FOOD NOT FOUND
// =====================================================

function showFoodNotFound() {

    foodName.textContent =
        "Food Not Found";


    foodCategory.textContent =
        "—";


    foodPrice.textContent =
        "—";


    foodDescription.textContent =
        "The selected food could not be found.";


    infoCategory.textContent =
        "—";


    if (infoAvailability) {

        infoAvailability.textContent =
            "Unavailable";

    }


    foodImage.src =
        "../Images/food-placeholder.jpg";


    foodImage.alt =
        "Food Not Found";

}


// =====================================================
// BACK TO FOODS
// =====================================================

if (backButton) {

    backButton.addEventListener(
        "click",
        function (event) {

            event.preventDefault();

            window.location.href =
                "foods.html";

        }
    );

}


// =====================================================
// BACK TO MENU BUTTON
// =====================================================

if (backToMenuButton) {

    backToMenuButton.addEventListener(
        "click",
        function () {

            window.location.href =
                "foods.html";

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
                "selectedFoodId"
            );

            localStorage.removeItem(
                "selectedCategory"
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

loadFoodDetails();