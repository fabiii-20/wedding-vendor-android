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
  Linking,
} from "react-native";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS, images } from "../../constants";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchEnquiriesDetails } from "../../store/enquiries/fetchEnquiresDetails";
import ActivityLoader from "../Common/ActivityLoader";
import dayjs from "dayjs";
import { Ionicons } from "@expo/vector-icons";
import Modal from "react-native-modal";
import { Dropdown } from "react-native-element-dropdown";
import { queryStatus } from "../../constants/GeneralContants";
import { updateEnquiriesStatus } from "../../store/enquiries/updateEnquiryStatus";
import Toast, { useToast } from "react-native-toast-notifications";
import { fetchEnquiries } from "../../store/enquiries/fetchenquiries";

const EnquiriesDetails = ({
  route: {
    params: { id },
  },
}) => {
  const dispatch = useDispatch();
  const toast = useToast();
  const toastRef = useRef();

  const { enquiriesDetails_data, enquiriesDetails_loading } = useSelector(
    (state) => state.EnquiriesDetails
  );

  const { updateEnquiries_loading } = useSelector(
    (state) => state.updateEnquiries
  );
  const [isModalVisible, setModalVisible] = useState(false);

  const {
    eventType,
    listingName,
    date,
    status,
    slot,
    emailId,
    phoneNo,
    message,
    remarks,
  } = enquiriesDetails_data;

  const [formData, setFormData] = useState({
    status: "",
    remarks: "",
  });

  useEffect(() => {
    dispatch(fetchEnquiriesDetails(id));
  }, []);

  const openDailer = async (number) => {
    await Linking.openURL(`tel:${number}`);
  };

  const getBookingStatusColor = (bookingStatus) => {
    switch (bookingStatus) {
      case "Pending":
        return "#F06F07";
      case "Confirmed":
        return "#14BF1B";

      case "Completed":
        return "#14BF1B";

      default:
        return "#FF1B1B";
    }
  };

  const onChangeSearch = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  const updateStatus = async () => {
    try {
      await dispatch(
        updateEnquiriesStatus({
          id: id,
          formData: formData,
        })
      ).unwrap();
      setModalVisible(!isModalVisible);
      dispatch(fetchEnquiriesDetails(id));
      toast.show("Updated Sucessfully", { type: "success", placement: "top" });
    } catch (rejectedValueOrSerializedError) {
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toastRef?.current?.show(msg, {
      type: type,
      placement: "top",
    });
  };

  if (enquiriesDetails_loading) {
    return <ActivityLoader />;
  }

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <Seperator height={StatusBar.currentHeight} />
        <View style={styles.subCont}>
          <Text style={styles.nameTxt}>
            Name : <Text style={styles.namehoverTxt}>{listingName}</Text>
          </Text>
          <Text style={styles.nameTxt}>
            Event Type :{" "}
            <Text style={styles.namehoverTxt}>{eventType?.name}</Text>
          </Text>
          <Text style={styles.nameTxt}>
            Date :{" "}
            <Text style={[styles.namehoverTxt]}>
              {dayjs(date).format("h:mm A, D MMMM YYYY")}
            </Text>
          </Text>
          <Text style={styles.nameTxt}>
            Slot : <Text style={styles.namehoverTxt}>{slot}</Text>
          </Text>
        </View>

        <View style={styles.customerCont}>
          <View style={styles.divider}>
            <Text style={styles.labelTxt}>User Message</Text>
          </View>
          <Text style={styles.nameTxt}>
            <Text style={styles.messageTxt}>{message}</Text>
          </Text>
        </View>

        <View style={styles.customerCont}>
          <View style={styles.divider}>
            <Text style={styles.labelTxt}>Customer Details</Text>
          </View>
          <Text style={styles.nameTxt}>
            Name : <Text style={styles.namehoverTxt}>{phoneNo}</Text>
          </Text>
          <Text style={styles.nameTxt}>
            Email : <Text style={styles.namehoverTxt}>{emailId}</Text>
          </Text>

          <Pressable
            style={styles.buttonsubCont}
            onPress={() => openDailer(phoneNo)}
          >
            <Image
              source={images.phoneImg}
              style={styles.phoneimg}
              resizeMode="contain"
            />
            <Text style={styles.buttonTxt}>{phoneNo}</Text>
          </Pressable>
        </View>
        {remarks && (
          <View style={styles.customerCont}>
            <View style={styles.divider}>
              <Text style={styles.labelTxt}>Remarks</Text>
            </View>
            <Text style={styles.nameTxt}>
              <Text style={styles.messageTxt}>{remarks}</Text>
            </Text>
          </View>
        )}

        <View style={[styles.subCont, { paddingVertical: 10 }]}>
          <Text style={styles.statusTxt}>
            Status :{" "}
            <Text
              style={[
                styles.statushoverTxt,
                {
                  color: getBookingStatusColor(status),
                },
              ]}
            >
              {status}
            </Text>
          </Text>
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.buttonCont}
        activeOpacity={0.7}
        onPress={() => setModalVisible(!isModalVisible)}
      >
        <Text style={styles.buttonTxt}>Update Status</Text>
      </TouchableOpacity>

      <Modal
        isVisible={isModalVisible}
        style={styles.centeredView}
        onBackdropPress={() => setModalVisible(!isModalVisible)}
        propagateSwipe={true}
      >
        <View style={styles.modalView}>
          <Ionicons
            name="close"
            size={24}
            color="black"
            onPress={() => setModalVisible(!isModalVisible)}
            style={styles.closeButton}
          />
          <ScrollView style={styles.modalCont}>
            <Text style={styles.labelTxt}>Status</Text>
            <Dropdown
              style={[styles.dropdown]}
              placeholderStyle={styles.placeholderStyle}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={queryStatus}
              maxHeight={300}
              labelField="label"
              valueField="value"
              placeholder={"Select Status"}
              searchPlaceholder="Search..."
              value={formData?.status}
              onChange={(item) => {
                onChangeSearch("status", item?.value);
              }}
            />
            <Seperator height={Display.setHeight(2)} />

            <Text style={styles.labelTxt}>Remarks</Text>
            <View style={styles.dropdown}>
              <TextInput
                style={[
                  styles.placeholderStyle,
                  { textAlignVertical: "top", paddingVertical: 10 },
                ]}
                placeholder="Enter remarks"
                multiline
                numberOfLines={6}
                placeholderTextColor="#A1A1A1"
                value={formData?.remarks}
                onChangeText={(text) => onChangeSearch("remarks", text)}
              />
            </View>
          </ScrollView>
          <TouchableOpacity
            style={[styles.buttonCont, { marginTop: "auto" }]}
            activeOpacity={0.7}
            onPress={updateStatus}
          >
            {updateEnquiries_loading && (
              <ActivityIndicator size="small" color="white" />
            )}
            <Text style={styles.buttonTxt}>Update</Text>
          </TouchableOpacity>
        </View>
        <Toast ref={toastRef} />
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subCont: {
    marginVertical: 10,
    marginHorizontal: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    borderRadius: 16,
    gap: 8,
  },
  nameTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  namehoverTxt: {
    color: "#8B8F92",
    fontFamily: FONTS.Poppins_500Medium,
  },

  customerCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderWidth: 1,
    borderRadius: 16,
    borderColor: "#EBEBEB",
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
  divider: {
    borderBottomWidth: 1,
    paddingBottom: 2,
    borderColor: "#E6E6E6",
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 18,
  },
  messageTxt: {
    fontFamily: FONTS.Poppins_400Regular,
  },
  statusTxt: {
    textAlign: "center",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
  statushoverTxt: {
    color: "#8B8F92",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
    textTransform: "capitalize",
  },
  buttonCont: {
    flexDirection: "row",
    gap: 10,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },

  centeredView: {
    flex: 1,
  },

  modalView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: "white",
    borderRadius: 20,
    marginTop: 22,
    minHeight: Display.setHeight(65),
  },
  closeButton: {
    marginLeft: "auto",
    marginHorizontal: 10,
  },

  modalCont: {
    marginHorizontal: 20,
    marginVertical: 20,
  },

  dropdown: {
    marginVertical: 2,
    paddingVertical: 5,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 15,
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

export default EnquiriesDetails;
