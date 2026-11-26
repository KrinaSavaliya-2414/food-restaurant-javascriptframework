const express = require("express");
const cors = require("cors");
const path = require("path");
const multer = require("multer");
const db = require("./db");

const app = express();

const PORT = 3000;

app.use(cors());
app.use(express.json());

// ===============================
// SERVE IMAGES FOLDER
// ===============================

app.use(
    "/Images",
    express.static(
        path.join(__dirname, "../Images")
    )
);

// ===============================
// MULTER IMAGE UPLOAD SETUP
// ===============================

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(
            null,
            path.join(
                __dirname,
                "../Images"
            )
        );
    },

    filename: function (req, file, cb) {
        const extension =
            path.extname(
                file.originalname
            ).toLowerCase();

        const safeName = path
            .basename(
                file.originalname,
                path.extname(
                    file.originalname
                )
            )
            .toLowerCase()
            .replace(
                /[^a-z0-9]+/g,
                "-"
            )
            .replace(
                /^-+|-+$/g,
                ""
            );

        // Keep original filename.
        // No timestamp is added.
        cb(
            null,
            `${safeName}${extension}`
        );
    }
});

const upload = multer({
    storage: storage
});

// ===============================
// ROOT ROUTE
// ===============================

app.get("/", function (req, res) {
    res.send(
        "FlavorHub Backend is running!"
    );
});

// ===============================
// FIXED LOGIN AUTHENTICATION
// ===============================

app.post(
    "/api/auth/login",
    function (req, res) {

        const {
            email,
            password,
            role
        } = req.body;

        const fixedUsers = {
            customer: {
                email: "customer@flavorhub.com",
                password: "customer123"
            },

            manager: {
                email: "manager@flavorhub.com",
                password: "manager123"
            }
        };

        const user =
            fixedUsers[role];

        if (!user) {
            return res
                .status(401)
                .json({
                    message:
                        "Invalid login role."
                });
        }

        if (
            email !== user.email ||
            password !== user.password
        ) {
            return res
                .status(401)
                .json({
                    message:
                        "Invalid email or password."
                });
        }

        res.json({
            message:
                "Login successful!",
            role: role,
            email: email
        });
    }
);

// ===============================
// GET ALL FOODS
// ===============================

app.get(
    "/api/foods",
    function (req, res) {
        const sql =
            "SELECT * FROM foods ORDER BY id ASC";

        db.query(
            sql,
            function (err, results) {
                if (err) {
                    console.log(
                        "Error fetching foods:",
                        err.message
                    );

                    return res
                        .status(500)
                        .json({
                            message:
                                "Failed to fetch foods."
                        });
                }

                res.json(results);
            }
        );
    }
);

// ===============================
// GET FOOD BY ID
// ===============================

app.get(
    "/api/foods/:id",
    function (req, res) {
        const foodId =
            req.params.id;

        const sql =
            "SELECT * FROM foods WHERE id = ?";

        db.query(
            sql,
            [foodId],
            function (err, results) {
                if (err) {
                    console.log(
                        "Error fetching food by ID:",
                        err.message
                    );

                    return res
                        .status(500)
                        .json({
                            message:
                                "Failed to fetch food."
                        });
                }

                if (
                    results.length === 0
                ) {
                    return res
                        .status(404)
                        .json({
                            message:
                                "Food not found."
                        });
                }

                res.json(results[0]);
            }
        );
    }
);

// ===============================
// POST - ADD FOOD
// ===============================

app.post(
    "/api/foods",
    upload.single("image"),
    function (req, res) {
        const {
            name,
            price,
            category,
            description,
            availability
        } = req.body;

        if (
            !name ||
            !price ||
            !category ||
            !description
        ) {
            return res
                .status(400)
                .json({
                    message:
                        "Name, price, category and description are required."
                });
        }

        let imagePath = "";

        if (req.file) {
            imagePath =
                `../Images/${req.file.filename}`;
        }

        const sql = `
            INSERT INTO foods
            (
                name,
                price,
                category,
                description,
                availability,
                image
            )
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        const values = [
            name,
            Number(price),
            category,
            description,
            availability ||
                "Available",
            imagePath
        ];

        db.query(
            sql,
            values,
            function (err, result) {
                if (err) {
                    console.log(
                        "Error adding food:",
                        err.message
                    );

                    return res
                        .status(500)
                        .json({
                            message:
                                "Failed to add food."
                        });
                }

                const newFood = {
                    id:
                        result.insertId,
                    name: name,
                    price:
                        Number(price),
                    category:
                        category,
                    description:
                        description,
                    availability:
                        availability ||
                        "Available",
                    image:
                        imagePath
                };

                res
                    .status(201)
                    .json({
                        message:
                            "Food added successfully!",
                        food:
                            newFood
                    });
            }
        );
    }
);

// ===============================
// PUT - UPDATE FOOD
// ===============================

app.put(
    "/api/foods/:id",
    upload.single("image"),
    function (req, res) {
        const foodId =
            req.params.id;

        const {
            name,
            price,
            category,
            description,
            availability
        } = req.body;

        if (
            !name ||
            !price ||
            !category ||
            !description
        ) {
            return res
                .status(400)
                .json({
                    message:
                        "Name, price, category and description are required."
                });
        }

        let imagePath = null;

        if (req.file) {
            imagePath =
                `../Images/${req.file.filename}`;
        }

        let sql;
        let values;

        if (imagePath) {
            sql = `
                UPDATE foods
                SET
                    name = ?,
                    price = ?,
                    category = ?,
                    description = ?,
                    availability = ?,
                    image = ?
                WHERE id = ?
            `;

            values = [
                name,
                Number(price),
                category,
                description,
                availability ||
                    "Available",
                imagePath,
                foodId
            ];
        } else {
            sql = `
                UPDATE foods
                SET
                    name = ?,
                    price = ?,
                    category = ?,
                    description = ?,
                    availability = ?
                WHERE id = ?
            `;

            values = [
                name,
                Number(price),
                category,
                description,
                availability ||
                    "Available",
                foodId
            ];
        }

        db.query(
            sql,
            values,
            function (err, result) {
                if (err) {
                    console.log(
                        "Error updating food:",
                        err.message
                    );

                    return res
                        .status(500)
                        .json({
                            message:
                                "Failed to update food."
                        });
                }

                if (
                    result.affectedRows === 0
                ) {
                    return res
                        .status(404)
                        .json({
                            message:
                                "Food not found."
                        });
                }

                res.json({
                    message:
                        "Food updated successfully!"
                });
            }
        );
    }
);

// ===============================
// DELETE - DELETE FOOD
// ===============================

app.delete(
    "/api/foods/:id",
    function (req, res) {
        const foodId =
            req.params.id;

        const sql =
            "DELETE FROM foods WHERE id = ?";

        db.query(
            sql,
            [foodId],
            function (err, result) {
                if (err) {
                    console.log(
                        "Error deleting food:",
                        err.message
                    );

                    return res
                        .status(500)
                        .json({
                            message:
                                "Failed to delete food."
                        });
                }

                if (
                    result.affectedRows === 0
                ) {
                    return res
                        .status(404)
                        .json({
                            message:
                                "Food not found."
                        });
                }

                res.json({
                    message:
                        "Food deleted successfully!"
                });
            }
        );
    }
);

// ===============================
// START SERVER
// ===============================

app.listen(
    PORT,
    function () {
        console.log(
            `FlavorHub server running at http://localhost:${PORT}`
        );
    }
);