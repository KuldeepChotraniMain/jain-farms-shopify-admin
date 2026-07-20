import MockAdapter from "axios-mock-adapter";
import axiosClient from "../api/axiosClient";
import {
  MOCK_USERS,
  STAT_CARDS,
  OVERVIEW_SERIES,
  PURCHASE_HISTORY,
  CUSTOMER_CONTACTS,
  ORDERS,
  INVENTORY,
  CATEGORIES,
  PRODUCTS,
  CUSTOMERS,
  WALLET_TRANSACTIONS,
  PINCODES,
  NOTIFICATIONS,
  MESSAGE_TEMPLATES,
  MARKETING_CAMPAIGNS,
  BANNERS,
  DISCOUNTS,
  TAX_RATES,
  TAX_SETTINGS,
  DELIVERY_PARTNERS,
  DELIVERY_SLOTS,
  DELIVERY_SETTINGS,
} from "./mockData";

// This file stands in for a real backend during local development /
// demos. It is only installed when VITE_USE_MOCK_API=true (see
// src/main.jsx). Every route here mirrors a real REST endpoint so that
// flipping the env flag to "false" and pointing VITE_API_BASE_URL at a
// live API is the only change required elsewhere in the app.

function makeToken(user) {
  return btoa(`${user.id}:${Date.now()}`);
}

