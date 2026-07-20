import axiosClient from "./axiosClient";

const deliveryApi = {
  listPartners: (params) => axiosClient.get("/delivery/partners", { params }),
  createPartner: (payload) => axiosClient.post("/delivery/partners", payload),
  updatePartner: (id, payload) => axiosClient.put(`/delivery/partners/${id}`, payload),
  removePartner: (id) => axiosClient.delete(`/delivery/partners/${id}`),

  listSlots: (params) => axiosClient.get("/delivery/slots", { params }),
  createSlot: (payload) => axiosClient.post("/delivery/slots", payload),
  updateSlot: (id, payload) => axiosClient.put(`/delivery/slots/${id}`, payload),
  removeSlot: (id) => axiosClient.delete(`/delivery/slots/${id}`),

  getSettings: () => axiosClient.get("/delivery/settings"),
  updateSettings: (payload) => axiosClient.put("/delivery/settings", payload),
};

export default deliveryApi;
