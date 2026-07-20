import pincodeApi from "../../api/pincodeApi";
import { createListSlice } from "../createListSlice";

const { reducer, fetchAll, createItem, updateItem, deleteItem } = createListSlice({
  name: "pincodes",
  api: pincodeApi,
});

export const fetchPincodes = fetchAll;
export const createPincode = createItem;
export const updatePincode = updateItem;
export const deletePincode = deleteItem;

export default reducer;
