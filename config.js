/* =================================
   SHARED SCHEDULE SETTINGS & HELPERS
   (used by registration.js, schedule.js)
================================= */

const SCHEDULE_CONFIG = {
    // Max number of students allowed per time slot
    slotCapacity: 20,

    dates: [
        "2026-12-01",
        "2026-12-02",
        "2026-12-03",
        "2026-12-04",
        "2026-12-07"
    ],

    timeSlots: [
        "8:00 AM - 9:00 AM",
        "9:00 AM - 10:00 AM",
        "10:00 AM - 11:00 AM",
        "1:00 PM - 2:00 PM",
        "2:00 PM - 3:00 PM",
        "3:00 PM - 4:00 PM"
    ]
};

/* ---------- STORAGE HELPERS ---------- */

function getAllTickets() {
    try {
        return JSON.parse(localStorage.getItem("allLibraryTickets")) || [];
    } catch (error) {
        return [];
    }
}

/* ---------- SLOT HELPERS ---------- */

// How many students already booked this date + time
function getSlotsTaken(date, time) {
    return getAllTickets().filter(function(ticket) {
        return ticket.date === date && ticket.time === time;
    }).length;
}

// Remaining slots for one date + time
function getSlotsLeft(date, time) {
    return Math.max(0, SCHEDULE_CONFIG.slotCapacity - getSlotsTaken(date, time));
}

// Remaining slots for the whole day
function getDateSlotsLeft(date) {
    return SCHEDULE_CONFIG.timeSlots.reduce(function(total, time) {
        return total + getSlotsLeft(date, time);
    }, 0);
}
