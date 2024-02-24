import axios from "axios";

const reverseGeoCodeService = {};
const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_API_KEY;

reverseGeoCodeService.fetchLocations = async (latitude, longitude) => {
  const apiUrl = `https://maps.googleapis.com/maps/api/geocode/json`;
  const { data } = await axios.get(apiUrl, {
    params: {
      latlng: `${latitude},${longitude}`,
      key: GOOGLE_MAPS_API_KEY,
    },
  });
  return data;
};

export default reverseGeoCodeService;
