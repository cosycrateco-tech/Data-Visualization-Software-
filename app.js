/**
 * DataViz Studio — Trishield Analytics & Security
 * Author: Ayabonga | Trishield Analytics
 * File: app.js
 * Description: Main application logic — charts, tables, tab switching, file import
 */

/* ============================================================
   DATA
   ============================================================ */

const CLIENTS = [
  { name: 'FinTech SA',      sector: 'Finance',     services: 'Cyber + AI',   value: 'R78K', status: 'active'   },
  { name: 'MedCorp KZN',     sector: 'Healthcare',  services: 'Data Eng',     value: 'R54K', status: 'active'   },
  { name: 'RetailChain GP',  sector: 'Retail',      services: 'Cyber',        value: 'R42K', status: 'active'   },
  { name: 'GovDept WC',      sector: 'Government',  services: 'All services', value: 'R91K', status: 'pending'  },
  { name: 'StartupHub JHB',  sector: 'Tech',        services: 'AI Eng',       value: 'R29K', status: 'inactive' },
];

const MONTHS = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr'];

const REVENUE_DATA = {
  monthly:   [70, 82, 85, 95, 100, 109, 118, 148],
  quarterly: [237, 304, 376],
};

const REVENUE_LABELS = {
  monthly:   MONTHS,
  quarterly: ['Q3 2024', 'Q4 2024', 'Q1 2025'],
};

/* ============================================================
   CHART INSTANCES
   ============================================================ */

let trendChartInstance = null;

/* ============================================================
   INIT
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  renderClientTable();
  initRevenueStackedChart();
  initPieChart();
  initTrendChart();
  initThreatChart();
  initThreatVolChart();
  setFooterTime();
});

/* ============================================================
   CLIENT TABLE
   ============================================================ */

function renderClientTable() {
  const tbody = document.getElementById('clientTable');
  CLIENTS.forEach(c => {
    const statusClass = c.status === 'active' ? 's-active'
                      : c.status === 'pending' ? 's-pending' : 's-inactive';
    const label = c.status.charAt(0).toUpperCase() + c.status.slice(1);
    tbody.innerHTML += `
      <tr>
        <td>${c.name}</td>
        <td>${c.sector}</td>
        <td>${c.services}</td>
        <td style="font-weight:600">${c.value}</td>
        <td><span class="dv-status ${statusClass}">${label}</span></td>
      </tr>`;
  });
}

/* ============================================================
   CHARTS
   ============================================================ */

function initRevenueStackedChart() {
  new Chart(document.getElementById('revenueChart'), {
    type: 'bar',
    data: {
      labels: MONTHS,
      datasets: [
        { label: 'Cybersecurity',    data: [38,42,40,45,50,52,55,62], backgroundColor: '#1D9E75', stack: 'a' },
        { label: 'Data Engineering', data: [22,28,30,32,30,35,38,44], backgroundColor: '#378ADD', stack: 'a' },
        { label: 'AI Engineering',   data: [10,12,15,18,20,22,25,28], backgroundColor: '#7F77DD', stack: 'a' },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { ticks: { callback: v => 'R' + v + 'K' } },
      },
    },
  });
}

function initPieChart() {
  new Chart(document.getElementById('pieChart'), {
    type: 'doughnut',
    data: {
      labels: ['Cybersecurity', 'Data Eng', 'AI Eng'],
      datasets: [{ data: [45, 32, 23], backgroundColor: ['#1D9E75', '#378ADD', '#7F77DD'], borderWidth: 0 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      cutout: '60%',
    },
  });
}

function initTrendChart() {
  trendChartInstance = new Chart(document.getElementById('trendChart'), {
    type: 'line',
    data: {
      labels: REVENUE_LABELS.monthly,
      datasets: [{
        label: 'Revenue',
        data: REVENUE_DATA.monthly,
        borderColor: '#1D9E75',
        backgroundColor: 'rgba(29,158,117,0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#1D9E75',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false } },
        y: { ticks: { callback: v => 'R' + v + 'K' } },
      },
    },
  });
}

function initThreatChart() {
  new Chart(document.getElementById('threatChart'), {
    type: 'doughnut',
    data: {
      labels: ['Phishing', 'Malware', 'Brute Force', 'Other'],
      datasets: [{ data: [38, 27, 21, 14], backgroundColor: ['#D85A30','#7F77DD','#378ADD','#888780'], borderWidth: 0 }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      cutout: '55%',
    },
  });
}

function initThreatVolChart() {
  new Chart(document.getElementById('threatVolChart'), {
    type: 'line',
    data: {
      labels: ['W1','W2','W3','W4','W5','W6','W7','W8'],
      datasets: [{
        label: 'Threats',
        data: [120,145,98,200,175,160,190,210],
        borderColor: '#D85A30',
        backgroundColor: 'rgba(216,90,48,0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#D85A30',
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { x: { grid: { display: false } } },
    },
  });
}

/* ============================================================
   TAB SWITCHING
   ============================================================ */

function switchTab(id, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.dv-tab').forEach(t => t.classList.remove('active'));
  document.getElementById('panel-' + id).classList.add('active');
  btn.classList.add('active');
}

/* ============================================================
   REVENUE PERIOD TOGGLE
   ============================================================ */

function updateRevChart() {
  const period = document.getElementById('periodSelect').value;
  trendChartInstance.data.labels = REVENUE_LABELS[period];
  trendChartInstance.data.datasets[0].data = REVENUE_DATA[period];
  trendChartInstance.update();
}

/* ============================================================
   FILE IMPORT (CSV / JSON)
   ============================================================ */

function handleFile(input) {
  const file = input.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = e => {
    const status  = document.getElementById('importStatus');
    const preview = document.getElementById('importPreview');
    const table   = document.getElementById('previewTable');

    try {
      let rows = [];

      if (file.name.endsWith('.json')) {
        const json = JSON.parse(e.target.result);
        rows = Array.isArray(json) ? json : [json];
      } else {
        const lines   = e.target.result.trim().split('\n');
        const headers = lines[0].split(',');
        rows = lines.slice(1).map(line => {
          const values = line.split(',');
          return headers.reduce((obj, h, i) => {
            obj[h.trim()] = values[i]?.trim();
            return obj;
          }, {});
        });
      }

      if (!rows.length) { status.textContent = 'No data found.'; return; }

      const keys = Object.keys(rows[0]);
      table.innerHTML =
        '<thead><tr>' + keys.map(k => `<th>${k}</th>`).join('') + '</tr></thead>' +
        '<tbody>' + rows.slice(0, 8).map(r =>
          '<tr>' + keys.map(k => `<td>${r[k] ?? ''}</td>`).join('') + '</tr>'
        ).join('') + '</tbody>';

      status.innerHTML = `<span style="color:#1D9E75">&#x2713; Loaded ${rows.length} rows from <strong>${file.name}</strong></span>`;
      preview.style.display = 'block';

    } catch {
      status.innerHTML = '<span style="color:#D85A30">&#x2715; Could not parse file. Please use valid CSV or JSON.</span>';
    }
  };

  reader.readAsText(file);
}

/* ============================================================
   FOOTER TIMESTAMP
   ============================================================ */

function setFooterTime() {
  document.getElementById('footerTime').textContent =
    new Date().toLocaleString('en-ZA', { dateStyle: 'medium', timeStyle: 'short' });
}
