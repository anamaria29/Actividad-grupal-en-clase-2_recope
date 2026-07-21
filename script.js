// Same-origin call to our own serverless function (api/precios.js), which
// relays the request to RECOPE server-side. No CORS issue, because the
// browser only ever talks to its own origin. Works locally with
// `vercel dev` and in production once deployed to Vercel.
const API_ENDPOINT = "/api/precios";

const statusEl = document.getElementById("status");
const cardGrid = document.getElementById("cardGrid");
const tableBody = document.getElementById("tableBody");
const refreshBtn = document.getElementById("refreshBtn");
const toggleGroup = document.getElementById("chartToggle");

const fmt = new Intl.NumberFormat("es-CR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const num = (v) => parseFloat(String(v).trim());

let chart = null;
let currentData = [];
let chartMode = "total";

const PALETTE = ["#22d3aa", "#4f8dff", "#f5a623", "#ff6b6b", "#c084fc", "#38bdf8", "#facc15"];

async function loadData() {
  setLoading(true);
  try {
    const res = await fetch(API_ENDPOINT, { headers: { Accept: "application/json" } });
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data?.error || `HTTP ${res.status}`);
    }
    if (!Array.isArray(data) || data.length === 0) {
      throw new Error("Respuesta vacía o inesperada");
    }

    currentData = data;
    localStorage.setItem("recope_cache", JSON.stringify({ data, ts: Date.now() }));
    renderStatus(data);
    renderCards(data);
    renderTable(data);
    renderChart(data);
  } catch (err) {
    renderError(err.message);
  } finally {
    setLoading(false);
  }
}

function setLoading(isLoading) {
  refreshBtn.classList.toggle("spinning", isLoading);
  refreshBtn.disabled = isLoading;
  if (isLoading) {
    statusEl.className = "status";
    statusEl.textContent = "Consultando /api/precios…";
    cardGrid.innerHTML = Array.from({ length: 4 }).map(() =>
      `<div class="price-card"><div class="skeleton" style="width:60%;margin-bottom:14px;"></div>
       <div class="skeleton" style="width:80%;height:28px;margin-bottom:8px;"></div>
       <div class="skeleton" style="width:40%;"></div></div>`
    ).join("");
  }
}

function renderStatus(data) {
  const updated = data[0]?.fechaupd || "—";
  statusEl.className = "status";
  statusEl.textContent = `${data.length} productos · última actualización reportada: ${updated}`;
}

function renderError(message) {
  const cached = safeGetCache();
  statusEl.className = "status error";
  statusEl.innerHTML = `No se pudo cargar la información desde <code>/api/precios</code> (${message}).
    Si estás en desarrollo local, confirmá que corriste <code>vercel dev</code> (no basta con abrir el HTML directamente).
    Si ya está desplegado, revisá los logs de la función en el dashboard de Vercel.`;

  if (cached) {
    currentData = cached.data;
    const when = new Date(cached.ts).toLocaleString("es-CR");
    renderCards(cached.data);
    renderTable(cached.data);
    renderChart(cached.data);
    statusEl.innerHTML += `<div style="margin-top:8px;">Mostrando la última copia guardada en este navegador (${when}).</div>`;
  } else {
    cardGrid.innerHTML = "";
  }
}

function safeGetCache() {
  try {
    const raw = localStorage.getItem("recope_cache");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function renderCards(data) {
  cardGrid.innerHTML = data.map((item) => `
    <div class="price-card">
      <div class="label">${item.nomprod}</div>
      <div class="value">₡${fmt.format(num(item.preciototal))}</div>
      <div class="sub">por litro · impuesto ₡${fmt.format(num(item.impuesto))}</div>
    </div>
  `).join("");
}

function renderTable(data) {
  tableBody.innerHTML = data.map(item => `
    <tr>
      <td class="prod-name">${item.nomprod}</td>
      <td>₡${fmt.format(num(item.preciototal))}</td>
      <td>₡${fmt.format(num(item.impuesto))}</td>
      <td>₡${fmt.format(num(item.precsinimp))}</td>
      <td>₡${fmt.format(num(item.margenpromedio))}</td>
      <td>${item.fechaupd || "—"}</td>
    </tr>
  `).join("");
}

function renderChart(data) {
  const labels = data.map(d => d.nomprod);
  const ctx = document.getElementById("priceChart").getContext("2d");

  const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: chartMode === "breakdown",
        labels: { color: "#eef1f8", font: { family: "Inter" } }
      },
      tooltip: {
        callbacks: {
          label: (ctx) => ` ₡${fmt.format(ctx.parsed.y)} / L`
        }
      }
    },
    scales: {
      x: {
        ticks: { color: "#8a92a6", font: { family: "Inter", size: 11 }, maxRotation: 30, minRotation: 0 },
        grid: { display: false },
        stacked: chartMode === "breakdown"
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#8a92a6", callback: (v) => "₡" + v },
        grid: { color: "rgba(255,255,255,0.06)" },
        stacked: chartMode === "breakdown"
      }
    }
  };

  const datasets = chartMode === "total"
    ? [{
        label: "Precio total",
        data: data.map(d => num(d.preciototal)),
        backgroundColor: labels.map((_, i) => PALETTE[i % PALETTE.length]),
        borderRadius: 8,
        maxBarThickness: 56
      }]
    : [
        {
          label: "Precio sin impuesto",
          data: data.map(d => num(d.precsinimp)),
          backgroundColor: "#4f8dff",
          borderRadius: { topLeft: 0, topRight: 0, bottomLeft: 6, bottomRight: 6 },
          maxBarThickness: 56
        },
        {
          label: "Impuesto",
          data: data.map(d => num(d.impuesto)),
          backgroundColor: "#22d3aa",
          borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
          maxBarThickness: 56
        }
      ];

  if (chart) chart.destroy();
  chart = new Chart(ctx, {
    type: "bar",
    data: { labels, datasets },
    options: commonOptions
  });
}

toggleGroup.addEventListener("click", (e) => {
  const btn = e.target.closest(".toggle-btn");
  if (!btn) return;
  toggleGroup.querySelectorAll(".toggle-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  chartMode = btn.dataset.mode;
  if (currentData.length) renderChart(currentData);
});

refreshBtn.addEventListener("click", loadData);

loadData();
