import marketingApi from "../../api/marketingApi";
import { createListSlice } from "../createListSlice";

const api = {
  list: marketingApi.listBanners,
  create: marketingApi.createBanner,
  update: marketingApi.updateBanner,
  remove: marketingApi.removeBanner,
};

const { reducer, fetchAll, createItem, updateItem, deleteItem } = createListSlice({
  name: "banners",
  api,
});

export const fetchBanners = fetchAll;
export const createBanner = createItem;
export const updateBanner = updateItem;
export const deleteBanner = deleteItem;

export default reducer;
