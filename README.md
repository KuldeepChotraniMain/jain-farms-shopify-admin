# Jain Farms Admin

A single admin panel for iOS, Android, and web — built with **React**,
**Ant Design (antd)**, and **Redux Toolkit**.

## Modules

| Area | Route | Notes |
|---|---|---|
| Dashboard | `/` | Stat cards, overview chart, accuracy gauge, contacts table |
| Product Management | `/products` | Full CRUD, category, price, MRP, stock, tax class |
| Product Sorting | `/products/sorting` | Drag-and-drop display order, filterable by category |
| Category Management | `/categories` | CRUD, sort order, active/inactive |
| Inventory Management | `/inventory` | Stock levels with progress indicator |
| Customer Management | `/customers` | CRUD, spend, wallet balance, block/unblock |
| Wallet Management | `/wallet` | Transaction ledger + credit/debit/cashback/refund adjustments |
| Pin Code Management | `/pincodes` | Serviceable areas, zones, **cut-off time attribute**, slot interval |
| Order Management | `/orders` | Paginated table incl. delivery date/slot/pin code, payment & fulfillment status |
| Delivery Management | `/delivery` | Delivery partners, delivery slots, and the **delivery date feature** settings (same-day/next-day, days in advance) |
| Discounts | `/discounts` | Order-wise, product-wise, pin-code-wise, payment-mode-wise, and referral discounts |
| Notifications | `/notifications` | Instant or scheduled, push/email/WhatsApp |
| Message Templates | `/templates` | Per-transaction-event Email/SMS/WhatsApp templates |
| Marketing Tools | `/marketing` | Cross-channel campaign planner |
| Banners | `/banners` | Home/app-launch banners with image preview and sort order |
| Tax Management | `/tax` | Inclusive/exclusive default mode + per-category tax rates |
| Reports | `/reports` | Order data table with CSV download |

## Stack

- React 19 + Vite
- Ant Design (antd) v6
- Redux Toolkit + React Redux
- React Router v7 (protected routes)
- Axios (API client with interceptors)
- Recharts (dashboard chart)
- @dnd-kit (drag-and-drop product sorting)
- axios-mock-adapter (demo backend — see below)

## Getting started

```bash
npm install
npm run dev
```

You'll land on `/login`.

**Demo credentials**

```
email:    tusheronno@gmail.com
password: password123
```

## Connecting a real backend

Everything currently runs against an in-memory mock backend
(`src/mock/mockServer.js`) so the app works with no server at all —
every Add/Edit/Delete action actually mutates the in-memory data for the
session. To connect a real API:

1. In `.env`, set:
   ```
   VITE_API_BASE_URL=https://your-real-api.com/v1
   VITE_USE_MOCK_API=false
   ```
2. Implement the same routes the mock does. Every module follows one of
   two shapes:
   - **Simple CRUD list** (pincodes, notifications, templates, campaigns,
     banners, discounts, tax rates, delivery partners/slots):
     `GET /<resource>` → `{ data: [...] }`, `POST /<resource>`,
     `PUT /<resource>/:id`, `DELETE /<resource>/:id`
   - **Paginated CRUD** (products, categories, customers, orders,
     inventory): same routes, but `GET` accepts `?page=&pageSize=` and
     returns `{ data, total, page, pageSize }`
   - Settings endpoints (`/tax/settings`, `/delivery/settings`) are plain
     `GET`/`PUT` returning a single object.
3. No other code changes are required — `src/api/*.js` already calls
   these routes through the shared `axiosClient`.

## Project structure

```
src/
  api/            # one module per resource, all via the shared axios client
  mock/           # in-memory demo backend + seed data
  redux/
    store.js
    createListSlice.js   # factory for simple CRUD list slices
    slices/               # one slice per module
  components/
    CrudTable.jsx         # generic table + add/edit drawer used across modules
    Sidebar.jsx, Header.jsx, StatCard.jsx, OverviewChart.jsx, AccuracyGauge.jsx
  layouts/MainLayout.jsx
  routes/ProtectedRoute.jsx
  pages/          # one page per module (see table above)
  theme.js        # antd ConfigProvider tokens (palette, light/dark)
```

## Auth flow

- `authSlice` persists `accessToken` + `user` to `localStorage`.
- `axiosClient` attaches the bearer token to every request and clears
  the session + redirects to `/login` on a 401.
- `ProtectedRoute` guards every authenticated route.

## Scripts

- `npm run dev` — start the Vite dev server
- `npm run build` — production build to `dist/`
- `npm run preview` — preview the production build locally
