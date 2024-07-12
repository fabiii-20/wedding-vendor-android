import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import ConstantsServices from "../../services/constants";

export const fetchAmenities = createAsyncThunk(
  "constants/fetchAmenitiesApi",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await ConstantsServices.fetchAmenities();
      return data;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const fetchamenitiesApiSlice = createSlice({
  name: "FetchAmenities",
  initialState: {
    amenities_data: [],
    amenities_loading: false,
    amenities_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchAmenities.pending, (state) => {
        state.amenities_loading = true;
      })
      .addCase(fetchAmenities.fulfilled, (state, action) => {
        state.amenities_data = action.payload;
        state.amenities_loading = false;
        state.amenities_error = null;
      })
      .addCase(fetchAmenities.rejected, (state, action) => {
        state.amenities_loading = false;
        state.amenities_error = action.payload;
      });
  },
});

export default fetchamenitiesApiSlice.reducer;
