import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import EnquiryService from "../../services/enquiries";

export const createEnquiry = createAsyncThunk(
  "enquiries/createEnquiresApi",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await EnquiryService.createEnquiry(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const createEnquiryApiSlice = createSlice({
  name: "createEnquiries",
  initialState: {
    createEnquiry_data: [],
    createEnquiry_loading: false,
    createEnquiry_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createEnquiry.pending, (state) => {
        state.createEnquiry_loading = true;
      })
      .addCase(createEnquiry.fulfilled, (state, action) => {
        state.createEnquiry_data = action.payload;
        state.createEnquiry_loading = false;
        state.createEnquiry_error = null;
      })
      .addCase(createEnquiry.rejected, (state, action) => {
        state.createEnquiry_loading = false;
        state.createEnquiry_error = action.payload;
        state.createEnquiry_data = [];
      });
  },
});

export default createEnquiryApiSlice.reducer;
