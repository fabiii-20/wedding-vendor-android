import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  Linking,
  FlatList,
  Pressable,
  TouchableOpacity,
} from "react-native";

import { useToast } from "react-native-toast-notifications";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import { COLORS, FONTS, images } from "../../../constants";
import dayjs from "dayjs";
import React from "react";
import { useNavigation } from "@react-navigation/native";

const CardBookings = ({
  Listings,
  createdDate,
  bookingNumber,
  advanceTotal,
  customerName,
  customerEmail,
  customerPhone,
  bookingID,
}) => {
  const navigation = useNavigation();

  const openDailer = async (number) => {
    await Linking.openURL(`tel:${number}`);
  };

  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.subCont}>
        <View style={styles.customerSubcont}>
          <Image
            source={{ uri: item?.listingImages[0] }}
            style={styles.thumbnailImg}
          />
          <View style={styles.detailsCont}>
            <Text style={styles.nameTxt}>{bookingNumber}</Text>

            <Text style={styles.nameTxt}>
              Name :{" "}
              <Text style={styles.namehoverTxt}>{item?.listingName}</Text>
            </Text>
            <Text style={styles.nameTxt}>
              Event Date :{" "}
              <Text
                style={[
                  styles.namehoverTxt,
                  {
                    fontFamily: FONTS.Poppins_600SemiBold,
                    color: COLORS.primary,
                  },
                ]}
              >
                {dayjs(item?.selectedDate).format("DD MMM, YY")}
              </Text>
            </Text>
            <Text style={styles.nameTxt}>
              Created Date :{" "}
              <Text style={styles.namehoverTxt}>
                {dayjs(createdDate).format("DD MMM, YY")}
              </Text>
            </Text>
          </View>
        </View>

        <View style={styles.customerCont}>
          <Text style={styles.nameTxt}>
            Name : <Text style={styles.namehoverTxt}>{customerName}</Text>
          </Text>
          <Text style={styles.nameTxt}>
            Email : <Text style={styles.namehoverTxt}>{customerEmail}</Text>
          </Text>

          <View style={styles.buttonCont}>
            <TouchableOpacity
              style={styles.buttonsubCont}
              onPress={() =>
                navigation.navigate("BookingDetails", {
                  id: bookingID,
                  ItemId: item?._id,
                })
              }
              activeOpacity={0.8}
            >
              <Text style={styles.buttonTxt}>Details</Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.buttonsubCont2}
              onPress={() => openDailer(customerPhone)}
            >
              <Image
                source={images.phoneImg}
                style={styles.phoneimg}
                resizeMode="contain"
              />
              <Text style={styles.buttonTxt}>Contact</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={Listings}
        renderItem={renderItem}
        keyExtractor={(item) => item?._id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
  },

  subCont: {
    borderWidth: 1,
    borderColor: "#EBEBEB",
    marginVertical: 10,
    borderRadius: 12,
    marginHorizontal: 10,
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
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 5,

    gap: 10,
  },
  buttonsubCont: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 8,

    alignItems: "center",
    borderRadius: 20,
  },
  buttonsubCont2: {
    flex: 1,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#14C61B",
    backgroundColor: "#14C61B",
    paddingHorizontal: 20,
    paddingVertical: 8,

    alignItems: "center",
    justifyContent: "center",
    gap: 10,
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

  customerCont: {
    gap: 7,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#F7F7F7",
    borderColor: "#B6B6B6",
    borderStyle: "dashed",
  },
  customerSubcont: { flexDirection: "row", marginTop: 10, marginStart: 10 },
  thumbnailImg: { width: 120, height: 110, borderRadius: 6 },
  detailsCont: {
    flex: 1,
    marginHorizontal: 10,
    marginVertical: 5,
    gap: 5,
  },
});

CardBookings.propTypes = {
  Listings: PropTypes.array,
  createdDate: PropTypes.string,
  bookingNumber: PropTypes.string,
  advanceTotal: PropTypes.PropTypes.string,
  customerName: PropTypes.string,
  customerEmail: PropTypes.string,
  customerPhone: PropTypes.string,
  bookingID: PropTypes.string,
};

export default React.memo(CardBookings);
