import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./slices/authSlice";
import dashboardReducer from "./slices/dashboardSlice";
import ordersReducer from "./slices/ordersSlice";
import inventoryReducer from "./slices/inventorySlice";
import uiReducer from "./slices/uiSlice";
import catalogReducer from "./slices/catalogSlice";
import customersReducer from "./slices/customersSlice";
import pincodesReducer from "./slices/pincodeSlice";
import notificationsReducer from "./slices/notificationsSlice";
import templatesReducer from "./slices/templatesSlice";
import campaignsReducer from "./slices/campaignsSlice";
import bannersReducer from "./slices/bannersSlice";
import discountsReducer from "./slices/discountsSlice";
import taxReducer from "./slices/taxSlice";
import deliveryReducer from "./slices/deliverySlice";
import reportsReducer from "./slices/reportsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    dashboard: dashboardReducer,
    orders: ordersReducer,
    inventory: inventoryReducer,
    ui: uiReducer,
    catalog: catalogReducer,
    customers: customersReducer,
    pincodes: pincodesReducer,
    notifications: notificationsReducer,
    templates: templatesReducer,
    campaigns: campaignsReducer,
    banners: bannersReducer,
    discounts: discountsReducer,
    tax: taxReducer,
    delivery: deliveryReducer,
    reports: reportsReducer,
  },
});

export default store;
