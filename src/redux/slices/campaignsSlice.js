import marketingApi from "../../api/marketingApi";
import { createListSlice } from "../createListSlice";

const api = {
  list: marketingApi.listCampaigns,
  create: marketingApi.createCampaign,
  update: marketingApi.updateCampaign,
  remove: marketingApi.removeCampaign,
};

const { reducer, fetchAll, createItem, updateItem, deleteItem } = createListSlice({
  name: "campaigns",
  api,
});

export const fetchCampaigns = fetchAll;
export const createCampaign = createItem;
export const updateCampaign = updateItem;
export const deleteCampaign = deleteItem;

export default reducer;
