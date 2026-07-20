import axiosClient from "./axiosClient";

const catalogApi = {
  listCategories: (params) => axiosClient.get("/categories", { params }),
  createCategory: (payload) => axiosClient.post("/categories", payload),
  updateCategory: (id, payload) => axiosClient.put(`/categories/${id}`, payload),
  deleteCategory: (id) => axiosClient.delete(`/categories/${id}`),

  listProducts: (params) => axiosClient.get("/products", { params }),
  createProduct: (payload) => axiosClient.post("/products", payload),
  updateProduct: (id, payload) => axiosClient.put(`/products/${id}`, payload),
  deleteProduct: (id) => axiosClient.delete(`/products/${id}`),
  reorderProducts: (orderedIds) => axiosClient.post("/products/reorder", { orderedIds }),
};

export default catalogApi;
