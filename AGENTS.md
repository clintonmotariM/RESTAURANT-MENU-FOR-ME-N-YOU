# HIVE Restaurant Management System — Agent Guide

> **Project language:** All code comments and documentation are written in English.
> **Read this first** if you are an AI coding agent touching this codebase.

---

## 1. Project Overview

**HIVE** is a full-stack web application for restaurant operations. It provides four role-based interfaces inside a single React SPA:

| Route | Role | Purpose |
|-------|------|---------|
| `/` | **Customer (Client)** | QR-based table session → browse menu → cart → order → pay (M-Pesa / card / cash) |
| `/waiter` | **Waiter** | Table management, order taking, order-status tracking |
| `/kds` | **Kitchen Display System** | Real-time order queue, station-based prep tracking, stale alerts |
| `/manager` | **Manager** | Sales analytics, staff/shift/attendance management, inventory, task assignments, system settings |

The app is designed for **multi-location** support (single location seeded by default) and runs in a **Docker container** on Node.js 20 in production.

### 1.1 Repository Layout

```
/
├── AGENTS.md                 ← You are here
├── HIVE/
│   ├── app/                  ← Main application (this is the working codebase)
│   │   ├── api/              ← Backend (Hono + tRPC)
│   │   ├── src/              ← Frontend (React + Vite)
│   │   ├── db/               ← Drizzle schema, relations, migrations, seed
│   │   ├── contracts/        ← Shared types / errors used by both FE and BE
│   │   ├── package.json
│   │   ├── vite.config.ts
│   │   ├── tsconfig.json
│   │   ├── drizzle.config.ts
│   │   ├── Dockerfile
│   │   └── ...
│   └── homepage.png
├── SPEC 0/                   ← Design specification documents (reference only)
│   ├── Client side.jsx
│   ├── HiveKDS.jsx
│   ├── HiveManagerDashboard.jsx
│   ├── HiveWaiterApp.jsx
│   ├── client backend and supabase.txt
│   ├── KDS backend and supabase.txt
│   ├── Maneger.txt
│   └── waiter backend and supabase.txt
└── HIVE.zip                  ← Archive of the app/ folder (do not edit directly)
```

> **Important:** The files under `SPEC 0/` describe an *earlier design* that targeted Supabase / PostgreSQL / Vercel Edge / Cloudflare R2. The **actual implementation** in `HIVE/app/` uses **MySQL**, **Drizzle ORM**, **Hono**, **tRPC**, and a **self-hosted/Docker** architecture. Treat the specs as visual/functional reference, not as the live architecture.

---

## 2. Technology Stack

### 2.1 Frontend

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | React | 19.x |
| Language | TypeScript | ~5.9 |
| Bundler / Dev server | Vite | 7.2 |
| Router | `react-router` | 7.x (`HashRouter`) |
| Styling | Tailwind CSS | 3.4 |
| Component library | shadcn/ui (Radix primitives) | — |
| Forms & validation | `react-hook-form` + `zod` | latest |
| Icons | `lucide-react` | — |
| Charts | `recharts` | — |
| State / Server cache | TanStack Query (`@tanstack/react-query`) | 5.x |
| RPC client | tRPC React (`@trpc/react-query`) | 11.x |
| Serialization | `superjson` | — |

### 2.2 Backend

| Layer | Technology | Version |
|-------|------------|---------|
| HTTP framework | Hono | 4.8 |
| Node server | `@hono/node-server` | — |
| API layer | tRPC (`@trpc/server`) | 11.x |
| Dev integration | `@hono/vite-dev-server` | — |
| ORM | Drizzle ORM | 0.45 |
| Migration tool | Drizzle Kit | 0.31 |
| DB driver | `mysql2` | — |
| Env loader | `dotenv` | — |

### 2.3 Database

- **Engine:** MySQL (Drizzle configured in **PlanetScale** compatibility mode).
- **Connection:** Single singleton `mysql2` connection via `drizzle()` in `api/queries/connection.ts`.
- **Schema:** 27 tables covering locations, tables, customers, menu (categories, items, sizes, modifiers), orders (orders, items, modifiers), staff (staff, shifts, sessions, attendance), tasks, kitchen stations, metrics, settings, M-Pesa logs, inventory, and carts.

---

## 3. Build & Runtime Architecture

### 3.1 Development

```bash
cd HIVE/app
npm install
npm run dev          # Vite dev server on :3000 + Hono API mounted at /api/trpc
```

Vite serves the React frontend. The `@hono/vite-dev-server` plugin mounts the Hono app (`api/boot.ts`) so that tRPC requests at `/api/trpc/*` hit the backend without a separate process.

### 3.2 Production Build

```bash
npm run build
```

This runs two steps sequentially:

1. `vite build` → outputs the React SPA to `dist/public/`.
2. `esbuild api/boot.ts --platform=node --bundle --format=esm --outdir=dist …` → outputs the Node backend to `dist/boot.js`.

