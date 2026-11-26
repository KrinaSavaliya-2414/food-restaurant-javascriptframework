/* =================================
   FLAVORHUB EDIT FOOD JAVASCRIPT
================================= */

console.log(
    "FlavorHub Edit Food Javascript Connected Successfully!"
);


// =====================================================
// GET ELEMENTS
// =====================================================

const editFoodForm =
    document.getElementById("editFoodForm");

const editFoodName =
    document.getElementById("editFoodName");

const editFoodPrice =
    document.getElementById("editFoodPrice");

const editFoodCategory =
    document.getElementById("editFoodCategory");

const editDescription =
    document.getElementById("editDescription");

const editAvailable =
    document.getElementById("editAvailable");

const editOutOfStock =
    document.getElementById("editOutOfStock");

const editFoodImage =
    document.getElementById("editFoodImage");

const editFoodImagePreview =
    document.getElementById("editFoodImagePreview");

const editFoodImageInfo =
    document.getElementById("editFoodImageInfo");

const imageUpload =
    document.querySelector(".image-upload");

const logoutButton =
    document.getElementById("logoutButton");


// =====================================================
// GET EDIT FOOD ID
// =====================================================

const editFoodId =
    Number(
        localStorage.getItem("editFoodId")
    );


// =====================================================
// CHECK FOOD ID
// =====================================================

if (!editFoodId) {

    alert(
        "Food not found!"
    );

    window.location.href =
        "manage-foods.html";
}


// =====================================================
// LOAD FOOD FROM API
// =====================================================

async function loadFood() {

    try {

        const response =
            await fetch(
                `http://localhost:3000/api/foods/${editFoodId}`
            );


        const food =
            await response.json();


        if (!response.ok) {

            throw new Error(
                food.message ||
                "Food not found!"
            );

        }


        // =================================================
        // LOAD BASIC DETAILS
        // =================================================

        editFoodName.value =
            food.name || "";

        editFoodPrice.value =
            food.price || "";

        editFoodCategory.value =
            food.category || "";

        editDescription.value =
            food.description || "";


        // =================================================
        // AVAILABILITY
        // =================================================

        if (
            food.availability ===
            "Available"
        ) {

            editAvailable.checked =
                true;

        } else {

            editOutOfStock.checked =
                true;
        }


        // =================================================
        // CURRENT IMAGE
        // =================================================

        if (food.image) {

            let imageUrl =
                food.image;


            // Database path:
            // ../Images/example.jpg

            if (
                imageUrl.startsWith("../Images/")
            ) {

                const fileName =
                    imageUrl.replace(
                        "../Images/",
                        ""
                    );

                imageUrl =
                    `http://localhost:3000/Images/${fileName}`;

            }


            // Full image URL

            editFoodImagePreview.src =
                imageUrl;

            editFoodImagePreview.style.display =
                "block";

            imageUpload.classList.add(
                "has-image"
            );

            editFoodImageInfo.innerText =
                "Current image: " +
                imageUrl.split("/").pop();

        } else {

            editFoodImagePreview.src =
                "";

            editFoodImagePreview.style.display =
                "none";

            imageUpload.classList.remove(
                "has-image"
            );

            editFoodImageInfo.innerText =
                "No food image available";

        }


    } catch (error) {

        console.error(
            "Error loading food:",
            error
        );


        alert(
            error.message ||
            "Unable to load food details."
        );


        window.location.href =
            "manage-foods.html";

    }

}


// =====================================================
// IMAGE PREVIEW
// =====================================================

if (editFoodImage) {

    editFoodImage.addEventListener(
        "change",
        function () {

            const file =
                this.files[0];


            if (!file) {

                return;

            }


            const allowedTypes = [
                "image/jpeg",
                "image/png",
                "image/webp",
                "image/jpg"
            ];


            if (
                !allowedTypes.includes(
                    file.type
                )
            ) {

                alert(
                    "Please select a valid image file."
                );

                this.value = "";

                return;

            }


            const reader =
                new FileReader();


            reader.onload =
                function (event) {

                    editFoodImagePreview.src =
                        event.target.result;

                    editFoodImagePreview.style.display =
                        "block";

                    imageUpload.classList.add(
                        "has-image"
                    );

                    editFoodImageInfo.innerText =
                        "New image: " +
                        file.name;

                };


            reader.readAsDataURL(file);

        }
    );

}


