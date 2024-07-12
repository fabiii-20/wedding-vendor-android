import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import EnquiryService from "../../services/enquiries";

export const updateEnquiriesStatus = createAsyncThunk(
  "enquiries/updateEnquiriesStatusData",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const { data } = await EnquiryService.updateEnquiryStatus(id, formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const UpdateEnquiryStatusApiSlice = createSlice({
  name: "updateEnquiries",
  initialState: {
    updateEnquiries_data: [],
    updateEnquiries_loading: false,
    updateEnquiries_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(updateEnquiriesStatus.pending, (state) => {
        state.updateEnquiries_loading = true;
      })
      .addCase(updateEnquiriesStatus.fulfilled, (state, action) => {
        state.updateEnquiries_data = action.payload;
        state.updateEnquiries_loading = false;
        state.updateEnquiries_error = null;
      })
      .addCase(updateEnquiriesStatus.rejected, (state, action) => {
        state.updateEnquiries_loading = false;
        state.updateEnquiries_error = action.payload;
        state.updateEnquiries_data = [];
      });
  },
});

export default UpdateEnquiryStatusApiSlice.reducer;
