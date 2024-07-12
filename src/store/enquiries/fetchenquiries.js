import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import EnquiryService from "../../services/enquiries";

export const fetchEnquiries = createAsyncThunk(
  "enquiries/fetchenquiriesData",
  async ({ page, filters }, { rejectWithValue }) => {
    try {
      const data = await EnquiryService.fetchenquiries(page, filters);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const EnquiriesApiSlice = createSlice({
  name: "Enquiries",
  initialState: {
    Enquiry_data: [],
    Enquiry_loading: false,
    Enquiry_Totalcount: 0,
    Enquiry_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnquiries.pending, (state) => {
        state.Enquiry_loading = true;
      })
      .addCase(fetchEnquiries.fulfilled, (state, action) => {
        const newData = action.payload.data;
        const isRefreshing = action.meta.arg.refreshing;

        if (isRefreshing) {
          state.Enquiry_data = newData;
        } else {
          newData.forEach((newItem) => {
            const index = state.Enquiry_data.findIndex(
              (existingItem) => existingItem?._id === newItem?._id
            );

            if (index !== -1) {
              state.Enquiry_data[index] = newItem;
            } else {
              state.Enquiry_data.push(newItem);
            }
          });
        }
        state.Enquiry_Totalcount = action.payload?.total;

        state.Enquiry_loading = false;
        state.Enquiry_error = null;
      })
      .addCase(fetchEnquiries.rejected, (state, action) => {
        state.Enquiry_loading = false;
        state.Enquiry_error = action.payload;
        state.Enquiry_Totalcount = 0;
        state.Enquiry_data = [];
      });
  },
});

export default EnquiriesApiSlice.reducer;
