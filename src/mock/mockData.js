// Central mock dataset for the demo backend (see src/mock/mockServer.js).
// Swap VITE_USE_MOCK_API=false in .env once a real API is wired up in
// src/api/*.js — the request/response shapes here are what the real
// endpoints are expected to return.

export const MOCK_USERS = [
  {
    id: "usr_001",
    name: "Tusher Sardar",
    email: "tusheronno@gmail.com",
    password: "password123",
    role: "Owner",
    avatar: "https://i.pravatar.cc/150?img=13",
  },
];

export const STAT_CARDS = [
  { key: "ordersToShip", title: "Orders to Ship", value: 52, updatedAt: "1 hr ago", tone: "mint", icon: "box" },
  { key: "lateOrders", title: "Late Orders", value: 64, updatedAt: "2 hr ago", tone: "rose", icon: "alert" },
  { key: "openOpportunities", title: "Open Opportunities", value: 154, updatedAt: "1 hr ago", tone: "amber", icon: "target" },
  { key: "overdueDeals", title: "Overdue Deals", value: 152, updatedAt: "4 hr ago", tone: "violet", icon: "flag" },
];

export const OVERVIEW_SERIES = {
  range: "Last Month",
  total: "1.1k",
  points: [
    { label: "Aug-24", value: 420 },
    { label: "Sep-24", value: 780 },
    { label: "Oct-24", value: 640 },
    { label: "Nov-24", value: 610 },
    { label: "Dec-24", value: 690 },
    { label: "Jan-2025", value: 1650 },
    { label: "Feb-25", value: 1080 },
    { label: "Mar-25", value: 1450 },
    { label: "Apr-25", value: 1720 },
  ],
};

export const PURCHASE_HISTORY = {
  breakdown: [
    { key: "project", label: "Project", value: 26.4, color: "#22c55e" },
    { key: "empty", label: "Is Empty", value: 31.75, color: "#f43f5e" },
    { key: "other", label: "Other", value: 34.31, color: "#0f172a" },
  ],
  completedAccuracy: 92.46,
};

export const CUSTOMER_CONTACTS = [
  {
    id: "c1",
    name: "Florence",
    email: "florence@untitledui.com",
    avatar: "https://i.pravatar.cc/150?img=12",
    phone: "(406) 555-0120",
    activityType: "Email",
    summary: "Called the customer",
    status: "Open",
  },
  {
    id: "c2",
    name: "Ammar Faurent",
    email: "ammar@untitledui.com",
    avatar: "https://i.pravatar.cc/150?img=32",
    phone: "(406) 545-0110",
    activityType: "Chat",
    summary: "Escalated to AR team",
    status: "Completed",
  },
  {
    id: "c3",
    name: "Caitlyn King",
    email: "caitlyn@untitledui.com",
    avatar: "https://i.pravatar.cc/150?img=47",
    phone: "(406) 573-0420",
    activityType: "Note",
    summary: "Called the customer",
    status: "Open",
  },
  {
    id: "c4",
    name: "Sienna Hewitt",
    email: "sienna@untitledui.com",
    avatar: "https://i.pravatar.cc/150?img=45",
    phone: "(406) 965-0140",
    activityType: "Phone Call",
    summary: "Case assigned to Regina Wiley",
    status: "Completed",
  },
  {
    id: "c5",
    name: "Marcus Idle",
    email: "marcus@untitledui.com",
    avatar: "https://i.pravatar.cc/150?img=51",
    phone: "(406) 221-9981",
    activityType: "Email",
    summary: "Sent invoice reminder",
    status: "Open",
  },
];

export const ORDERS = Array.from({ length: 24 }).map((_, i) => {
  const statuses = ["Fulfilled", "Unfulfilled", "Partially Fulfilled", "Cancelled"];
  const payments = ["Paid", "Pending", "Refunded"];
  const customers = ["Florence Idle", "Ammar Faurent", "Caitlyn King", "Sienna Hewitt", "Marcus Reyes", "Dana Cole"];
  const slots = ["8:00 AM - 10:00 AM", "10:00 AM - 12:00 PM", "4:00 PM - 6:00 PM", "6:00 PM - 8:00 PM"];
  return {
    id: `#SP${1042 + i}`,
    date: `2025-0${(i % 9) + 1}-${(i % 27) + 1}`.padEnd(10, "0"),
    customer: customers[i % customers.length],
    total: (Math.random() * 480 + 20).toFixed(2),
    paymentStatus: payments[i % payments.length],
    fulfillmentStatus: statuses[i % statuses.length],
    items: (i % 5) + 1,
    deliveryDate: `2025-07-${(i % 27) + 1}`.padEnd(10, "0"),
    deliverySlot: slots[i % slots.length],
    pincode: ["342001", "342003", "342005", "110001", "400001"][i % 5],
  };
});

