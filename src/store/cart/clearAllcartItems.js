import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CartService from "../../services/cart";

export const clearCartAllItems = createAsyncThunk(
  "cart/clearAllCartItemsData",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await CartService.ClearAllCartItems();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const clearCartItemsApiSlice = createSlice({
  name: "clearCartAllItems",
  initialState: {
    clearCartAllItems_data: [],
    clearCartAllItems_loading: false,
    clearCartAllItems_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(clearCartAllItems.pending, (state, action) => {
        state.clearCartAllItems_loading = true;
      })
      .addCase(clearCartAllItems.fulfilled, (state, action) => {
        state.clearCartAllItems_data = action.payload;
        state.clearCartAllItems_loading = false;
        state.clearCartAllItems_error = null;
      })
      .addCase(clearCartAllItems.rejected, (state, action) => {
        state.clearCartAllItems_loading = false;
        state.clearCartAllItems_error = action.payload;
      });
  },
});

export default clearCartItemsApiSlice.reducer;
