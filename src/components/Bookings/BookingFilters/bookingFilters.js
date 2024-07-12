import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Pressable,
  TextInput,
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { Display, Seperator } from "../../../util";
import { useToast } from "react-native-toast-notifications";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Dropdown } from "react-native-element-dropdown";

import dayjs from "dayjs";
import { FilterBookingsUpdateForms } from "../../../store/actions/BookingActions/BookingActions";
import { Ionicons } from "@expo/vector-icons";

const BookingFilters = () => {
  const dispatch = useDispatch();

  const [dataField, setdataField] = useState("");
  const [show, setShow] = useState(false);

  const { catergoriesListing_data, catergoriesListing_loading } = useSelector(
    (state) => state.Listings
  );

  const { fromDate, toDate, listingId } = useSelector(
    (state) => state.filtersBookings
  );

  const showDatePicker = (field) => {
    setdataField(field);
    setShow(true);
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(Platform.OS === "ios");
    const formattedDate = dayjs(currentDate).format("YYYY-MM-DD");
    dispatch(FilterBookingsUpdateForms(dataField, formattedDate));
  };

  return (
    <View style={styles.container}>
      <View style={styles.subCont}>
        <Image source={images.filterIcon} style={styles.filterImg} />
        <Text style={styles.filterTxt}>Filters</Text>
      </View>
      <View style={styles.dateCont}>
        <View style={styles.boxCont}>
          <Text style={styles.labelTxt}>From</Text>
          <Pressable
            style={styles.searchContainer}
            onPress={() => showDatePicker("fromDate")}
          >
            <Text style={styles.placeHolderText}>
              {fromDate ? fromDate : "Select Date"}
            </Text>
            <Ionicons name="calendar" size={22} color="#666464" />
          </Pressable>
        </View>
        <View style={styles.boxCont}>
          <Text style={styles.labelTxt}>To</Text>
          <Pressable
            style={styles.searchContainer}
            onPress={() => showDatePicker("toDate")}
          >
            <Text style={styles.placeHolderText}>
              {toDate ? toDate : "Select Date"}
            </Text>
            <Ionicons name="calendar" size={22} color="#666464" />
          </Pressable>
        </View>
      </View>
      <View style={{ marginHorizontal: 5, marginTop: 10 }}>
        <Text style={styles.FilterlabelTxt}>Listings</Text>
        <Dropdown
          style={[styles.dropdown]}
          placeholderStyle={styles.pickerHolderText}
          selectedTextStyle={styles.selectedTextStyle}
          inputSearchStyle={styles.inputSearchStyle}
          iconStyle={styles.iconStyle}
          data={catergoriesListing_data}
          search
          maxHeight={220}
          labelField="name"
          valueField="listingId"
          placeholder={"Select item"}
          searchPlaceholder="Search..."
          value={listingId}
          onChange={(item) => {
            dispatch(FilterBookingsUpdateForms("listingId", item?.listingId));
          }}
        />
      </View>

      {show && (
        <DateTimePicker
          testID="dateTimePicker"
          value={new Date()}
          mode="date"
          is24Hour={true}
          display="default"
          onChange={onChange}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 20,
    marginVertical: 10,
  },
  subCont: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    paddingBottom: 10,
  },
  dateCont: {
    marginTop: 25,
    marginVertical: 20,
    marginHorizontal: 5,
    gap: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  filterImg: {
    width: 24,
    height: 24,
  },
  filterTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 20,
  },
  boxCont: {
    flex: 1,
  },
  searchContainer: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "white",
  },
  placeHolderText: {
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 13,
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_400Regular,
  },

  FilterlabelTxt: {
    fontSize: 17,
    fontFamily: FONTS.Poppins_500Medium,
  },
  //
  dropdown: {
    marginTop: 5,
    paddingVertical: 5,
    // marginHorizontal: 15,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 15,
  },
  pickerHolderText: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 14,
    paddingHorizontal: 10,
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

export default BookingFilters;
