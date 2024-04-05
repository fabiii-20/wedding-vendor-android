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
  SafeAreaView,
} from "react-native";
import { Entypo, Feather, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS, images } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import React, { useCallback, useEffect, useState } from "react";
import dayjs from "dayjs";
import Separator from "../../util/Seperator";
import { Agenda } from "react-native-calendars";

import { FetchBookingsData } from "../../store/bookings/bookings";
import ActivityLoader from "../Common/ActivityLoader";
import EmptyStateMessage from "../Common/emptyData";

const CalenderAgenda = ({ navigation }) => {
  const dispatch = useDispatch();
  const [agendaData, setAgendaData] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setIsLoading(true);
      try {
        const originalPromiseResult = await dispatch(
          FetchBookingsData({ status: null })
        ).unwrap();
        const agendaData = convertToAgendaFormat(originalPromiseResult?.data);
        setAgendaData(agendaData);
        setIsLoading(false);
      } catch (rejectedValueOrSerializedError) {
        console.log(rejectedValueOrSerializedError);
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      const originalPromiseResult = await dispatch(
        FetchBookingsData({ status: null })
      ).unwrap();
      const agendaData = convertToAgendaFormat(originalPromiseResult);
      setAgendaData(agendaData);
      loadItems(today);
      setRefreshing(false);
    } catch (rejectedValueOrSerializedError) {
      setRefreshing(false);
    }
  }, [refreshing]);

  const convertToAgendaFormat = (dataArray) => {
    const agendaData = {};

    // Iterate over each item in the data array
    dataArray.forEach((item) => {
      // Extract relevant information
      const { items } = item;

      // Iterate over each item's events
      items.forEach((event) => {
        const { selectedDate } = event;

        // If the date is not already in the agenda data, create an entry for it
        if (!agendaData[selectedDate]) {
          agendaData[selectedDate] = [];
        }

        // Add the event to the agenda data for the corresponding date
        agendaData[selectedDate].push({
          time: event?.start ? `${event?.start} - ${event?.end}` : null,
          name: event?.listingName,
          id: item?._id,
          paymentStatus: event?.itemPaymentStatus,
          customerName: item?.customerName,
          bookingNo: item?.bookingNumber,
          remainingAmount: event?.remainingAmount,
          customerPhone: item?.customerPhoneNo,
          itemId: event?._id,
        });
      });
    });

    return agendaData;
  };

  const renderEmptyData = () => {
    return (
      <View style={styles.emptyDate}>
        <View style={styles.nobookingCont}>
          <Text style={styles.nameTxt}>No Bookings Found!</Text>
        </View>
        <TouchableOpacity style={styles.addBookingCont}>
          <Text style={styles.addbookingTxt}>Add New Booking</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderItems = (item) => {
    return (
      <TouchableOpacity
        style={styles.item}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate("BookingDetails", {
            id: item?.id,
            ItemId: item?.itemId,
          })
        }
      >
        {item?.time && <Text style={styles.slotTxt}>{item.time}</Text>}
        <Text style={styles.listingTxt}>{item.name}</Text>
        <View style={styles.divider} />
        <Text style={styles.nameTxt}>
          Name : <Text style={styles.namehoverTxt}>{item?.customerName}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Phone : <Text style={styles.namehoverTxt}>{item?.customerPhone}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Payment Status :{" "}
          <Text style={styles.namehoverTxt}>{item?.paymentStatus}</Text>
        </Text>
        <Text style={styles.nameTxt}>
          Remaining Payment :{" "}
          <Text style={styles.namehoverTxt}>{item?.remainingAmount}</Text>
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      {isLoading ? (
        <EmptyStateMessage onLoading={isLoading} />
      ) : (
        <Agenda
          items={agendaData}
          renderItem={renderItems}
          rowHasChanged={(r1, r2) => {
            return r1.text !== r2.text;
          }}
          showOnlySelectedDayItems
          showClosingKnob={true}
          renderEmptyData={renderEmptyData}
          onRefresh={onRefresh}
          // Set this true while waiting for new data from a refresh
          refreshing={refreshing}
        />
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  item: {
    backgroundColor: "white",
    flex: 1,
    borderRadius: 5,
    gap: 5,
    padding: 10,
    marginRight: 10,
    marginTop: 20,
  },
  itemText: {
    color: "#888",
    fontSize: 16,
  },
  emptyDate: {
    flex: 1,
  },
  listingTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_500Medium,
  },
  slotTxt: {
    fontSize: 15,
    fontFamily: FONTS.Poppins_400Regular,
  },
  divider: {
    borderBottomWidth: 1,
    borderColor: "#DDDDDD",
    borderStyle: "dashed",
  },
  nameTxt: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  namehoverTxt: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
    color: "#7D7D7D",
  },
  nobookingCont: {
    marginTop: "auto",
    alignItems: "center",
  },
  addBookingCont: {
    marginTop: "auto",
    marginBottom: 20,
    marginHorizontal: 25,
    paddingVertical: 15,
    alignItems: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  addbookingTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
  },
});

export default CalenderAgenda;
