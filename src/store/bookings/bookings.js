import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bookingService from "../../services/bookings";

export const FetchBookingsData = createAsyncThunk(
  "bookings/fetchbookings",
  async ({ status, filters }, { rejectWithValue }) => {
    try {
      const { data } = await bookingService.fetchbookings(status, filters);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const bookingsApiSlice = createSlice({
  name: "BookingsList",
  initialState: {
    Bookings_data: [],
    Bookings_loading: false,
    Bookings_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(FetchBookingsData.pending, (state) => {
        state.Bookings_loading = true;
      })
      .addCase(FetchBookingsData.fulfilled, (state, action) => {
        state.Bookings_data = action.payload;
        state.Bookings_loading = false;
        state.Bookings_error = null;
      })
      .addCase(FetchBookingsData.rejected, (state, action) => {
        state.Bookings_loading = false;
        state.Bookings_error = action.payload;
        state.Bookings_data = [];
      });
  },
});

export default bookingsApiSlice.reducer;
