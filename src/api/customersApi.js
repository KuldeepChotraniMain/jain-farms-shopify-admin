import axiosClient from "./axiosClient";

const customersApi = {
  list: (params) => axiosClient.get("/customers", { params }),
  create: (payload) => axiosClient.post("/customers", payload),
  update: (id, payload) => axiosClient.put(`/customers/${id}`, payload),
  remove: (id) => axiosClient.delete(`/customers/${id}`),

  walletTransactions: (params) => axiosClient.get("/wallet/transactions", { params }),
  adjustWallet: (payload) => axiosClient.post("/wallet/adjust", payload),
};

export default customersApi;
