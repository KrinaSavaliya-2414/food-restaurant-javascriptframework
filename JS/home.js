/* =================================
   FLAVORHUB CUSTOMER JAVASCRIPT
================================= */

console.log("FlavorHub Customer Javascript Connected Successfully!");


// =================================
// LOGOUT
// =================================

const logoutButton =
    document.getElementById("logoutButton");


logoutButton.addEventListener("click", function () {

    localStorage.removeItem("userEmail");

    localStorage.removeItem("userRole");

    window.location.href = "../login.html";

});