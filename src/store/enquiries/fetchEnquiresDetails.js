import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import EnquiryService from "../../services/enquiries";

export const fetchEnquiriesDetails = createAsyncThunk(
  "enquiries/fetchEnquiriesDetailsData",
  async (id, { rejectWithValue }) => {
    try {
      const { data } = await EnquiryService.fetchenquiriesDetails(id);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const EnquiriesDetailsApiSlice = createSlice({
  name: "EnquiriesDetails",
  initialState: {
    enquiriesDetails_data: [],
    enquiriesDetails_loading: false,
    enquiriesDetails_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnquiriesDetails.pending, (state) => {
        state.enquiriesDetails_loading = true;
      })
      .addCase(fetchEnquiriesDetails.fulfilled, (state, action) => {
        state.enquiriesDetails_data = action.payload;
        state.enquiriesDetails_loading = false;
        state.enquiriesDetails_error = null;
      })
      .addCase(fetchEnquiriesDetails.rejected, (state, action) => {
        state.enquiriesDetails_loading = false;
        state.enquiriesDetails_error = action.payload;
        state.enquiriesDetails_data = [];
      });
  },
});

export default EnquiriesDetailsApiSlice.reducer;
