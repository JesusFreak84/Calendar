"use strict";
const getElement = selector => document.querySelector(selector);

const today = new Date();
const currentDay   = today.getDate();
const currentMonth = today.getMonth();
const currentYear  = today.getFullYear();

const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
];

// Set the month / year heading
getElement("#month_year").textContent =
    `${monthNames[currentMonth]} ${currentYear}`;

// Calculate first day-of-week and total days for the month
const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
const daysInMonth    = new Date(currentYear, currentMonth + 1, 0).getDate();

const table = getElement("#calendar");
let col = 0;
let tr  = document.createElement("tr");

// Leading empty cells
for (let i = 0; i < firstDayOfWeek; i++) {
    tr.appendChild(document.createElement("td"));
    col++;
}

// Day cells
for (let day = 1; day <= daysInMonth; day++) {
    if (col === 7) {
        table.appendChild(tr);
        tr  = document.createElement("tr");
        col = 0;
    }
    const td = document.createElement("td");
    td.textContent = day;
    if (day === currentDay) {
        td.classList.add("today");
    }
    tr.appendChild(td);
    col++;
}

// Trailing empty cells to complete the last row
while (col > 0 && col < 7) {
    tr.appendChild(document.createElement("td"));
    col++;
}
table.appendChild(tr);
