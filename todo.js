let user = localStorage.getItem("loggedInUser");

let logout = document.getElementById("logout");

logout.onclick = function () {

    localStorage.removeItem("loggedInUser");

    alert("Logged Out Successfully!");

    window.location.href = "form.html";
};