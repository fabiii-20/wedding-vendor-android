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
import dayjs from "dayjs";

const BookingFilters = () => {
  const [dataField, setdataField] = useState("");
  const [show, setShow] = useState(false);

  const [selectedTime, setselectedTime] = useState({
    fromDate: "",
    toDate: "",
  });

  const showDatePicker = (field) => {
    setdataField(field);
    setShow(true);
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(Platform.OS === "ios");
    const formattedDate = dayjs(currentDate).format("DD-MM-YYYY");
    setselectedTime({ ...selectedTime, [dataField]: formattedDate });
  };

  return (
    <View style={styles.container}>
      <View style={styles.subCont}>
        <Image source={images.filterIcon} style={styles.filterImg} />
        <Text style={styles.filterTxt}>Filters</Text>
      </View>
      <View
        style={{
          marginVertical: 20,
          marginHorizontal: 20,
          flexDirection: "row",
          alignItems: "center",
        }}
      >
        <View style={styles.boxCont}>
          <Text style={styles.labelTxt}>From</Text>
          <Pressable
            style={styles.searchContainer}
            onPress={() => showDatePicker("fromDate")}
          >
            <Text style={styles.placeHolderText}>
              {selectedTime?.fromDate ? selectedTime?.fromDate : "Select Date"}
            </Text>
          </Pressable>
        </View>
        <View style={styles.boxCont}>
          <Text style={styles.labelTxt}>To</Text>
          <Pressable
            style={styles.searchContainer}
            onPress={() => showDatePicker("toDate")}
          >
            <Text style={styles.placeHolderText}>
              {selectedTime?.toDate ? selectedTime?.toDate : "Select Date"}
            </Text>
          </Pressable>
        </View>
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
    marginHorizontal: 15,
  },
  searchContainer: {
    borderWidth: 1,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  placeHolderText: {
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 13,
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_400Regular,
  },
});

export default BookingFilters;
