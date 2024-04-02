import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bookingService from "../../services/bookings";

export const fetchBookingDetails = createAsyncThunk(
  "bookings/fetchBookingsDetailsdata",
  async ({ id, itemId }, { rejectWithValue }) => {
    try {
      const data = await bookingService.fetchbookingsDetails(id, itemId);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchBookingDetailsapiSlice = createSlice({
  name: "BookingDetails",
  initialState: {
    BookingDetails_data: [],
    BookingDetails_loading: false,
    BookingDetails_error: null,
    BookingDetails_ID: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBookingDetails.pending, (state, action) => {
        state.BookingDetails_loading = true;
        state.BookingDetails_ID = action?.meta?.arg;
      })
      .addCase(fetchBookingDetails.fulfilled, (state, action) => {
        state.BookingDetails_data = action.payload.data;
        state.BookingDetails_loading = false;
        state.BookingDetails_error = null;
      })
      .addCase(fetchBookingDetails.rejected, (state, action) => {
        state.BookingDetails_loading = false;
        state.BookingDetails_error = action.payload;
        state.BookingDetails_data = [];
      });
  },
});

export default fetchBookingDetailsapiSlice.reducer;
