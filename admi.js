/* ADMIN SESSION CHECK & LOGOUT */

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

    renderAdminTickets();
});

/* DISPLAY ALL STUDENT REGISTRATIONS */

function renderAdminTickets() {
    let container = document.getElementById("adminTicketList");

    // Automatic na gagawa ng container sa loob ng card kung sakaling walang id="adminTicketList" sa admin.html
    if (!container) {
        const card = document.querySelector(".registration-card");
        if (!card) return;

        container = document.createElement("div");
        container.id = "adminTicketList";

        const resetBtn = card.querySelector("button");
        if (resetBtn) {
            card.insertBefore(container, resetBtn);
        } else {
            card.appendChild(container);
        }
    }

    let allTickets = JSON.parse(localStorage.getItem("allLibraryTickets")) || [];

    const legacyTicket = JSON.parse(localStorage.getItem("libraryTicket"));
    if (allTickets.length === 0 && legacyTicket) {
        allTickets.push(legacyTicket);
        localStorage.setItem("allLibraryTickets", JSON.stringify(allTickets));
    }

    if (allTickets.length === 0) {
        container.innerHTML = '<p style="text-align:center; color:#c2d6cb; padding: 20px;">No student registrations found yet.</p>';
        return;
    }

    container.innerHTML = "";

    allTickets.forEach(function(ticket, index) {
        const card = document.createElement("div");
        card.className = "schedule-item";
        card.style.marginBottom = "15px";

        const isClaimed = ticket.status === "Claimed";

        card.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
                <div>
                    <h3 style="color:#d4af37; margin-bottom:4px;">${ticket.fullName} (${ticket.studentNumber})</h3>
                    <p style="color:#c2d6cb; font-size:13.5px;"><strong>Course & Section:</strong> ${ticket.course} - ${ticket.yearSection}</p>
                    <p style="color:#c2d6cb; font-size:13.5px;"><strong>Email:</strong> ${ticket.email}</p>
                    <p style="color:#c2d6cb; font-size:13.5px;"><strong>Schedule:</strong> ${ticket.date} | ${ticket.time}</p>
                </div>
                <div style="text-align:right;">
                    <span style="display:inline-block; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:700; margin-bottom:8px; background:${isClaimed ? 'rgba(76, 175, 80, 0.2)' : 'rgba(212, 175, 55, 0.15)'}; color:${isClaimed ? '#81c784' : '#ffe066'}; border:1px solid ${isClaimed ? '#81c784' : '#d4af37'};">
                        ${ticket.status}
                    </span>
                    <br>
                    ${!isClaimed ? `<button onclick="markAsClaimed(${index})" style="padding:6px 12px; background:#d4af37; color:#072e13; border:none; border-radius:6px; font-weight:700; cursor:pointer; font-size:12px;">Mark as Claimed</button>` : ''}
                </div>
            </div>
        `;

        container.appendChild(card);
    });
}

/* MARK STICKER AS CLAIMED */

function markAsClaimed(index) {
    const allTickets = JSON.parse(localStorage.getItem("allLibraryTickets")) || [];
    if (allTickets[index]) {
        allTickets[index].status = "Claimed";
        localStorage.setItem("allLibraryTickets", JSON.stringify(allTickets));
        renderAdminTickets();
    }
}

/* CLEAR ALL STORED DATA */

function clearAllRegistrations() {
    const confirmClear = confirm("Sigurado ka bang gusto mong burahin lahat ng student registrations?");
    if (confirmClear) {
        localStorage.removeItem("allLibraryTickets");
        localStorage.removeItem("libraryTicket");
        alert("All registration records have been cleared!");
        renderAdminTickets();
    }
}
