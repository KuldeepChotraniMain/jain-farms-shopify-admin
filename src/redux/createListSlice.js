import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/**
 * Builds a { reducer, thunks } pair for a simple, non-paginated CRUD
 * resource (pincodes, notifications, templates, campaigns, banners,
 * discounts, tax rates, delivery partners/slots, ...). Keeps every
 * "settings-table" style module consistent without hand-rolling four
 * thunks + a slice per resource.
 */
export function createListSlice({ name, api, listKey = "data" }) {
  const fetchAll = createAsyncThunk(`${name}/fetchAll`, async (params, { rejectWithValue }) => {
    try {
      const res = await api.list(params);
      return res[listKey] ?? res.data ?? res;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  });

  const createItem = createAsyncThunk(`${name}/create`, async (payload, { dispatch }) => {
    await api.create(payload);
    dispatch(fetchAll());
  });

  const updateItem = createAsyncThunk(`${name}/update`, async ({ id, payload }, { dispatch }) => {
    await api.update(id, payload);
    dispatch(fetchAll());
  });

  const deleteItem = createAsyncThunk(`${name}/delete`, async (id, { dispatch }) => {
    await api.remove(id);
    dispatch(fetchAll());
  });

  const slice = createSlice({
    name,
    initialState: { data: [], status: "idle", error: null },
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addCase(fetchAll.pending, (state) => {
          state.status = "loading";
        })
        .addCase(fetchAll.fulfilled, (state, action) => {
          state.status = "succeeded";
          state.data = action.payload;
        })
        .addCase(fetchAll.rejected, (state, action) => {
          state.status = "failed";
          state.error = action.payload;
        });
    },
  });

  return { reducer: slice.reducer, fetchAll, createItem, updateItem, deleteItem };
}
