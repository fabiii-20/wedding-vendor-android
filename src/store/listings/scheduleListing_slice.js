import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const updateScheduleListingsDates = createAsyncThunk(
  "listings/updateScheduleListingsDatesapi",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const data = await ListingService.updateScheduleListings(id, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateScheduledDatesApiSlice = createSlice({
  name: "updateScheduledListings",
  initialState: {
    ScheduledDates_data: [],
    ScheduledDates_loading: false,
    ScheduledDates_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateScheduleListingsDates.pending, (state) => {
        state.ScheduledDates_loading = true;
      })
      .addCase(updateScheduleListingsDates.fulfilled, (state, action) => {
        state.ScheduledDates_data = action.payload;
        state.ScheduledDates_loading = false;
        state.ScheduledDates_error = null;
      })
      .addCase(updateScheduleListingsDates.rejected, (state, action) => {
        state.ScheduledDates_loading = false;
        state.ScheduledDates_error = action.payload;
      });
  },
});

export default updateScheduledDatesApiSlice.reducer;