### 3.3 Production Runtime

```bash
npm start            # NODE_ENV=production node dist/boot.js
```

In production the Hono app:

1. Serves the tRPC API at `/api/trpc/*`.
2. Serves static files from `dist/public/` via `@hono/node-server/serve-static`.
3. Falls back to `index.html` for unmatched HTML requests (SPA routing).

### 3.4 Docker

A multi-stage `Dockerfile` is provided:

- `base` → `deps` (cached `npm ci`) → `build` (`npm run build`) → `production` (copies `node_modules`, `dist`, `package.json`, `.env`).
- Exposes port `3000`.
- **Note:** The Dockerfile contains hard-coded proxy settings (`172.23.0.4:2003`) and a custom npm registry (`npm.mirrors.msh.team`). These are environment-specific and will likely need to be removed or parameterised for external deployment.

---

## 4. Code Organisation

### 4.1 Path Aliases

Defined in `vite.config.ts`, `tsconfig.json`, and `vitest.config.ts`:

| Alias | Resolves to |
|-------|-------------|
| `@/` | `./src/` |
| `@contracts/` | `./contracts/` |
| `@db/` or `db/` | `./db/` |

### 4.2 Backend (`api/`)

```
api/
├── boot.ts              ← Hono app entry point; mounts tRPC; starts node-server in prod
├── router.ts            ← Composes all tRPC routers into AppRouter
├── context.ts           ← tRPC context factory (req, resHeaders)
├── middleware.ts        ← tRPC init (superjson transformer, publicQuery procedure)
├── lib/
│   ├── env.ts           ← Typed env loader (APP_ID, APP_SECRET, DATABASE_URL)
│   ├── http.ts          ← HTTP helpers
│   └── vite.ts          ← serveStaticFiles helper for production
├── queries/
│   └── connection.ts    ← Drizzle singleton (PlanetScale mode)
└── routers/
    ├── menu.ts          ← Categories, items by category, single item
    ├── order.ts         ← Create order, get order, orders by session
    ├── session.ts       ← Create/validate customer session; list tables
    ├── waiter.ts        ← Waiter-specific operations
    ├── kds.ts           ← Kitchen display operations
    └── manager.ts       ← Manager dashboard data & mutations
```

All tRPC routers currently use `publicQuery` — there is **no global auth middleware** in `middleware.ts`. Authentication checks (e.g. staff PIN validation) are performed inline inside individual routers.

### 4.3 Frontend (`src/`)

```
src/
├── main.tsx             ← React root render (StrictMode + HashRouter + TRPCProvider)
├── App.tsx              ← Route definitions + preview navigation bar (dev/preview)
├── index.css            ← Tailwind directives + global styles
├── App.css              ← App-level styles
├── pages/
│   ├── client.tsx       ← Customer PWA (menu, cart, checkout)
│   ├── waiter.tsx       ← Waiter interface
│   ├── kds.tsx          ← Kitchen display
│   └── manager.tsx      ← Manager dashboard
├── components/ui/       ← 40+ shadcn/ui components (Button, Card, Dialog, Form, Table, etc.)
├── providers/
│   └── trpc.tsx         ← tRPC + TanStack Query client setup
├── hooks/
│   └── use-mobile.ts    ← Mobile detection hook
├── lib/
│   └── utils.ts         ← cn() helper (clsx + tailwind-merge)
└── styles/
    └── client.css       ← Customer-page specific CSS
```

### 4.4 Database (`db/`)

```
db/
├── schema.ts            ← Drizzle MySQL table definitions (27 tables)
├── relations.ts         ← Drizzle relations (one/many) for query convenience
├── seed.ts              ← Seed script: location, tables, categories, menu, staff, stations, settings
├── seed-sql.cjs         ← SQL alternative seed
├── drop_all.sql         ← Teardown script
└── migrations/          ← Drizzle Kit migration output (`.gitkeep` only; generate on demand)
```

### 4.5 Shared Contracts (`contracts/`)

- `errors.ts` — AppError type and factory (`Errors.badRequest`, `unauthorized`, `forbidden`, `notFound`, `internal`).
- `types.ts` — Re-exports from errors (extend as needed for cross-boundary types).

---

## 5. Available Scripts

Run all commands from `HIVE/app/`.

| Command | What it does |
|---------|--------------|
| `npm run dev` | Start Vite dev server with integrated Hono API (:3000) |
| `npm run build` | Build SPA + bundle API for production |
| `npm run start` | Run production server (`dist/boot.js`) |
| `npm run preview` | Preview the production Vite build |
| `npm run check` | Type-check all TS projects (`tsc -b`) |
| `npm run lint` | ESLint over `.ts` / `.tsx` |
| `npm run format` | Prettier write over entire project |
| `npm run test` | Vitest run (backend tests only) |
| `npm run db:generate` | Generate Drizzle migration SQL |
| `npm run db:migrate` | Run pending Drizzle migrations |
| `npm run db:push` | Push schema changes directly (dev convenience) |

