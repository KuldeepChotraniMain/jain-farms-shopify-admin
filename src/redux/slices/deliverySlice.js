import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import deliveryApi from "../../api/deliveryApi";
import { createListSlice } from "../createListSlice";

const partnersApi = {
  list: deliveryApi.listPartners,
  create: deliveryApi.createPartner,
  update: deliveryApi.updatePartner,
  remove: deliveryApi.removePartner,
};

const slotsApi = {
  list: deliveryApi.listSlots,
  create: deliveryApi.createSlot,
  update: deliveryApi.updateSlot,
  remove: deliveryApi.removeSlot,
};

const {
  fetchAll: fetchPartners,
  createItem: createPartner,
  updateItem: updatePartner,
  deleteItem: deletePartner,
} = createListSlice({ name: "deliveryPartners", api: partnersApi });

const {
  fetchAll: fetchSlots,
  createItem: createSlot,
  updateItem: updateSlot,
  deleteItem: deleteSlot,
} = createListSlice({ name: "deliverySlots", api: slotsApi });

export const fetchDeliverySettings = createAsyncThunk("delivery/fetchSettings", async (_, { rejectWithValue }) => {
  try {
    return await deliveryApi.getSettings();
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const updateDeliverySettings = createAsyncThunk("delivery/updateSettings", async (payload, { rejectWithValue }) => {
  try {
    return await deliveryApi.updateSettings(payload);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const deliverySlice = createSlice({
  name: "delivery",
  initialState: {
    partners: { data: [], status: "idle" },
    slots: { data: [], status: "idle" },
    settings: { data: null, status: "idle" },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPartners.pending, (state) => { state.partners.status = "loading"; })
      .addCase(fetchPartners.fulfilled, (state, action) => {
        state.partners.status = "succeeded";
        state.partners.data = action.payload;
      })
      .addCase(fetchSlots.pending, (state) => { state.slots.status = "loading"; })
      .addCase(fetchSlots.fulfilled, (state, action) => {
        state.slots.status = "succeeded";
        state.slots.data = action.payload;
      })
      .addCase(fetchDeliverySettings.fulfilled, (state, action) => {
        state.settings.status = "succeeded";
        state.settings.data = action.payload;
      })
      .addCase(updateDeliverySettings.fulfilled, (state, action) => {
        state.settings.data = action.payload;
      });
  },
});

export {
  fetchPartners, createPartner, updatePartner, deletePartner,
  fetchSlots, createSlot, updateSlot, deleteSlot,
};
export default deliverySlice.reducer;
