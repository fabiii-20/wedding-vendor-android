import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CartService from "../../services/cart";

export const updateCartItems = createAsyncThunk(
  "cart/updateCartItemsData",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const { data } = await CartService.UpdateCartItems(id, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateCartItemsApiSlice = createSlice({
  name: "updateCartItems",
  initialState: {
    updateCart_data: [],
    updateCart_loading: false,
    updateCart_error: null,
    updateCart_ID: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateCartItems.pending, (state, action) => {
        state.updateCart_loading = true;
        state.updateCart_ID = action?.meta?.arg;
      })
      .addCase(updateCartItems.fulfilled, (state, action) => {
        state.updateCart_data = action.payload;
        state.updateCart_loading = false;
        state.updateCart_error = null;
      })
      .addCase(updateCartItems.rejected, (state, action) => {
        state.updateCart_loading = false;
        state.updateCart_error = action.payload;
      });
  },
});

export default updateCartItemsApiSlice.reducer;
