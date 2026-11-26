/* =================================
   FLAVORHUB LOGIN JAVASCRIPT
================================= */

console.log(
    "FlavorHub Login Javascript Connected Successfully!"
);

const loginForm =
    document.getElementById("loginForm");

const emailInput =
    document.getElementById("email");

const passwordInput =
    document.getElementById("password");

const togglePassword =
    document.getElementById(
        "togglePassword"
    );

const roleOptions =
    document.querySelectorAll(
        ".role-option"
    );

const emailError =
    document.getElementById(
        "emailError"
    );

const passwordError =
    document.getElementById(
        "passwordError"
    );

const roleError =
    document.getElementById(
        "roleError"
    );


// ===============================
// ROLE SELECTION
// ===============================

roleOptions.forEach(
    function (option) {

        option.addEventListener(
            "click",
            function () {

                roleOptions.forEach(
                    function (item) {
                        item.classList.remove(
                            "active"
                        );
                    }
                );

                option.classList.add(
                    "active"
                );
            }
        );
    }
);


// ===============================
// SHOW / HIDE PASSWORD
// ===============================

togglePassword.addEventListener(
    "click",
    function () {

        if (
            passwordInput.type ===
            "password"
        ) {

            passwordInput.type =
                "text";

            togglePassword.innerText =
                "Hide";

        } else {

            passwordInput.type =
                "password";

            togglePassword.innerText =
                "Show";
        }
    }
);


// ===============================
// LOGIN
// ===============================

loginForm.addEventListener(
    "submit",
    async function (event) {

        event.preventDefault();

        // Clear old errors
        emailError.innerText = "";
        passwordError.innerText = "";
        roleError.innerText = "";

        const email =
            emailInput.value.trim();

        const password =
            passwordInput.value.trim();

        const selectedRole =
            document.querySelector(
                'input[name="role"]:checked'
            );

        let isValid = true;


        // ===============================
        // EMAIL VALIDATION
        // ===============================

        if (email === "") {

            emailError.innerText =
                "Email Address is Required";

            isValid = false;

        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                email
            )
        ) {

            emailError.innerText =
                "Please Enter a Valid Email Address";

            isValid = false;
        }


        // ===============================
        // PASSWORD VALIDATION
        // ===============================

        if (password === "") {

            passwordError.innerText =
                "Password is Required";

            isValid = false;

        } else if (
            password.length < 6
        ) {

            passwordError.innerText =
                "Password must contain at least 6 characters";

            isValid = false;
        }


        // ===============================
        // ROLE VALIDATION
        // ===============================

        if (!selectedRole) {

            roleError.innerText =
                "Please Select Login Role";

            isValid = false;
        }


        if (!isValid) {
            return;
        }


        const role =
            selectedRole.value;


        // ===============================
        // SEND LOGIN REQUEST
        // ===============================

        try {

            const response =
                await fetch(
                    "http://localhost:3000/api/auth/login",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            email:
                                email,
                            password:
                                password,
                            role:
                                role
                        })
                    }
                );


            const data =
                await response.json();


            // ===============================
            // LOGIN FAILED
            // ===============================

            if (!response.ok) {

                passwordError.innerText =
                    data.message ||
                    "Invalid email or password.";

                return;
            }


            // ===============================
            // LOGIN SUCCESS
            // ===============================

            localStorage.setItem(
                "userEmail",
                data.email
            );

            localStorage.setItem(
                "userRole",
                data.role
            );


            console.log(
                "Login successful!"
            );

            console.log(
                "Login Email:",
                data.email
            );

            console.log(
                "Login Role:",
                data.role
            );


            // ===============================
            // ROLE BASED REDIRECT
            // ===============================

            if (
                data.role ===
                "customer"
            ) {

                window.location.href =
                    "customer/home.html";

            } else if (
                data.role ===
                "manager"
            ) {

                window.location.href =
                    "manager/dashboard.html";
            }

        } catch (error) {

            console.error(
                "Login Error:",
                error
            );

            roleError.innerText =
                "Unable to connect to the server. Please try again.";
        }
    }
);