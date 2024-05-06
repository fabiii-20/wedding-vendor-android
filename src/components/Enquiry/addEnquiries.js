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
import { createEnquiry } from "../../store/enquiries/createEnquires";
import { StackActions } from "@react-navigation/native";

const AddEnquiries = ({
  navigation,
  route: {
    params: { selectedItem, listingId, slotType },
  },
}) => {
  const { date, intervals } = selectedItem;

  const dispatch = useDispatch();
  const toast = useToast();

  const { eventTypes_data, eventTypes_loading } = useSelector(
    (state) => state.FetchEventTypes
  );

  const [formData, setFormData] = useState({
    eventTypeId: "",
    phoneNo: "",
    emailId: "",
    numberOfPeople: "",
    message: "",
  });

  const { createEnquiry_data, createEnquiry_loading } = useSelector(
    (state) => state.createEnquiries
  );

  const onChangeSearch = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  const handleNext = async () => {
    const finalData = {
      ...formData,
      listingId: listingId,
      date: date,
      slot:
        slotType === "Slot"
          ? JSON.stringify(intervals?.totalSlots)
          : `${intervals?.start} - ${intervals?.end}`,

      phoneNo: "+91" + formData?.phoneNo,
      numberOfPeople: Number(formData?.numberOfPeople),
    };

    try {
      await dispatch(createEnquiry(finalData)).unwrap();
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);
      showToast({ msg: "Added Sucessfully", type: "success" });
    } catch (rejectedValueOrSerializedError) {
      console.log(rejectedValueOrSerializedError);

      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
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

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.addCont}>
          <View style={styles.headerCont}>
            <Text style={styles.headerTxt}>Add Details</Text>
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
          <Text style={styles.labelTxt}>
            <Text style={styles.addLabelhoverTxt}>*</Text>
            Phone No
          </Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter Phone No"
              placeholderTextColor="#A1A1A1"
              keyboardType="number-pad"
              maxLength={10}
              value={formData?.phoneNo}
              onChangeText={(text) => onChangeSearch("phoneNo", text)}
            />
          </View>
          <Seperator height={Display.setHeight(2)} />
          <Text style={styles.labelTxt}>Email</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter Email"
              placeholderTextColor="#A1A1A1"
              value={formData?.emailId}
              onChangeText={(text) => onChangeSearch("emailId", text)}
            />
          </View>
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
          <Text style={styles.labelTxt}>Message</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={[styles.input, { textAlignVertical: "top" }]}
              multiline
              placeholder="Enter here"
              numberOfLines={5}
              placeholderTextColor="#A1A1A1"
              value={formData?.message}
              onChangeText={(text) => onChangeSearch("message", text)}
            />
          </View>
        </View>
      </ScrollView>
      <View style={styles.checkoutCont}>
        <TouchableOpacity
          style={styles.buttonCont}
          onPress={handleNext}
          disabled={createEnquiry_loading}
        >
          {createEnquiry_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
          <Text style={styles.buttonTxt}>Create Enquiry</Text>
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
    marginHorizontal: 10,
    marginVertical: 10,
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
export default AddEnquiries;
