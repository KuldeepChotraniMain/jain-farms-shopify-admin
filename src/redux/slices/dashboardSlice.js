import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import dashboardApi from "../../api/dashboardApi";

export const fetchDashboardData = createAsyncThunk(
  "dashboard/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const [cardsRes, overviewRes, purchaseRes, contactsRes] = await Promise.all([
        dashboardApi.getStatCards(),
        dashboardApi.getOverview(),
        dashboardApi.getPurchaseHistory(),
        dashboardApi.getContacts(),
      ]);
      return {
        cards: cardsRes.cards,
        overview: overviewRes,
        purchaseHistory: purchaseRes,
        contacts: contactsRes.contacts,
      };
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load dashboard.");
    }
  }
);

const initialState = {
  cards: [],
  overview: null,
  purchaseHistory: null,
  contacts: [],
  status: "idle",
  error: null,
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.cards = action.payload.cards;
        state.overview = action.payload.overview;
        state.purchaseHistory = action.payload.purchaseHistory;
        state.contacts = action.payload.contacts;
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load dashboard.";
      });
  },
});

export default dashboardSlice.reducer;
