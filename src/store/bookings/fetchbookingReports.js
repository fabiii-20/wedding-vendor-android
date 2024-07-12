import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bookingService from "../../services/bookings";

export const fetchBookingReports = createAsyncThunk(
  "bookings/fetchBookingReportsdata",
  async (formDate, { rejectWithValue }) => {
    try {
      const data = await bookingService.fetchbookingsReports(formDate);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchBookingReportsapiSlice = createSlice({
  name: "BookingReports",
  initialState: {
    BookingReports_data: [],
    BookingReports_loading: false,
    BookingReports_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookingReports.pending, (state, action) => {
        state.BookingReports_loading = true;
      })
      .addCase(fetchBookingReports.fulfilled, (state, action) => {
        state.BookingReports_data = action.payload;
        state.BookingReports_loading = false;
        state.BookingReports_error = null;
      })
      .addCase(fetchBookingReports.rejected, (state, action) => {
        state.BookingReports_loading = false;
        state.BookingReports_error = action.payload;
        state.BookingReports_data = [];
      });
  },
});

export default fetchBookingReportsapiSlice.reducer;
