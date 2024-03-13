import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const fetchListingDetails = createAsyncThunk(
  "list/fetchListingDetailsdata",
  async (listingId, { rejectWithValue }) => {
    try {
      const data = await ListingService.fetchListingDetails(listingId);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchlistingDetailsapiSlice = createSlice({
  name: "ListingDetails",
  initialState: {
    ListingDetails_data: [],
    ListingDetails_loading: false,
    ListingDetails_error: null,
    ListingDetails_ID: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchListingDetails.pending, (state, action) => {
        state.ListingDetails_loading = true;
        state.ListingDetails_ID = action?.meta?.arg;
      })
      .addCase(fetchListingDetails.fulfilled, (state, action) => {
        state.ListingDetails_data = action.payload.data;
        state.ListingDetails_loading = false;
        state.ListingDetails_error = null;
      })
      .addCase(fetchListingDetails.rejected, (state, action) => {
        state.ListingDetails_loading = false;
        state.ListingDetails_error = action.payload;
        state.ListingDetails_data = [];
      });
  },
});

export default fetchlistingDetailsapiSlice.reducer;
