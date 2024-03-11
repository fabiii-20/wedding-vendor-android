import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";
import { Searchbar } from "react-native-paper";
import * as Location from "expo-location";
import { requestLocationcoordinates } from "../../hooks/useLocation";
import { useDispatch } from "react-redux";
import { registerUpdateForms } from "../../store/actions/registerActions";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
import { FetchReverseGeocodeData } from "../../store/location/reverseGeocode";
import { useState } from "react";

const GOOGLE_MAPS_API_KEY = process.env.EXPO_PUBLIC_API_KEY;

const LocationPage = ({
  navigation,
  route: { params: { route } = { route: null } },
}) => {
  const dispatch = useDispatch();

  console.log(route);

  const reverseGeocoding = async (location) => {
    dispatch(
      FetchReverseGeocodeData({
        latitude: location?.coords?.latitude,
        longitude: location?.coords?.longitude,
      })
    );
    navigation.navigate("MapView", {
      coordinates: {
        latitude: location?.coords?.latitude,
        longitude: location?.coords?.longitude,
      },
      type: route,
    });
  };

  const handleLocationpress = async () => {
    await requestLocationcoordinates()
      .then((coordinates) => reverseGeocoding(coordinates))
      .catch((e) => alert(e));
  };
  return (
    <View style={Styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <Seperator height={Display.setHeight(2)} />
      <View style={Styles.headerCont}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back-sharp" size={24} color="black" />
        </TouchableOpacity>
        <Text style={Styles.headerTxt}>Select a Location</Text>
        <View></View>
      </View>
      <Seperator height={Display.setHeight(2)} />

      <GooglePlacesAutocomplete
        placeholder="Search"
        nearbyPlacesAPI="GooglePlacesSearch"
        onPress={(data, details = null) => {
          dispatch(
            FetchReverseGeocodeData({
              latitude: details?.geometry?.location?.lat,
              longitude: details?.geometry?.location?.lng,
            })
          );
          navigation.navigate("MapView", {
            coordinates: {
              latitude: details?.geometry?.location?.lat,
              longitude: details?.geometry?.location?.lng,
            },
            type: route,
          });
        }}
        fetchDetails
        query={{
          key: GOOGLE_MAPS_API_KEY,
          language: "en",
        }}
        inbetweenCompo={
          <TouchableOpacity
            style={Styles.locationCont}
            onPress={handleLocationpress}
          >
            <Entypo name="location-pin" size={24} color={COLORS.primary} />
            <Text style={Styles.locationTxt}>Use Your Current Location</Text>
          </TouchableOpacity>
        }
        textInputProps={{
          InputComp: Searchbar,
        }}
        keepResultsAfterBlur
        styles={Styles.autosearchContainer}
      />
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  headerCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 15,
  },
  headerTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 21,
    textAlign: "center",
  },
  searchbar: {},
  locationCont: {
    marginHorizontal: 15,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
    marginVertical: 5,
  },
  locationTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
    color: COLORS.primary,
  },
  autosearchContainer: {
    textInputContainer: {
      marginHorizontal: 15,
      marginVertical: 10,
    },
    textInput: {
      fontFamily: FONTS.Poppins_400Regular,
      borderWidth: 1,
      borderRadius: 5,
      height: "auto",
      borderColor: COLORS.border,
      flex: 1,
      paddingHorizontal: 5,
      paddingVertical: 0,
      fontSize: 16,
    },
    separator: {
      height: "auto",
      borderWidth: 0.4,
      borderColor: "#c8c7cc",
    },

    description: {
      fontFamily: FONTS.Poppins_400Regular,
      paddingVertical: 10,
    },
  },
});

export default LocationPage;
