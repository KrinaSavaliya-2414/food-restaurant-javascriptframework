import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

function FoodDetails() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const foodId = searchParams.get("id");

    const [food, setFood] = useState(null);
    const [loading, setLoading] = useState(true);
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
                setFood(data);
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

    if (loading) {
        return (
            <div
                style={{
                    textAlign: "center",
                    padding: "50px"
                }}
            >
                Loading food details...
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
                <p>{error}</p>

                <button
                    type="button"
                    onClick={() => navigate("/")}
                >
                    Back to Foods
                </button>
            </div>
        );
    }

    return (
        <div
            style={{
                maxWidth: "900px",
                margin: "40px auto",
                padding: "20px"
            }}
        >
            <button
                type="button"
                onClick={() => navigate("/")}
                style={{
                    marginBottom: "25px"
                }}
            >
                ← Back to Foods
            </button>

            <div
                style={{
                    display: "flex",
                    gap: "40px",
                    alignItems: "center",
                    flexWrap: "wrap"
                }}
            >
                <div>
                    {food.image ? (
                        <img
                            src={getImageUrl(
                                food.image
                            )}
                            alt={food.name}
                            style={{
                                width: "320px",
                                height: "320px",
                                objectFit: "cover",
                                borderRadius:
                                    "20px"
                            }}
                        />
                    ) : (
                        <div
                            style={{
                                width: "320px",
                                height: "320px",
                                display: "flex",
                                alignItems:
                                    "center",
                                justifyContent:
                                    "center",
                                fontSize: "60px"
                            }}
                        >
                            🍽️
                        </div>
                    )}
                </div>

                <div
                    style={{
                        flex: "1",
                        minWidth: "280px"
                    }}
                >
                    <span>
                        {food.category}
                    </span>

                    <h1>{food.name}</h1>

                    <h2>
                        ₹{food.price}
                    </h2>

                    <p>
                        {food.description}
                    </p>

                    <p>
                        <strong>
                            Availability:
                        </strong>{" "}
                        {food.availability}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default FoodDetails;