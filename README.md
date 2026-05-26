# DataViz Studio
**Trishield Analytics & Security**
*Built by Ayabonga*

A lightweight, multi-tab data visualisation dashboard for monitoring revenue, client activity, and cybersecurity metrics.

---

## Project Structure

```
dataviz-studio/
├── index.html                  # Main HTML entry point
├── css/
│   └── styles.css              # All styling — layout, components, dark mode
├── js/
│   └── app.js                  # Charts, tables, tab logic, CSV/JSON import
├── java/
│   └── src/main/java/com/trishield/dataviz/
│       ├── DataPoint.java      # Single chart data point model
│       ├── ChartDataset.java   # Named dataset with analytics helpers
│       ├── RevenueReport.java  # Revenue data builder & summary printer
│       └── SecurityMetrics.java# Security KPI model & summary printer
└── README.md
```

## Technologies Used

| Layer       | Technology                          |
|-------------|-------------------------------------|
| Markup      | HTML5 (semantic elements)           |
| Styling     | CSS3 (custom properties, grid, dark mode) |
| Charts      | Chart.js 4.4 (via CDN)             |
| Icons       | Tabler Icons (webfont, via CDN)     |
| Logic       | Vanilla JavaScript (ES6+)           |
| Backend     | Java 17+ (data models & reporting)  |

## Running the Frontend

Open `index.html` directly in a browser, or serve with any static server:

```bash
npx serve .
# or
python3 -m http.server 8080
```

## Running the Java Modules

```bash
cd java
javac src/main/java/com/trishield/dataviz/*.java -d out
java -cp out com.trishield.dataviz.RevenueReport
java -cp out com.trishield.dataviz.SecurityMetrics
```

## Features

- **Overview** — KPI cards, stacked revenue chart, service pie chart, client table
- **Revenue** — Monthly/quarterly trend toggle, progress bar vs annual target
- **Security** — Threat breakdown, weekly volume trend, incident log
- **Import** — Upload CSV or JSON and preview data in-browser (fully local)
- **Dark mode** — Automatic via `prefers-color-scheme`

---
© 2025 Trishield Analytics & Security
