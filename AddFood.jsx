import { useState } from "react";

function AddFood() {
    const categories = [
        "Indian",
        "Chinese",
        "Italian",
        "Fast Food",
        "Beverage",
        "Desserts"
    ];

    const [foodName, setFoodName] = useState("");
    const [foodPrice, setFoodPrice] = useState("");
    const [foodCategory, setFoodCategory] = useState("");
    const [description, setDescription] = useState("");
    const [availability, setAvailability] =
        useState("Available");

    const [foodImage, setFoodImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");

    const handleImageChange = (event) => {
        const file = event.target.files[0];

        if (!file) {
            setFoodImage(null);
            setImagePreview("");
            return;
        }

        setFoodImage(file);

        const reader = new FileReader();

        reader.onload = (e) => {
            setImagePreview(e.target.result);
        };

        reader.readAsDataURL(file);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (
            !foodName.trim() ||
            !foodPrice ||
            !foodCategory ||
            !description.trim()
        ) {
            alert("Please fill all required fields.");
            return;
        }

        if (Number(foodPrice) <= 0) {
            alert("Price must be greater than 0.");
            return;
        }

        try {
            const formData = new FormData();

            formData.append("name", foodName);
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

            if (foodImage) {
                formData.append(
                    "image",
                    foodImage
                );
            }

            const response = await fetch(
                "http://localhost:3000/api/foods",
                {
                    method: "POST",
                    body: formData
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                        "Failed to add food."
                );
            }

            alert("Food added successfully!");

            setFoodName("");
            setFoodPrice("");
            setFoodCategory("");
            setDescription("");
            setAvailability("Available");
            setFoodImage(null);
            setImagePreview("");

            const imageInput =
                document.getElementById(
                    "foodImage"
                );

            if (imageInput) {
                imageInput.value = "";
            }
        } catch (error) {
            console.error(
                "Error adding food:",
                error
            );

            alert(
                error.message ||
                    "Unable to add food. Please try again."
            );
        }
    };

    return (
        <div>
            <section
                className="menu-header"
                style={{
                    textAlign: "center",
                    marginBottom: "25px"
                }}
            >
                <p>FLAVORHUB MANAGEMENT</p>

                <h1>Add Food</h1>
            </section>

            <section
                className="food-menu"
                style={{
                    display: "flex",
                    justifyContent: "center",
                    paddingBottom: "40px"
                }}
            >
                <div
                    className="food-card"
                    style={{
                        width: "100%",
                        maxWidth: "850px",
                        padding: "30px"
                    }}
                >
                    <form onSubmit={handleSubmit}>

                        {/* FOOD NAME */}

                        <div
                            style={{
                                marginBottom: "20px"
                            }}
                        >
                            <label
                                htmlFor="foodName"
                                style={{
                                    display: "block",
                                    marginBottom: "8px"
                                }}
                            >
                                Food Name
                            </label>

                            <input
                                type="text"
                                id="foodName"
                                className="form-control"
                                placeholder="Enter food name"
                                value={foodName}
                                onChange={(e) =>
                                    setFoodName(
                                        e.target.value
                                    )
                                }
                            />
                        </div>

                        {/* PRICE + CATEGORY */}

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "1fr 1fr",
                                gap: "20px",
                                marginBottom: "20px"
                            }}
                        >
                            <div>
                                <label
                                    htmlFor="foodPrice"
                                    style={{
                                        display: "block",
                                        marginBottom: "8px"
                                    }}
                                >
                                    Price
                                </label>

                                <input
                                    type="number"
                                    id="foodPrice"
                                    className="form-control"
                                    placeholder="Enter price"
                                    min="1"
                                    value={foodPrice}
                                    onChange={(e) =>
                                        setFoodPrice(
                                            e.target.value
                                        )
                                    }
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="foodCategory"
                                    style={{
                                        display: "block",
                                        marginBottom: "8px"
                                    }}
                                >
                                    Category
                                </label>

                                <select
                                    id="foodCategory"
                                    className="form-control"
                                    value={
                                        foodCategory
                                    }
                                    onChange={(e) =>
                                        setFoodCategory(
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="">
                                        Select Category
                                    </option>

                                    {categories.map(
                                        (category) => (
                                            <option
                                                key={
                                                    category
                                                }
                                                value={
                                                    category
                                                }
                                            >
                                                {category}
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>
                        </div>

                        {/* DESCRIPTION */}

                        <div
                            style={{
                                marginBottom: "20px"
                            }}
                        >
                            <label
                                htmlFor="description"
                                style={{
                                    display: "block",
                                    marginBottom: "8px"
                                }}
                            >
                                Description
                            </label>

                            <textarea
                                id="description"
                                className="form-control"
                                rows="4"
                                placeholder="Enter food description"
                                value={description}
                                onChange={(e) =>
                                    setDescription(
                                        e.target.value
                                    )
                                }
                            ></textarea>
                        </div>

                        {/* AVAILABILITY */}

                        <div
                            style={{
                                marginBottom: "20px"
                            }}
                        >
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "10px"
                                }}
                            >
                                Availability
                            </label>

                            <div
                                style={{
                                    display: "flex",
                                    justifyContent:
                                        "center",
                                    gap: "30px"
                                }}
                            >
                                <label>
                                    <input
                                        type="radio"
                                        name="availability"
                                        value="Available"
                                        checked={
                                            availability ===
                                            "Available"
                                        }
                                        onChange={(e) =>
                                            setAvailability(
                                                e.target.value
                                            )
                                        }
                                    />{" "}
                                    Available
                                </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="availability"
                                        value="Out of Stock"
                                        checked={
                                            availability ===
                                            "Out of Stock"
                                        }
                                        onChange={(e) =>
                                            setAvailability(
                                                e.target.value
                                            )
                                        }
                                    />{" "}
                                    Out of Stock
                                </label>
                            </div>
                        </div>

                        {/* IMAGE */}

                        <div
                            style={{
                                marginBottom: "25px"
                            }}
                        >
                            <label
                                htmlFor="foodImage"
                                style={{
                                    display: "block",
                                    marginBottom: "8px"
                                }}
                            >
                                Food Image
                            </label>

                            <input
                                type="file"
                                id="foodImage"
                                className="form-control"
                                accept="image/*"
                                onChange={
                                    handleImageChange
                                }
                            />

                            {imagePreview && (
                                <div
                                    style={{
                                        marginTop: "20px",
                                        textAlign: "center"
                                    }}
                                >
                                    <img
                                        src={imagePreview}
                                        alt="Food Preview"
                                        style={{
                                            width: "180px",
                                            height: "140px",
                                            objectFit:
                                                "cover",
                                            borderRadius:
                                                "15px"
                                        }}
                                    />
                                </div>
                            )}
                        </div>

                        {/* SAVE BUTTON */}

                        <div
                            style={{
                                display: "flex",
                                justifyContent:
                                    "center",
                                marginTop: "10px"
                            }}
                        >
                            <button
                                type="submit"
                                className="details-button"
                                style={{
                                    minWidth: "180px"
                                }}
                            >
                                Save Food
                            </button>
                        </div>
                    </form>
                </div>
            </section>
        </div>
    );
}

export default AddFood;