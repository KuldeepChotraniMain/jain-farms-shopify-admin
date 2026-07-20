import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import reportsApi from "../../api/reportsApi";

export const fetchOrderReport = createAsyncThunk("reports/fetchOrders", async (_, { rejectWithValue }) => {
  try {
    const res = await reportsApi.orders();
    return res.rows;
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const reportsSlice = createSlice({
  name: "reports",
  initialState: { orderRows: [], status: "idle" },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrderReport.pending, (state) => { state.status = "loading"; })
      .addCase(fetchOrderReport.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.orderRows = action.payload;
      })
      .addCase(fetchOrderReport.rejected, (state) => { state.status = "failed"; });
  },
});

export default reportsSlice.reducer;
