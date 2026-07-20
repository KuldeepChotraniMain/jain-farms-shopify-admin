import axiosClient from "./axiosClient";

const notificationsApi = {
  list: (params) => axiosClient.get("/notifications", { params }),
  create: (payload) => axiosClient.post("/notifications", payload),
  update: (id, payload) => axiosClient.put(`/notifications/${id}`, payload),
  remove: (id) => axiosClient.delete(`/notifications/${id}`),

  listTemplates: (params) => axiosClient.get("/templates", { params }),
  createTemplate: (payload) => axiosClient.post("/templates", payload),
  updateTemplate: (id, payload) => axiosClient.put(`/templates/${id}`, payload),
  removeTemplate: (id) => axiosClient.delete(`/templates/${id}`),
};

export default notificationsApi;
