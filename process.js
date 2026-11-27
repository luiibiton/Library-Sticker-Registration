/* =================================
   STORED ACCOUNTS (DEMO DATABASE)
================================= */

const validStudents = [
    { email: "johnluigi.tampis@cvsu.edu.ph", password: "12345" },
    { email: "zuleikahmarij.name@cvsu.edu.ph", password: "cvsu2026" },
    { email: "carladenisse.ronario@cvsu.edu.ph", password: "carlamabangis"}
];

const validAdmins = [
    { email: "admin@cvsu.edu.ph", password: "admin123" },
    { email: "librarian@cvsu.edu.ph", password: "library2026" }
];

/* =================================
   LOGIN POPUP
================================= */

const loginBtn = document.getElementById("loginBtn");
const loginPopup = document.getElementById("loginPopup");
const closePopup = document.getElementById("closePopup");

loginBtn.addEventListener("click", function() {
    loginPopup.classList.add("active");
});

closePopup.addEventListener("click", function() {
    loginPopup.classList.remove("active");
    loginPopup.classList.remove("show-admin");
});

/* =================================
   USER / STUDENT LOGIN
================================= */

const userLoginForm = document.getElementById("userLoginForm");
const userEmail = document.getElementById("userEmail");
const userPassword = document.getElementById("userPassword");

userLoginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = userEmail.value.trim().toLowerCase();
    const password = userPassword.value;

    if (email === "" || password === "") {
        alert("Please enter your CvSU email and password.");
        return;
    }

    if (!userEmail.checkValidity()) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!email.endsWith("@cvsu.edu.ph")) {
        alert("Access Denied: Please use an official @cvsu.edu.ph email address.");
        return;
    }

    const existingAccount = validStudents.find(function(student) {
        return student.email === email;
    });

    if (!existingAccount) {
        alert("Email not found. This CvSU email is not registered in the system.");
        return;
    }

    if (existingAccount.password !== password) {
        alert("Incorrect password. Please try again.");
        return;
    }

    localStorage.setItem("loggedInUser", email);
    alert("Successfully Logged In!");

    window.location.href =
        "registration.html?email=" + encodeURIComponent(email);
});

/* =================================
   ADMIN LOGIN TRANSITION
================================= */

const adminLink = document.getElementById("adminLink");
const backToUser = document.getElementById("backToUser");

adminLink.addEventListener("click", function(event) {
    event.preventDefault();
    loginPopup.classList.add("show-admin");
});

backToUser.addEventListener("click", function(event) {
    event.preventDefault();
    loginPopup.classList.remove("show-admin");
});

/* =================================
   ADMIN LOGIN
================================= */

const adminLoginForm = document.getElementById("adminLoginForm");

adminLoginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const adminEmailInput = adminLoginForm.querySelector('input[type="email"]');
    const adminPassInput = adminLoginForm.querySelector('input[type="password"]');

    const email = adminEmailInput ? adminEmailInput.value.trim().toLowerCase() : "";
    const password = adminPassInput ? adminPassInput.value : "";

    if (email === "" || password === "") {
        alert("Please enter your Admin CvSU email and password.");
        return;
    }

    const existingAdmin = validAdmins.find(function(admin) {
        return admin.email === email;
    });

    if (!existingAdmin) {
        alert("Admin email not found.");
        return;
    }

    if (existingAdmin.password !== password) {
        alert("Incorrect Admin password.");
        return;
    }

    localStorage.setItem("loggedInAdmin", email);
    alert("Admin Successfully Logged In!");

    window.location.href = "admin.html";
});
