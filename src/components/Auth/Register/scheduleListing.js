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
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { useRef, useState } from "react";

import { Display, Seperator } from "../../../util";
import { useDispatch, useSelector } from "react-redux";
import { Feather } from "@expo/vector-icons";
import {
  registerupdateScheduleListing,
  registerupdateScheduleListinginputs,
  removeScheduleListing,
} from "../../../store/actions/registerActions";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import { Picker } from "@react-native-picker/picker";
import SuccessCard from "../../Common/successCard";

const items = [
  {
    label: "1",
    value: "1",
  },
  {
    label: "2",
    value: "2",
  },
  {
    label: "3",
    value: "3",
  },
  {
    label: "4",
    value: "4",
  },
];

const ScheduleListing = ({ navigation }) => {
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedItem, setSelectedItem] = useState();
  const pickerRef = useRef();

  const { schedulePricing } = useSelector((state) => state.signupForm);

  const onChange = (index) => (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(Platform.OS === "ios");
    console.log(index, selectedDate);
    const formattedDate = dayjs(currentDate).format("DD MMM, YYYY");
    handleLinksInputChange(index, "date", selectedDate);
    handleLinksInputChange(index, "formatedDate", formattedDate);
  };

  const showDatePicker = () => {
    setShow(true);
  };

  const handleLinksInputChange = (index, key, value) => {
    dispatch(registerupdateScheduleListinginputs(index, key, value));
  };

  const handleRegisterLinksAdd = () => {
    const newAddon = {
      date: new Date(),
      price: "",
      formatedDate: "",
      focused: false,
    };
    dispatch(registerupdateScheduleListing(newAddon));
  };

  if (success) {
    return (
      <SuccessCard
        title="Published !"
        subTitle="Congratulations! Your Listing is now live and ready to shine on our platform"
        buttonText="Take a Look"
        path="onNext"
        onActionPress={() => console.log("pedddf")}
      />
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ flexGrow: 1 }}
    >
      <Image
        source={images.ellipse}
        style={styles.ellipseImg}
        resizeMode="stretch"
      />
      <Seperator height={Display.setHeight(5)} />
      <Text style={styles.headingTxt}>Schedule Your</Text>
      <Text style={styles.headingTxt2}>Listing</Text>
      <Seperator height={Display.setHeight(2)} />
      <Text style={styles.labelTxt}>Schedule Price</Text>

      {schedulePricing.map((item, index) => (
        <View key={index} style={styles.addonCont}>
          <Pressable style={styles.searchContainer} onPress={showDatePicker}>
            <TextInput
              style={styles.placeHolderText}
              value={item.formatedDate}
              editable={false}
              placeholder="Select date"
            />
          </Pressable>
          <View style={[styles.searchContainer]}>
            <TextInput
              style={[styles.placeHolderText]}
              value={item.price}
              keyboardType="number-pad"
              onChangeText={(text) =>
                handleLinksInputChange(index, "price", text)
              }
              placeholder="Price"
            />
          </View>
          <TouchableOpacity
            style={{
              paddingHorizontal: 10,
              paddingVertical: 5,
            }}
            activeOpacity={0.7}
            onPress={() => dispatch(removeScheduleListing(index))}
          >
            <Feather name="minus-circle" size={20} color={COLORS.border} />
          </TouchableOpacity>

          {show && (
            <DateTimePicker
              testID="dateTimePicker"
              value={item.date}
              mode="date"
              is24Hour={true}
              display="default"
              onChange={onChange(index)}
            />
          )}
        </View>
      ))}

      <TouchableOpacity
        style={styles.addButton}
        onPress={handleRegisterLinksAdd}
      >
        <Text style={styles.buttonTxt}>Add</Text>
      </TouchableOpacity>

      <Text style={styles.labelTxt}>Slots</Text>
      {/* <Dropdown
        style={[styles.dropdown]}
        placeholderStyle={styles.placeholderStyle}
        selectedTextStyle={styles.selectedTextStyle}
        inputSearchStyle={styles.inputSearchStyle}
        iconStyle={styles.iconStyle}
        data={items}
        search={false}
        maxHeight={300}
        labelField="label"
        valueField="value"
        placeholder={"Select Slots"}
        searchPlaceholder="Search..."
        value={selectedItem}
        onChange={(item) => {
          setSelectedItem(item?.value);
        }}
      /> */}
      <View style={styles.dropdown}>
        <Picker
          ref={pickerRef}
          selectedValue={selectedItem}
          onValueChange={(itemValue, itemIndex) => setSelectedItem(itemValue)}
        >
          {items.map((item, index) => (
            <Picker.Item label={item.label} value={item.value} />
          ))}
        </Picker>
      </View>
      <Seperator height={Display.setHeight(2)} />

      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={() => setSuccess(true)}
      >
        <Text style={styles.LoginButton}>Publish</Text>
      </TouchableOpacity>
    </ScrollView>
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
    marginVertical: 10,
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
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 15,
    marginVertical: 10,
    paddingVertical: 10,

    borderRadius: 10,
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
    marginBottom: 5,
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
    width: Display.setWidth(50),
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
});

export default ScheduleListing;
