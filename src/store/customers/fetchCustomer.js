import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CustomerService from "../../services/customers";

export const fetchCustomers = createAsyncThunk(
  "customer/fetchCustomersData",
  async (phoneNo, { rejectWithValue }) => {
    try {
      const { data } = await CustomerService.fetchCustomers(phoneNo);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const CustomerApiSlice = createSlice({
  name: "CustomerData",
  initialState: {
    Customer_data: [],
    Customer_loading: false,
    Customer_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCustomers.pending, (state) => {
        state.Customer_loading = true;
      })
      .addCase(fetchCustomers.fulfilled, (state, action) => {
        state.Customer_data = action.payload;
        state.Customer_loading = false;
        state.Customer_error = null;
      })
      .addCase(fetchCustomers.rejected, (state, action) => {
        state.Customer_loading = false;
        state.Customer_error = action.payload;
        state.Customer_data = [];
      });
  },
});

export default CustomerApiSlice.reducer;
