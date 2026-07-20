import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import customersApi from "../../api/customersApi";

export const fetchCustomers = createAsyncThunk("customers/fetch", async (params, { rejectWithValue }) => {
  try {
    return await customersApi.list(params);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const createCustomer = createAsyncThunk("customers/create", async (payload, { dispatch, getState }) => {
  await customersApi.create(payload);
  const { page, pageSize } = getState().customers;
  dispatch(fetchCustomers({ page, pageSize }));
});

export const updateCustomer = createAsyncThunk("customers/update", async ({ id, payload }, { dispatch, getState }) => {
  await customersApi.update(id, payload);
  const { page, pageSize } = getState().customers;
  dispatch(fetchCustomers({ page, pageSize }));
});

export const deleteCustomer = createAsyncThunk("customers/delete", async (id, { dispatch, getState }) => {
  await customersApi.remove(id);
  const { page, pageSize } = getState().customers;
  dispatch(fetchCustomers({ page, pageSize }));
});

export const fetchWalletTransactions = createAsyncThunk("customers/fetchWallet", async (params, { rejectWithValue }) => {
  try {
    return await customersApi.walletTransactions(params);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const adjustWallet = createAsyncThunk("customers/adjustWallet", async (payload, { dispatch, getState }) => {
  await customersApi.adjustWallet(payload);
  const { walletPage, walletPageSize } = getState().customers;
  dispatch(fetchWalletTransactions({ page: walletPage, pageSize: walletPageSize }));
  dispatch(fetchCustomers({ page: getState().customers.page, pageSize: getState().customers.pageSize }));
});

const initialState = {
  data: [],
  total: 0,
  page: 1,
  pageSize: 10,
  status: "idle",
  wallet: [],
  walletTotal: 0,
  walletPage: 1,
  walletPageSize: 10,
  walletStatus: "idle",
};

const customersSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => { state.status = "loading"; })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.data = action.payload.data;
        state.total = action.payload.total;
        state.page = action.payload.page;
        state.pageSize = action.payload.pageSize;
      })
      .addCase(fetchCustomers.rejected, (state) => { state.status = "failed"; })

      .addCase(fetchWalletTransactions.pending, (state) => { state.walletStatus = "loading"; })
      .addCase(fetchWalletTransactions.fulfilled, (state, action) => {
        state.walletStatus = "succeeded";
        state.wallet = action.payload.data;
        state.walletTotal = action.payload.total;
        state.walletPage = action.payload.page;
        state.walletPageSize = action.payload.pageSize;
      })
      .addCase(fetchWalletTransactions.rejected, (state) => { state.walletStatus = "failed"; });
  },
});

export default customersSlice.reducer;
