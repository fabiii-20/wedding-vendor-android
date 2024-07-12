import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const FetchListingData = createAsyncThunk(
  "listings/fetchListings",
  async ({ page }, { rejectWithValue }) => {
    try {
      const data = await ListingService.fetchListings(page);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const FetchCatergoriesListing = createAsyncThunk(
  "listings/FetchCatergoriesListing",
  async (date, { rejectWithValue }) => {
    try {
      const { data } = await ListingService.fetchCategoriesListings(date);
      const result = data.map(({ name, _id }) => ({
        name: name || "",
        listingId: _id || "",
      }));

      return result;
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
    Listings_TotalData: 0,
    Listing_error: null,
    //
    catergoriesListing_data: [],
    catergoriesListing_loading: false,
    catergoriesListing_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(FetchListingData.pending, (state) => {
        state.Listing_loading = true;
      })
      .addCase(FetchListingData.fulfilled, (state, action) => {
        const newData = action.payload.data;
        const isRefreshing = action.meta.arg.refreshing;

        if (isRefreshing) {
          state.Listings_data = newData;
        } else {
          newData.forEach((newItem) => {
            const index = state.Listings_data.findIndex(
              (existingItem) => existingItem?._id === newItem?._id
            );

            if (index !== -1) {
              state.Listings_data[index] = newItem;
            } else {
              state.Listings_data.push(newItem);
            }
          });
        }

        state.Listings_TotalData = action.payload?.total;
        state.Listing_loading = false;
        state.Listing_error = null;
      })
      .addCase(FetchListingData.rejected, (state, action) => {
        state.Listing_loading = false;
        state.Listing_error = action.payload;
      })
      //for catlistings
      .addCase(FetchCatergoriesListing.pending, (state) => {
        state.catergoriesListing_loading = true;
      })
      .addCase(FetchCatergoriesListing.fulfilled, (state, action) => {
        state.catergoriesListing_loading = false;
        state.catergoriesListing_data = action.payload;
      })
      .addCase(FetchCatergoriesListing.rejected, (state, action) => {
        state.catergoriesListing_loading = false;
        state.catergoriesListing_error = action.payload;
      });
  },
});

export default listingApiSlice.reducer;
