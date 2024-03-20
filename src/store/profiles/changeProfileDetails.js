import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import profileService from "../../services/profiles";

export const changeuserProfileDetails = createAsyncThunk(
  "profiles/changeuserProfileDetailsApislice",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await profileService.changeuserProfileDetails(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const changeuserProfileDetailsApiSlice = createSlice({
  name: "changeUserProfileDetails",
  initialState: {
    changeProfile_data: [],
    changeProfile_loading: false,
    changeProfile_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(changeuserProfileDetails.pending, (state) => {
        state.changeProfile_loading = true;
      })
      .addCase(changeuserProfileDetails.fulfilled, (state, action) => {
        state.changeProfile_data = action.payload;
        state.changeProfile_loading = false;
        state.changeProfile_error = null;
      })
      .addCase(changeuserProfileDetails.rejected, (state, action) => {
        state.changeProfile_loading = false;
        state.changeProfile_error = action.payload;
      });
  },
});

export default changeuserProfileDetailsApiSlice.reducer;
