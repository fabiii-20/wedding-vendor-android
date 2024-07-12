import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import bookingService from "../../services/bookings";

export const createBookings = createAsyncThunk(
  "bookings/createbookingData",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await bookingService.Createbooking(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createBookingsApiSlice = createSlice({
  name: "createBookings",
  initialState: {
    createBookings_data: [],
    createBookings_loading: false,
    createBookings_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createBookings.pending, (state) => {
        state.createBookings_loading = true;
      })
      .addCase(createBookings.fulfilled, (state, action) => {
        state.createBookings_data = action.payload;
        state.createBookings_loading = false;
        state.createBookings_error = null;
      })
      .addCase(createBookings.rejected, (state, action) => {
        state.createBookings_loading = false;
        state.createBookings_error = action.payload;
        state.createBookings_data = [];
      });
  },
});

export default createBookingsApiSlice.reducer;
