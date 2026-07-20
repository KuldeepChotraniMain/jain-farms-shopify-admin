import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import inventoryApi from "../../api/inventoryApi";

export const fetchInventory = createAsyncThunk(
  "inventory/fetch",
  async ({ page = 1, pageSize = 10 } = {}, { rejectWithValue }) => {
    try {
      return await inventoryApi.list({ page, pageSize });
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load inventory.");
    }
  }
);

const initialState = {
  data: [],
  total: 0,
  page: 1,
  pageSize: 10,
  status: "idle",
  error: null,
};

const inventorySlice = createSlice({
  name: "inventory",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pageSize = action.payload.pageSize;
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load inventory.";
      });
  },
});

export default inventorySlice.reducer;
