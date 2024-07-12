import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import CustomerService from "../../services/customers";

export const createCustomers = createAsyncThunk(
  "customer/createCustomersApi",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await CustomerService.createCustomers(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const CreatecustomerApiSlice = createSlice({
  name: "createCustomer",
  initialState: {
    createCustomer_data: [],
    createCustomer_loading: false,
    createCustomer_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createCustomers.pending, (state) => {
        state.createCustomer_loading = true;
      })
      .addCase(createCustomers.fulfilled, (state, action) => {
        state.createCustomer_data = action.payload;
        state.createCustomer_loading = false;
        state.createCustomer_error = null;
      })
      .addCase(createCustomers.rejected, (state, action) => {
        state.createCustomer_loading = false;
        state.createCustomer_error = action.payload;
      });
  },
});

export default CreatecustomerApiSlice.reducer;
