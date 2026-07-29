let modeBtn = document.getElementById("modeBtn");

modeBtn.onclick = function () {
    document.body.classList.toggle("dark-mode");
};

let contactBtn = document.getElementById("contactBtn");
let overlay = document.getElementById("overlay");
let closeBtn = document.getElementById("closeBtn");

contactBtn.onclick = function () {
    overlay.style.display = "flex";
};

closeBtn.onclick = function () {
    overlay.style.display = "none";
};

let registerBtn = document.getElementById("registerBtn");

registerBtn.onclick = function () {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let terms = document.getElementById("terms").checked;


    if(name===""){
        document.getElementById("nameError").style.display = "block";
        document.getElementById("name").style.border = "1px solid red";
    } else {
        document.getElementById("nameError").style.display = "none";
        document.getElementById("name").style.border = "1px solid #D0D5DD";
    }

    if (email === "") {
        document.getElementById("emailError").style.display = "block";
        document.getElementById("email").style.border = "1px solid red";
    } else {
        document.getElementById("emailError").style.display = "none";
        document.getElementById("email").style.border = "1px solid #D0D5DD";
    }

    if (password === "") {
        document.getElementById("passwordError").style.display = "block";
        document.getElementById("password").style.border = "1px solid red";
    } else {
        document.getElementById("passwordError").style.display = "none";
        document.getElementById("password").style.border = "1px solid #D0D5DD";
    }

    if (confirmPassword === "" || confirmPassword !== password) {
        document.getElementById("confirmError").style.display = "block";
        document.getElementById("confirmPassword").style.border = "1px solid red";
    } else {
        document.getElementById("confirmError").style.display = "none";
        document.getElementById("confirmPassword").style.border = "1px solid #D0D5DD";
    }

    if (terms === false) {
        document.getElementById("termsError").style.display = "block";
    } else {
        document.getElementById("termsError").style.display = "none";
    }

    if (
    name !== "" && 
    email !== "" &&
    password !== "" &&
    confirmPassword === password &&
    terms === true
) {

    let currentUser = {
        name: name,
        email: email,
        password: password
    };

    localStorage.setItem("loggedInUser", JSON.stringify(currentUser));

    alert("Registered Successfully!");

    window.location.href = "todo.html";
}


    console.log(email)
    console.log(name)
    console.log(password)
    console.log(confirmPassword)
    console.log(terms)

};