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
  TextInput,
} from "react-native";
import {
  Entypo,
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useToast } from "react-native-toast-notifications";
import { useEffect, useState } from "react";
import { createBookings } from "../../store/bookings/createBooking";
import { fetchCartItems } from "../../store/cart/fetchCartItems";

const Checkout = ({
  navigation,
  route: {
    params: { name, email, phone, customerId, totalPrice },
  },
}) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const { createBookings_data, createBookings_loading } = useSelector(
    (state) => state.createBookings
  );

  const handleNext = async () => {
    const formData = {
      paymentMode: "Offline",
      customerId: customerId,
    };

    try {
      await dispatch(createBookings(formData)).unwrap();
      navigation.navigate("Bottommenu", {
        screen: "Bookings",
      });
      showToast({ msg: "Booking Placed Successfully", type: "success" });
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
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />

      <View style={styles.subCont}>
        <Text style={styles.labelTxt}>
          Name : <Text style={styles.labelHoverTxt}>{name}</Text>
        </Text>
        <Text style={styles.labelTxt}>
          Phone Number : <Text style={styles.labelHoverTxt}>{phone}</Text>
        </Text>
        <Text style={styles.labelTxt}>
          Email : <Text style={styles.labelHoverTxt}>{email}</Text>
        </Text>
        <View style={styles.divider} />
        <TouchableOpacity
          style={styles.changeCont}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.changeText}>Change Customer</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.checkoutCont}>
        <Text style={styles.totalPriceTxt}>
          Total Price :{" "}
          <Text style={styles.totalPricehoverTxt}>₹{totalPrice}</Text>
        </Text>
        <TouchableOpacity
          style={styles.buttonCont}
          onPress={handleNext}
          disabled={createBookings_loading}
        >
          {createBookings_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
          <Text style={styles.buttonTxt}>Checkout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subCont: {
    borderWidth: 1,
    gap: 10,
    borderColor: "#EBEBEB",
    borderRadius: 6,
    paddingVertical: 10,
    marginHorizontal: 20,
  },
  labelTxt: {
    paddingHorizontal: 20,

    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 16,
  },
  labelHoverTxt: {
    color: COLORS.border,
  },
  divider: { borderBottomWidth: 1, borderColor: "#EBEBEB" },
  changeCont: {
    alignSelf: "center",
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  changeText: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 16,
    color: COLORS.primary,
  },
  checkoutCont: {
    marginTop: "auto",
    elevation: 10,
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  totalPriceTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  totalPricehoverTxt: {
    color: COLORS.primary,
    fontFamily: FONTS.Poppins_500Medium,
  },
  buttonCont: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },

  buttonTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },
});
export default Checkout;
