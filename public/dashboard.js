/* BÚHO CLIENT PORTAL — dashboard.js · vanilla, no frameworks */
"use strict";

const $ = (s) => document.querySelector(s);
const fmtMoney = (n) => "$U " + n.toLocaleString("es-UY");
const statusEs = { "on-track": "en tiempo", review: "en revisión", blocked: "bloqueado", paid: "pagada", pending: "pendiente", draft: "borrador" };
const fileIcons = { figma: "🎨", pdf: "📕", doc: "📄", img: "🖼️" };

async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(url + " → " + r.status);
  return r.json();
}

/* ── brand (white-label) ── */
getJSON("/api/config").then((b) => {
  $("#brandName").textContent = b.name;
  $("#brandTagline").textContent = b.tagline;
  $("#brandSupport").textContent = b.support;
  document.title = b.name + " — Portal de clientes";
  document.documentElement.style.setProperty("--accent", b.accent);
}).catch(() => {});

/* ── projects ── */
getJSON("/api/projects").then((projects) => {
  $("#kpiProjects").textContent = projects.length;
  $("#kpiOnTrack").textContent = projects.filter(p => p.status === "on-track").length;
  $("#kpiBlocked").textContent = projects.filter(p => p.status === "blocked").length;
  const avg = Math.round(projects.reduce((s, p) => s + p.progress, 0) / projects.length);
  $("#kpiAvg").textContent = avg + "%";

  const cards = $("#projectCards");
  cards.innerHTML = projects.map((p) => `
    <article class="card">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <h3>${p.name}</h3>
        <span class="pill ${p.status}">${statusEs[p.status] || p.status}</span>
      </div>
      <p class="phase">${p.phase} · entrega ${new Date(p.due + "T12:00").toLocaleDateString("es-UY", { day: "numeric", month: "long" })}</p>
      <div class="progress"><i style="width:0" data-w="${p.progress}"></i></div>
      <div class="meta"><span>avance ${p.progress}%</span><span>#${String(p.id).padStart(3, "0")}</span></div>
    </article>`).join("");
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.querySelectorAll(".progress i").forEach(i => (i.style.width = i.dataset.w + "%"));
  }));
});

/* ── invoices ── */
getJSON("/api/invoices").then((rows) => {
  $("#invoiceRows").innerHTML = rows.map((r) => `
    <tr>
      <td><b>${r.id}</b></td><td>${r.concept}</td>
      <td>${new Date(r.date + "T12:00").toLocaleDateString("es-UY")}</td>
      <td>${fmtMoney(r.amount)}</td>
      <td><span class="pill ${r.status}">${statusEs[r.status]}</span></td>
    </tr>`).join("");
});

/* ── files ── */
getJSON("/api/files").then((files) => {
  $("#fileList").innerHTML = files.map((f) => `
    <div class="file">
      <div class="icon">${fileIcons[f.kind] || "📁"}</div>
      <b>${f.name}</b>
      <small>${f.size} · ${new Date(f.date + "T12:00").toLocaleDateString("es-UY")}</small>
    </div>`).join("");
});

/* ── messages ── */
function renderMessages(list) {
  $("#chatList").innerHTML = list.map((m) => `
    <div class="msg ${m.from === "Vos" ? "me" : "them"}">
      <b>${m.from} · ${m.time}</b>${m.text}
    </div>`).join("");
  $("#chatList").scrollTop = $("#chatList").scrollHeight;
}
getJSON("/api/messages").then(renderMessages);

$("#chatForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = $("#chatInput");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  try {
    const list = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    }).then((r) => r.json());
    renderMessages(list);
  } catch {
    input.value = text;
  }
});

/* ── view switching ── */
const viewTitles = { proyectos: "Proyectos", facturas: "Facturas", archivos: "Archivos", mensajes: "Mensajes" };
document.querySelectorAll(".side nav a").forEach((a) => {
  a.addEventListener("click", () => {
    document.querySelectorAll(".side nav a").forEach((x) => x.classList.remove("active"));
    a.classList.add("active");
    const view = a.dataset.view;
    document.querySelectorAll(".view").forEach((v) => v.classList.add("hidden"));
    $("#view-" + view).classList.remove("hidden");
    $("#viewTitle").textContent = viewTitles[view];
  });
});
