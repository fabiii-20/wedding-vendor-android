import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Pressable,
  Linking,
} from "react-native";

import { useToast } from "react-native-toast-notifications";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";
import { COLORS, FONTS, images } from "../../../constants";
import dayjs from "dayjs";
import { Display, Seperator } from "../../../util";

const FooterBookingDetails = ({
  bookingNumber,
  customerName,
  customerEmail,
  customerPhone,
  paymentStatus,
  bookingStatus,
  advanceTotal,
}) => {
  const getBookingStatusColor = (bookingStatus) => {
    switch (bookingStatus) {
      case "pending":
        return "#F06F07";
      case "confirmed":
        return "#14BF1B";
      default:
        return "#FF1B1B";
    }
  };
  const openDailer = async (number) => {
    await Linking.openURL(`tel:${number}`);
  };
  return (
    <View style={styles.container}>
      <Text style={styles.labelTxt}>Customer Details</Text>
      <View style={styles.customerCont}>
        <Text style={styles.nameTxt}>
          Name : <Text style={styles.namehoverTxt}>{customerName}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Email : <Text style={styles.namehoverTxt}>{customerEmail}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Location : <Text style={styles.namehoverTxt}></Text>
        </Text>
        <Pressable
          style={styles.buttonsubCont}
          onPress={() => openDailer(customerPhone)}
        >
          <Image
            source={images.phoneImg}
            style={styles.phoneimg}
            resizeMode="contain"
          />
          <Text style={styles.buttonTxt}>{customerPhone}</Text>
        </Pressable>
      </View>

      <Seperator height={Display.setHeight(1)} />

      <View style={styles.subCont}>
        <Text style={styles.statusTxt}>
          Booking Status :{" "}
          <Text
            style={[
              styles.statushoverTxt,
              {
                color: getBookingStatusColor(bookingStatus),
              },
            ]}
          >
            {bookingStatus}
          </Text>
        </Text>
      </View>
      <View style={styles.subCont}>
        <Text style={styles.statusTxt}>
          Payment Status :{" "}
          <Text
            style={[
              styles.statushoverTxt,
              {
                color: getBookingStatusColor(paymentStatus),
              },
            ]}
          >
            {paymentStatus}
          </Text>
        </Text>
      </View>
      <Pressable style={styles.paymentButton}>
        <Text style={styles.paymentButtonTxt}>Add Payment</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    marginHorizontal: 20,
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 18,
  },
  customerCont: {
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    borderStyle: "dashed",
  },
  nameTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  namehoverTxt: {
    color: "#8B8F92",
    fontFamily: FONTS.Poppins_500Medium,
  },
  buttonsubCont: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#14C61B",
    backgroundColor: "#14C61B",
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    alignSelf: "flex-start",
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
  subCont: {
    borderWidth: 1,
    borderColor: "#EBEBEB",

    marginVertical: 10,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 5,
    gap: 5,
  },
  statusTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
  statushoverTxt: {
    color: "#8B8F92",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
    textTransform: "capitalize",
  },
  paymentButton: {
    marginVertical: 20,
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

FooterBookingDetails.propTypes = {
  bookingNumber: PropTypes.string,
  customerName: PropTypes.string,
  customerEmail: PropTypes.string,
  customerPhone: PropTypes.string,
  paymentStatus: PropTypes.string,
  bookingStatus: PropTypes.string,
  advanceTotal: PropTypes.number,
};

export default FooterBookingDetails;
