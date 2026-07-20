import axiosClient from "./axiosClient";

const taxApi = {
  listRates: (params) => axiosClient.get("/tax/rates", { params }),
  createRate: (payload) => axiosClient.post("/tax/rates", payload),
  updateRate: (id, payload) => axiosClient.put(`/tax/rates/${id}`, payload),
  removeRate: (id) => axiosClient.delete(`/tax/rates/${id}`),

  getSettings: () => axiosClient.get("/tax/settings"),
  updateSettings: (payload) => axiosClient.put("/tax/settings", payload),
};

export default taxApi;
