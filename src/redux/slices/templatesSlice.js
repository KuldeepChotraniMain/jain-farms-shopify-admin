import notificationsApi from "../../api/notificationsApi";
import { createListSlice } from "../createListSlice";

const api = {
  list: notificationsApi.listTemplates,
  create: notificationsApi.createTemplate,
  update: notificationsApi.updateTemplate,
  remove: notificationsApi.removeTemplate,
};

const { reducer, fetchAll, createItem, updateItem, deleteItem } = createListSlice({
  name: "templates",
  api,
});

export const fetchTemplates = fetchAll;
export const createTemplate = createItem;
export const updateTemplate = updateItem;
export const deleteTemplate = deleteItem;

export default reducer;
