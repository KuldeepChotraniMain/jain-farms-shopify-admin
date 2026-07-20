import axiosClient from "./axiosClient";

const discountsApi = {
  list: (params) => axiosClient.get("/discounts", { params }),
  create: (payload) => axiosClient.post("/discounts", payload),
  update: (id, payload) => axiosClient.put(`/discounts/${id}`, payload),
  remove: (id) => axiosClient.delete(`/discounts/${id}`),
};

export default discountsApi;
