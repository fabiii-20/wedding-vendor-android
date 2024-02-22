import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const FetchListingData = createAsyncThunk(
  "listings/fetchListings",
  async (_, { rejectWithValue }) => {
    try {
      const data = await ListingService.fetchListings();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const listingApiSlice = createSlice({
  name: "Listings",
  initialState: {
    Listings_data: [],
    Listing_loading: false,
    Listing_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(FetchListingData.fulfilled, (state, action) => {
        state.Listings_data = action.payload.result;
        state.Listing_loading = false;
        state.Listing_error = null;
      })
      .addCase(FetchListingData.rejected, (state, action) => {
        state.Listing_loading = false;
        state.Listing_error = action.payload;
      })
      .addCase(FetchListingData.pending, (state) => {
        state.Listing_loading = true;
      });
  },
});

export default listingApiSlice.reducer;
