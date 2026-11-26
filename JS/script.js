document.addEventListener("DOMContentLoaded", function () {
    const foodForm = document.getElementById("foodForm");

    const foodNameInput = document.getElementById("foodName");
    const foodPriceInput = document.getElementById("foodPrice");
    const foodCategoryInput =
        document.getElementById("foodCategory");
    const descriptionInput =
        document.getElementById("description");

    const availableRadio =
        document.getElementById("available");
    const outOfStockRadio =
        document.getElementById("outOfStock");

    const foodImageInput =
        document.getElementById("foodImage");
    const foodImagePreview =
        document.getElementById("foodImagePreview");
    const uploadContent =
        document.getElementById("uploadContent");

    if (!foodForm) {
        return;
    }

    /* =========================
       IMAGE PREVIEW
    ========================= */

    if (foodImageInput) {
        foodImageInput.addEventListener(
            "change",
            function () {
                const file = this.files[0];

                if (!file) {
                    foodImagePreview.src = "";
                    foodImagePreview.style.display =
                        "none";

                    if (uploadContent) {
                        uploadContent.style.display =
                            "block";
                    }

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

                    foodImagePreview.src = "";
                    foodImagePreview.style.display =
                        "none";

                    if (uploadContent) {
                        uploadContent.style.display =
                            "block";
                    }

                    return;
                }

                const reader =
                    new FileReader();

                reader.onload = function (event) {
                    foodImagePreview.src =
                        event.target.result;

                    foodImagePreview.style.display =
                        "block";

                    if (uploadContent) {
                        uploadContent.style.display =
                            "none";
                    }
                };

                reader.readAsDataURL(file);
            }
        );
    }

    /* =========================
       ADD FOOD
       ORIGINAL WEBSITE
       → EXPRESS API
       → MYSQL
    ========================= */

    foodForm.addEventListener(
        "submit",
        async function (event) {
            event.preventDefault();

            const foodName =
                foodNameInput.value.trim();

            const foodPrice =
                foodPriceInput.value.trim();

            const foodCategory =
                foodCategoryInput.value;

            const description =
                descriptionInput.value.trim();

            const foodImage =
                foodImageInput.files[0];

            let availability =
                "Available";

            if (
                outOfStockRadio &&
                outOfStockRadio.checked
            ) {
                availability =
                    "Out of Stock";
            }

            /* =========================
               VALIDATION
            ========================= */

            if (!foodName) {
                alert(
                    "Please enter food name."
                );

                foodNameInput.focus();
                return;
            }

            if (!foodPrice) {
                alert(
                    "Please enter food price."
                );

                foodPriceInput.focus();
                return;
            }

            if (
                isNaN(foodPrice) ||
                Number(foodPrice) <= 0
            ) {
                alert(
                    "Please enter a valid price greater than 0."
                );

                foodPriceInput.focus();
                return;
            }

            if (!foodCategory) {
                alert(
                    "Please select food category."
                );

                foodCategoryInput.focus();
                return;
            }

            if (!description) {
                alert(
                    "Please enter food description."
                );

                descriptionInput.focus();
                return;
            }

            if (!foodImage) {
                alert(
                    "Please select a food image."
                );

                foodImageInput.focus();
                return;
            }

            /* =========================
               FORM DATA
            ========================= */

            const formData =
                new FormData();

            formData.append(
                "name",
                foodName
            );

            formData.append(
                "price",
                Number(foodPrice)
            );

            formData.append(
                "category",
                foodCategory
            );

            formData.append(
                "description",
                description
            );

            formData.append(
                "availability",
                availability
            );

            formData.append(
                "image",
                foodImage
            );

            /* =========================
               SEND TO BACKEND
            ========================= */

            try {
                const response =
                    await fetch(
                        "http://localhost:3000/api/foods",
                        {
                            method: "POST",
                            body: formData
                        }
                    );

                const data =
                    await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message ||
                            "Failed to add food."
                    );
                }

                console.log(
                    "Food added:",
                    data
                );

                alert(
                    "Food saved successfully!"
                );

                /* =========================
                   RESET FORM
                ========================= */

                foodForm.reset();

                if (foodImagePreview) {
                    foodImagePreview.src = "";
                    foodImagePreview.style.display =
                        "none";
                }

                if (uploadContent) {
                    uploadContent.style.display =
                        "block";
                }
            } catch (error) {
                console.error(
                    "Error adding food:",
                    error
                );

                alert(
                    error.message ||
                        "Unable to save food. Please try again."
                );
            }
        }
    );
});