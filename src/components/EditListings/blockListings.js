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

const BlockListings = ({
  route: {
    params: { id },
  },
}) => {
  const dispatch = useDispatch();

  const [selectedTime, setselectedTime] = useState({
    fromDate: "",
    toDate: "",
  });

  const { ListingDetails_data, ListingDetails_loading, ListingDetails_error } =
    useSelector((state) => state.ListingDetails);

  const { BlockedDates_loading } = useSelector(
    (state) => state.updateblockedDates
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

  const onNext = async () => {
    try {
      await dispatch(
        updateBlockedDates({ id: id, formData: selectedTime })
      ).unwrap();
      showToast({ msg: "Added successfully", type: "success" });
      await dispatch(fetchListingDetails(id));
    } catch (rejectedValueOrSerializedError) {
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  function checkBlockedDates(startDate, endDate, blockDates) {
    const startTimestamp = new Date(startDate).getTime();
    const endTimestamp = new Date(endDate).getTime();

    for (let i = startTimestamp; i <= endTimestamp; i += 86400000) {
      const date = new Date(i);
      const dateString = date.toISOString().slice(0, 10); // Convert to yyyy-mm-dd format
      if (blockDates.includes(dateString)) {
        return true;
      }
    }

    return false; // No dates in the selected range are in Blocked Dates
  }

  const submitHandler = async () => {
    if (
      checkBlockedDates(
        selectedTime.fromDate,
        selectedTime.toDate,
        ListingDetails_data?.BlockedDates
          ? ListingDetails_data?.BlockedDates
          : []
      )
    ) {
      showToast({
        msg: "One or more dates in the selected range already exist in Blocked Dates.",
        type: "danger",
      });
    } else {
      await onNext();
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
    });
  };

  const renderDates = ({ item, index }) => {
    return (
      <FlatList
        data={item?.removedDates}
        keyExtractor={(item) => item?._id}
        renderItem={({ item, index }) => (
          <View
            style={[
              styles.slotCont,
              { paddingHorizontal: 20, borderRadius: 20 },
            ]}
          >
            <Text style={styles.dayTxt}>{item.date}</Text>
          </View>
        )}
      />
    );
  };
  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.labelTxt]}>Start Date</Text>
        <Pressable
          style={styles.searchContainer}
          onPress={() => showDatePicker("fromDate")}
        >
          <TextInput
            style={styles.placeHolderText}
            editable={false}
            value={selectedTime?.fromDate}
            placeholder="Select date"
          />
        </Pressable>
        <Text style={[styles.labelTxt]}>End Date</Text>
        <Pressable
          style={styles.searchContainer}
          onPress={() => showDatePicker("toDate")}
        >
          <TextInput
            style={styles.placeHolderText}
            editable={false}
            value={selectedTime?.toDate}
            placeholder="Select date"
          />
        </Pressable>
        <Seperator height={Display.setHeight(1)} />

        <Pressable style={[styles.intervalButt]} onPress={submitHandler}>
          {BlockedDates_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
          <Text style={styles.intervalTxt}>Add</Text>
        </Pressable>
        <Seperator height={Display.setHeight(1)} />

        <View style={styles.catergoryCont}>
          <Text style={styles.catgTitleTxt}>Blocked Dates:</Text>

          <FlatList
            horizontal
            data={ListingDetails_data?.BlockedDates}
            renderItem={renderDates}
            keyExtractor={(item) => item?._id}
            ListEmptyComponent={
              <EmptyStateMessage
                onLoading={ListingDetails_loading}
                emptyText="No Blocked Dates"
              />
            }
          />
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
    paddingHorizontal: 20,
    borderRadius: 20,
    paddingVertical: 10,
    marginVertical: 5,
    backgroundColor: COLORS.primary,
    alignSelf: "flex-start",
    alignItems: "center",
    marginEnd: 10,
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

export default BlockListings;
