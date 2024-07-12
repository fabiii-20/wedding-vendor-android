import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CartService from "../../services/cart";

export const deleteCartItems = createAsyncThunk(
  "cart/deleteCartItemsData",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await CartService.DeleteCartItems(id);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const deleteCartItemsApiSlice = createSlice({
  name: "deleteCartItems",
  initialState: {
    deleteCartItems_data: [],
    deleteCartItems_loading: false,
    deleteCartItems_error: null,
    deleteCartItems_ID: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(deleteCartItems.pending, (state, action) => {
        state.deleteCartItems_loading = true;
        state.deleteCartItems_ID = action?.meta?.arg;
      })
      .addCase(deleteCartItems.fulfilled, (state, action) => {
        state.deleteCartItems_data = action.payload;
        state.deleteCartItems_loading = false;
        state.deleteCartItems_error = null;
      })
      .addCase(deleteCartItems.rejected, (state, action) => {
        state.deleteCartItems_loading = false;
        state.deleteCartItems_error = action.payload;
      });
  },
});

export default deleteCartItemsApiSlice.reducer;
