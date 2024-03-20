import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import transactionService from "../../services/transactions";

export const createTransactions = createAsyncThunk(
  "transactions/createTransactionData",
  async (formData, { rejectWithValue }) => {
    try {
      console.log(formData);
      const data = await transactionService.createTransactions(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createTransactionsApiSlice = createSlice({
  name: "createTransactions",
  initialState: {
    createTransactions_data: [],
    createTransactions_loading: false,
    createTransactions_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createTransactions.pending, (state) => {
        state.createTransactions_loading = true;
      })
      .addCase(createTransactions.fulfilled, (state, action) => {
        state.createTransactions_data = action.payload;
        state.createTransactions_loading = false;
        state.createTransactions_error = null;
      })
      .addCase(createTransactions.rejected, (state, action) => {
        state.createTransactions_loading = false;
        state.createTransactions_error = action.payload;
      });
  },
});

export default createTransactionsApiSlice.reducer;
