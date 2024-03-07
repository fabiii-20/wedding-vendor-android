import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const updateListingData = createAsyncThunk(
  "listings/updateListingApiData",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      console.log(formData);
      const data = await ListingService.updateListings(id, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updatelistingApiSlice = createSlice({
  name: "updateListings",
  initialState: {
    updateListings_data: [],
    updateListings_loading: false,
    updateListings_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateListingData.pending, (state) => {
        state.updateListings_loading = true;
      })
      .addCase(updateListingData.fulfilled, (state, action) => {
        state.updateListings_data = action.payload;
        state.updateListings_loading = false;
        state.updateListings_error = null;
      })
      .addCase(updateListingData.rejected, (state, action) => {
        state.updateListings_loading = false;
        state.updateListings_error = action.payload;
      });
  },
});

export default updatelistingApiSlice.reducer;
