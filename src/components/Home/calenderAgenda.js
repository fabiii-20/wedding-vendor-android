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
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
import { FetchCatergoriesListing } from "../../store/listings/fetchListings";
import Modal from "react-native-modal";
import Generalstyles from "../../constants/Genstyles";
import { RadioButton } from "react-native-paper";
import { useToast } from "react-native-toast-notifications";
import { fetchListingDetails } from "../../store/listings/fetchListingDetails";

const CalenderAgenda = ({ navigation }) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const [agendaData, setAgendaData] = useState({});
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [selectedDate, setSelectedDate] = useState(
    dayjs().format("YYYY-MM-DD")
  );
  const [checked, setChecked] = useState("");

  const { catergoriesListing_data, catergoriesListing_loading } = useSelector(
    (state) => state.Listings
  );
  const { ListingDetails_loading } = useSelector(
    (state) => state.ListingDetails
  );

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
        <TouchableOpacity style={styles.addBookingCont} onPress={handleSubmit}>
          {catergoriesListing_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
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

  const renderListings = ({ item }) => {
    return (
      <RadioButton.Item
        label={item.name}
        value={item.listingId}
        style={styles.radioCont}
        color={COLORS.primary}
        labelStyle={styles.categoryButtonTxt}
        status={item?.listingId === checked ? "checked" : "unchecked"}
        onPress={() => setChecked(item?.listingId)}
      />
    );
  };

  const handleSubmit = async () => {
    try {
      await dispatch(FetchCatergoriesListing(selectedDate)).unwrap();
      setModalVisible(!isModalVisible);
    } catch (rejectedValueOrSerializedError) {
      showToast(rejectedValueOrSerializedError);
    }
  };

  const handleListings = async () => {
    try {
      await dispatch(fetchListingDetails(checked)).unwrap();
      navigation.navigate("CalenderPage", {
        path: "Listings",
        cartId: null,
      });
    } catch (rejectedValueOrSerializedError) {
      showToast(rejectedValueOrSerializedError);
    }
  };

  const showToast = (msg) => {
    toast.show(msg, {
      type: "danger",
      placement: "top",
    });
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
          onDayPress={({ dateString }) => setSelectedDate(dateString)}
          onRefresh={onRefresh}
          refreshing={refreshing}
        />
      )}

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
          <Text style={styles.headertxt}>Listings</Text>
          <FlatList
            data={catergoriesListing_data}
            contentContainerStyle={Generalstyles.flatlistCont}
            keyExtractor={(item) => item?.listingId}
            renderItem={renderListings}
            ListEmptyComponent={() => (
              <EmptyStateMessage
                onLoading={catergoriesListing_loading}
                emptyText="No Listings found"
              />
            )}
          />
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.addBookingCont, { marginBottom: 5 }]}
            onPress={handleListings}
          >
            {ListingDetails_loading && (
              <ActivityIndicator size="small" color="white" />
            )}
            <Text style={styles.addbookingTxt}>Book a Date</Text>
          </TouchableOpacity>
        </View>
      </Modal>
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
    flexDirection: "row",

    gap: 10,
    marginBottom: 20,
    marginHorizontal: 25,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  addbookingTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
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
    minHeight: Display.setHeight(70),
  },
  closeButton: {
    marginLeft: "auto",
    marginHorizontal: 10,
  },

  categoryButtonTxt: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  radioCont: {
    flexDirection: "row-reverse",
    borderTopWidth: 1,
    paddingVertical: 10,
    borderColor: "#F1F1F1",
  },
  headertxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    textAlign: "center",
    fontSize: 20,
    marginBottom: 10,
  },
});

export default CalenderAgenda;
