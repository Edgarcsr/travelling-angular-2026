<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/badge/travelling-angular--2026-ffffff?font=geist&size=lg&mode=dark" />
  <source media="(prefers-color-scheme: light)" srcset="https://shieldcn.dev/badge/travelling-angular--2026-111111?font=geist&size=lg&mode=light" />
  <img alt="travelling-angular-2026" src="https://shieldcn.dev/badge/travelling-angular--2026-111111?font=geist&size=lg" />
</picture>

<p align="center">
  <img src="https://shieldcn.dev/npm/v/@angular/core.svg?label=Angular&color=e11d48&variant=branded" alt="Angular 22" />
  <img src="https://shieldcn.dev/npm/v/typescript.svg?label=TypeScript&color=3178c6&variant=branded" alt="TypeScript" />
  <img src="https://shieldcn.dev/npm/v/tailwindcss.svg?label=Tailwind&color=06b6d4&variant=branded" alt="Tailwind CSS" />
  <img src="https://shieldcn.dev/badge/json--server-gray?label=API&color=666" alt="json-server" />
  <img src="https://shieldcn.dev/npm/v/vitest.svg?label=Vitest&color=6bd47c&logo=vitest&variant=branded" alt="Vitest" />
</p>

<p align="center">
  <img src="https://shieldcn.dev/badge/build-passing-brightgreen?variant=secondary&size=xs" alt="build passing" />
  <img src="https://shieldcn.dev/github/stars/anomalyco/opencode.svg?variant=secondary&size=xs&logo=false" alt="stars" />
  <img src="https://shieldcn.dev/badge/license-MIT-blue?variant=secondary&size=xs&logo=false" alt="license" />
</p>

<p align="center">
  A modern travel discovery app built with <strong>Angular 22</strong>, featuring a gallery of places, category management, and a responsive card layout.
</p>

---

## ✨ Features

<div align="center">

| Feature | Description |
|---------|-------------|
| 🖼️ **Gallery** | Responsive grid of place cards with images, descriptions, and category badges |
| 📂 **Categories** | Create and manage travel categories (beaches, mountains, restaurants, etc.) |
| 📍 **Places** | Add new places with name, image, description, and category assignment |
| ⚡ **Lazy Loading** | Each feature route is lazy-loaded for optimal performance |
| 🌙 **Dark Mode Ready** | UI adapts to system color scheme preference |

</div>

## 🛠️ Tech Stack

<p align="center">
  <img src="https://shieldcn.dev/badge/Framework-Angular%2022-e11d48?split=true&labelColor=111&color=e11d48&font=geist" alt="Angular 22" />
  <img src="https://shieldcn.dev/badge/Language-TypeScript%206-3178c6?split=true&labelColor=111&color=3178c6&font=geist" alt="TypeScript 6" />
  <img src="https://shieldcn.dev/badge/Styling-Tailwind%20CSS%204-06b6d4?split=true&labelColor=111&color=06b6d4&font=geist" alt="Tailwind CSS 4" />
  <img src="https://shieldcn.dev/badge/API-json--server-666?split=true&labelColor=111&color=666&font=geist" alt="json-server" />
  <img src="https://shieldcn.dev/badge/Testing-Vitest-6bd47c?split=true&labelColor=111&color=6bd47c&font=geist" alt="Vitest" />
</p>

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start the API server (json-server on :3000)
npm run server

# In another terminal, start the dev server (Angular on :4200)
npm start
```

Open **http://localhost:4200/app/gallery** to explore the app.

## 📁 Project Structure

```
src/
├── app/
│   ├── app-template/       # Layout shell (header, footer, routing)
│   │   └── layout/
│   ├── pages/
│   │   ├── gallery/        # Gallery feature (lazy)
│   │   ├── categories/     # Categories CRUD (lazy)
│   │   └── places/         # Places form (lazy)
│   ├── app.ts
│   └── app.routes.ts
├── index.html
├── main.ts
└── styles.css
```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start Angular dev server on `:4200` |
| `npm run server` | Start json-server API on `:3000` |
| `npm run build` | Production build |
| `npm test` | Run unit tests with Vitest |
| `npm run watch` | Watch mode for development |

## 🧱 Architecture

- **Standalone components** — Angular 20+ default, no NgModules needed for components
- **Signals** — Reactive state management with `signal()`, `computed()`, and `toSignal()`
- **Reactive Forms** — Type-safe forms with `FormGroup` and `FormControl`
- **Lazy Loading** — Feature modules loaded on demand via `loadChildren`
- **Tailwind CSS 4** — Utility-first styling with the latest PostCSS pipeline

## 📸 Gallery Preview

The gallery displays places in a responsive grid (1–4 columns) with:

- Full-bleed images with hover zoom effect
- Category badge (color-coded pill)
- Description with line-clamp truncation
- Empty state message when no places exist

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

---

<p align="center">
  <sub>Built with ❤️ using Angular 22 · TypeScript 6 · Tailwind CSS 4</sub>
</p>
