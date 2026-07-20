import axiosClient from "./axiosClient";

const dashboardApi = {
  getStatCards: () => axiosClient.get("/dashboard/stat-cards"),
  getOverview: (range) => axiosClient.get("/dashboard/overview", { params: { range } }),
  getPurchaseHistory: () => axiosClient.get("/dashboard/purchase-history"),
  getContacts: () => axiosClient.get("/dashboard/contacts"),
};

export default dashboardApi;
