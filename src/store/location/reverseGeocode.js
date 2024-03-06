import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import LocationServices from "../../services/fetchLocation";

export const FetchReverseGeocodeData = createAsyncThunk(
  "reverveGeocode/fetchreverveGeocodeData",
  async ({ latitude, longitude }, { rejectWithValue }) => {
    try {
      const data = await LocationServices.fetchLocations(latitude, longitude);

      if (data.results && data.results.length > 0) {
        const formattedAddress = data.results[0].formatted_address;
        const geometry = data.results[0].geometry;
        const placeId = data.results[0].place_id;

        // Extracting city name
        const addressComponents = data.results[0].address_components;
        const cityName = addressComponents.find((component) =>
          component.types.includes("locality")
        );

        const result = {
          formattedAddress,
          cityName: cityName ? cityName : "Not found",
          geometry,
          placeId,
        };

        return result;
      } else {
        return {
          formattedAddress: "Not found",
          cityName: "Not found",
          geometry: null,
          placeId: null,
        };
      }
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const reverveGeocodeApiSlice = createSlice({
  name: "reverseGeocoding",
  initialState: {
    reverveGeocode_data: [],
    reverveGeocode_loading: false,
    reverveGeocode_error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(FetchReverseGeocodeData.pending, (state) => {
        state.reverveGeocode_loading = true;
      })
      .addCase(FetchReverseGeocodeData.fulfilled, (state, action) => {
        state.reverveGeocode_data = action.payload;
        state.reverveGeocode_loading = false;
        state.reverveGeocode_error = null;
      })
      .addCase(FetchReverseGeocodeData.rejected, (state, action) => {
        state.reverveGeocode_loading = false;
        state.reverveGeocode_error = action.payload;
      });
  },
});

export default reverveGeocodeApiSlice.reducer;