// ---------------------------------------------------------------------
// Catalog: products, categories, sort order
// ---------------------------------------------------------------------

export const CATEGORIES = [
  { id: "cat_1", name: "Fruits & Vegetables", parent: null, products: 128, status: "Active", sortOrder: 1 },
  { id: "cat_2", name: "Dairy & Breakfast", parent: null, products: 84, status: "Active", sortOrder: 2 },
  { id: "cat_3", name: "Snacks & Munchies", parent: null, products: 156, status: "Active", sortOrder: 3 },
  { id: "cat_4", name: "Beverages", parent: null, products: 96, status: "Active", sortOrder: 4 },
  { id: "cat_5", name: "Personal Care", parent: null, products: 140, status: "Active", sortOrder: 5 },
  { id: "cat_6", name: "Household Essentials", parent: null, products: 72, status: "Inactive", sortOrder: 6 },
];

export const PRODUCTS = Array.from({ length: 26 }).map((_, i) => {
  const names = [
    "Fresh Bananas (Dozen)", "Alphonso Mango 1kg", "Toned Milk 1L", "Brown Bread 400g",
    "Potato Chips 150g", "Roasted Almonds 200g", "Orange Juice 1L", "Cold Coffee 250ml",
    "Face Wash 100ml", "Shampoo 340ml", "Dish Wash Liquid 500ml", "Toilet Cleaner 500ml",
  ];
  const cats = CATEGORIES;
  return {
    id: `PRD-${3000 + i}`,
    name: `${names[i % names.length]}`,
    category: cats[i % cats.length].name,
    categoryId: cats[i % cats.length].id,
    price: Number((Math.random() * 400 + 20).toFixed(2)),
    mrp: Number((Math.random() * 500 + 40).toFixed(2)),
    stock: Math.floor(Math.random() * 300),
    unit: ["kg", "pack", "ltr", "pc"][i % 4],
    taxClass: i % 3 === 0 ? "5% GST" : i % 3 === 1 ? "12% GST" : "18% GST",
    status: Math.random() > 0.12 ? "Active" : "Draft",
    sortOrder: i + 1,
  };
});

// ---------------------------------------------------------------------
// Customers & Wallet
// ---------------------------------------------------------------------

export const CUSTOMERS = Array.from({ length: 20 }).map((_, i) => {
  const names = ["Florence Idle", "Ammar Faurent", "Caitlyn King", "Sienna Hewitt", "Marcus Reyes", "Dana Cole", "Priya Sharma", "Rohan Mehta"];
  return {
    id: `CUS-${5000 + i}`,
    name: names[i % names.length],
    email: `${names[i % names.length].split(" ")[0].toLowerCase()}${i}@mail.com`,
    phone: `98${String(100000000 + i * 7654321).slice(0, 8)}`,
    avatar: `https://i.pravatar.cc/150?img=${(i % 60) + 1}`,
    orders: Math.floor(Math.random() * 60),
    totalSpend: Number((Math.random() * 20000 + 500).toFixed(2)),
    walletBalance: Number((Math.random() * 1500).toFixed(2)),
    status: Math.random() > 0.1 ? "Active" : "Blocked",
    joinedOn: `2025-0${(i % 9) + 1}-1${i % 9}`,
  };
});

export const WALLET_TRANSACTIONS = Array.from({ length: 16 }).map((_, i) => {
  const customer = CUSTOMERS[i % CUSTOMERS.length];
  const types = ["Credit", "Debit", "Refund", "Cashback"];
  const type = types[i % types.length];
  return {
    id: `WTX-${7000 + i}`,
    customer: customer.name,
    customerId: customer.id,
    type,
    amount: Number((Math.random() * 500 + 20).toFixed(2)),
    reason: type === "Refund" ? "Order cancellation" : type === "Cashback" ? "Referral bonus" : type === "Credit" ? "Manual top-up" : "Used on order",
    date: `2025-06-${(i % 27) + 1}`.padEnd(10, "0"),
  };
});

// ---------------------------------------------------------------------
// Pin code / serviceability + cut-off time
// ---------------------------------------------------------------------

