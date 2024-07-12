import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import transactionService from "../../services/transactions";

export const FetchTransactions = createAsyncThunk(
  "transactions/FetchTransactionsData",
  async ({ page, filters }, { rejectWithValue }) => {
    try {
      const data = await transactionService.fetchTransactions(page, filters);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchTransactionsApiSlice = createSlice({
  name: "FetchTransactions",
  initialState: {
    fetchTransactions_data: [],
    fetchTransactions_loading: false,
    fetchTransactions_error: null,
    fetchTransactions_Totalcount: 0,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(FetchTransactions.pending, (state) => {
        state.fetchTransactions_loading = true;
      })
      .addCase(FetchTransactions.fulfilled, (state, action) => {
        const newData = action.payload.data;
        const isRefreshing = action.meta.arg.refreshing;

        if (isRefreshing) {
          state.fetchTransactions_data = newData;
        } else {
          newData.forEach((newItem) => {
            const index = state.fetchTransactions_data.findIndex(
              (existingItem) => existingItem?._id === newItem?._id
            );

            if (index !== -1) {
              state.fetchTransactions_data[index] = newItem;
            } else {
              state.fetchTransactions_data.push(newItem);
            }
          });
        }
        state.fetchTransactions_Totalcount = action.payload?.total;

        state.fetchTransactions_loading = false;
        state.fetchTransactions_error = null;
      })
      .addCase(FetchTransactions.rejected, (state, action) => {
        state.fetchTransactions_loading = false;
        state.fetchTransactions_error = action.payload;
        state.fetchTransactions_Totalcount = 0;
        state.fetchTransactions_data = [];
      });
  },
});

export default fetchTransactionsApiSlice.reducer;
