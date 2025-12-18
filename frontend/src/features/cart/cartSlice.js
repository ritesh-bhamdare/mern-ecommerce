import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiRequest } from "../../services/api";

export const fetchCart = createAsyncThunk("cart/fetch", async () =>
  apiRequest("/cart")
);

export const addToCartBackend = createAsyncThunk(
  "cart/add",
  async (productId) =>
    apiRequest("/cart/add", {
      method: "POST",
      body: JSON.stringify({ productId }),
    })
);

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [] },
  extraReducers: (builder) => {
    builder.addCase(fetchCart.fulfilled, (state, action) => {
      state.items = action.payload.items;
    });
  },
});

export default cartSlice.reducer;
