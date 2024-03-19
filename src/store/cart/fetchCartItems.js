import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CartService from "../../services/cart";

export const fetchCartItems = createAsyncThunk(
  "cart/fetchCartItemsData",
  async ({ page }, { rejectWithValue }) => {
    try {
      const data = await CartService.fetchCartItems(page);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const CartItemsApiSlice = createSlice({
  name: "CartItems",
  initialState: {
    CartItems_data: [],
    CartItems_loading: false,
    CartItems_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCartItems.pending, (state) => {
        state.CartItems_loading = true;
      })
      .addCase(fetchCartItems.fulfilled, (state, action) => {
        state.CartItems_data = action.payload.data;
        state.CartItems_loading = false;
        state.CartItems_error = null;
      })
      .addCase(fetchCartItems.rejected, (state, action) => {
        state.CartItems_loading = false;
        state.CartItems_error = action.payload;
        state.CartItems_data = [];
      });
  },
});

export default CartItemsApiSlice.reducer;
