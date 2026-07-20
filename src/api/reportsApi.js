import axiosClient from "./axiosClient";

const reportsApi = {
  orders: () => axiosClient.get("/reports/orders"),
};

export default reportsApi;
