document.addEventListener("DOMContentLoaded", function() {

    /* =================================
       CHECK LOGIN (STUDENT OR ADMIN)
    ================================= */

    const isStudent = (localStorage.getItem("loggedInUser") || "").trim() !== "";
    const isAdmin = (localStorage.getItem("loggedInAdmin") || "").trim() !== "";

    if (!isStudent && !isAdmin) {
        alert("Please log in first.");
        window.location.href = "index.html";
        return;
    }

    // Admins go back to the dashboard instead of the student registration page
    if (isAdmin) {
        const backBtn = document.querySelector(".logout-btn");
        if (backBtn) {
            backBtn.setAttribute("href", "admin.html");
        }
    }

    // Logout clears whichever session is active
    document.querySelectorAll(".navigation a").forEach(function(link) {
        if (link.textContent.trim().toLowerCase() === "logout") {
            link.addEventListener("click", function() {
                localStorage.removeItem("loggedInUser");
                localStorage.removeItem("loggedInAdmin");
            });
        }
    });


    /* =================================
       DISPLAY SCHEDULES WITH SLOTS
    ================================= */

    const scheduleList = document.getElementById("scheduleList");

    function getBadgeClass(slotsLeft) {
        if (slotsLeft === 0) {
            return "full";
        }
        if (slotsLeft <= 5) {
            return "low";
        }
        return "";
    }

    function createSlotRow(date, time) {
        const slotsLeft = getSlotsLeft(date, time);

        const row = document.createElement("p");
        row.className = "slot-row" + (slotsLeft === 0 ? " is-full" : "");

        const timeText = document.createElement("span");
        timeText.className = "slot-time";
        timeText.textContent = time;

        const badge = document.createElement("span");
        badge.className = ("slot-badge " + getBadgeClass(slotsLeft)).trim();
        badge.textContent = slotsLeft === 0
            ? "FULL"
            : slotsLeft + " / " + SCHEDULE_CONFIG.slotCapacity + " left";

        row.appendChild(timeText);
        row.appendChild(badge);

        return row;
    }

    function renderSchedules() {
        scheduleList.innerHTML = "";

        const summary = document.createElement("div");
        summary.className = "slot-summary";
        summary.textContent = "Each time slot accepts up to " + SCHEDULE_CONFIG.slotCapacity + " students.";
        scheduleList.appendChild(summary);

        SCHEDULE_CONFIG.dates.forEach(function(date) {
            const item = document.createElement("div");
            item.className = "schedule-item";

            const header = document.createElement("div");
            header.className = "schedule-header";

            const title = document.createElement("h3");
            title.textContent = date;

            const dayBadge = document.createElement("span");
            const dayLeft = getDateSlotsLeft(date);
            dayBadge.className = ("slot-badge " + getBadgeClass(dayLeft === 0 ? 0 : 99)).trim();
            dayBadge.textContent = dayLeft === 0 ? "FULL" : dayLeft + " total left";

            header.appendChild(title);
            header.appendChild(dayBadge);
            item.appendChild(header);

            SCHEDULE_CONFIG.timeSlots.forEach(function(time) {
                item.appendChild(createSlotRow(date, time));
            });

            scheduleList.appendChild(item);
        });
    }

    renderSchedules();

    // Auto-refresh when another tab registers a student
    window.addEventListener("storage", function(event) {
        if (event.key === "allLibraryTickets") {
            renderSchedules();
        }
    });
});