export const PINCODES = [
  { id: "pin_1", pincode: "342001", city: "Jodhpur", zone: "Zone A", serviceable: true, cutOffTime: "21:30", slotIntervalMins: 60 },
  { id: "pin_2", pincode: "342003", city: "Jodhpur", zone: "Zone A", serviceable: true, cutOffTime: "21:30", slotIntervalMins: 60 },
  { id: "pin_3", pincode: "342005", city: "Jodhpur", zone: "Zone B", serviceable: true, cutOffTime: "20:00", slotIntervalMins: 90 },
  { id: "pin_4", pincode: "110001", city: "New Delhi", zone: "Zone A", serviceable: true, cutOffTime: "22:00", slotIntervalMins: 45 },
  { id: "pin_5", pincode: "400001", city: "Mumbai", zone: "Zone A", serviceable: true, cutOffTime: "22:30", slotIntervalMins: 45 },
  { id: "pin_6", pincode: "560001", city: "Bengaluru", zone: "Zone C", serviceable: false, cutOffTime: "19:00", slotIntervalMins: 90 },
];

// ---------------------------------------------------------------------
// Notifications + message templates (Email / SMS / WhatsApp)
// ---------------------------------------------------------------------

export const NOTIFICATIONS = [
  { id: "ntf_1", title: "Weekend Sale is Live!", audience: "All Customers", channel: "Push", mode: "Instant", status: "Sent", sentAt: "2025-06-14 09:00" },
  { id: "ntf_2", title: "Your order is out for delivery", audience: "Order #SP1042", channel: "Push", mode: "Instant", status: "Sent", sentAt: "2025-06-15 11:20" },
  { id: "ntf_3", title: "Restock alert: Alphonso Mangoes", audience: "Wishlist users", channel: "Push", mode: "Scheduled", status: "Scheduled", sentAt: "2025-07-20 08:00" },
  { id: "ntf_4", title: "Monsoon essentials, up to 40% off", audience: "All Customers", channel: "Push + Email", mode: "Scheduled", status: "Scheduled", sentAt: "2025-07-22 10:00" },
];

export const MESSAGE_TEMPLATES = [
  { id: "tpl_1", event: "Order Placed", channel: "Email", subject: "We've got your order!", status: "Active" },
  { id: "tpl_2", event: "Order Placed", channel: "SMS", subject: "Order confirmed", status: "Active" },
  { id: "tpl_3", event: "Order Placed", channel: "WhatsApp", subject: "Order confirmation", status: "Active" },
  { id: "tpl_4", event: "Order Shipped", channel: "WhatsApp", subject: "Your order is on the way", status: "Active" },
  { id: "tpl_5", event: "Order Delivered", channel: "Email", subject: "Delivered! Rate your experience", status: "Active" },
  { id: "tpl_6", event: "Payment Failed", channel: "SMS", subject: "Payment did not go through", status: "Inactive" },
  { id: "tpl_7", event: "Order Cancelled", channel: "Email", subject: "Your order was cancelled", status: "Active" },
];

// ---------------------------------------------------------------------
// Marketing: campaigns + banners
// ---------------------------------------------------------------------

export const MARKETING_CAMPAIGNS = [
  { id: "cmp_1", name: "Monsoon Essentials", channel: "Push + Email", audience: "All Customers", startDate: "2025-07-01", endDate: "2025-07-31", status: "Live" },
  { id: "cmp_2", name: "First Order Discount", channel: "In-app", audience: "New Customers", startDate: "2025-06-01", endDate: "2025-12-31", status: "Live" },
  { id: "cmp_3", name: "Win-back Inactive Users", channel: "Email + SMS", audience: "Inactive 30 days", startDate: "2025-07-10", endDate: "2025-07-25", status: "Scheduled" },
  { id: "cmp_4", name: "Festive Countdown", channel: "Push", audience: "All Customers", startDate: "2025-05-01", endDate: "2025-05-15", status: "Ended" },
];

export const BANNERS = [
  { id: "bnr_1", title: "Monsoon Sale - Up to 40% Off", placement: "Home Top", link: "/collections/monsoon-sale", status: "Active", sortOrder: 1, image: "https://picsum.photos/seed/banner1/640/240" },
  { id: "bnr_2", title: "Fresh Fruits, Same Day", placement: "Home Middle", link: "/collections/fruits", status: "Active", sortOrder: 2, image: "https://picsum.photos/seed/banner2/640/240" },
  { id: "bnr_3", title: "New Customer Offer: Flat ₹100 Off", placement: "App Launch", link: "/offers/welcome100", status: "Active", sortOrder: 3, image: "https://picsum.photos/seed/banner3/640/240" },
  { id: "bnr_4", title: "Diwali Collection Preview", placement: "Home Top", link: "/collections/diwali", status: "Paused", sortOrder: 4, image: "https://picsum.photos/seed/banner4/640/240" },
];

// ---------------------------------------------------------------------
// Discounts
// ---------------------------------------------------------------------

