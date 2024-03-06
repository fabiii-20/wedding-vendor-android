import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/createListing";

export const createFinalListingData = createAsyncThunk(
  "listings/createfinalListingData",
  async (formData, { rejectWithValue }) => {
    try {
      console.log(formData);
      const data = await ListingService.createListings(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createlistingApiSlice = createSlice({
  name: "createListings",
  initialState: {
    FinalListing_data: [],
    FinalListing_loading: false,
    FinalListing_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createFinalListingData.pending, (state) => {
        state.FinalListing_loading = true;
      })
      .addCase(createFinalListingData.fulfilled, (state, action) => {
        state.FinalListing_data = action.payload;
        state.FinalListing_loading = false;
        state.FinalListing_error = null;
      })
      .addCase(createFinalListingData.rejected, (state, action) => {
        state.FinalListing_loading = false;
        state.FinalListing_error = action.payload;
      });
  },
});

export default createlistingApiSlice.reducer;
