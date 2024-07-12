import {
  View,
  ImageBackground,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  FlatList,
  Keyboard,
  StatusBar,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { useRef, useState } from "react";

import { Display, Seperator } from "../../util";
import { useDispatch, useSelector } from "react-redux";
import { Feather, Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import { Picker } from "@react-native-picker/picker";
import { useToast } from "react-native-toast-notifications";
import { daysOfWeek, items } from "../../constants/GeneralContants";
import {
  editDay,
  editDayWithIntervals,
  editIntervalstextInputs,
  editremoveAllDayandIntervals,
  editremoveDayWithIntervals,
  editremoveScheduleIntervals,
  editupdateScheduleIntervals,
} from "../../store/actions/EditListingActions/listingsActions";
import { updateScheduleListingsDates } from "../../store/listings/scheduleListing_slice";
import { editListingFormData } from "../../helpers/editListingHelper";
import ActivityLoader from "../Common/ActivityLoader";

const EditScheduleListing = ({
  navigation,
  route: {
    params: { id },
  },
}) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const [show, setShow] = useState(false);
  const [dataField, setdataField] = useState("");

  const { editIntervals, editslotType } = useSelector(
    (state) => state.editListings
  );
  const { ScheduledDates_loading } = useSelector(
    (state) => state.updateScheduledListings
  );

  console.log(JSON.stringify(editIntervals));

  // const [editslotType, setSelectedItem] = useState("Time");

  const [selectedTime, setselectedTime] = useState({
    start: "",
    end: "",
    price: "",
  });

  const pickerRef = useRef();

  const generatedFormData = editListingFormData(editIntervals);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(Platform.OS === "ios");
    const formattedDate = dayjs(currentDate).format("h A");

    handleIntervalchanges(dataField, formattedDate);
  };

  const showDatePicker = (field) => {
    setdataField(field);
    setShow(true);
  };

  const handleslotType = () => {
    const newAddon = {
      day: [],
      intervals:
        editslotType === "Time" ? [] : [{ totalSlots: "0", price: "" }],
    };

    dispatch(editupdateScheduleIntervals(newAddon));
  };

  const handleIntervalchanges = (key, value) => {
    setselectedTime({ ...selectedTime, [key]: value });
  };

  const handleSlotchanges = (key, index, intervalIndex, value) => {
    dispatch(editIntervalstextInputs(key, index, intervalIndex, value));
  };

  const handleintervalSubmit = (index) => {
    setselectedTime({ ...selectedTime, start: "", end: "" });
    dispatch(editDayWithIntervals(index, selectedTime));
  };

  const renderdays = ({ item, daysIndex, index }) => {
    return (
      <Pressable
        style={[
          styles.daysCont,
          {
            backgroundColor: editIntervals[index].day.includes(item)
              ? COLORS.primary
              : "white",
          },
        ]}
        onPress={() => dispatch(editDay(index, "day", item))}
      >
        <Text
          style={[
            styles.daysTxt,
            {
              color: editIntervals[index].day.includes(item)
                ? "white"
                : COLORS.primary,
            },
          ]}
        >
          {item}
        </Text>
      </Pressable>
    );
  };

  const renderIntervals = ({ item, intervalIndex, index }) => {
    return editslotType === "Time" ? (
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.intervalButt}
        onPress={() =>
          dispatch(editremoveDayWithIntervals(index, intervalIndex))
        }
      >
        <Text
          style={styles.intervalTxt}
        >{`${item?.start} - ${item?.end} (₹${item?.price})`}</Text>
        <Ionicons name="close-sharp" size={20} color="white" />
      </TouchableOpacity>
    ) : (
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.intervalButt}
        disabled
      >
        <Text style={styles.intervalTxt}>
          {`Total slots - ${item.totalSlots}`}{" "}
        </Text>
      </TouchableOpacity>
    );
  };

  const handlesaveChanges = async () => {
    try {
      Keyboard.dismiss();
      await dispatch(
        updateScheduleListingsDates({ id: id, formData: generatedFormData })
      ).unwrap();
      showToast({ msg: "Added successfully", type: "success" });
      navigation.goBack();
    } catch (rejectedValueOrSerializedError) {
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
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <Text style={styles.labelTxt}>Select Slot Type</Text>

        <View style={styles.dropdown}>
          <Picker
            ref={pickerRef}
            selectedValue={editslotType}
            enabled={false}
            onValueChange={(itemValue, itemIndex) => {
              // setSelectedItem(itemValue);
              dispatch(editremoveAllDayandIntervals());
            }}
          >
            {items.map((item, index) => (
              <Picker.Item label={item.label} value={item.value} key={index} />
            ))}
          </Picker>
        </View>
        <TouchableOpacity style={styles.addButton} onPress={handleslotType}>
          <Text style={styles.buttonTxt}>Add</Text>
        </TouchableOpacity>

        {editIntervals.map((item, index) => (
          <View key={index} style={styles.addonCont}>
            <TouchableOpacity
              style={{
                paddingHorizontal: 10,
                paddingVertical: 5,
                marginLeft: "auto",
              }}
              activeOpacity={0.7}
              onPress={() => dispatch(editremoveScheduleIntervals(index))}
            >
              <Feather name="minus-circle" size={20} color={COLORS.border} />
            </TouchableOpacity>
            <FlatList
              scrollEnabled={false}
              numColumns={2}
              data={daysOfWeek}
              renderItem={({ item, index: daysIndex }) =>
                renderdays({ item, daysIndex, index })
              }
            />

            {editslotType === "Time" ? (
              <>
                <Text style={[styles.labelTxt, { marginHorizontal: 10 }]}>
                  From
                </Text>

                <Pressable
                  style={styles.searchContainer}
                  onPress={() => showDatePicker("start")}
                >
                  <TextInput
                    style={styles.placeHolderText}
                    editable={false}
                    value={selectedTime?.start}
                    placeholder="Select date"
                  />
                </Pressable>
                <Text style={[styles.labelTxt, { marginHorizontal: 10 }]}>
                  To
                </Text>
                <Pressable
                  style={styles.searchContainer}
                  onPress={() => showDatePicker("end")}
                >
                  <TextInput
                    style={styles.placeHolderText}
                    editable={false}
                    value={selectedTime?.end}
                    placeholder="Select date"
                  />
                </Pressable>
                <Text style={[styles.labelTxt, { marginHorizontal: 10 }]}>
                  Price
                </Text>
                <View style={styles.searchContainer}>
                  <TextInput
                    style={styles.placeHolderText}
                    value={selectedTime?.price}
                    placeholder="Enter Price"
                    onChangeText={(text) =>
                      handleIntervalchanges("price", Number(text))
                    }
                  />
                </View>

                <Pressable
                  style={[styles.intervalButt]}
                  onPress={() => handleintervalSubmit(index)}
                >
                  <Text style={styles.LoginButton}>Add Interval</Text>
                </Pressable>
              </>
            ) : (
              <>
                {item?.intervals?.map((intervals, intervalIndex) => (
                  <View key={intervalIndex}>
                    <Text style={[styles.labelTxt, { marginHorizontal: 10 }]}>
                      Total Slots
                    </Text>
                    <View style={[styles.searchContainer]}>
                      <TextInput
                        style={[styles.placeHolderText]}
                        value={intervals?.totalSlots?.toString()}
                        keyboardType="number-pad"
                        onChangeText={(text) =>
                          handleSlotchanges(
                            "totalSlots",
                            index,
                            intervalIndex,
                            text
                          )
                        }
                        placeholder="Input Slot No"
                      />
                    </View>
                    <Text style={[styles.labelTxt, { marginHorizontal: 10 }]}>
                      Price
                    </Text>
                    <View style={[styles.searchContainer]}>
                      <TextInput
                        style={[styles.placeHolderText]}
                        value={intervals?.price?.toString()}
                        keyboardType="number-pad"
                        onChangeText={(text) =>
                          handleSlotchanges(
                            "price",
                            index,
                            intervalIndex,
                            Number(text)
                          )
                        }
                        placeholder="Enter Price"
                      />
                    </View>
                  </View>
                ))}
              </>
            )}

            <FlatList
              data={item?.intervals}
              scrollEnabled={false}
              renderItem={({ item, index: intervalIndex }) =>
                renderIntervals({ item, intervalIndex, index })
              }
            />
          </View>
        ))}

        {show && (
          <DateTimePicker
            testID="dateTimePicker"
            value={new Date()}
            mode="time"
            is24Hour={true}
            display="spinner"
            onChange={onChange}
          />
        )}

        <TouchableOpacity
          style={styles.LoginButtonCont}
          activeOpacity={0.7}
          onPress={handlesaveChanges}
        >
          <Text style={styles.LoginButton}>Save Changes</Text>
          {ScheduledDates_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subContainer: {
    alignItems: "center",
  },
  ellipseImg: {
    width: "100%",
    height: Display.setHeight(25),
  },
  headingTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 24,
    textAlign: "center",
    lineHeight: 28,
  },
  headingTxt2: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 24,
    color: COLORS.primary,
    lineHeight: 28,

    textAlign: "center",
  },

  searchContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    marginTop: 3,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginHorizontal: 10,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  placeHolderText: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 14,
    paddingHorizontal: 10,
    color: "black",
  },
  labelTxt: {
    marginTop: 20,

    marginHorizontal: 20,
    fontSize: 17,
    fontFamily: FONTS.Poppins_500Medium,
  },
  //
  addButton: {
    marginHorizontal: 15,
    marginVertical: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    alignSelf: "flex-start",
    backgroundColor: COLORS.primary,
  },
  buttonTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
  },

  addonCont: {
    marginHorizontal: 15,
    marginVertical: 10,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
  },
  addonsLabel: {
    fontFamily: FONTS.Poppins_400Regular,
    marginHorizontal: 20,
    paddingTop: 10,
  },

  LoginButtonCont: {
    marginTop: "auto",
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 20,
    marginTop: 15,
    marginBottom: 20,
    borderRadius: 10,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  LoginButton: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
  //dropdown styles
  dropdown: {
    marginTop: 10,
    marginHorizontal: 15,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 5,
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
  //days style
  daysCont: {
    borderWidth: 1,
    marginHorizontal: 10,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderColor: COLORS.primary,
    marginVertical: 5,
    borderRadius: 5,
  },
  daysTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_500Medium,
    color: COLORS.primary,
  },

  intervalButt: {
    alignSelf: "flex-start",
    paddingHorizontal: 20,
    marginTop: 15,
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 10,
    marginBottom: 5,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  intervalTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_400Regular,
  },
});

export default EditScheduleListing;
