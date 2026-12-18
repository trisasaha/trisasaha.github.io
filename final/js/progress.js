// CONTROLLER + VIEW for the Progress page (uses Chart.js from a CDN).
import {
  loadEntries,
  dailyTotals,
  averagePerDay,
  countLoggedDays,
  UNITS,
} from "./model.js";

const message = document.getElementById("message");
const canvas = document.getElementById("habitChart");
const buttons = document.querySelectorAll("#chartButtons button");

const COLORS = { Water: "#2f7fa8", Sleep: "#6b5bb5", Exercise: "#b8601f" };

let entries = [];
let chart = null;

function renderStats() {
  document.getElementById("daysLogged").textContent = countLoggedDays(entries);
  document.getElementById("avgSleep").textContent =
    `${averagePerDay(entries, "Sleep").toFixed(1)} hrs`;
  document.getElementById("avgWater").textContent =
    `${averagePerDay(entries, "Water").toFixed(1)} cups`;
}

function renderChart(habit) {
  const days = dailyTotals(entries, habit);
  if (days.length === 0) {
    message.textContent = `No ${habit.toLowerCase()} entries yet. Add some on the Home page.`;
  } else {
    message.textContent = "";
  }

  if (chart) chart.destroy();
  chart = new Chart(canvas, {
    type: "bar",
    data: {
      labels: days.map((day) => day.date),
      datasets: [
        {
          label: `${habit} per day (${UNITS[habit]})`,
          data: days.map((day) => day.total),
          backgroundColor: COLORS[habit],
        },
      ],
    },
    options: { responsive: true, scales: { y: { beginAtZero: true } } },
  });
  canvas.setAttribute(
    "aria-label",
    `Bar chart of ${habit} per day in ${UNITS[habit]}`,
  );
}

function handleButton(event) {
  const habit = event.currentTarget.dataset.habit;
  buttons.forEach((button) => {
    const active = button === event.currentTarget;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderChart(habit);
}

async function init() {
  try {
    entries = await loadEntries();
  } catch (error) {
    message.textContent = "Sorry, your habit data could not be loaded.";
    return;
  }
  renderStats();
  if (typeof Chart === "undefined") {
    message.textContent =
      "The chart library could not be loaded. Check your internet connection.";
    return;
  }
  renderChart("Water");
  buttons.forEach((button) => button.addEventListener("click", handleButton));
}

init();
