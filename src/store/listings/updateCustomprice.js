import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const updateCustomPrices = createAsyncThunk(
  "listings/updateCustomPricesapi",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const data = await ListingService.updateCustomPrices(id, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updatecustomPricesApiSlice = createSlice({
  name: "updateCustomPrices",
  initialState: {
    customPrices_data: [],
    customPrices_loading: false,
    customPrices_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateCustomPrices.pending, (state) => {
        state.customPrices_loading = true;
      })
      .addCase(updateCustomPrices.fulfilled, (state, action) => {
        state.customPrices_data = action.payload;
        state.customPrices_loading = false;
        state.customPrices_error = null;
      })
      .addCase(updateCustomPrices.rejected, (state, action) => {
        state.customPrices_loading = false;
        state.customPrices_error = action.payload;
      });
  },
});

export default updatecustomPricesApiSlice.reducer;