export const DISCOUNTS = [
  { id: "dsc_1", code: "WELCOME100", type: "Order Wise", value: "₹100 off on ₹499+", pincodeRestricted: "All", paymentMode: "All", referralOnly: false, status: "Active", expiresOn: "2025-12-31" },
  { id: "dsc_2", code: "MANGO20", type: "Product Wise", value: "20% off Alphonso Mango", pincodeRestricted: "All", paymentMode: "All", referralOnly: false, status: "Active", expiresOn: "2025-08-15" },
  { id: "dsc_3", code: "JODHPUR50", type: "Pin Code Wise", value: "₹50 off in 342001, 342003", pincodeRestricted: "342001, 342003", paymentMode: "All", referralOnly: false, status: "Active", expiresOn: "2025-07-31" },
  { id: "dsc_4", code: "UPIOFF", type: "Payment Mode Wise", value: "5% off on UPI payments", pincodeRestricted: "All", paymentMode: "UPI", referralOnly: false, status: "Active", expiresOn: "2025-09-30" },
  { id: "dsc_5", code: "REFER250", type: "Referral", value: "₹250 wallet credit per referral", pincodeRestricted: "All", paymentMode: "All", referralOnly: true, status: "Active", expiresOn: "2026-01-01" },
];

// ---------------------------------------------------------------------
// Tax management
// ---------------------------------------------------------------------

export const TAX_RATES = [
  { id: "tax_1", name: "Essentials (0% GST)", rate: 0, type: "Inclusive", appliesTo: "Fruits & Vegetables" },
  { id: "tax_2", name: "Standard 5% GST", rate: 5, type: "Inclusive", appliesTo: "Dairy & Breakfast" },
  { id: "tax_3", name: "Standard 12% GST", rate: 12, type: "Exclusive", appliesTo: "Snacks & Munchies" },
  { id: "tax_4", name: "Standard 18% GST", rate: 18, type: "Exclusive", appliesTo: "Personal Care" },
  { id: "tax_5", name: "Beverages 18% GST", rate: 18, type: "Inclusive", appliesTo: "Beverages" },
];

export const TAX_SETTINGS = {
  defaultMode: "Inclusive", // Inclusive | Exclusive
  displayTaxOnInvoice: true,
  taxRegistrationNumber: "08AACCS1234F1Z5",
};

// ---------------------------------------------------------------------
// Delivery management
// ---------------------------------------------------------------------

export const DELIVERY_PARTNERS = Array.from({ length: 10 }).map((_, i) => {
  const names = ["Arjun Verma", "Kabir Singh", "Neha Joshi", "Suresh Kumar", "Ritika Das", "Vikram Rathore", "Farhan Ali", "Meena Patil"];
  return {
    id: `DEL-${9000 + i}`,
    name: names[i % names.length],
    phone: `97${String(200000000 + i * 1234567).slice(0, 8)}`,
    zone: ["Zone A", "Zone B", "Zone C"][i % 3],
    activeOrders: Math.floor(Math.random() * 6),
    rating: (4 + Math.random()).toFixed(1),
    status: Math.random() > 0.2 ? "Online" : "Offline",
  };
});

export const DELIVERY_SLOTS = [
  { id: "slot_1", label: "8:00 AM - 10:00 AM", capacity: 120, active: true },
  { id: "slot_2", label: "10:00 AM - 12:00 PM", capacity: 150, active: true },
  { id: "slot_3", label: "4:00 PM - 6:00 PM", capacity: 150, active: true },
  { id: "slot_4", label: "6:00 PM - 8:00 PM", capacity: 180, active: true },
  { id: "slot_5", label: "8:00 PM - 10:00 PM", capacity: 100, active: false },
];

export const DELIVERY_SETTINGS = {
  allowScheduledDelivery: true,
  sameDayDelivery: true,
  nextDayDelivery: true,
  maxDaysInAdvance: 5,
};

export const INVENTORY = Array.from({ length: 18 }).map((_, i) => {
  const products = [
    "Classic Cotton Tee", "Canvas Tote Bag", "Ceramic Mug", "Wireless Earbuds",
    "Leather Wallet", "Yoga Mat", "Insulated Bottle", "Notebook Set",
  ];
  return {
    id: `PRD-${2000 + i}`,
    name: `${products[i % products.length]} ${i % 3 === 0 ? "- Limited" : ""}`.trim(),
    sku: `SKU-${1000 + i * 7}`,
    stock: Math.floor(Math.random() * 200),
    price: (Math.random() * 90 + 10).toFixed(2),
    status: Math.random() > 0.15 ? "Active" : "Draft",
  };
});
