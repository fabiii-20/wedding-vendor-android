import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ListingService from "../../services/fetchListing";

export const updateBlockedDates = createAsyncThunk(
  "listings/updateBlockedDatesapi",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const data = await ListingService.updateBlockedDates(id, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateblockedDatesApiSlice = createSlice({
  name: "updateblockedDates",
  initialState: {
    BlockedDates_data: [],
    BlockedDates_loading: false,
    BlockedDates_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateBlockedDates.pending, (state) => {
        state.BlockedDates_loading = true;
      })
      .addCase(updateBlockedDates.fulfilled, (state, action) => {
        state.BlockedDates_data = action.payload;
        state.BlockedDates_loading = false;
        state.BlockedDates_error = null;
      })
      .addCase(updateBlockedDates.rejected, (state, action) => {
        state.BlockedDates_loading = false;
        state.BlockedDates_error = action.payload;
      });
  },
});

export default updateblockedDatesApiSlice.reducer;
