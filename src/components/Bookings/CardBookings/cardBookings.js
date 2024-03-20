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

const CardBookings = ({
  Listings,
  createdDate,
  bookingNumber,
  advanceTotal,
  customerName,
  customerEmail,
  customerPhone,
  onPress,
}) => {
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
              activeOpacity={0.8}
              style={styles.buttonsubCont2}
              onPress={() => openDailer(customerPhone)}
            >
              <Image
                source={images.phoneImg}
                style={styles.phoneimg}
                resizeMode="contain"
              />
              <Text style={styles.buttonTxt}>{customerPhone}</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonsubCont}
              onPress={onPress}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonTxt}>Details</Text>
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
    marginVertical: 10,
  },

  subCont: {
    borderWidth: 1,
    borderColor: "#EBEBEB",
    marginVertical: 10,
    borderRadius: 5,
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
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 35,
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
    paddingVertical: 10,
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

  customerCont: {
    gap: 10,
    borderTopWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: "#F7F7F7",
    borderColor: "#B6B6B6",
    borderStyle: "dashed",
  },
  customerSubcont: { flexDirection: "row" },
  thumbnailImg: { width: 120, height: 110 },
  detailsCont: {
    flex: 1,
    marginHorizontal: 10,
    marginVertical: 5,
    gap: 5,
  },
});

CardBookings.propTypes = {
  // Listings: PropTypes.object,
  createdDate: PropTypes.string,
  bookingNumber: PropTypes.string,
  advanceTotal: PropTypes.PropTypes.string,
};

export default React.memo(CardBookings);
