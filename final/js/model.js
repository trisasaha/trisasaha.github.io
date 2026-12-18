// MODEL: owns the data (load, save, validate, summarize). No DOM code here.
const STORAGE_KEY = "healthyHabits";

export const UNITS = { Water: "cups", Sleep: "hrs", Exercise: "min" };

// Load entries from localStorage, or from the starter JSON file the first time.
export async function loadEntries() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (error) {
      localStorage.removeItem(STORAGE_KEY); // bad saved data: start fresh
    }
  }
  const response = await fetch("data/habits.json");
  if (!response.ok) {
    throw new Error(`Could not load starter data (${response.status})`);
  }
  const entries = await response.json();
  saveEntries(entries);
  return entries;
}

export function saveEntries(entries) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

// Returns an error message, or "" when the input is fine.
export function validateEntry(amount, date) {
  if (Number.isNaN(amount) || amount <= 0) {
    return "Please enter an amount greater than 0.";
  }
  if (!date) {
    return "Please choose a date.";
  }
  return "";
}

export function createEntry(habit, amount, date) {
  return { habit, amount, unit: UNITS[habit], date };
}

export function filterByHabit(entries, habit) {
  return entries.filter((entry) => habit === "All" || entry.habit === habit);
}

// Total per day for one habit, oldest to newest, last 7 days only.
export function dailyTotals(entries, habit) {
  const totals = {};
  filterByHabit(entries, habit).forEach((entry) => {
    totals[entry.date] = (totals[entry.date] || 0) + entry.amount;
  });
  return Object.keys(totals)
    .sort()
    .slice(-7)
    .map((date) => ({ date, total: totals[date] }));
}

export function averagePerDay(entries, habit) {
  const days = dailyTotals(entries, habit);
  if (days.length === 0) return 0;
  const sum = days.reduce((running, day) => running + day.total, 0);
  return sum / days.length;
}

export function countLoggedDays(entries) {
  return new Set(entries.map((entry) => entry.date)).size;
}
