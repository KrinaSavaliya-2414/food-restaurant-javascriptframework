import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function FoodList() {
    const navigate = useNavigate();

    const categories = [
        "All",
        "Indian",
        "Chinese",
        "Italian",
        "Fast Food",
        "Beverage",
        "Desserts"
    ];

    const [foods, setFoods] = useState([]);
    const [selectedCategory, setSelectedCategory] =
        useState("All");
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deletingId, setDeletingId] = useState(null);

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

    const fetchFoods = () => {
        setLoading(true);
        setError("");

        fetch("http://localhost:3000/api/foods")
            .then((response) => {
                if (!response.ok) {
                    throw new Error(
                        "Failed to fetch foods."
                    );
                }

                return response.json();
            })
            .then((data) => {
                setFoods(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setError(
                    "Unable to load foods."
                );
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchFoods();
    }, []);

    const handleDelete = async (
        foodId,
        foodName
    ) => {
        const confirmDelete =
            window.confirm(
                `Are you sure you want to delete "${foodName}"?`
            );

        if (!confirmDelete) {
            return;
        }

        try {
            setDeletingId(foodId);

            const response = await fetch(
                `http://localhost:3000/api/foods/${foodId}`,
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

            alert(
                "Food deleted successfully!"
            );

            setFoods((currentFoods) =>
                currentFoods.filter(
                    (food) =>
                        food.id !== foodId
                )
            );
        } catch (error) {
            console.error(
                "Error deleting food:",
                error
            );

            alert(
                error.message ||
                    "Unable to delete food."
            );
        } finally {
            setDeletingId(null);
        }
    };

    const filteredFoods = foods.filter(
        (food) => {
            const matchesCategory =
                selectedCategory === "All" ||
                food.category ===
                    selectedCategory;

            const matchesSearch = food.name
                .toLowerCase()
                .includes(
                    searchText.toLowerCase()
                );

            return (
                matchesCategory &&
                matchesSearch
            );
        }
    );

    return (
        <div>
            <section className="menu-header">
                <p>FLAVORHUB MENU</p>
                <h1>Explore Foods</h1>
            </section>

            <section className="food-menu">
                <div
                    className="search-section"
                    style={{
                        marginBottom: "20px"
                    }}
                >
                    <input
                        type="text"
                        id="searchInput"
                        placeholder="Search food..."
                        value={searchText}
                        onChange={(e) =>
                            setSearchText(
                                e.target.value
                            )
                        }
                    />
                </div>

                <div
                    className="category-filters"
                    style={{
                        width: "100%",
                        display: "flex",
                        justifyContent:
                            "center",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: "10px",
                        marginBottom: "25px"
                    }}
                >
                    {categories.map(
                        (category) => (
                            <button
                                key={category}
                                type="button"
                                className={`filter-button ${
                                    selectedCategory ===
                                    category
                                        ? "active"
                                        : ""
                                }`}
                                onClick={() =>
                                    setSelectedCategory(
                                        category
                                    )
                                }
                            >
                                {category}
                            </button>
                        )
                    )}
                </div>

                {loading && (
                    <div
                        style={{
                            textAlign:
                                "center",
                            padding: "40px"
                        }}
                    >
                        Loading foods...
                    </div>
                )}

                {!loading && error && (
                    <div
                        style={{
                            textAlign:
                                "center",
                            padding: "40px"
                        }}
                    >
                        {error}
                    </div>
                )}

                {!loading &&
                    !error &&
                    filteredFoods.length >
                        0 && (
                        <div
                            id="foodGrid"
                            className="food-grid"
                        >
                            {filteredFoods.map(
                                (food) => (
                                    <div
                                        className="food-card"
                                        key={food.id}
                                    >
                                        <div
                                            className="food-image"
                                            style={{
                                                width:
                                                    "160px",
                                                height:
                                                    "160px",
                                                margin:
                                                    "0 auto",
                                                overflow:
                                                    "hidden",
                                                borderRadius:
                                                    "15px"
                                            }}
                                        >
                                            {food.image ? (
                                                <img
                                                    src={getImageUrl(
                                                        food.image
                                                    )}
                                                    alt={
                                                        food.name
                                                    }
                                                    style={{
                                                        width:
                                                            "100%",
                                                        height:
                                                            "100%",
                                                        objectFit:
                                                            "cover",
                                                        display:
                                                            "block"
                                                    }}
                                                    onError={(
                                                        e
                                                    ) => {
                                                        e.currentTarget.style.display =
                                                            "none";
                                                    }}
                                                />
                                            ) : (
                                                <div
                                                    className="food-image-placeholder"
                                                    style={{
                                                        width:
                                                            "100%",
                                                        height:
                                                            "100%",
                                                        display:
                                                            "flex",
                                                        alignItems:
                                                            "center",
                                                        justifyContent:
                                                            "center"
                                                    }}
                                                >
                                                    🍽️
                                                </div>
                                            )}
                                        </div>

                                        <div className="food-info">
                                            <div className="food-top">
                                                <h3>
                                                    {
                                                        food.name
                                                    }
                                                </h3>

                                                <span className="food-category">
                                                    {
                                                        food.category
                                                    }
                                                </span>
                                            </div>

                                            <p>
                                                {
                                                    food.description
                                                }
                                            </p>

                                            <div
                                                className="food-bottom"
                                                style={{
                                                    display:
                                                        "flex",
                                                    alignItems:
                                                        "center",
                                                    justifyContent:
                                                        "center",
                                                    gap: "15px",
                                                    width:
                                                        "100%",
                                                    flexWrap:
                                                        "wrap"
                                                }}
                                            >
                                                <span className="food-price">
                                                    ₹
                                                    {
                                                        food.price
                                                    }
                                                </span>

                                                <button
                                                    className="details-button"
                                                    type="button"
                                                    onClick={() =>
                                                        navigate(
                                                            `/food-details?id=${food.id}`
                                                        )
                                                    }
                                                >
                                                    View Details
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleDelete(
                                                            food.id,
                                                            food.name
                                                        )
                                                    }
                                                    disabled={
                                                        deletingId ===
                                                        food.id
                                                    }
                                                    style={{
                                                        padding:
                                                            "8px 14px",
                                                        border:
                                                            "none",
                                                        borderRadius:
                                                            "8px",
                                                        cursor:
                                                            deletingId ===
                                                            food.id
                                                                ? "not-allowed"
                                                                : "pointer",
                                                        opacity:
                                                            deletingId ===
                                                            food.id
                                                                ? 0.6
                                                                : 1
                                                    }}
                                                >
                                                    {deletingId ===
                                                    food.id
                                                        ? "Deleting..."
                                                        : "Delete"}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )
                            )}
                        </div>
                    )}

                {!loading &&
                    !error &&
                    filteredFoods.length ===
                        0 && (
                        <div id="noResults">
                            No foods found.
                        </div>
                    )}
            </section>
        </div>
    );
}

export default FoodList;