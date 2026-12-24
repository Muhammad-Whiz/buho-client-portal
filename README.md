<div align="center">

<img src="docs/banner.svg" alt="Búho Client Portal" width="100%"/>

<img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=600&size=22&duration=2600&pause=1100&color=A78BFA&center=true&vCenter=true&random=false&width=780&height=40&lines=Tu+proyecto%2C+en+tiempo+real.;The+white-label+client+portal+agencies+actually+want.;Pure+Node.+Zero+dependencies.+Zero+excuses." alt="typing"/>

[![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS%20%7C%20Windows-8B5CF6?style=for-the-badge&logo=github&logoColor=white)](#)
[![Node](https://img.shields.io/badge/node-%3E%3D14-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](#)
[![Deps](https://img.shields.io/badge/npm%20dependencies-zero-success?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/license-MIT-F5C04E?style=for-the-badge)](#)

</div>

---

## 🦉 Client Portal — the "where is my project?" killer

Every agency dies a little inside when a client emails *"¿cómo va mi página?"* at 11 pm.
This portal answers it **permanently**: a branded self-service dashboard where clients see project progress, invoices, files and a live chat — in your colors, with your name, with your voice.

Built for **Búho**, the Montevideo agency that white-labels everything.

### What's inside

| View | What the client sees |
|---|---|
| **Proyectos** | KPI strip + progress cards with animated bars, status pills (`en tiempo / en revisión / bloqueado`) |
| **Facturas** | Invoice table with `$U` Uruguayan pesos, status: pagada / pendiente / borrador |
| **Archivos** | Delivery board — Figma, PDFs, actas — with hover lift |
| **Mensajes** | Real chat — messages persist to the server via `POST /api/messages` |

### Zero dependencies, seriously

The server is **pure Node standard library** — `http`, `fs`, `path`. No npm install. No build. No vulnerability audits. It runs on any machine with Node ≥ 14 (Linux, macOS, Windows).

### Quickstart

```bash
# Linux / macOS
git clone https://github.com/Muhammad-Whiz/buho-client-portal
cd buho-client-portal
./start.sh            # → http://localhost:4173
```

```powershell
# Windows
git clone https://github.com/Muhammad-Whiz/buho-client-portal
cd buho-client-portal
.\start.bat           # → http://localhost:4173
```

```bash
# or manually, any OS:
node server.js
```

### The API

| Endpoint | Method | Returns |
|---|---|---|
| `/api/config` | GET | brand (name, accent, tagline, support) |
| `/api/projects` | GET | project list with progress + status |
| `/api/invoices` | GET | invoice list |
| `/api/files` | GET | delivered files |
| `/api/messages` | GET / POST | chat thread (POST body: `{ "text": "..." }`) |

### White-label in 60 seconds

Open `server.js`, edit one object:

```js
const config = {
  brand: {
    name: "Your Agency Name",      // ← shows in sidebar + title
    accent: "#8B5CF6",             // ← recolors the whole UI live
    tagline: "Tu proyecto, en tiempo real",
    support: "hola@your-agency.com",
  },
  port: 4173,
};
```

Restart. The portal is now **yours**. That's the whole white-label story.

### Structure

```
buho-client-portal/
├── server.js               # zero-dep HTTP server + JSON API (~120 lines)
├── public/
│   ├── index.html          # dashboard shell
│   ├── dashboard.css       # night-violet design system
│   └── dashboard.js        # data fetching + rendering + chat
├── docs/banner.svg         # animated README banner
├── start.sh / start.bat
├── package.json
└── LICENSE                 # MIT
```

### Roadmap

- [x] Dashboard with live progress bars
- [x] Invoice table with es-UY money format
- [x] File delivery board
- [x] Chat that persists server-side
- [ ] Per-client auth (JWT) — planned
- [ ] SQLite persistence — planned

---

<div align="center">

**Part of the [Búho Labs collection](https://github.com/Muhammad-Whiz) — 12 signature products from Montevideo.**

</div>
