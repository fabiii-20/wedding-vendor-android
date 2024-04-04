import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bookingService from "../../services/bookings";

export const FetchBookingsData = createAsyncThunk(
  "bookings/fetchbookingsapiSlice",
  async ({ status, filters, page }, { rejectWithValue }) => {
    try {
      const data = await bookingService.fetchbookings(status, filters, page);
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
    Bookings_TotalCount: 0,
    Bookings_Page: 0,
  },
  reducers: {
    setBookingPage(state, action) {
      state.Bookings_Page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(FetchBookingsData.pending, (state, action) => {
        state.Bookings_loading = true;
      })
      .addCase(FetchBookingsData.fulfilled, (state, action) => {
        console.log("from bookings store-->", action?.payload.total);
        const newData = action.payload.data;
        const isRefreshing = action?.meta?.arg?.refreshing;

        if (isRefreshing) {
          state.Bookings_data = newData;
        } else {
          newData.forEach((newItem) => {
            const index = state.Bookings_data.findIndex(
              (existingItem) => existingItem?._id === newItem?._id
            );
            if (index !== -1) {
              state.Bookings_data[index] = newItem;
            } else {
              state.Bookings_data.push(newItem);
            }
          });
        }

        state.Bookings_TotalCount = action.payload?.total;
        state.Bookings_loading = false;
        state.Bookings_error = null;
      })
      .addCase(FetchBookingsData.rejected, (state, action) => {
        state.Bookings_loading = false;
        state.Bookings_error = action.payload;
        console.log("error-->", action.payload);
        state.Bookings_TotalCount = 0;
        state.Bookings_data = [];
      });
  },
});

export const { setBookingPage } = bookingsApiSlice.actions;

export default bookingsApiSlice.reducer;
