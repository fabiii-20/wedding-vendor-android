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
  Pressable,
  ScrollView,
} from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useState } from "react";
import EmptyStateMessage from "../Common/emptyData";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import { useToast } from "react-native-toast-notifications";
import { updateBlockedDates } from "../../store/listings/updateBlockedDates";
import { fetchListingDetails } from "../../store/listings/fetchListingDetails";
import { updateCustomPrices } from "../../store/listings/updateCustomprice";

const CustomListings = ({
  route: {
    params: { id },
  },
}) => {
  const dispatch = useDispatch();

  const [selectedTime, setselectedTime] = useState({
    fromDate: "",
    toDate: "",
    price: "",
  });

  const { ListingDetails_data, ListingDetails_loading, ListingDetails_error } =
    useSelector((state) => state.ListingDetails);

  const { customPrices_loading } = useSelector(
    (state) => state.updateCustomPrices
  );
  const toast = useToast();

  const [dataField, setdataField] = useState("");
  const [show, setShow] = useState(false);

  const showDatePicker = (field) => {
    setdataField(field);
    setShow(true);
  };

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShow(Platform.OS === "ios");
    const formattedDate = dayjs(currentDate).format("YYYY-MM-DD");
    setselectedTime({ ...selectedTime, [dataField]: formattedDate });
  };

  const onNext = async (data) => {
    try {
      await dispatch(updateCustomPrices({ id: id, formData: data })).unwrap();
      showToast({ msg: "Updated successfully", type: "success" });
      setselectedTime({ fromDate: "", toDate: "", price: "" });
      await dispatch(fetchListingDetails(id));
    } catch (rejectedValueOrSerializedError) {
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  function checkBlockedDates(
    startDate,
    endDate,
    blockDates,
    removedDates,
    price
  ) {
    const startTimestamp = new Date(startDate).getTime();
    const endTimestamp = new Date(endDate).getTime();
    const todaysDate = new Date().getTime();

    if (startDate === "" || endDate === "" || price === "") {
      showToast({
        msg: "Invalid price, start or end date",
        type: "danger",
      });
      return null;
    }

    if (endTimestamp < todaysDate) {
      showToast({
        msg: "End date cannot be set to a date earlier than today",
        type: "danger",
      });
      return null;
    }

    for (let i = startTimestamp; i <= endTimestamp; i += 86400000) {
      const date = new Date(i);
      const dateString = date.toISOString().slice(0, 10); // Convert to yyyy-mm-dd format
      if (
        blockDates.some((item) =>
          removedDates?.some((item) => item?.date === dateString)
        )
      ) {
        showToast({
          msg: "One or more dates in the selected range already exist in Blocked Dates.",
          type: "danger",
        });
        return null;
      }
    }

    let dateRangeArray = [];
    blockDates?.forEach((dateObj) => {
      dateRangeArray = [
        ...dateRangeArray,
        {
          fromDate: dateObj.fromDate,
          toDate: dateObj.toDate,
          price: dateObj.price,
        },
      ];
    });

    const datevalue = {
      fromDate: startDate,
      toDate: endDate,
      price: Number(price),
    };

    dateRangeArray = [...dateRangeArray, datevalue];

    return { customPricing: dateRangeArray };
  }

  const submitHandler = async () => {
    const blockDates = ListingDetails_data?.customPrice || [];
    const customDates = ListingDetails_data?.customPriceDates || [];

    const mergedArray = checkBlockedDates(
      selectedTime.fromDate,
      selectedTime.toDate,
      blockDates,
      customDates,
      selectedTime.price
    );

    if (mergedArray) {
      await onNext(mergedArray);
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
    });
  };

  const removeBlockDate = async (dateObject) => {
    const updatedDateArray = ListingDetails_data?.customPrice?.filter(
      (item) => item !== dateObject
    );
    const dateRangeArray = updatedDateArray?.map((dateObj) => ({
      fromDate: dateObj?.fromDate,
      toDate: dateObj?.toDate,
      price: dateObj?.price,
    }));
    const formData = {
      customPricing: dateRangeArray,
    };

    await onNext(formData);
  };

  const formatDates = (item) => {
    const formattedFromDate = dayjs(item.fromDate).format("DD-MM-YY");
    const formattedToDate = dayjs(item.toDate).format("DD-MM-YY");
    return `${formattedFromDate} to ${formattedToDate} : ₹${item?.price}`;
  };

  const renderDates = ({ item, index }) => {
    return (
      <View style={[styles.slotCont]}>
        <View style={{ flex: 1 }}>
          <Text style={styles.dayTxt}>{formatDates(item)}</Text>
        </View>

        <TouchableOpacity onPress={() => removeBlockDate(item)}>
          <Ionicons name="close-sharp" size={20} color="white" />
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <Text style={[styles.labelTxt]}>Start Date</Text>
        <Pressable
          style={[styles.timeContainer]}
          onPress={() => showDatePicker("fromDate")}
        >
          <TextInput
            style={styles.placeHolderText}
            editable={false}
            value={selectedTime?.fromDate}
            placeholder="Select date"
          />
          <Ionicons name="calendar" size={24} color="#666464" />
        </Pressable>
        <Text style={[styles.labelTxt]}>End Date</Text>
        <Pressable
          style={styles.timeContainer}
          onPress={() => showDatePicker("toDate")}
        >
          <TextInput
            style={styles.placeHolderText}
            editable={false}
            value={selectedTime?.toDate}
            placeholder="Select date"
          />
          <Ionicons name="calendar" size={24} color="#666464" />
        </Pressable>
        <Text style={[styles.labelTxt]}>Price</Text>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.placeHolderText}
            value={selectedTime?.price?.toString()}
            placeholder="Enter Price"
            onChangeText={(text) =>
              setselectedTime({ ...selectedTime, ["price"]: text })
            }
          />
        </View>
        <Seperator height={Display.setHeight(1)} />

        <Pressable style={[styles.intervalButt]} onPress={submitHandler}>
          {customPrices_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
          <Text style={styles.intervalTxt}>Add</Text>
        </Pressable>
        <Seperator height={Display.setHeight(1)} />

        <View style={styles.catergoryCont}>
          <Text style={styles.catgTitleTxt}>Custom Prices </Text>

          {ListingDetails_loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} />
          ) : (
            <FlatList
              scrollEnabled={false}
              data={ListingDetails_data?.customPrice}
              renderItem={renderDates}
              keyExtractor={(item) => item?.price}
              ListEmptyComponent={
                <EmptyStateMessage
                  onLoading={ListingDetails_loading}
                  emptyText="No Custom Price"
                />
              }
            />
          )}
        </View>
      </ScrollView>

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
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    marginTop: 3,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginHorizontal: 20,
    paddingHorizontal: 5,
    paddingEnd: 10,
    borderRadius: 5,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    gap: 10,
    width: "50%",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    marginTop: 3,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  placeHolderText: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 14,
    color: "black",
    paddingHorizontal: 10,
  },
  labelTxt: {
    marginTop: 20,

    marginHorizontal: 20,
    fontSize: 17,
    fontFamily: FONTS.Poppins_500Medium,
  },
  intervalButt: {
    alignSelf: "flex-start",
    paddingHorizontal: 20,
    marginTop: 15,
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 20,
    marginBottom: 5,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  intervalTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  catergoryCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderColor: "#EBEBEB",
    borderRadius: 5,
  },
  slotCont: {
    flexDirection: "row",
    gap: 10,
    borderRadius: 20,
    paddingHorizontal: 20,
    borderRadius: 20,
    paddingVertical: 10,
    marginVertical: 5,
    backgroundColor: COLORS.primary,
    alignSelf: "flex-start",
    alignItems: "center",
  },
  dayTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_500Medium,
  },
  catgTitleTxt: {
    fontSize: 16,
    marginBottom: 5,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
});

export default CustomListings;
