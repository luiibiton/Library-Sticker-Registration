/* LOAD TICKET FOR CURRENTLY LOGGED-IN ACCOUNT ONLY */

document.addEventListener("DOMContentLoaded", function() {
    const currentUserEmail = (localStorage.getItem("loggedInUser") || "").trim().toLowerCase();

    if (!currentUserEmail) {
        alert("Please log in first to view your ticket.");
        window.location.href = "index.html";
        return;
    }

    // Home / Logout button handler
    const homeLogoutBtn = document.getElementById("homeLogoutBtn");
    if (homeLogoutBtn) {
        homeLogoutBtn.addEventListener("click", function(event) {
            event.preventDefault();
            localStorage.removeItem("loggedInUser");
            alert("You have been logged out.");
            window.location.href = "index.html";
        });
    }

    const allTickets = JSON.parse(localStorage.getItem("allLibraryTickets")) || [];

    const userTicket = allTickets.find(function(t) {
        return t.email.toLowerCase() === currentUserEmail;
    });

    if (userTicket) {
        document.getElementById("studentName").textContent = userTicket.fullName;
        document.getElementById("studentNumber").textContent = userTicket.studentNumber;
        document.getElementById("course").textContent = userTicket.course;
        document.getElementById("yearSection").textContent = userTicket.yearSection;
        document.getElementById("email").textContent = userTicket.email;
        document.getElementById("appointmentDate").textContent = userTicket.date;
        document.getElementById("appointmentTime").textContent = userTicket.time;
        document.getElementById("appointmentStatus").textContent = userTicket.status;
    } else {
        document.getElementById("studentName").textContent = "—";
        document.getElementById("studentNumber").textContent = "—";
        document.getElementById("course").textContent = "—";
        document.getElementById("yearSection").textContent = "—";
        document.getElementById("email").textContent = currentUserEmail;
        document.getElementById("appointmentDate").textContent = "—";
        document.getElementById("appointmentTime").textContent = "—";
        document.getElementById("appointmentStatus").textContent = "Not Yet Registered";
    }
});
