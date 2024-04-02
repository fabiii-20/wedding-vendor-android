import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bookingService from "../../services/bookings";

export const updateBookingStatus = createAsyncThunk(
  "bookings/updatebookingStatusData",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const { data } = await bookingService.updateBookingStatus(id, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const updateBookingstatusApiSlice = createSlice({
  name: "updateBookingStatus",
  initialState: {
    updateBookingStatus_data: [],
    updateBookingStatus_loading: false,
    updateBookingStatus_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateBookingStatus.pending, (state) => {
        state.updateBookingStatus_loading = true;
      })
      .addCase(updateBookingStatus.fulfilled, (state, action) => {
        state.updateBookingStatus_data = action.payload;
        state.updateBookingStatus_loading = false;
        state.updateBookingStatus_error = null;
      })
      .addCase(updateBookingStatus.rejected, (state, action) => {
        state.updateBookingStatus_loading = false;
        state.updateBookingStatus_error = action.payload;
        state.updateBookingStatus_data = [];
      });
  },
});

export default updateBookingstatusApiSlice.reducer;
