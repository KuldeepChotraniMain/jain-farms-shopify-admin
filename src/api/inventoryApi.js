import axiosClient from "./axiosClient";

const inventoryApi = {
  list: (params) => axiosClient.get("/inventory", { params }),
};

export default inventoryApi;
