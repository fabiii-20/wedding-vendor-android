import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import profileService from "../../services/profiles";

export const changePasswordApi = createAsyncThunk(
  "profiles/changePasswordApislice",
  async (formData, { rejectWithValue }) => {
    try {
      const data = await profileService.changePassword(formData);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const changePasswordsApiSlice = createSlice({
  name: "changePassword",
  initialState: {
    changePassword_data: [],
    changePassword_loading: false,
    changePassword_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(changePasswordApi.pending, (state) => {
        state.changePassword_loading = true;
      })
      .addCase(changePasswordApi.fulfilled, (state, action) => {
        state.changePassword_data = action.payload;
        state.changePassword_loading = false;
        state.changePassword_error = null;
      })
      .addCase(changePasswordApi.rejected, (state, action) => {
        state.changePassword_loading = false;
        state.changePassword_error = action.payload;
      });
  },
});

export default changePasswordsApiSlice.reducer;