function makeId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`;
}

function paginate(list, params = {}) {
  const { page = 1, pageSize = 10, q } = params;
  let items = list;
  if (q) {
    const needle = String(q).toLowerCase();
    items = items.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(needle)
    );
  }
  const start = (Number(page) - 1) * Number(pageSize);
  const pageItems = items.slice(start, start + Number(pageSize));
  return { data: pageItems, total: items.length, page: Number(page), pageSize: Number(pageSize) };
}

/**
 * Registers standard list/create/update/delete routes for a resource
 * backed by an in-memory array, so each admin module just needs its
 * array + a base path instead of four bespoke handlers.
 */
function registerCrudResource(mock, { basePath, store, idPrefix, idField = "id", paginated = true }) {
  const listPath = new RegExp(`^${basePath}$`);
  const itemPath = new RegExp(`^${basePath}/([^/]+)$`);

  mock.onGet(listPath).reply((config) => {
    if (!paginated) return [200, { data: store }];
    return [200, paginate(store, config.params)];
  });

  mock.onPost(listPath).reply((config) => {
    const payload = JSON.parse(config.data || "{}");
    const record = { [idField]: makeId(idPrefix), ...payload };
    store.unshift(record);
    return [201, record];
  });

  mock.onPut(itemPath).reply((config, url) => {
    const id = config.url.split("/").pop();
    const payload = JSON.parse(config.data || "{}");
    const idx = store.findIndex((r) => String(r[idField]) === String(id));
    if (idx === -1) return [404, { message: "Not found." }];
    store[idx] = { ...store[idx], ...payload };
    return [200, store[idx]];
  });

  mock.onDelete(itemPath).reply((config) => {
    const id = config.url.split("/").pop();
    const idx = store.findIndex((r) => String(r[idField]) === String(id));
    if (idx === -1) return [404, { message: "Not found." }];
    store.splice(idx, 1);
    return [200, { success: true }];
  });
}

export function installMockServer() {
  const mock = new MockAdapter(axiosClient, { delayResponse: 450 });

  // ---- Auth ----
  mock.onPost("/auth/login").reply((config) => {
    const { email, password } = JSON.parse(config.data);
    const user = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === String(email).toLowerCase()
    );

    if (!user || user.password !== password) {
      return [401, { message: "Invalid email or password." }];
    }

    const { password: _pw, ...safeUser } = user;
    return [
      200,
      {
        user: safeUser,
        accessToken: makeToken(user),
        refreshToken: makeToken(user) + "-refresh",
      },
    ];
  });

  mock.onPost("/auth/logout").reply(200, { success: true });

  mock.onGet("/auth/me").reply((config) => {
    const authHeader = config.headers?.Authorization;
    if (!authHeader) return [401, { message: "Not authenticated." }];
    const { password: _pw, ...safeUser } = MOCK_USERS[0];
    return [200, { user: safeUser }];
  });

  // ---- Dashboard ----
  mock.onGet("/dashboard/stat-cards").reply(200, { cards: STAT_CARDS });
  mock.onGet("/dashboard/overview").reply(200, OVERVIEW_SERIES);
  mock.onGet("/dashboard/purchase-history").reply(200, PURCHASE_HISTORY);
  mock.onGet("/dashboard/contacts").reply(200, { contacts: CUSTOMER_CONTACTS });

  // ---- Orders ----
  mock.onGet("/orders").reply((config) => [200, paginate(ORDERS, config.params)]);

  // ---- Inventory ----
  mock.onGet("/inventory").reply((config) => [200, paginate(INVENTORY, config.params)]);

  // ---- Catalog: categories & products (full CRUD) ----
  registerCrudResource(mock, { basePath: "/categories", store: CATEGORIES, idPrefix: "cat" });
  registerCrudResource(mock, { basePath: "/products", store: PRODUCTS, idPrefix: "PRD" });

  mock.onPut(/^\/products\/reorder$/).reply(200, { success: true });
  mock.onPost("/products/reorder").reply((config) => {
    const { orderedIds } = JSON.parse(config.data || "{}");
    orderedIds?.forEach((id, index) => {
      const item = PRODUCTS.find((p) => p.id === id);
      if (item) item.sortOrder = index + 1;
    });
    return [200, { success: true }];
  });

  // ---- Customers & wallet ----
  registerCrudResource(mock, { basePath: "/customers", store: CUSTOMERS, idPrefix: "CUS" });
  mock.onGet("/wallet/transactions").reply((config) => [200, paginate(WALLET_TRANSACTIONS, config.params)]);
  mock.onPost("/wallet/adjust").reply((config) => {
    const { customerId, amount, type, reason } = JSON.parse(config.data || "{}");
    const customer = CUSTOMERS.find((c) => c.id === customerId);
    if (!customer) return [404, { message: "Customer not found." }];
    customer.walletBalance = Number(
      (customer.walletBalance + (type === "Debit" ? -amount : amount)).toFixed(2)
    );
    const tx = {
      id: makeId("WTX"),
      customer: customer.name,
      customerId,
      type,
      amount,
      reason,
      date: new Date().toISOString().slice(0, 10),
    };
    WALLET_TRANSACTIONS.unshift(tx);
    return [201, tx];
  });

  // ---- Pin code management (incl. cut-off time attribute) ----
  registerCrudResource(mock, { basePath: "/pincodes", store: PINCODES, idPrefix: "pin", paginated: false });

  // ---- Notifications ----
  registerCrudResource(mock, { basePath: "/notifications", store: NOTIFICATIONS, idPrefix: "ntf", paginated: false });

  // ---- Message templates (Email / SMS / WhatsApp) ----
  registerCrudResource(mock, { basePath: "/templates", store: MESSAGE_TEMPLATES, idPrefix: "tpl", paginated: false });

  // ---- Marketing campaigns ----
  registerCrudResource(mock, { basePath: "/marketing/campaigns", store: MARKETING_CAMPAIGNS, idPrefix: "cmp", paginated: false });

  // ---- Banners ----
  registerCrudResource(mock, { basePath: "/banners", store: BANNERS, idPrefix: "bnr", paginated: false });

  // ---- Discounts ----
  registerCrudResource(mock, { basePath: "/discounts", store: DISCOUNTS, idPrefix: "dsc", paginated: false });

  // ---- Tax management ----
  registerCrudResource(mock, { basePath: "/tax/rates", store: TAX_RATES, idPrefix: "tax", paginated: false });
  let taxSettings = { ...TAX_SETTINGS };
  mock.onGet("/tax/settings").reply(200, taxSettings);
  mock.onPut("/tax/settings").reply((config) => {
    taxSettings = { ...taxSettings, ...JSON.parse(config.data || "{}") };
    return [200, taxSettings];
  });

  // ---- Delivery management ----
  registerCrudResource(mock, { basePath: "/delivery/partners", store: DELIVERY_PARTNERS, idPrefix: "DEL", paginated: false });
  registerCrudResource(mock, { basePath: "/delivery/slots", store: DELIVERY_SLOTS, idPrefix: "slot", paginated: false });
  let deliverySettings = { ...DELIVERY_SETTINGS };
  mock.onGet("/delivery/settings").reply(200, deliverySettings);
  mock.onPut("/delivery/settings").reply((config) => {
    deliverySettings = { ...deliverySettings, ...JSON.parse(config.data || "{}") };
    return [200, deliverySettings];
  });

  // ---- Reports ----
  mock.onGet("/reports/orders").reply((config) => {
    // In a real backend this would stream a CSV/XLSX file. The demo
    // returns JSON rows; the Reports page converts this to CSV client-side.
    return [200, { rows: ORDERS }];
  });

  // Let unmatched requests fall through with a clear error instead of hanging.
  mock.onAny().reply((config) => {
    console.warn(`[mock-server] No handler for ${config.method?.toUpperCase()} ${config.url}`);
    return [404, { message: `No mock handler for ${config.url}` }];
  });

  return mock;
}