// =====================================================
// VALIDATION
// =====================================================

function validateEditForm() {

    let isValid =
        true;


    // Clear errors

    document.getElementById(
        "editFoodNameError"
    ).innerText = "";

    document.getElementById(
        "editFoodPriceError"
    ).innerText = "";

    document.getElementById(
        "editFoodCategoryError"
    ).innerText = "";

    document.getElementById(
        "editDescriptionError"
    ).innerText = "";


    // =================================================
    // FOOD NAME
    // =================================================

    const foodName =
        editFoodName.value.trim();


    if (foodName === "") {

        document.getElementById(
            "editFoodNameError"
        ).innerText =
            "Food Name is Required";

        isValid = false;

    }

    else if (foodName.length < 2) {

        document.getElementById(
            "editFoodNameError"
        ).innerText =
            "Food Name must contain at least 2 characters";

        isValid = false;

    }

    else if (
        !/^[A-Za-z ]+$/.test(foodName)
    ) {

        document.getElementById(
            "editFoodNameError"
        ).innerText =
            "Food Name can contain only letters and spaces";

        isValid = false;

    }


    // =================================================
    // PRICE
    // =================================================

    const price =
        editFoodPrice.value.trim();


    if (price === "") {

        document.getElementById(
            "editFoodPriceError"
        ).innerText =
            "Price is Required";

        isValid = false;

    }

    else if (isNaN(price)) {

        document.getElementById(
            "editFoodPriceError"
        ).innerText =
            "Price must be a valid number";

        isValid = false;

    }

    else if (Number(price) <= 0) {

        document.getElementById(
            "editFoodPriceError"
        ).innerText =
            "Price must be greater than 0";

        isValid = false;

    }


    // =================================================
    // CATEGORY
    // =================================================

    if (
        editFoodCategory.value === ""
    ) {

        document.getElementById(
            "editFoodCategoryError"
        ).innerText =
            "Please Select Category";

        isValid = false;

    }


    // =================================================
    // DESCRIPTION
    // =================================================

    const description =
        editDescription.value.trim();


    if (description === "") {

        document.getElementById(
            "editDescriptionError"
        ).innerText =
            "Description is Required";

        isValid = false;

    }

    else if (
        description.length < 10
    ) {

        document.getElementById(
            "editDescriptionError"
        ).innerText =
            "Description must contain at least 10 characters";

        isValid = false;

    }


    return isValid;
}


// =====================================================
// UPDATE FOOD
// =====================================================

editFoodForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();


        // =================================================
        // VALIDATE
        // =================================================

        if (!validateEditForm()) {

            return;

        }


        // =================================================
        // AVAILABILITY
        // =================================================

        const availability =
            editAvailable.checked
                ? "Available"
                : "Out of Stock";


        // =================================================
        // FORM DATA
        // =================================================

        const formData =
            new FormData();


        formData.append(
            "name",
            editFoodName.value.trim()
        );

        formData.append(
            "price",
            Number(
                editFoodPrice.value.trim()
            )
        );

        formData.append(
            "category",
            editFoodCategory.value
        );

        formData.append(
            "description",
            editDescription.value.trim()
        );

        formData.append(
            "availability",
            availability
        );


        // =================================================
        // NEW IMAGE
        // =================================================

        if (
            editFoodImage &&
            editFoodImage.files[0]
        ) {

            formData.append(
                "image",
                editFoodImage.files[0]
            );

        }


        // =================================================
        // UPDATE API
        // =================================================

        try {

            const response =
                await fetch(
                    `http://localhost:3000/api/foods/${editFoodId}`,
                    {
                        method: "PUT",
                        body: formData
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to update food."
                );

            }


            // =================================================
            // SUCCESS
            // =================================================

            alert(
                "Food updated successfully!"
            );


            // =================================================
            // REMOVE EDIT ID
            // =================================================

            localStorage.removeItem(
                "editFoodId"
            );


            // =================================================
            // REDIRECT
            // =================================================

            window.location.href =
                "manage-foods.html";


        } catch (error) {

            console.error(
                "Error updating food:",
                error
            );


            alert(
                error.message ||
                "Unable to update food. Please try again."
            );

        }

    }
);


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

loadFood();