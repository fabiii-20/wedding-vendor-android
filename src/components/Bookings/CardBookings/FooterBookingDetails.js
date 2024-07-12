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
import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
import { updateBookingStatus } from "../../../store/bookings/updateBookingStatus";
import { fetchBookingDetails } from "../../../store/bookings/fetchBookingdetails";

const FooterBookingDetails = ({
  bookingID,
  bookingNumber,
  customerName,
  customerEmail,
  customerPhone,
  paymentStatus,
  bookingStatus,
  bookingItems,
  advanceTotal,
  cartItemId,
  cartItems,
}) => {
  const navigation = useNavigation();
  const toast = useToast();
  const dispatch = useDispatch();

  const { updateBookingStatus_loading } = useSelector(
    (state) => state.updateBookingStatus
  );
  const [status, setStatus] = useState(false);

  const {
    itemStatus,
    bookingAmount,
    itemPaymentStatus,
    paidAmount,
    remainingAmount,
  } = cartItems ?? {};

  const getBookingStatusColor = (bookingStatus) => {
    switch (bookingStatus) {
      case "Pending":
        return "#F06F07";
      case "Confirmed":
        return "#14BF1B";
      default:
        return "#FF1B1B";
    }
  };

  const openDailer = async (number) => {
    await Linking.openURL(`tel:${number}`);
  };

  const handleSubmit = async (status) => {
    const formData = {
      itemId: cartItemId,
      status: status,
    };
    setStatus(status);

    try {
      await dispatch(updateBookingStatus({ id: bookingID, formData })).unwrap();
      showToast({ msg: "Booking status updated", type: "success" });
      dispatch(fetchBookingDetails({ id: bookingID, itemId: cartItemId }));
    } catch (rejectedValueOrSerializedError) {
      // handle error here
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "top",
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.customerCont}>
        <View style={styles.divider}>
          <Text style={styles.labelTxt}>Customer Details</Text>
        </View>
        <Text style={styles.nameTxt}>
          Name : <Text style={styles.namehoverTxt}>{customerName}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Email : <Text style={styles.namehoverTxt}>{customerEmail}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Location : <Text style={styles.namehoverTxt}>N/A</Text>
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
          Item Status :{" "}
          <Text
            style={[
              styles.statushoverTxt,
              {
                color: getBookingStatusColor(itemStatus),
              },
            ]}
          >
            {itemStatus}
          </Text>
        </Text>
      </View>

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

      <View style={[styles.paymentCont]}>
        <View style={styles.divider}>
          <Text style={styles.labelTxt}>Payment Details</Text>
        </View>
        <Text style={styles.paymentTxt}>
          Booking Amount :{" "}
          <Text style={styles.paymenthoverTxt}>₹{bookingAmount}</Text>
        </Text>
        <Text style={styles.paymentTxt}>
          Paid Amount :{" "}
          <Text style={styles.paymenthoverTxt}>₹{paidAmount}</Text>
        </Text>
        <Text style={styles.paymentTxt}>
          Remaining Amount :{" "}
          <Text style={styles.paymenthoverTxt}>₹{remainingAmount}</Text>
        </Text>
      </View>

      <View style={styles.subCont}>
        <Text style={styles.statusTxt}>
          Item Payment Status :{" "}
          <Text
            style={[
              styles.statushoverTxt,
              {
                color: getBookingStatusColor(itemPaymentStatus),
              },
            ]}
          >
            {itemPaymentStatus}
          </Text>
        </Text>
      </View>

      {itemStatus === "Confirmed" && (
        <TouchableOpacity
          style={styles.paymentButton}
          activeOpacity={0.7}
          onPress={() =>
            navigation.navigate("Transactionpage", {
              id: bookingID,
              bookingItemsId: cartItemId,
            })
          }
        >
          <Text style={styles.paymentButtonTxt}>Add Payment</Text>
        </TouchableOpacity>
      )}

      {itemStatus === "Pending" && (
        <View style={styles.buttonCont}>
          <TouchableOpacity
            style={styles.ConfirmButtonCont}
            activeOpacity={0.7}
            onPress={() => handleSubmit("Confirmed")}
          >
            <Text style={styles.ConfirmButton}>Confirm Booking</Text>
            {updateBookingStatus_loading && status === "Confirmed" && (
              <ActivityIndicator size="small" color="white" />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.rejectButtonCont}
            activeOpacity={0.7}
            onPress={() => handleSubmit("Rejected")}
          >
            {updateBookingStatus_loading && status === "Rejected" && (
              <ActivityIndicator size="small" color={COLORS.primary} />
            )}
            <Text style={styles.rejectButton}>Reject Booking</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
    marginHorizontal: 15,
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
    borderRadius: 16,
    borderColor: "#EBEBEB",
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
    borderRadius: 16,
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
    marginVertical: 15,
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 60,
    alignItems: "center",
    alignSelf: "center",
    borderRadius: 10,
  },
  paymentButtonTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
  divider: {
    borderBottomWidth: 1,
    paddingBottom: 2,
    borderColor: "#E6E6E6",
  },
  buttonCont: {
    marginVertical: 20,
    gap: 5,
  },
  ConfirmButtonCont: {
    flexDirection: "row-reverse",
    gap: 10,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  ConfirmButton: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
  rejectButtonCont: {
    gap: 10,
    flexDirection: "row",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 15,
    paddingHorizontal: 40,
    marginVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rejectButton: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: COLORS.primary,
    textAlign: "center",
  },

  paymentCont: {
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: "#EBEBEB",
  },
  paymentTxt: {
    fontFamily: FONTS.Poppins_400Regular,
  },
  paymenthoverTxt: {
    fontFamily: FONTS.Poppins_400Regular,
  },
});

FooterBookingDetails.propTypes = {
  bookingID: PropTypes.string,
  bookingNumber: PropTypes.string,
  customerName: PropTypes.string,
  customerEmail: PropTypes.string,
  customerPhone: PropTypes.string,
  paymentStatus: PropTypes.string,
  bookingStatus: PropTypes.string,
  bookingItems: PropTypes.array,
  advanceTotal: PropTypes.number,
  cartItemId: PropTypes.string,
};

export default FooterBookingDetails;
