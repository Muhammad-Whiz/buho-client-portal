#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════
   BÚHO CLIENT PORTAL — server.js
   Zero-dependency HTTP server (pure Node standard library).
   Serves the dashboard + a JSON API for projects, invoices,
   files and messages. White-label: edit config.brand.
   Works on Linux, macOS and Windows.
   ═══════════════════════════════════════════════════════════ */
"use strict";

const http = require("http");
const fs = require("fs");
const path = require("path");

/* ── White-label brand config (edit this and it's YOURS) ── */
const config = {
  brand: {
    name: "Búho Studio",
    accent: "#8B5CF6",
    tagline: "Tu proyecto, en tiempo real",
    support: "hola@buho.studio",
  },
  port: process.env.PORT || 4173,
};

/* ── In-memory data (swap for a DB when you grow) ── */
const db = {
  projects: [
    { id: 1, name: "Rediseño web — Estudio Plata", phase: "Diseño UI",  progress: 68, due: "2026-01-15", status: "on-track" },
    { id: 2, name: "E-commerce — Café ORIGEN",    phase: "Checkout ABITAB", progress: 42, due: "2026-02-02", status: "on-track" },
    { id: 3, name: "SEO técnico — Clínica Sur",   phase: "Auditoría",   progress: 85, due: "2026-01-08", status: "review" },
    { id: 4, name: "Landing — Inmobiliaria Ríos", phase: "Esperando contenidos", progress: 12, due: "2026-02-20", status: "blocked" },
  ],
  invoices: [
    { id: "INV-2026-014", concept: "Retainer mensual — Enero",  amount: 48000, status: "paid",    date: "2026-01-02" },
    { id: "INV-2026-015", concept: "Rediseño web — 2do hito",   amount: 62000, status: "pending", date: "2026-01-10" },
    { id: "INV-2026-016", concept: "Pack mantenimiento Q1",     amount: 26000, status: "draft",   date: "2026-01-18" },
  ],
  files: [
    { name: "estudio-plata-v3.fig",       size: "18.2 MB", date: "2026-01-06", kind: "figma" },
    { name: "cafe-origen-checkout.pdf",   size: "1.1 MB",  date: "2026-01-09", kind: "pdf" },
    { name: "acta-reunion-04-enero.docx", size: "240 KB",  date: "2026-01-12", kind: "doc" },
  ],
  messages: [
    { from: "Búho Studio", text: "Subimos la v3 del diseño. Mirá la nueva sección de menú 👀", time: "09:12" },
    { from: "Vos",         text: "¿El checkout ya soporta pagos por Redpagos?", time: "09:31" },
    { from: "Búho Studio", text: "Sí — ABITAB y Redpagos quedan listos para el hito 2.", time: "09:34" },
  ],
};

/* ── Helpers ── */
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css":  "text/css; charset=utf-8",
  ".js":   "text/javascript; charset=utf-8",
  ".svg":  "image/svg+xml",
  ".png":  "image/png",
  ".json": "application/json",
  ".ico":  "image/x-icon",
};

function sendJSON(res, code, data) {
  const body = JSON.stringify(data, null, 2);
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function serveStatic(res, urlPath) {
  const safe = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, "");
  const file = path.join(__dirname, "public", safe === "/" ? "index.html" : safe);
  if (!file.startsWith(path.join(__dirname, "public"))) {
    res.writeHead(403); return res.end("Forbidden");
  }
  fs.readFile(file, (err, buf) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
      return res.end("<h1 style='font-family:Georgia'>404 — el búho no encontró esta página</h1>");
    }
    res.writeHead(200, { "Content-Type": MIME[path.extname(file)] || "application/octet-stream" });
    res.end(buf);
  });
}

/* ── Server ── */
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname === "/api/config")   return sendJSON(res, 200, config.brand);
  if (url.pathname === "/api/projects") return sendJSON(res, 200, db.projects);
  if (url.pathname === "/api/invoices") return sendJSON(res, 200, db.invoices);
  if (url.pathname === "/api/files")    return sendJSON(res, 200, db.files);
  if (url.pathname === "/api/messages") return sendJSON(res, 200, db.messages);

  if (url.pathname === "/api/messages" && req.method === "POST") {
    let raw = "";
    req.on("data", (c) => (raw += c));
    req.on("end", () => {
      try {
        const { text } = JSON.parse(raw);
        if (!text || typeof text !== "string") throw new Error("bad payload");
        db.messages.push({ from: "Vos", text, time: new Date().toTimeString().slice(0, 5) });
        return sendJSON(res, 201, db.messages);
      } catch {
        return sendJSON(res, 400, { error: "Cuerpo inválido. Envía { text: string }" });
      }
    });
    return;
  }

  serveStatic(res, url.pathname);
});

server.listen(config.port, () => {
  console.log("");
  console.log("  🦉  " + config.brand.name + " — portal de clientes");
  console.log("  →  http://localhost:" + config.port);
  console.log("  →  white-label: editá config.brand en server.js");
  console.log("");
});
