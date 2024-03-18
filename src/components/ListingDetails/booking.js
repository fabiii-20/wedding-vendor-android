import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  Pressable,
} from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS, images } from "../../constants";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Generalstyles from "../../constants/Genstyles";
import EmptyStateMessage from "../Common/emptyData";

const BookingPage = () => {
  const { Bookings_data, Bookings_loading, Bookings_error } = useSelector(
    (state) => state.BookingsList
  );

  const renderItems = ({ item, index }) => {
    console.log(item);
    return (
      <View style={styles.subCont}>
        <Text style={styles.nameTxt}>Booking Id : {item?.bookingNumber}</Text>
        <Text style={styles.nameTxt}>
          Name : <Text style={styles.namehoverTxt}>{item?.customerName}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Email : <Text style={styles.namehoverTxt}>{item?.customerEmail}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Date :{" "}
          <Text
            style={[
              styles.namehoverTxt,
              { fontFamily: FONTS.Poppins_600SemiBold, color: COLORS.primary },
            ]}
          >
            {item?.customerId}
          </Text>
        </Text>
        <View style={styles.buttonCont}>
          <Pressable style={styles.buttonsubCont}>
            <Text style={styles.buttonTxt}>Bookings</Text>
          </Pressable>
          <Pressable style={styles.buttonsubCont2}>
            <Image
              source={images.phoneImg}
              style={styles.phoneimg}
              resizeMode="contain"
            />
            <Text style={styles.buttonTxt}>91232456789</Text>
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <ScrollView
      nestedScrollEnabled={true}
      showsVerticalScrollIndicator={false}
      style={styles.container}
    >
      <FlatList
        contentContainerStyle={Generalstyles.flatlistCont}
        scrollEnabled={false}
        data={Bookings_data}
        keyExtractor={(item) => item?._id}
        renderItem={renderItems}
        ListEmptyComponent={() => (
          <EmptyStateMessage onLoading={Bookings_loading} />
        )}
      />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subCont: {
    borderWidth: 1,
    backgroundColor: "#F7F7F7",
    borderColor: "#B6B6B6",
    borderStyle: "dashed",
    marginTop: 20,
    marginVertical: 10,
    marginHorizontal: 20,
    paddingVertical: 10,
    paddingHorizontal: 20,
    gap: 10,
  },
  nameTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  namehoverTxt: {
    color: "#8B8F92",
    fontFamily: FONTS.Poppins_500Medium,
  },
  buttonCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 10,
    gap: 10,
  },
  buttonsubCont: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    // marginHorizontal: 10,
    paddingVertical: 5,
    paddingHorizontal: 20,
    alignItems: "center",
    borderRadius: 20,
  },
  buttonsubCont2: {
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#14C61B",
    backgroundColor: "#14C61B",
    // marginHorizontal: 10,
    paddingVertical: 5,
    paddingHorizontal: 20,
    alignItems: "center",
    gap: 5,
    borderRadius: 20,
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },
  phoneimg: {
    width: 13,
    height: 13,
    marginBottom: 2,
  },
});

export default BookingPage;
