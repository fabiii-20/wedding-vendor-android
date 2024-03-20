import { View, StyleSheet, Text, Image, TouchableOpacity } from "react-native";

import { useToast } from "react-native-toast-notifications";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import { COLORS, FONTS, images } from "../../../constants";
import dayjs from "dayjs";

const CardBookingsDetails = ({
  ListingName,
  ListingsImages,
  ListingsDate,
  createdDate,
  bookingNumber,
  onPress,
  advanceAmount,
}) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: ListingsImages[0] }} style={styles.thumbnailImg} />
      <View style={styles.subCont}>
        <Text style={styles.nameTxt}>
          Booking ID : <Text style={styles.namehoverTxt}>{bookingNumber}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Name : <Text style={styles.namehoverTxt}>{ListingName}</Text>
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
            {dayjs(ListingsDate).format("DD MMM, YY")}
          </Text>
        </Text>
        <Text style={styles.nameTxt}>
          Created Date :{" "}
          <Text style={styles.namehoverTxt}>
            {dayjs(createdDate).format("DD MMM, YY")}
          </Text>
        </Text>
      </View>
      <TouchableOpacity
        style={styles.paymentButton}
        activeOpacity={0.7}
        onPress={onPress}
      >
        <Text style={styles.paymentButtonTxt}>Add Payment</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    marginVertical: 10,
    borderRadius: 5,
    marginHorizontal: 10,
  },
  thumbnailImg: { width: "100%", height: 210 },

  nameTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  namehoverTxt: {
    color: "#8B8F92",
    fontFamily: FONTS.Poppins_500Medium,
  },
  subCont: {
    marginHorizontal: 20,
    marginTop: 15,
    gap: 5,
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

  detailsCont: {
    flex: 1,
    marginHorizontal: 10,
    marginVertical: 5,
    gap: 5,
  },
  paymentButton: {
    marginVertical: 15,
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 40,
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
  },
  paymentButtonTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
});

CardBookingsDetails.propTypes = {
  ListingName: PropTypes.string,
  ListingsImages: PropTypes.array,
  ListingsDate: PropTypes.string,
  createdDate: PropTypes.string,
  bookingNumber: PropTypes.string,
  advanceAmount: PropTypes.number,
};

export default CardBookingsDetails;
