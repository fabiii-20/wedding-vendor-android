import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import fileManagerService from "../../services/fileManager";

const initialState = {
  fileImage: [],
  fileLoading: false,
  fileError: null,
};

export const uploadAllImages = createAsyncThunk(
  "fileManager/updateAllImages",
  async ({ documentFiles }, { rejectWithValue, dispatch }) => {
    try {
      const { imageUrls } = await fileManagerService.getImagesUrl(
        documentFiles
      );
      return imageUrls;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const fileManagerSlice = createSlice({
  name: "fileManager",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(uploadAllImages.pending, (state) => {
        state.fileLoading = true;
      })
      .addCase(uploadAllImages.fulfilled, (state, action) => {
        state.fileLoading = false;
        state.fileImage = action.payload;
      })
      .addCase(uploadAllImages.rejected, (state, action) => {
        state.fileLoading = false;
        state.fileError = action.payload;
        state.fileImage = [];
      });
  },
});

export default fileManagerSlice.reducer;
