/* =================================
   STORED ACCOUNTS
================================= */

// Built-in demo accounts
const validStudents = [
    { email: "johnluigi.tampis@cvsu.edu.ph", password: "12345" },
    { email: "zuleikahmarij.name@cvsu.edu.ph", password: "cvsu2026" },
    { email: "carladenisse.ronario@cvsu.edu.ph", password: "carlamabangis" }
];

const validAdmins = [
    { email: "admin@cvsu.edu.ph", password: "admin123" },
    { email: "librarian@cvsu.edu.ph", password: "library2026" }
];

const MIN_PASSWORD_LENGTH = 6;

// Accounts created through the "Register Here" form
function getRegisteredAccounts() {
    try {
        return JSON.parse(localStorage.getItem("registeredAccounts")) || [];
    } catch (error) {
        return [];
    }
}

// Demo accounts + newly created accounts
function getAllStudentAccounts() {
    return validStudents.concat(getRegisteredAccounts());
}

function findStudentAccount(email) {
    return getAllStudentAccounts().find(function(student) {
        return student.email === email;
    });
}


/* =================================
   ELEMENTS
================================= */

const loginBtn = document.getElementById("loginBtn");
const loginPopup = document.getElementById("loginPopup");
const closePopup = document.getElementById("closePopup");

const userLoginForm = document.getElementById("userLoginForm");
const userEmail = document.getElementById("userEmail");
const userPassword = document.getElementById("userPassword");

const registerForm = document.getElementById("registerForm");
const registerEmail = document.getElementById("registerEmail");
const registerPassword = document.getElementById("registerPassword");
const registerConfirmPassword = document.getElementById("registerConfirmPassword");

const adminLoginForm = document.getElementById("adminLoginForm");
const adminEmail = document.getElementById("adminEmail");
const adminPassword = document.getElementById("adminPassword");

const registerLink = document.getElementById("registerLink");
const adminLink = document.getElementById("adminLink");
const backToLoginFromRegister = document.getElementById("backToLoginFromRegister");
const backToUser = document.getElementById("backToUser");


/* =================================
   POPUP + PANEL TRANSITIONS
================================= */

function showPanel(panel) {
    loginPopup.classList.remove("show-register", "show-admin");

    if (panel === "register") {
        loginPopup.classList.add("show-register");
    } else if (panel === "admin") {
        loginPopup.classList.add("show-admin");
    }
}

loginBtn.addEventListener("click", function() {
    loginPopup.classList.add("active");
});

closePopup.addEventListener("click", function() {
    loginPopup.classList.remove("active");
    showPanel("login");
});

registerLink.addEventListener("click", function(event) {
    event.preventDefault();
    showPanel("register");
});

adminLink.addEventListener("click", function(event) {
    event.preventDefault();
    showPanel("admin");
});

backToLoginFromRegister.addEventListener("click", function(event) {
    event.preventDefault();
    showPanel("login");
});

backToUser.addEventListener("click", function(event) {
    event.preventDefault();
    showPanel("login");
});


/* =================================
   CREATE ACCOUNT
================================= */

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = registerEmail.value.trim().toLowerCase();
    const password = registerPassword.value;
    const confirmPassword = registerConfirmPassword.value;

    if (!registerEmail.checkValidity()) {
        alert("Please enter a valid email address.");
        return;
    }

    if (!email.endsWith("@cvsu.edu.ph")) {
        alert("Access Denied: Please use an official @cvsu.edu.ph email address.");
        return;
    }

    if (findStudentAccount(email)) {
        alert("This CvSU email already has an account. Please log in instead.");
        return;
    }

    if (password.length < MIN_PASSWORD_LENGTH) {
        alert("Password must be at least " + MIN_PASSWORD_LENGTH + " characters long.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match. Please try again.");
        return;
    }

    const accounts = getRegisteredAccounts();
    accounts.push({
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    });
    localStorage.setItem("registeredAccounts", JSON.stringify(accounts));

    alert("Account created successfully! You can now log in.");

    registerForm.reset();
    userEmail.value = email;
    userPassword.value = "";
    showPanel("login");
});


/* =================================
   STUDENT LOGIN
================================= */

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

    const account = findStudentAccount(email);

    if (!account) {
        alert("Email not found. Please create an account first using \"Register Here\".");
        return;
    }

    if (account.password !== password) {
        alert("Incorrect password. Please try again.");
        return;
    }

    localStorage.setItem("loggedInUser", email);
    alert("Successfully Logged In!");

    window.location.href = "registration.html";
});


/* =================================
   ADMIN LOGIN
================================= */

adminLoginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const email = adminEmail.value.trim().toLowerCase();
    const password = adminPassword.value;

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