document.addEventListener("DOMContentLoaded", function() {

    /* =================================
       CHECK LOGGED-IN USER
    ================================= */

    const currentUserEmail = (localStorage.getItem("loggedInUser") || "").trim().toLowerCase();

    if (!currentUserEmail) {
        alert("Please log in first.");
        window.location.href = "index.html";
        return;
    }

    const registrationEmail = document.getElementById("registrationEmail");
    registrationEmail.value = currentUserEmail;
    registrationEmail.readOnly = true;


    /* =================================
       ONE REGISTRATION PER ACCOUNT
    ================================= */

    function hasRegistered() {
        return getAllTickets().some(function(ticket) {
            return ticket.email.toLowerCase() === currentUserEmail;
        });
    }

    if (hasRegistered()) {
        alert("This account already has an active schedule ticket. Redirecting to your ticket...");
        window.location.href = "ticket.html";
        return;
    }


    /* =================================
       LOGOUT BUTTON
    ================================= */

    document.querySelectorAll(".logout-btn, .navigation a").forEach(function(link) {
        if (link.textContent.trim().toLowerCase() === "logout") {
            link.addEventListener("click", function() {
                localStorage.removeItem("loggedInUser");
            });
        }
    });


    /* =================================
       DATE & TIME DROPDOWNS (WITH SLOTS)
    ================================= */

    const preferredDate = document.getElementById("preferredDate");
    const preferredTime = document.getElementById("preferredTime");

    function slotLabel(slotsLeft) {
        if (slotsLeft === 0) {
            return "FULL";
        }
        return slotsLeft + (slotsLeft === 1 ? " slot left" : " slots left");
    }

    function populateDates() {
        preferredDate.innerHTML = '<option value="">Select a date</option>';

        SCHEDULE_CONFIG.dates.forEach(function(date) {
            const slotsLeft = getDateSlotsLeft(date);
            const option = document.createElement("option");

            option.value = date;
            option.textContent = date + " (" + slotLabel(slotsLeft) + ")";
            option.disabled = slotsLeft === 0;

            preferredDate.appendChild(option);
        });
    }

    function populateTimes(date) {
        preferredTime.innerHTML = '<option value="">Select a time slot</option>';

        if (!date) {
            preferredTime.disabled = true;
            return;
        }

        preferredTime.disabled = false;

        SCHEDULE_CONFIG.timeSlots.forEach(function(time) {
            const slotsLeft = getSlotsLeft(date, time);
            const option = document.createElement("option");

            option.value = time;
            option.textContent = time + " (" + slotLabel(slotsLeft) + ")";
            option.disabled = slotsLeft === 0;

            preferredTime.appendChild(option);
        });
    }

    populateDates();

    preferredDate.addEventListener("change", function() {
        populateTimes(preferredDate.value);
    });


    /* =================================
       SUBMIT REGISTRATION
    ================================= */

    const registrationForm = document.getElementById("registrationForm");

    registrationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (hasRegistered()) {
            alert("You have already registered! Only one registration is allowed per account.");
            window.location.href = "ticket.html";
            return;
        }

        const date = preferredDate.value;
        const time = preferredTime.value;

        // Re-check right before saving, in case the slot filled up meanwhile
        if (getSlotsLeft(date, time) === 0) {
            alert("Sorry, that time slot has just been filled. Please choose another one.");
            populateDates();
            preferredDate.value = date;
            populateTimes(date);
            return;
        }

        const ticketData = {
            fullName: document.getElementById("fullName").value.trim(),
            studentNumber: document.getElementById("studentNumber").value.trim(),
            course: document.getElementById("course").value.trim(),
            yearSection: document.getElementById("yearSection").value.trim(),
            email: currentUserEmail,
            date: date,
            time: time,
            status: "Confirmed"
        };

        const allTickets = getAllTickets();
        allTickets.push(ticketData);
        localStorage.setItem("allLibraryTickets", JSON.stringify(allTickets));

        alert("Registration Submitted! Redirecting to your schedule ticket...");
        window.location.href = "ticket.html";
    });
});