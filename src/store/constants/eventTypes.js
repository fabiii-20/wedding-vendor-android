import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ConstantsServices from "../../services/constants";

export const fetchEventTypes = createAsyncThunk(
  "constants/fetchEventTypes",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await ConstantsServices.fetchEventType();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetcheventTypesApiSlice = createSlice({
  name: "FetchEventTypes",
  initialState: {
    eventTypes_data: [],
    eventTypes_loading: false,
    eventTypes_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEventTypes.pending, (state) => {
        state.eventTypes_loading = true;
      })
      .addCase(fetchEventTypes.fulfilled, (state, action) => {
        state.eventTypes_data = action.payload;
        state.eventTypes_loading = false;
        state.eventTypes_error = null;
      })
      .addCase(fetchEventTypes.rejected, (state, action) => {
        state.eventTypes_loading = false;
        state.eventTypes_error = action.payload;
      });
  },
});

export default fetcheventTypesApiSlice.reducer;
