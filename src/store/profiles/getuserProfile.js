import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import profileService from "../../services/profiles";

export const fetchUserprofile = createAsyncThunk(
  "profiles/fetchuserProfileApislice",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await profileService.getUserProfile();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const userProfileApiSlice = createSlice({
  name: "userProfile",
  initialState: {
    userProfile_data: [],
    userProfile_loading: false,
    userProfile_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserprofile.pending, (state) => {
        state.userProfile_loading = true;
      })
      .addCase(fetchUserprofile.fulfilled, (state, action) => {
        state.userProfile_data = action.payload;
        state.userProfile_loading = false;
        state.userProfile_error = null;
      })
      .addCase(fetchUserprofile.rejected, (state, action) => {
        state.userProfile_loading = false;
        state.userProfile_error = action.payload;
      });
  },
});

export default userProfileApiSlice.reducer;
