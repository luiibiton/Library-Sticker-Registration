
/* AVAILABLE SCHEDULES */

const dates = [
    "2026-12-01",
    "2026-12-02",
    "2026-12-03",
    "2026-12-04",
    "2026-12-07"
];

const times = [
    "8:00 AM - 9:00 AM",
    "9:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "1:00 PM - 2:00 PM",
    "2:00 PM - 3:00 PM",
    "3:00 PM - 4:00 PM"
];

/* DISPLAY SCHEDULES */

const scheduleList = document.getElementById("scheduleList");

dates.forEach(function(date) {

    const scheduleItem = document.createElement("div");
    scheduleItem.className = "schedule-item";

    const title = document.createElement("h3");
    title.textContent = date;

    scheduleItem.appendChild(title);

    times.forEach(function(time) {
        const paragraph = document.createElement("p");
        paragraph.textContent = time;
        scheduleItem.appendChild(paragraph);
    });

    scheduleList.appendChild(scheduleItem);
});
