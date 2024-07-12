import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import categoryService from "../../services/fetchCategory";

export const FetchcategoryQuestions = createAsyncThunk(
  "categories/fetchcategoryquestions",
  async ({ categoryId }, { rejectWithValue }) => {
    try {
      const { data } = await categoryService.fetchcategoryQuestions(categoryId);
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const categoryQuestionsApiSlice = createSlice({
  name: "CategoryQuestions",
  initialState: {
    categoryQuestions_data: [],
    categoryQuestions_loading: false,
    categoryQuestions_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(FetchcategoryQuestions.pending, (state) => {
        state.categoryQuestions_loading = true;
      })
      .addCase(FetchcategoryQuestions.fulfilled, (state, action) => {
        state.categoryQuestions_data = action.payload;
        state.categoryQuestions_loading = false;
        state.categoryQuestions_error = null;
      })
      .addCase(FetchcategoryQuestions.rejected, (state, action) => {
        state.categoryQuestions_loading = false;
        state.categoryQuestions_error = action.payload;
        state.categoryQuestions_data = [];
      });
  },
});

export default categoryQuestionsApiSlice.reducer;
