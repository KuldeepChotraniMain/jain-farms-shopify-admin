import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import taxApi from "../../api/taxApi";
import { createListSlice } from "../createListSlice";

const ratesApi = {
  list: taxApi.listRates,
  create: taxApi.createRate,
  update: taxApi.updateRate,
  remove: taxApi.removeRate,
};

const {
  fetchAll: fetchTaxRates,
  createItem: createTaxRate,
  updateItem: updateTaxRate,
  deleteItem: deleteTaxRate,
} = createListSlice({ name: "taxRates", api: ratesApi });

export const fetchTaxSettings = createAsyncThunk("tax/fetchSettings", async (_, { rejectWithValue }) => {
  try {
    return await taxApi.getSettings();
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const updateTaxSettings = createAsyncThunk("tax/updateSettings", async (payload, { rejectWithValue }) => {
  try {
    return await taxApi.updateSettings(payload);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

// Combine both concerns behind one "tax" slice in the store: rates list
// under `rates`, and settings under `settings`.
const combinedInitialState = {
  rates: { data: [], status: "idle" },
  settings: { data: null, status: "idle" },
};

const taxSlice = createSlice({
  name: "tax",
  initialState: combinedInitialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTaxRates.pending, (state) => { state.rates.status = "loading"; })
      .addCase(fetchTaxRates.fulfilled, (state, action) => {
        state.rates.status = "succeeded";
        state.rates.data = action.payload;
      })
      .addCase(fetchTaxSettings.pending, (state) => { state.settings.status = "loading"; })
      .addCase(fetchTaxSettings.fulfilled, (state, action) => {
        state.settings.status = "succeeded";
        state.settings.data = action.payload;
      })
      .addCase(updateTaxSettings.fulfilled, (state, action) => {
        state.settings.data = action.payload;
      });
  },
});

export { fetchTaxRates, createTaxRate, updateTaxRate, deleteTaxRate };
export default taxSlice.reducer;
