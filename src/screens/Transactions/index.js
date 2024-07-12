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
  Platform,
  Pressable,
  ImageBackground,
} from "react-native";
import { Entypo, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useState } from "react";
import dayjs from "dayjs";
import DateTimePicker from "@react-native-community/datetimepicker";
import { paymentMethod, paymentStatus } from "../../constants/GeneralContants";
import { Dropdown } from "react-native-element-dropdown";
import { requestImagepick } from "../../hooks/useImagePicker";
import { uploadSingleImages } from "../../store/auth/auth_uploadImg";
import { useToast } from "react-native-toast-notifications";
import { notEmptyIsValid } from "../../validators/authValidators";
import { createTransactions } from "../../store/transactions/createTranactions";

const Transactionpage = ({
  navigation,
  route: {
    params: { id, bookingItemsId },
  },
}) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const [formData, setFormData] = useState({
    amount: "",
    method: "online",
    date: dayjs().format("YYYY-MM-DD"),
    referenceId: "",
    referenceImage: null,
    description: "",
    status: "Pending",
  });
  const [show, setShow] = useState(false);
  const { fileSingleLoading } = useSelector((state) => state.fileManager);
  const { createTransactions_loading, createTransactions_data } = useSelector(
    (state) => state.createTransactions
  );

  const [referenceImage, setReferenceImage] = useState(null);

  const onChangeSearch = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(Platform.OS === "ios");
    const formattedDate = dayjs(currentDate).format("YYYY-MM-DD");
    onChangeSearch("date", formattedDate);
  };

  const handleImagePick = () => {
    requestImagepick().then((url) => {
      if (url) {
        setReferenceImage(url);
      }
    });
  };

  const handlesubmit = async () => {
    if (
      notEmptyIsValid(
        formData.amount,
        formData.date,
        formData.referenceId,
        referenceImage
      )
    ) {
      try {
        const orginialResult = await dispatch(
          uploadSingleImages({
            documentFiles: referenceImage,
          })
        ).unwrap();
        const result = {
          ...formData,
          amount: Number(formData.amount),
          referenceImage: orginialResult[0],
          bookingId: id,
          itemId: bookingItemsId,
        };
        await dispatch(createTransactions(result)).unwrap();
        showToast({ msg: "Payment Added", type: "success" });
        navigation.goBack();
      } catch (rejectedValueOrSerializedError) {
        console.log(rejectedValueOrSerializedError);
        showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
      }
    } else {
      showToast({ msg: "Invalid form", type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      placement: "top",
      type: type,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 20 }}
      >
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Payment Collected</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter Amount"
              placeholderTextColor="#A1A1A1"
              value={formData.name}
              onChangeText={(text) => onChangeSearch("amount", text)}
            />
          </View>
        </View>
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Payment Date</Text>
          <Pressable style={styles.SearchBar} onPress={() => setShow(true)}>
            <TextInput
              style={styles.input}
              editable={false}
              placeholder="select date"
              placeholderTextColor="#A1A1A1"
              value={formData?.date.toString()}
            />
            <Ionicons name="calendar" size={22} color="#666464" />
          </Pressable>
        </View>
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Payment method</Text>
          <Dropdown
            style={[styles.dropdown]}
            placeholderStyle={styles.input}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={paymentMethod}
            search={false}
            maxHeight={300}
            labelField="value"
            valueField="value"
            placeholder={"Select item"}
            searchPlaceholder="Search..."
            value={formData?.method}
            onChange={(item) => {
              onChangeSearch("method", item?.value);
            }}
          />
        </View>

        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Reference Id</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter Reference Id"
              placeholderTextColor="#A1A1A1"
              value={formData.referenceId}
              onChangeText={(text) => onChangeSearch("referenceId", text)}
            />
          </View>
        </View>

        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Reference Image</Text>
          {referenceImage ? (
            <View style={styles.uploadBox}>
              <ImageBackground
                source={{ uri: referenceImage }}
                style={styles.uploadImg}
                imageStyle={{ borderRadius: 5 }}
              >
                <TouchableOpacity
                  style={styles.closeuploadImg}
                  onPress={() => setReferenceImage(null)}
                >
                  <Ionicons name="close-circle-sharp" size={24} color="red" />
                </TouchableOpacity>
              </ImageBackground>
            </View>
          ) : (
            <TouchableOpacity
              style={[
                styles.uploadBox,
                { alignItems: "center", justifyContent: "center" },
              ]}
              onPress={handleImagePick}
            >
              <MaterialCommunityIcons name="upload" size={34} color="#3E3E3E" />
            </TouchableOpacity>
          )}
        </View>
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Remarks</Text>
          <View style={[styles.SearchBar]}>
            <TextInput
              style={[
                styles.input,
                { height: 100, textAlignVertical: "top", paddingTop: 5 },
              ]}
              placeholder="Enter remarks.."
              placeholderTextColor="#A1A1A1"
              value={formData.description}
              onChangeText={(text) => onChangeSearch("description", text)}
            />
          </View>
        </View>
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Payment Status</Text>
          <Dropdown
            style={[styles.dropdown]}
            placeholderStyle={styles.input}
            selectedTextStyle={styles.selectedTextStyle}
            inputSearchStyle={styles.inputSearchStyle}
            iconStyle={styles.iconStyle}
            data={paymentStatus}
            search={false}
            maxHeight={300}
            labelField="value"
            valueField="value"
            placeholder={"Select item"}
            searchPlaceholder="Search..."
            value={formData?.status}
            onChange={(item) => {
              onChangeSearch("status", item?.value);
            }}
          />
        </View>
      </ScrollView>
      <TouchableOpacity
        style={styles.buttonCont}
        activeOpacity={0.7}
        onPress={handlesubmit}
      >
        <Text style={styles.buttonTxt}>Submit</Text>
        {(fileSingleLoading || createTransactions_loading) && (
          <ActivityIndicator size="small" color="white" />
        )}
      </TouchableOpacity>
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
    flex: 1,
    backgroundColor: "white",
  },
  labelCont: {
    marginBottom: 10,
    marginHorizontal: 20,
    marginBottom: 3,
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 17,
  },
  SearchBar: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#A1A1A1",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
    color: "black",
  },
  icon: {
    marginRight: 5,
  },

  label: {
    position: "absolute",
    backgroundColor: "white",
    left: 22,
    top: 8,
    zIndex: 999,
    paddingHorizontal: 8,
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },

  selectedTextStyle: {
    textTransform: "capitalize",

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

  dropdown: {
    marginTop: 5,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#A1A1A1",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },

  uploadBox: {
    width: 150,
    height: 150,
    marginTop: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: COLORS.border,
  },
  uploadImg: { width: "100%", height: "100%" },

  closeuploadImg: {
    marginLeft: "auto",
    paddingHorizontal: 10,
  },
  addButton: {
    marginHorizontal: 15,
    marginVertical: 10,
    paddingVertical: 6,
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

  buttonCont: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 10,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
});

export default Transactionpage;
