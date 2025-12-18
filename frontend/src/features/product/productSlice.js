import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/api";

export const fetchProducts = createAsyncThunk("products/fetch", async () =>
  apiRequest("/products")
);

const productSlice = createSlice({
  name: "products",
  initialState: { products: [], loading: false },
  extraReducers: (builder) => {
    builder.addCase(fetchProducts.fulfilled, (state, action) => {
      state.products = action.payload;
    });
  },
});

export default productSlice.reducer;
