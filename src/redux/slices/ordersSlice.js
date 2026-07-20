import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ordersApi from "../../api/ordersApi";

export const fetchOrders = createAsyncThunk(
  "orders/fetch",
  async ({ page = 1, pageSize = 10 } = {}, { rejectWithValue }) => {
    try {
      return await ordersApi.list({ page, pageSize });
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load orders.");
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

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pageSize = action.payload.pageSize;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load orders.";
      });
  },
});

export default ordersSlice.reducer;
