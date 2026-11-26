/* =================================
   FLAVORHUB BILL JAVASCRIPT
================================= */

console.log(
    "FlavorHub Bill Javascript Connected Successfully!"
);


// =====================================================
// ELEMENTS
// =====================================================

const billItems =
    document.getElementById(
        "billItems"
    );

const subtotalElement =
    document.getElementById(
        "subtotal"
    );

const grandTotalElement =
    document.getElementById(
        "grandTotal"
    );

const orderDateElement =
    document.getElementById(
        "orderDate"
    );

const customerEmailElement =
    document.getElementById(
        "customerEmail"
    );

const placeOrderButton =
    document.getElementById(
        "placeOrderButton"
    );

const downloadPdfButton =
    document.getElementById(
        "downloadPdfButton"
    );

const logoutButton =
    document.getElementById(
        "logoutButton"
    );


// =====================================================
// DATA
// =====================================================

let foods = [];

let quantities = {};


// =====================================================
// LOAD QUANTITIES
// =====================================================

const savedQuantities =
    JSON.parse(
        localStorage.getItem(
            "foodQuantities"
        )
    );

if (
    savedQuantities &&
    typeof savedQuantities === "object"
) {

    quantities =
        savedQuantities;

}


// =====================================================
// ORDER DATE
// =====================================================

function displayOrderDate() {

    if (!orderDateElement) {

        return;

    }


    const now =
        new Date();


    const formattedDate =
        now.toLocaleString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit"
            }
        );


    orderDateElement.textContent =
        formattedDate;

}


// =====================================================
// CUSTOMER EMAIL
// =====================================================

function displayCustomerEmail() {

    if (!customerEmailElement) {

        return;

    }


    const email =
        localStorage.getItem(
            "userEmail"
        );


    if (email) {

        customerEmailElement.textContent =
            email;

    } else {

        customerEmailElement.textContent =
            "Guest Customer";

    }

}


// =====================================================
// LOAD FOOD DATA
// =====================================================

async function loadBill() {

    try {

        const response =
            await fetch(
                "http://localhost:3000/api/foods"
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.message ||
                "Failed to load foods."
            );

        }


        foods =
            Array.isArray(data)
                ? data
                : [];


        displayBill();


    } catch (error) {

        console.error(
            "Error loading bill:",
            error
        );


        billItems.innerHTML = `

            <div style="
                text-align: center;
                padding: 40px 0;
            ">

                <p style="
                    color: rgba(245,239,230,0.65);
                    font-size: 14px;
                    margin: 0;
                ">

                    Unable to load your order.

                </p>

            </div>

        `;

    }

}


// =====================================================
// DISPLAY BILL
// =====================================================

function displayBill() {

    billItems.innerHTML = "";


    let subtotal = 0;

    let selectedCount = 0;


    foods.forEach(
        function (food) {

            const quantity =
                Number(
                    quantities[
                        String(food.id)
                    ] || 0
                );


            if (quantity <= 0) {

                return;

            }


            const price =
                Number(
                    food.price
                );


            const itemTotal =
                price * quantity;


            subtotal +=
                itemTotal;


            selectedCount++;


            // =========================================
            // BILL ITEM
            // =========================================

            const item =
                document.createElement(
                    "div"
                );


            item.style.width =
                "100%";

            item.style.padding =
                "18px 0";

            item.style.borderBottom =
                "1px solid rgba(245,239,230,0.08)";


            item.innerHTML = `

                <div style="
                    display: grid;
                    grid-template-columns: 1fr 90px 120px;
                    gap: 20px;
                    align-items: center;
                ">


                    <!-- FOOD -->

                    <div style="
                        min-width: 0;
                    ">

                        <strong style="
                            display: block;
                            color: #F5EFE6;
                            font-size: 15px;
                            font-weight: 600;
                            margin-bottom: 5px;
                        ">

                            ${food.name}

                        </strong>


                        <span style="
                            color: rgba(245,239,230,0.48);
                            font-size: 12px;
                        ">

                            ₹${price.toFixed(2)} each

                        </span>

                    </div>


                    <!-- QUANTITY -->

                    <div style="
                        text-align: center;
                    ">

                        <span style="
                            display: inline-flex;
                            align-items: center;
                            justify-content: center;
                            min-width: 38px;
                            height: 30px;
                            padding: 0 10px;
                            background: #222222;
                            border: 1px solid rgba(245,239,230,0.12);
                            border-radius: 8px;
                            color: #F5EFE6;
                            font-size: 13px;
                            font-weight: 600;
                        ">

                            ${quantity}

                        </span>

                    </div>


                    <!-- TOTAL -->

                    <div style="
                        text-align: right;
                    ">

                        <strong style="
                            color: #FF6B35;
                            font-size: 15px;
                            font-weight: 600;
                        ">

                            ₹${itemTotal.toFixed(2)}

                        </strong>

                    </div>

                </div>

            `;


            billItems.appendChild(
                item
            );

        }
    );


    // =================================================
    // NO ITEMS
    // =================================================

    if (selectedCount === 0) {

        billItems.innerHTML = `

            <div style="
                width: 100%;
                text-align: center;
                padding: 45px 0;
            ">

                <div style="
                    width: 55px;
                    height: 55px;
                    margin: 0 auto 15px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    border-radius: 50%;
                    background: #222222;
                    color: #FF6B35;
                    font-size: 22px;
                ">

                    🛒

                </div>


                <p style="
                    color: rgba(245,239,230,0.65);
                    font-size: 14px;
                    margin: 0 0 16px;
                ">

                    No food selected.

                </p>


                <button
                    type="button"
                    onclick="window.location.href='foods.html'"
                    style="
                        background: #FF6B35;
                        color: #111111;
                        border: none;
                        border-radius: 9px;
                        padding: 9px 18px;
                        font-family: inherit;
                        font-size: 13px;
                        font-weight: 600;
                        cursor: pointer;
                    ">

                    Browse Menu

                </button>

            </div>

        `;

    }


    // =================================================
    // TOTALS
    // =================================================

    subtotalElement.textContent =
        "₹" +
        subtotal.toFixed(2);


    grandTotalElement.textContent =
        "₹" +
        subtotal.toFixed(2);

}