### 5.1 Seeding the Database

```bash
npx tsx db/seed.ts
```

This creates a demo location (*The Hive – Nairobi*), 8 tables, 3 menu categories, 10 menu items with sizes/modifiers, 5 staff members, kitchen stations, KDS settings, and system settings.

---

## 6. Environment Variables

Copy `.env.example` to `.env` and fill in:

```bash
# ── Backend ─────────────────────────────────────────────────────
APP_ID=                   # Application identifier
APP_SECRET=               # Secret used for JWT signing

# ── Database ───────────────────────────────────────────────────
DATABASE_URL=             # MySQL connection string
                          # Format: mysql://user:pass@host:port/db
```

`APP_SECRET` and `APP_ID` are validated at startup in production (`env.ts` throws if missing when `NODE_ENV=production`).

---

## 7. Code Style Guidelines

- **Modules:** ESM everywhere (`"type": "module"`).
- **Imports:** Prefer path aliases (`@/components/ui/button`, `@db/schema`).
- **Components:** Function components, no default export rule enforced. shadcn/ui components live in `src/components/ui/` and are imported via `@/components/ui/<name>`.
- **Styling:** Tailwind utility classes for layout; inline `<style>` blocks or `.css` files are used heavily in the role-based pages (`client.tsx`, `manager.tsx`, etc.) for complex animations and theming.
- **Types:** Strict TypeScript. Three project references: `tsconfig.app.json` (React), `tsconfig.node.json` (Vite/config), `tsconfig.server.json` (API).
- **Formatting:** Prettier is configured. Run `npm run format` before committing.

---

## 8. Testing

- **Runner:** Vitest.
- **Config:** `vitest.config.ts`.
- **Scope:** Backend only (`api/**/*.test.ts`, `api/**/*.spec.ts`).
- **Environment:** `node`.

There are **no frontend tests** in the current setup.

---

## 9. Security Considerations

1. **All tRPC procedures are public.** There is no global authentication middleware. Any endpoint added to a router is accessible without a session token. Add inline auth checks (PIN, JWT, etc.) inside mutations/queries that need protection.
2. **Staff PINs** in the seed are stored as plain strings (`pinHash: "1234"`). The production `waiter.ts` / `manager.ts` routers should hash PINs (bcrypt/Argon2) before comparison.
3. **APP_SECRET** is used for JWT signing. Keep it long, random, and out of source control.
4. **Body limit** is set to 50 MB in Hono (`bodyLimit`). Adjust if you expect larger uploads.
5. **M-Pesa integration** stores callback payloads and idempotency keys in `mpesaCallbackLogs` / `mpesaIdempotencyKeys`. Ensure the callback endpoint is validated against Safaricom signatures in production.
6. **CORS / Credentials:** The tRPC client is configured with `credentials: "include"`. If the frontend and API are served from different origins in production, configure Hono CORS middleware accordingly.

---

## 10. Common Patterns & Gotchas

### 10.1 JSON Columns

MySQL JSON columns are returned as strings by `mysql2`. The codebase manually parses them in query resolvers:

```ts
filterTags: c.filterTags ? JSON.parse(c.filterTags as string) : [],
dietaryTags: item.dietaryTags ? JSON.parse(item.dietaryTags as string) : [],
```

When writing new queries that touch JSON fields, apply the same parse pattern.

### 10.2 Decimal Columns

Drizzle `decimal` fields are returned as strings. The API layer converts them to `Number` for the frontend:

```ts
price: Number(item.price),
subtotal: Number(order.subtotal),
```

### 10.3 Database Connection Singleton

`getDb()` in `api/queries/connection.ts` lazily initialises one Drizzle instance. Do **not** create multiple connections; import `getDb()` and call it inside each tRPC resolver.

### 10.4 Adding a New tRPC Router

1. Create `api/routers/<name>.ts` using `createRouter` and `publicQuery` from `../middleware`.
2. Import and attach it in `api/router.ts`.
3. The frontend automatically gets typed access via `trpc.<name>.<procedure>.useQuery()` because `AppRouter` type flows through `src/providers/trpc.tsx`.

### 10.5 shadcn/ui Components

The project uses a custom `components.json` setup. If you need to add a new shadcn/ui component, follow the standard CLI pattern (e.g. `npx shadcn add <component>`) ensuring the output lands in `src/components/ui/`.

---

## 11. Deployment Checklist

- [ ] Set `APP_ID`, `APP_SECRET`, `DATABASE_URL` in `.env`.
- [ ] Run `npm run db:push` or `npm run db:migrate` to sync the schema.
- [ ] Run `npx tsx db/seed.ts` if you need demo data.
- [ ] Update/remove hard-coded proxy settings in `Dockerfile` if building outside the original network.
- [ ] `docker build -t hive . && docker run -p 3000:3000 hive`

---

*Last updated: 2026-04-21*
