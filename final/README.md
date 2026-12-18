# Healthy Habits Tracker

A small web app for logging daily water, sleep, and exercise and seeing a weekly chart.
Built for INST 630 (Programming Human-Centered Interfaces), Fall 2026.

Live site: https://trisasaha.github.io/final/

## How to run
1. Open the folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server** (the app uses `fetch` and JavaScript modules, so it needs a server).

## Pages
- **Home**: add, filter, and delete habit entries.
- **Progress**: stats and a 7-day bar chart (Chart.js).
- **About**: how to use the app.

## Technologies
HTML, CSS (grid and flexbox), JavaScript (ES modules), JSON, `fetch` with async/await, localStorage, Chart.js (CDN).

## Code organization
- `js/model.js`: data (load, save, validate, summarize)
- `js/home.js`, `js/progress.js`: page controllers and rendering
- `data/habits.json`: starter data

## Credits and AI acknowledgement
- Chart.js: https://www.chartjs.org/
- AI use (ACM-style acknowledgement): I used Claude (Anthropic) to help plan, draft, and debug parts of this code. I reviewed, tested, and edited it myself.
