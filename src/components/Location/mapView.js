import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import { Marker } from "react-native-maps";
import MapView, { PROVIDER_GOOGLE } from "react-native-maps";

export default function Mapview({
  route: {
    params: { coordinates },
  },
}) {
  const latitude = coordinates?.lat;
  const longitude = coordinates?.lng;

  const [markerCoords, setMarkerCoords] = useState({
    latitude: latitude, // Initial latitude
    longitude: longitude, // Initial longitude
  });

  const selectedLocationHandler = (event) => {
    const { latitude, longitude } = event.nativeEvent.coordinate;
    console.log(event.nativeEvent);
    console.log(latitude, longitude);
    setMarkerCoords({ latitude, longitude });
  };

  const handleRegionChange = (region) => {
    console.log(region);
    setMarkerCoords({
      latitude: region.latitude,
      longitude: region.longitude,
    });
  };

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={{
          latitude,
          longitude,
          latitudeDelta: 0.0922,
          longitudeDelta: 0.0421,
        }}
        onPress={selectedLocationHandler}
      >
        <Marker
          coordinate={markerCoords}
          title="Marker Title"
          description="Marker Description"
          draggable
        />
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    width: "100%",
    height: "100%",
  },
});