// =====================================================
// GET SELECTED FOODS
// =====================================================

function getSelectedFoods() {

    const selectedFoods = [];


    foods.forEach(
        function (food) {

            const quantity =
                Number(
                    quantities[
                        String(food.id)
                    ] || 0
                );


            if (quantity <= 0) {

                return;

            }


            const price =
                Number(
                    food.price
                );


            const total =
                price * quantity;


            selectedFoods.push({

                name:
                    food.name,

                price:
                    price,

                quantity:
                    quantity,

                total:
                    total

            });

        }
    );


    return selectedFoods;

}


// =====================================================
// DOWNLOAD PREMIUM PDF BILL
// =====================================================

if (downloadPdfButton) {

    downloadPdfButton.addEventListener(
        "click",
        function () {

            const selectedFoods =
                getSelectedFoods();


            // =========================================
            // NO FOOD SELECTED
            // =========================================

            if (
                selectedFoods.length === 0
            ) {

                alert(
                    "Please select at least one food."
                );

                return;

            }


            // =========================================
            // CHECK JSPDF
            // =========================================

            if (
                typeof window.jspdf ===
                "undefined"
            ) {

                alert(
                    "PDF library could not be loaded."
                );

                return;

            }


            // =========================================
            // CREATE PDF
            // =========================================

            const {
                jsPDF
            } = window.jspdf;


            const pdf =
                new jsPDF(
                    {
                        orientation: "portrait",
                        unit: "mm",
                        format: "a4"
                    }
                );


            // =========================================
            // PDF COLORS
            // =========================================

            const dark =
                [17, 17, 17];

            const darkCard =
                [31, 31, 31];

            const orange =
                [255, 107, 53];

            const cream =
                [245, 239, 230];

            const muted =
                [165, 160, 154];


            // =========================================
            // PAGE BACKGROUND
            // =========================================

            pdf.setFillColor(
                dark[0],
                dark[1],
                dark[2]
            );

            pdf.rect(
                0,
                0,
                210,
                297,
                "F"
            );


            // =========================================
            // TOP BRAND HEADER
            // =========================================

            pdf.setFillColor(
                27,
                27,
                27
            );

            pdf.rect(
                0,
                0,
                210,
                48,
                "F"
            );


            // Orange accent line

            pdf.setFillColor(
                orange[0],
                orange[1],
                orange[2]
            );

            pdf.rect(
                0,
                0,
                210,
                3,
                "F"
            );


            // =========================================
            // BRAND
            // =========================================

            pdf.setTextColor(
                orange[0],
                orange[1],
                orange[2]
            );

            pdf.setFont(
                "helvetica",
                "bold"
            );

            pdf.setFontSize(
                24
            );

            pdf.text(
                "FLAVORHUB",
                18,
                23
            );


            pdf.setTextColor(
                cream[0],
                cream[1],
                cream[2]
            );

            pdf.setFontSize(
                9
            );

            pdf.setFont(
                "helvetica",
                "normal"
            );

            pdf.text(
                "FRESH TASTE. PREMIUM EXPERIENCE.",
                18,
                31
            );


            // =========================================
            // RECEIPT LABEL
            // =========================================

            pdf.setFont(
                "helvetica",
                "bold"
            );

            pdf.setFontSize(
                11
            );

            pdf.text(
                "ORDER RECEIPT",
                192,
                23,
                {
                    align: "right"
                }
            );


            pdf.setFont(
                "helvetica",
                "normal"
            );

            pdf.setFontSize(
                8
            );

            pdf.setTextColor(
                muted[0],
                muted[1],
                muted[2]
            );

            pdf.text(
                "FLAVORHUB CUSTOMER ORDER",
                192,
                31,
                {
                    align: "right"
                }
            );


            // =========================================
            // ORDER INFORMATION
            // =========================================

            const now =
                new Date();


            const orderDate =
                now.toLocaleString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );


            const orderTime =
                now.toLocaleTimeString(
                    "en-IN",
                    {
                        hour: "2-digit",
                        minute: "2-digit"
                    }
                );


            const customerEmail =
                localStorage.getItem(
                    "userEmail"
                ) ||
                "Guest Customer";


            const orderNumber =
                "FH-" +
                Date.now()
                    .toString()
                    .slice(-8);


            // =========================================
            // INFO CARD
            // =========================================

            pdf.setFillColor(
                darkCard[0],
                darkCard[1],
                darkCard[2]
            );

            pdf.roundedRect(
                15,
                58,
                180,
                31,
                4,
                4,
                "F"
            );


            pdf.setFontSize(
                7
            );

            pdf.setFont(
                "helvetica",
                "normal"
            );

            pdf.setTextColor(
                muted[0],
                muted[1],
                muted[2]
            );


            pdf.text(
                "ORDER NUMBER",
                22,
                68
            );

            pdf.text(
                "DATE",
                82,
                68
            );

            pdf.text(
                "TIME",
                125,
                68
            );

            pdf.text(
                "CUSTOMER",
                158,
                68
            );


            pdf.setFont(
                "helvetica",
                "bold"
            );

            pdf.setFontSize(
                8
            );

            pdf.setTextColor(
                cream[0],
                cream[1],
                cream[2]
            );


            pdf.text(
                orderNumber,
                22,
                77
            );

            pdf.text(
                orderDate,
                82,
                77
            );

            pdf.text(
                orderTime,
                125,
                77
            );


            let shortEmail =
                customerEmail;


            if (
                shortEmail.length > 18
            ) {

                shortEmail =
                    shortEmail.substring(
                        0,
                        16
                    ) +
                    "...";

            }


            pdf.text(
                shortEmail,
                158,
                77
            );


            // =========================================
            // ITEMS HEADING
            // =========================================

            pdf.setTextColor(
                cream[0],
                cream[1],
                cream[2]
            );

            pdf.setFont(
                "helvetica",
                "bold"
            );

            pdf.setFontSize(
                13
            );

            pdf.text(
                "Order Summary",
                18,
                106
            );


            // =========================================
            // TABLE HEADER
            // =========================================

            pdf.setFillColor(
                orange[0],
                orange[1],
                orange[2]
            );

            pdf.roundedRect(
                15,
                113,
                180,
                12,
                2,
                2,
                "F"
            );


            pdf.setTextColor(
                dark[0],
                dark[1],
                dark[2]
            );

            pdf.setFont(
                "helvetica",
                "bold"
            );

            pdf.setFontSize(
                8
            );


            pdf.text(
                "ITEM",
                21,
                121
            );

            pdf.text(
                "PRICE",
                115,
                121
            );

            pdf.text(
                "QTY",
                145,
                121
            );

            pdf.text(
                "TOTAL",
                168,
                121
            );


            // =========================================
            // ITEMS
            // =========================================

            let y =
                136;


            let subtotal =
                0;


            selectedFoods.forEach(
                function (item, index) {

                    subtotal +=
                        item.total;


                    // Page protection

                    if (
                        y > 245
                    ) {

                        pdf.addPage();


                        pdf.setFillColor(
                            dark[0],
                            dark[1],
                            dark[2]
                        );

                        pdf.rect(
                            0,
                            0,
                            210,
                            297,
                            "F"
                        );


                        y =
                            25;

                    }


                    // Alternate subtle row

                    if (
                        index % 2 === 0
                    ) {

                        pdf.setFillColor(
                            25,
                            25,
                            25
                        );

                        pdf.roundedRect(
                            15,
                            y - 7,
                            180,
                            14,
                            2,
                            2,
                            "F"
                        );

                    }


                    pdf.setTextColor(
                        cream[0],
                        cream[1],
                        cream[2]
                    );

                    pdf.setFont(
                        "helvetica",
                        "bold"
                    );

                    pdf.setFontSize(
                        8
                    );


                    let itemName =
                        item.name;


                    if (
                        itemName.length > 38
                    ) {

                        itemName =
                            itemName.substring(
                                0,
                                35
                            ) +
                            "...";

                    }


                    pdf.text(
                        itemName,
                        21,
                        y
                    );


                    pdf.setFont(
                        "helvetica",
                        "normal"
                    );


                    pdf.setTextColor(
                        muted[0],
                        muted[1],
                        muted[2]
                    );


                    pdf.text(
                        "Rs. " +
                        item.price.toFixed(2),
                        115,
                        y
                    );


                    pdf.text(
                        String(
                            item.quantity
                        ),
                        148,
                        y
                    );


                    pdf.setTextColor(
                        orange[0],
                        orange[1],
                        orange[2]
                    );

                    pdf.setFont(
                        "helvetica",
                        "bold"
                    );


                    pdf.text(
                        "Rs. " +
                        item.total.toFixed(2),
                        168,
                        y
                    );


                    y +=
                        15;

                }
            );


            // =========================================
            // TOTAL SECTION
            // =========================================

            y +=
                5;


            pdf.setDrawColor(
                70,
                70,
                70
            );

            pdf.line(
                15,
                y,
                195,
                y
            );


            y +=
                13;


            // Subtotal

            pdf.setTextColor(
                muted[0],
                muted[1],
                muted[2]
            );

            pdf.setFont(
                "helvetica",
                "normal"
            );

            pdf.setFontSize(
                9
            );


            pdf.text(
                "Subtotal",
                125,
                y
            );


            pdf.setTextColor(
                cream[0],
                cream[1],
                cream[2]
            );

            pdf.text(
                "Rs. " +
                subtotal.toFixed(2),
                190,
                y,
                {
                    align: "right"
                }
            );


            y +=
                12;


            // Grand total card

            pdf.setFillColor(
                35,
                35,
                35
            );

            pdf.roundedRect(
                15,
                y - 7,
                180,
                24,
                4,
                4,
                "F"
            );


            pdf.setTextColor(
                cream[0],
                cream[1],
                cream[2]
            );

            pdf.setFont(
                "helvetica",
                "bold"
            );

            pdf.setFontSize(
                11
            );

            pdf.text(
                "GRAND TOTAL",
                23,
                y + 7
            );


            pdf.setTextColor(
                orange[0],
                orange[1],
                orange[2]
            );

            pdf.setFontSize(
                15
            );

            pdf.text(
                "Rs. " +
                subtotal.toFixed(2),
                188,
                y + 7,
                {
                    align: "right"
                }
            );


            // =========================================
            // THANK YOU SECTION
            // =========================================

            const footerY =
                270;


            pdf.setDrawColor(
                55,
                55,
                55
            );

            pdf.line(
                15,
                footerY - 7,
                195,
                footerY - 7
            );


            pdf.setTextColor(
                orange[0],
                orange[1],
                orange[2]
            );

            pdf.setFont(
                "helvetica",
                "bold"
            );

            pdf.setFontSize(
                10
            );

            pdf.text(
                "Thank you for choosing FlavorHub!",
                105,
                footerY,
                {
                    align: "center"
                }
            );


            pdf.setTextColor(
                muted[0],
                muted[1],
                muted[2]
            );

            pdf.setFont(
                "helvetica",
                "normal"
            );

            pdf.setFontSize(
                8
            );

            pdf.text(
                "Fresh Taste. Premium Experience.",
                105,
                footerY + 7,
                {
                    align: "center"
                }
            );


            // =========================================
            // SAVE PDF
            // =========================================

            pdf.save(
                "FlavorHub-Bill.pdf"
            );


            alert(
                "Premium PDF bill downloaded successfully!"
            );

        }
    );

}


// =====================================================
// PLACE ORDER
// =====================================================

if (placeOrderButton) {

    placeOrderButton.addEventListener(
        "click",
        function () {

            let hasItems =
                false;


            Object.keys(
                quantities
            ).forEach(
                function (id) {

                    if (
                        Number(
                            quantities[id]
                        ) > 0
                    ) {

                        hasItems =
                            true;

                    }

                }
            );


            if (!hasItems) {

                alert(
                    "Please select at least one food."
                );

                return;

            }


            alert(
                "Order placed successfully!"
            );


            localStorage.removeItem(
                "foodQuantities"
            );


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
                "selectedCategory"
            );

            localStorage.removeItem(
                "selectedFoodId"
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

displayOrderDate();

displayCustomerEmail();

loadBill();