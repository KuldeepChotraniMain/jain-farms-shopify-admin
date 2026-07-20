import notificationsApi from "../../api/notificationsApi";
import { createListSlice } from "../createListSlice";

const api = {
  list: notificationsApi.list,
  create: notificationsApi.create,
  update: notificationsApi.update,
  remove: notificationsApi.remove,
};

const { reducer, fetchAll, createItem, updateItem, deleteItem } = createListSlice({
  name: "notifications",
  api,
});

export const fetchNotifications = fetchAll;
export const createNotification = createItem;
export const updateNotification = updateItem;
export const deleteNotification = deleteItem;

export default reducer;
