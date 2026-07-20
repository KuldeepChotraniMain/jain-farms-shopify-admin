import axiosClient from "./axiosClient";

const ordersApi = {
  list: (params) => axiosClient.get("/orders", { params }),
};

export default ordersApi;
