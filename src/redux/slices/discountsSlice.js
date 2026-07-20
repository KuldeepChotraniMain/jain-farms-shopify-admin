import discountsApi from "../../api/discountsApi";
import { createListSlice } from "../createListSlice";

const { reducer, fetchAll, createItem, updateItem, deleteItem } = createListSlice({
  name: "discounts",
  api: discountsApi,
});

export const fetchDiscounts = fetchAll;
export const createDiscount = createItem;
export const updateDiscount = updateItem;
export const deleteDiscount = deleteItem;

export default reducer;
