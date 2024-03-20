import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import fileManagerService from "../../services/fileManager";

const initialState = {
  fileImage: [],
  fileLoading: false,
  fileError: null,

  fileSingleImage: [],
  fileSingleLoading: false,
  fileSingleError: null,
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

export const uploadSingleImages = createAsyncThunk(
  "fileManager/uploadSingleImages",
  async ({ documentFiles }, { rejectWithValue, dispatch }) => {
    try {
      const { imageUrls } = await fileManagerService.getImageUrl(documentFiles);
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
      })
      //single image
      .addCase(uploadSingleImages.pending, (state) => {
        state.fileSingleLoading = true;
      })
      .addCase(uploadSingleImages.fulfilled, (state, action) => {
        state.fileSingleLoading = false;
        state.fileSingleImage = action.payload;
      })
      .addCase(uploadSingleImages.rejected, (state, action) => {
        state.fileSingleLoading = false;
        state.fileSingleError = action.payload;
        state.fileSingleImage = [];
      });
  },
});

export default fileManagerSlice.reducer;
