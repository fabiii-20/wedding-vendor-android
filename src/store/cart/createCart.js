import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CartService from "../../services/cart";

export const createCartData = createAsyncThunk(
  "cart/createcartData",
  async (formData, { rejectWithValue }) => {
    console.log("from create api-->", formData);

    try {
      const data = await CartService.createCart(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createCartApiSlice = createSlice({
  name: "createCart",
  initialState: {
    CreateCart_data: [],
    CreateCart_loading: false,
    CreateCart_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createCartData.pending, (state) => {
        state.CreateCart_loading = true;
      })
      .addCase(createCartData.fulfilled, (state, action) => {
        state.CreateCart_data = action.payload;
        state.CreateCart_loading = false;
        state.CreateCart_error = null;
      })
      .addCase(createCartData.rejected, (state, action) => {
        state.CreateCart_loading = false;
        state.CreateCart_error = action.payload;
      });
  },
});

export default createCartApiSlice.reducer;
