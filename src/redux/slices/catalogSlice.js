import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import catalogApi from "../../api/catalogApi";

export const fetchCategories = createAsyncThunk("catalog/fetchCategories", async (params, { rejectWithValue }) => {
  try {
    return await catalogApi.listCategories(params);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const createCategory = createAsyncThunk("catalog/createCategory", async (payload, { dispatch }) => {
  await catalogApi.createCategory(payload);
  dispatch(fetchCategories());
});

export const updateCategory = createAsyncThunk("catalog/updateCategory", async ({ id, payload }, { dispatch }) => {
  await catalogApi.updateCategory(id, payload);
  dispatch(fetchCategories());
});

export const deleteCategory = createAsyncThunk("catalog/deleteCategory", async (id, { dispatch }) => {
  await catalogApi.deleteCategory(id);
  dispatch(fetchCategories());
});

export const fetchProducts = createAsyncThunk("catalog/fetchProducts", async (params, { rejectWithValue }) => {
  try {
    return await catalogApi.listProducts(params);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const createProduct = createAsyncThunk("catalog/createProduct", async (payload, { dispatch, getState }) => {
  await catalogApi.createProduct(payload);
  const { page, pageSize } = getState().catalog.products;
  dispatch(fetchProducts({ page, pageSize }));
});

export const updateProduct = createAsyncThunk("catalog/updateProduct", async ({ id, payload }, { dispatch, getState }) => {
  await catalogApi.updateProduct(id, payload);
  const { page, pageSize } = getState().catalog.products;
  dispatch(fetchProducts({ page, pageSize }));
});

export const deleteProduct = createAsyncThunk("catalog/deleteProduct", async (id, { dispatch, getState }) => {
  await catalogApi.deleteProduct(id);
  const { page, pageSize } = getState().catalog.products;
  dispatch(fetchProducts({ page, pageSize }));
});

export const reorderProducts = createAsyncThunk("catalog/reorderProducts", async (orderedIds, { dispatch, getState }) => {
  await catalogApi.reorderProducts(orderedIds);
  const { page, pageSize } = getState().catalog.products;
  dispatch(fetchProducts({ page, pageSize }));
});

const initialState = {
  categories: { data: [], total: 0, page: 1, pageSize: 50, status: "idle" },
  products: { data: [], total: 0, page: 1, pageSize: 10, status: "idle" },
};

const catalogSlice = createSlice({
  name: "catalog",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => { state.categories.status = "loading"; })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories.status = "succeeded";
        state.categories.data = action.payload.data;
        state.categories.total = action.payload.total;
      })
      .addCase(fetchCategories.rejected, (state) => { state.categories.status = "failed"; })

      .addCase(fetchProducts.pending, (state) => { state.products.status = "loading"; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.products.status = "succeeded";
        state.products.data = action.payload.data;
        state.products.total = action.payload.total;
        state.products.page = action.payload.page;
        state.products.pageSize = action.payload.pageSize;
      })
      .addCase(fetchProducts.rejected, (state) => { state.products.status = "failed"; });
  },
});

export default catalogSlice.reducer;
