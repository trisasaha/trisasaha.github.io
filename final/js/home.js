// CONTROLLER + VIEW for the Home page.
import {
  loadEntries,
  saveEntries,
  validateEntry,
  createEntry,
  filterByHabit,
} from "./model.js";

const form = document.getElementById("entryForm");
const list = document.getElementById("entryList");
const message = document.getElementById("message");
const filterButtons = document.querySelectorAll("#filters button");

let entries = [];
let currentFilter = "All";

function showMessage(text) {
  message.textContent = text;
}

function renderEntries() {
  list.replaceChildren();
  const shown = filterByHabit(entries, currentFilter)
    .map((entry, index) => ({ entry, index: entries.indexOf(entry) }))
    .sort((a, b) => b.entry.date.localeCompare(a.entry.date));

  if (shown.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No entries yet.";
    list.appendChild(empty);
    return;
  }

  shown.forEach(({ entry, index }) => {
    const item = document.createElement("li");

    const label = document.createElement("span");
    label.textContent = `${entry.habit} · ${entry.date}`;

    const amount = document.createElement("span");
    amount.textContent = `${entry.amount} ${entry.unit}`;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.textContent = "Delete";
    remove.setAttribute(
      "aria-label",
      `Delete ${entry.habit} entry from ${entry.date}`,
    );
    remove.addEventListener("click", () => {
      entries.splice(index, 1);
      saveEntries(entries);
      renderEntries();
      showMessage("Entry deleted.");
    });

    item.append(label, amount, remove);
    list.appendChild(item);
  });
}

function handleSubmit(event) {
  event.preventDefault();
  const habit = document.getElementById("habit").value;
  const amount = parseFloat(document.getElementById("amount").value);
  const date = document.getElementById("date").value;

  const error = validateEntry(amount, date);
  if (error) {
    showMessage(error);
    return;
  }

  entries.push(createEntry(habit, amount, date));
  saveEntries(entries);
  renderEntries();
  showMessage("Entry added!");
  form.reset();
  document.getElementById("date").valueAsDate = new Date();
}

function handleFilter(event) {
  currentFilter = event.currentTarget.dataset.filter;
  filterButtons.forEach((button) => {
    const active = button === event.currentTarget;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderEntries();
}

async function init() {
  document.getElementById("date").valueAsDate = new Date();
  form.addEventListener("submit", handleSubmit);
  filterButtons.forEach((button) =>
    button.addEventListener("click", handleFilter),
  );
  try {
    entries = await loadEntries();
  } catch (error) {
    showMessage("Sorry, your habit data could not be loaded.");
  }
  renderEntries();
}

init();
