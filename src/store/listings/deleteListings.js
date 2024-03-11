import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const deleteListingsFromList = createAsyncThunk(
  "listings/deleteListingsFromListdata",
  async (listingId, { rejectWithValue }) => {
    try {
      const data = await ListingService.deleteListings(listingId);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const deleteListingsapiSlice = createSlice({
  name: "DeleteListings",
  initialState: {
    DeleteListings_data: [],
    DeleteListings_loading: false,
    DeleteListings_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(deleteListingsFromList.pending, (state) => {
        state.DeleteListings_loading = true;
      })
      .addCase(deleteListingsFromList.fulfilled, (state, action) => {
        state.DeleteListings_data = action.payload.data;
        state.DeleteListings_loading = false;
        state.DeleteListings_error = null;
      })
      .addCase(deleteListingsFromList.rejected, (state, action) => {
        state.DeleteListings_loading = false;
        state.DeleteListings_error = action.payload;
      });
  },
});

export default deleteListingsapiSlice.reducer;
