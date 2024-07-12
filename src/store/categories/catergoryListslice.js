import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import categoryService from "../../services/fetchCategory";

export const Fetchcategorylist = createAsyncThunk(
  "categories/fetchcategorylist",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await categoryService.fetchcategoryList();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const categoriesApiSlice = createSlice({
  name: "CategoryList",
  initialState: {
    categoryList_data: [],
    categoryList_loading: false,
    categoryList_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(Fetchcategorylist.pending, (state) => {
        state.categoryList_loading = true;
      })
      .addCase(Fetchcategorylist.fulfilled, (state, action) => {
        state.categoryList_data = action.payload;
        state.categoryList_loading = false;
        state.categoryList_error = null;
      })
      .addCase(Fetchcategorylist.rejected, (state, action) => {
        state.categoryList_loading = false;
        state.categoryList_error = action.payload;
      });
  },
});

export default categoriesApiSlice.reducer;
