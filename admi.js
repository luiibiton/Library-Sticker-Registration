/* =================================
   ADMIN SESSION CHECK & LOGOUT
================================= */

document.addEventListener("DOMContentLoaded", function() {
    const loggedInAdmin = localStorage.getItem("loggedInAdmin");

    if (!loggedInAdmin) {
        alert("Access Denied: Admin login required.");
        window.location.href = "index.html";
        return;
    }

    const adminLogoutBtn = document.getElementById("adminLogoutBtn");
    if (adminLogoutBtn) {
        adminLogoutBtn.addEventListener("click", function() {
            localStorage.removeItem("loggedInAdmin");
        });
    }

    const resetBtn = document.getElementById("resetBtn");
    if (resetBtn) {
        resetBtn.addEventListener("click", clearAllRegistrations);
    }

    renderAdminTickets();
});


/* =================================
   HELPERS
================================= */

function loadTickets() {
    try {
        return JSON.parse(localStorage.getItem("allLibraryTickets")) || [];
    } catch (error) {
        return [];
    }
}

function saveTickets(tickets) {
    localStorage.setItem("allLibraryTickets", JSON.stringify(tickets));
}

// Prevents student input from being read as HTML
function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = value == null ? "" : value;
    return div.innerHTML;
}


/* =================================
   DISPLAY ALL STUDENT REGISTRATIONS
================================= */

function renderAdminTickets() {
    const container = document.getElementById("adminTicketList");
    if (!container) return;

    let allTickets = loadTickets();

    // Move an old single ticket into the list (legacy support)
    let legacyTicket = null;
    try {
        legacyTicket = JSON.parse(localStorage.getItem("libraryTicket"));
    } catch (error) {
        legacyTicket = null;
    }

    if (allTickets.length === 0 && legacyTicket) {
        allTickets.push(legacyTicket);
        saveTickets(allTickets);
    }

    if (allTickets.length === 0) {
        container.innerHTML = '<p class="empty-message">No student registrations found yet.</p>';
        return;
    }

    container.innerHTML = "";

    allTickets.forEach(function(ticket, index) {
        const isClaimed = ticket.status === "Claimed";

        const card = document.createElement("div");
        card.className = "schedule-item";

        card.innerHTML = `
            <div class="admin-ticket">
                <div>
                    <h3>${escapeHtml(ticket.fullName)} (${escapeHtml(ticket.studentNumber)})</h3>
                    <p><strong>Course & Section:</strong> ${escapeHtml(ticket.course)} - ${escapeHtml(ticket.yearSection)}</p>
                    <p><strong>Email:</strong> ${escapeHtml(ticket.email)}</p>
                    <p><strong>Schedule:</strong> ${escapeHtml(ticket.date)} | ${escapeHtml(ticket.time)}</p>
                </div>
                <div class="admin-ticket-actions">
                    <span class="status-badge ${isClaimed ? "claimed" : ""}">${escapeHtml(ticket.status)}</span>
                    ${isClaimed ? "" : '<button class="claim-btn">Mark as Claimed</button>'}
                </div>
            </div>
        `;

        const claimBtn = card.querySelector(".claim-btn");
        if (claimBtn) {
            claimBtn.addEventListener("click", function() {
                markAsClaimed(index);
            });
        }

        container.appendChild(card);
    });
}


/* =================================
   MARK STICKER AS CLAIMED
================================= */

function markAsClaimed(index) {
    const allTickets = loadTickets();

    if (allTickets[index]) {
        allTickets[index].status = "Claimed";
        saveTickets(allTickets);
        renderAdminTickets();
    }
}


/* =================================
   CLEAR ALL REGISTRATIONS
   (student accounts are kept; slots become available again)
================================= */

function clearAllRegistrations() {
    const confirmClear = confirm("Sigurado ka bang gusto mong burahin lahat ng student registrations?");

    if (confirmClear) {
        localStorage.removeItem("allLibraryTickets");
        localStorage.removeItem("libraryTicket");
        alert("All registration records have been cleared!");
        renderAdminTickets();
    }
}