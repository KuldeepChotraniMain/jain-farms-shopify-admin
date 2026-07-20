import axiosClient from "./axiosClient";

const marketingApi = {
  listCampaigns: (params) => axiosClient.get("/marketing/campaigns", { params }),
  createCampaign: (payload) => axiosClient.post("/marketing/campaigns", payload),
  updateCampaign: (id, payload) => axiosClient.put(`/marketing/campaigns/${id}`, payload),
  removeCampaign: (id) => axiosClient.delete(`/marketing/campaigns/${id}`),

  listBanners: (params) => axiosClient.get("/banners", { params }),
  createBanner: (payload) => axiosClient.post("/banners", payload),
  updateBanner: (id, payload) => axiosClient.put(`/banners/${id}`, payload),
  removeBanner: (id) => axiosClient.delete(`/banners/${id}`),
};

export default marketingApi;
