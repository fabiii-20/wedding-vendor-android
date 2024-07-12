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
  ScrollView,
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
import { Dropdown } from "react-native-element-dropdown";
import ActivityLoader from "../../components/Common/ActivityLoader";
import { notEmptyIsValid } from "../../validators/authValidators";

const Checkout = ({
  navigation,
  route: {
    params: { name, email, phone, customerId, totalPrice },
  },
}) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const { eventTypes_data, eventTypes_loading } = useSelector(
    (state) => state.FetchEventTypes
  );

  const [formData, setFormData] = useState({
    eventTypeId: "",
    numberOfPeople: "",
    remarks: "",
  });

  const { createBookings_data, createBookings_loading } = useSelector(
    (state) => state.createBookings
  );

  const onChangeSearch = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  const handleNext = async () => {
    const finalData = {
      paymentMode: "Offline",
      customerId: customerId,
      numberOfPeople: Number(formData?.numberOfPeople),
      eventTypeId: formData?.eventTypeId,
      remarks: formData?.remarks,
    };

    if (notEmptyIsValid(formData?.eventTypeId)) {
      try {
        await dispatch(createBookings(finalData)).unwrap();
        navigation.navigate("Bottommenu", {
          screen: "Bookings",
        });
        showToast({ msg: "Booking Placed Successfully", type: "success" });
      } catch (rejectedValueOrSerializedError) {
        showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
      }
    } else {
      showToast({ msg: "Event type required", type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "top",
    });
  };

  if (eventTypes_loading) {
    return <ActivityLoader />;
  }

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <ScrollView showsVerticalScrollIndicator={false}>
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

        <View style={styles.addCont}>
          <View style={styles.headerCont}>
            <Text style={styles.headerTxt}>Additional Details</Text>
          </View>
          <Text style={styles.labelTxt}>
            <Text style={styles.addLabelhoverTxt}>*</Text>
            Event Type
          </Text>
          <Dropdown
            style={[styles.SearchBar, { paddingVertical: 5 }]}
            placeholderStyle={styles.placeholderStyle}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            search
            data={eventTypes_data}
            labelField="name"
            valueField="_id"
            placeholder="Select Events"
            searchPlaceholder="Search..."
            value={formData?.eventTypeId}
            onChange={(item) => {
              onChangeSearch("eventTypeId", item?._id);
            }}
          />
          <Seperator height={Display.setHeight(2)} />
          <Text style={styles.labelTxt}>No of People</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter Total No of People"
              placeholderTextColor="#A1A1A1"
              keyboardType="number-pad"
              maxLength={10}
              value={formData?.numberOfPeople}
              onChangeText={(text) => onChangeSearch("numberOfPeople", text)}
            />
          </View>
          <Seperator height={Display.setHeight(2)} />
          <Text style={styles.labelTxt}>Remarks</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={[styles.input, { textAlignVertical: "top" }]}
              multiline
              placeholder="Enter Remarks"
              numberOfLines={5}
              placeholderTextColor="#A1A1A1"
              value={formData?.remarks}
              onChangeText={(text) => onChangeSearch("remarks", text)}
            />
          </View>
        </View>
      </ScrollView>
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

  //
  addCont: {
    borderWidth: 1,
    borderRadius: 16,
    borderColor: "#EBEBEB",
    marginHorizontal: 20,
    marginVertical: 25,
    paddingHorizontal: 10,
    paddingVertical: 10,
    paddingBottom: 20,
  },
  headerCont: {
    marginVertical: 20,
    marginHorizontal: 20,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderColor: "#C0BDBD",
  },
  headerTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 18,
  },

  addLabelhoverTxt: {
    color: COLORS.primary,
  },
  SearchBar: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#A1A1A1",
    borderRadius: 6,
    paddingHorizontal: 10,
    marginHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
  },

  placeholderStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  selectedTextStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
});
export default Checkout;
