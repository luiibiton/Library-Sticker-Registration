/* CHECK LOGGED-IN USER */

const params = new URLSearchParams(window.location.search);
const currentUserEmail = (params.get("email") || localStorage.getItem("loggedInUser") || "").trim().toLowerCase();

if (currentUserEmail) {
    localStorage.setItem("loggedInUser", currentUserEmail);
} else {
    alert("Please log in first.");
    window.location.href = "index.html";
}

const registrationEmail = document.getElementById("registrationEmail");
if (registrationEmail && currentUserEmail) {
    registrationEmail.value = currentUserEmail;
}

/* CHECK IF THIS ACCOUNT ALREADY REGISTERED */

const existingTickets = JSON.parse(localStorage.getItem("allLibraryTickets")) || [];
const alreadyRegistered = existingTickets.find(function(t) {
    return t.email.toLowerCase() === currentUserEmail;
});

if (alreadyRegistered) {
    alert("This account already has an active schedule ticket. Redirecting to your ticket...");
    window.location.href = "ticket.html";
}

/* LOGOUT BUTTON HANDLER */

const logoutLinks = document.querySelectorAll('a[href="index.html"], .logout-btn');
logoutLinks.forEach(function(btn) {
    if (btn.textContent.trim().toLowerCase() === "logout") {
        btn.addEventListener("click", function() {
            localStorage.removeItem("loggedInUser");
        });
    }
});

/* SCHEDULE SETTINGS */

const availableDates = [
    "2026-12-01",
    "2026-12-02",
    "2026-12-03",
    "2026-12-04",
    "2026-12-07"
];

const timeSlots = [
    "8:00 AM - 9:00 AM",
    "9:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "1:00 PM - 2:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM"
];

/* DATE DROPDOWN */

const preferredDate = document.getElementById("preferredDate");
const preferredTime = document.getElementById("preferredTime");

availableDates.forEach(function(date) {
    const option = document.createElement("option");
    option.value = date;
    option.textContent = date;
    preferredDate.appendChild(option);
});

/* TIME DROPDOWN */

preferredDate.addEventListener("change", function() {
    preferredTime.innerHTML = '<option value="">Select a time slot</option>';
    preferredTime.disabled = false;

    timeSlots.forEach(function(time) {
        const option = document.createElement("option");
        option.value = time;
        option.textContent = time;
        preferredTime.appendChild(option);
    });
});

/* REGISTRATION SUBMISSION (1 PER ACCOUNT) */

const registrationForm = document.getElementById("registrationForm");

registrationForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const allTickets = JSON.parse(localStorage.getItem("allLibraryTickets")) || [];

    const duplicateCheck = allTickets.find(function(t) {
        return t.email.toLowerCase() === currentUserEmail;
    });

    if (duplicateCheck) {
        alert("You have already registered! Only one registration is allowed per account.");
        window.location.href = "ticket.html";
        return;
    }

    const ticketData = {
        fullName: document.getElementById("fullName").value.trim(),
        studentNumber: document.getElementById("studentNumber").value.trim(),
        course: document.getElementById("course").value.trim(),
        yearSection: document.getElementById("yearSection").value.trim(),
        email: currentUserEmail,
        date: preferredDate.value,
        time: preferredTime.value,
        status: "Confirmed"
    };

    allTickets.push(ticketData);
    localStorage.setItem("allLibraryTickets", JSON.stringify(allTickets));

    alert("Registration Submitted! Redirecting to your schedule ticket...");
    window.location.href = "ticket.html";
});
