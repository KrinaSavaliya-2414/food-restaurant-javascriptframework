import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

function EditFood() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const foodId = searchParams.get("id");

    const [foodName, setFoodName] = useState("");
    const [foodPrice, setFoodPrice] = useState("");
    const [foodCategory, setFoodCategory] = useState("");
    const [description, setDescription] = useState("");
    const [availability, setAvailability] =
        useState("Available");

    const [foodImage, setFoodImage] = useState(null);
    const [imagePreview, setImagePreview] = useState("");
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const getImageUrl = (image) => {
        if (!image) {
            return "";
        }

        if (image.startsWith("data:image")) {
            return image;
        }

        if (image.startsWith("../Images/")) {
            const fileName = image.replace(
                "../Images/",
                ""
            );

            return `http://localhost:3000/Images/${fileName}`;
        }

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        return image;
    };

    useEffect(() => {
        if (!foodId) {
            setError("Food ID is missing.");
            setLoading(false);
            return;
        }

        fetch(
            `http://localhost:3000/api/foods/${foodId}`
        )
            .then((response) => {
                if (!response.ok) {
                    throw new Error(
                        "Food not found."
                    );
                }

                return response.json();
            })
            .then((data) => {
                setFoodName(data.name || "");
                setFoodPrice(data.price || "");
                setFoodCategory(
                    data.category || ""
                );
                setDescription(
                    data.description || ""
                );
                setAvailability(
                    data.availability ||
                        "Available"
                );

                if (data.image) {
                    setImagePreview(
                        getImageUrl(data.image)
                    );
                }

                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError(
                    err.message ||
                        "Unable to load food."
                );
                setLoading(false);
            });
    }, [foodId]);

    const handleImageChange = (event) => {
        const file = event.target.files[0];

        if (!file) {
            return;
        }

        setFoodImage(file);

        const previewUrl =
            URL.createObjectURL(file);

        setImagePreview(previewUrl);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (
            !foodName.trim() ||
            !foodPrice ||
            !foodCategory ||
            !description.trim()
        ) {
            alert(
                "Please fill all required fields."
            );
            return;
        }

        if (Number(foodPrice) <= 0) {
            alert(
                "Price must be greater than 0."
            );
            return;
        }

        try {
            setSaving(true);

            const formData = new FormData();

            formData.append(
                "name",
                foodName.trim()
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
                description.trim()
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
                `http://localhost:3000/api/foods/${foodId}`,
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

            alert(
                "Food updated successfully!"
            );

            navigate("/");
        } catch (error) {
            console.error(
                "Error updating food:",
                error
            );

            alert(
                error.message ||
                    "Unable to update food."
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div
                style={{
                    textAlign: "center",
                    padding: "50px"
                }}
            >
                Loading food...
            </div>
        );
    }

    if (error) {
        return (
            <div
                style={{
                    textAlign: "center",
                    padding: "50px"
                }}
            >
                {error}
            </div>
        );
    }

    return (
        <div
            style={{
                maxWidth: "700px",
                margin: "40px auto",
                padding: "20px"
            }}
        >
            <h1>Edit Food</h1>

            <form onSubmit={handleSubmit}>
                <div>
                    <label>Food Name</label>

                    <input
                        type="text"
                        value={foodName}
                        onChange={(e) =>
                            setFoodName(
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div>
                    <label>Price</label>

                    <input
                        type="number"
                        value={foodPrice}
                        onChange={(e) =>
                            setFoodPrice(
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div>
                    <label>Category</label>

                    <select
                        value={foodCategory}
                        onChange={(e) =>
                            setFoodCategory(
                                e.target.value
                            )
                        }
                    >
                        <option value="">
                            Select Category
                        </option>

                        <option value="Indian">
                            Indian
                        </option>

                        <option value="Chinese">
                            Chinese
                        </option>

                        <option value="Italian">
                            Italian
                        </option>

                        <option value="Fast Food">
                            Fast Food
                        </option>

                        <option value="Beverage">
                            Beverage
                        </option>

                        <option value="Desserts">
                            Desserts
                        </option>
                    </select>
                </div>

                <br />

                <div>
                    <label>Description</label>

                    <textarea
                        value={description}
                        onChange={(e) =>
                            setDescription(
                                e.target.value
                            )
                        }
                    />
                </div>

                <br />

                <div>
                    <label>
                        Availability
                    </label>

                    <div>
                        <label>
                            <input
                                type="radio"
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
                            />
                            Available
                        </label>

                        <label
                            style={{
                                marginLeft: "20px"
                            }}
                        >
                            <input
                                type="radio"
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
                            />
                            Out of Stock
                        </label>
                    </div>
                </div>

                <br />

                <div>
                    <label>
                        Food Image
                    </label>

                    <input
                        type="file"
                        accept="image/*"
                        onChange={
                            handleImageChange
                        }
                    />
                </div>

                {imagePreview && (
                    <div
                        style={{
                            marginTop: "20px"
                        }}
                    >
                        <p>
                            Current / New Image
                        </p>

                        <img
                            src={imagePreview}
                            alt={foodName}
                            style={{
                                width: "180px",
                                height: "180px",
                                objectFit: "cover",
                                borderRadius:
                                    "15px"
                            }}
                        />
                    </div>
                )}

                <br />

                <button
                    type="submit"
                    disabled={saving}
                >
                    {saving
                        ? "Updating..."
                        : "Update Food"}
                </button>
            </form>
        </div>
    );
}

export default EditFood;