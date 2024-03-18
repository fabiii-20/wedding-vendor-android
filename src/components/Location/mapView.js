import React, { useState } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
} from "react-native";
import { Marker } from "react-native-maps";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";
import { useDispatch, useSelector } from "react-redux";
import { FetchReverseGeocodeData } from "../../store/location/reverseGeocode";
import { COLORS, FONTS } from "../../constants";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { registerUpdateForms } from "../../store/actions/registerActions";
import { StackActions } from "@react-navigation/native";
import { Display } from "../../util";
import SkeletonPlaceholder from "../Common/skeletonLoader";
import { editRegisterUpdateForms } from "../../store/actions/EditListingActions/listingsActions";

export default function Mapview({
  navigation,
  route: {
    params: { coordinates, type = null },
  },
}) {
  const dispatch = useDispatch();
  const { reverveGeocode_data, reverveGeocode_loading, reverveGeocode_error } =
    useSelector((state) => state.reverseGeocoding);
  const { latitude, longitude } = coordinates;

  console.log(type, "ddss");

  const [markerCoords, setMarkerCoords] = useState({
    latitude: latitude, // Initial latitude
    longitude: longitude, // Initial longitude
  });

  const selectedLocationHandler = (event) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    setMarkerCoords({ latitude, longitude });
    dispatch(FetchReverseGeocodeData({ latitude, longitude }));
  };

  const handleRegionChange = (region) => {
    console.log(region);
    setMarkerCoords({
      latitude: region.latitude,
      longitude: region.longitude,
    });
  };

  const handleplaceconfirmation = () => {
    if (type) {
      dispatch(editRegisterUpdateForms("editLocation", reverveGeocode_data));
    } else {
      dispatch(registerUpdateForms("location", reverveGeocode_data));
    }
    const popAction = StackActions.pop(2);
    navigation.dispatch(popAction);
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.001,
          longitudeDelta: 0.001,
        }}
        onPress={selectedLocationHandler}
        loadingEnabled={true}
      >
        <Marker
          coordinate={markerCoords}
          title="Marker Title"
          description="Marker Description"
          draggable
        />
      </MapView>
      <TouchableOpacity
        style={styles.inputView}
        activeOpacity={0.7}
        onPress={() => navigation.goBack()}
      >
        <TextInput
          style={styles.searchBar}
          placeholder="Search for a building, street name or area"
          editable={false}
        />
        <Ionicons name="search" size={24} color={COLORS.border} />
      </TouchableOpacity>
      <View style={styles.sheet}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          // contentContainerStyle={{ flexGrow: 1 }}
        >
          {reverveGeocode_loading ? (
            <SkeletonPlaceholder borderRadius={4}>
              <SkeletonPlaceholder.Item
                paddingVertical={10}
                marginHorizontal={15}
                marginTop={10}
                width={"50%"}
              />
              <SkeletonPlaceholder.Item
                paddingVertical={10}
                marginHorizontal={15}
                marginTop={15}
              />
            </SkeletonPlaceholder>
          ) : (
            <>
              <View style={styles.boxCont}>
                <Entypo
                  name="location-pin"
                  size={26}
                  color="black"
                  style={{ paddingBottom: 2 }}
                />
                <Text style={styles.cityNametxt}>
                  {reverveGeocode_data?.cityName?.long_name}
                </Text>
                <TouchableOpacity
                  style={styles.changeButton}
                  onPress={() => navigation.goBack()}
                >
                  <Text style={styles.changeButtonTxt}>Change</Text>
                </TouchableOpacity>
              </View>
              <Text style={styles.formattedTxt}>
                {reverveGeocode_data?.formattedAddress}
              </Text>
            </>
          )}
        </ScrollView>

        {reverveGeocode_loading ? (
          <SkeletonPlaceholder borderRadius={4} marginTop="auto">
            <SkeletonPlaceholder.Item
              paddingVertical={20}
              marginHorizontal={15}
              marginTop={15}
            />
          </SkeletonPlaceholder>
        ) : (
          <TouchableOpacity
            style={styles.confirmButton}
            onPress={handleplaceconfirmation}
            activeOpacity={0.8}
          >
            <Text style={styles.confirmButtonTxt}>Confirm Location</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "80%",
  },
  sheet: {
    width: "100%",
    height: "20%",
    marginTop: "auto",
    backgroundColor: "#FFFFFF",
    paddingVertical: 5,
    overflow: "hidden",
    shadowColor: "#000000",
    shadowOffset: {
      width: 0,
      height: -6,
    },
    shadowRadius: 8,
    shadowOpacity: 0.19,
    elevation: 2,
  },
  boxCont: {
    marginTop: 10,
    marginHorizontal: 20,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    flexWrap: "wrap",
  },
  cityNametxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 18,
  },
  changeButton: {
    marginLeft: "auto",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: 5,
  },
  changeButtonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: COLORS.primary,
    fontSize: 12,
  },
  formattedTxt: {
    marginHorizontal: 20,
    paddingTop: 10,
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 12,
    color: "#373636",
  },
  confirmButton: {
    marginHorizontal: 20,
    paddingVertical: 10,
    marginVertical: 5,
    borderRadius: 6,
    alignItems: "center",
    backgroundColor: COLORS.primary,
  },
  confirmButtonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },
  inputView: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginHorizontal: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 10,
    backgroundColor: "white",
    position: "absolute",
    top: Display.setHeight(6),
    left: 5,
    right: 5,
  },
  searchBar: {
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 13,
    flex: 1,
  },
});
