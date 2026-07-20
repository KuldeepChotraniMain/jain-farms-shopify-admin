import axiosClient from "./axiosClient";

const pincodeApi = {
  list: (params) => axiosClient.get("/pincodes", { params }),
  create: (payload) => axiosClient.post("/pincodes", payload),
  update: (id, payload) => axiosClient.put(`/pincodes/${id}`, payload),
  remove: (id) => axiosClient.delete(`/pincodes/${id}`),
};

export default pincodeApi;
