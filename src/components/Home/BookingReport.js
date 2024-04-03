import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  ScrollView,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { FONTS } from "../../constants/fonts";
import Separator from "../../util/Seperator";
import { Entypo, Feather, Ionicons } from "@expo/vector-icons";
import Display from "../../util/Display";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import { COLORS } from "../../constants";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookingReports } from "../../store/bookings/fetchbookingReports";
import ActivityLoader from "../../components/Common/ActivityLoader";
import Generalstyles from "../../constants/Genstyles";
import { FetchBookingsData } from "../../store/bookings/bookings";
import EmptyStateMessage from "../Common/emptyData";
import { Poppins_600SemiBold } from "@expo-google-fonts/poppins";

const BookingReports = ({
  navigation,
  route: {
    params: { selectedDate },
  },
}) => {
  const dispatch = useDispatch();
  const [showPicker, setShowPicker] = useState(false);
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const [fromDate, setFromDate] = useState(selectedDate);

  const { BookingReports_data, BookingReports_loading, BookingReports_error } =
    useSelector((state) => state.BookingReports);

  const {
    Bookings_data,
    Bookings_TotalCount,
    Bookings_loading,
    Bookings_error,
  } = useSelector((state) => state.BookingsList);

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      dispatch(fetchBookingReports(fromDate));
      dispatch(
        FetchBookingsData({
          status: null,
          page: 1,
          filters: fromDate,
          refreshing: true,
        })
      );
    }, [fromDate])
  );

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShowPicker(Platform.OS === "ios");

    const parsedDate = dayjs(currentDate);
    const startOfMonth = parsedDate.startOf("month").format("YYYY-MM-DD");
    const endOfMonth = parsedDate.endOf("month").format("YYYY-MM-DD");

    setFromDate({ fromDate: startOfMonth, toDate: endOfMonth });
    setPage(1);
  };

  const renderHeader = () => {
    return (
      <View>
        <Separator height={StatusBar.currentHeight} />
        <View style={styles.headerCont}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.monthCont}
            onPress={() => setShowPicker(true)}
          >
            <Text style={styles.headerTxt}>
              {dayjs(fromDate?.fromDate).format("MMMM")}
            </Text>
            <Ionicons name="caret-down-outline" size={22} color="black" />
          </TouchableOpacity>
        </View>
        <View style={styles.boxCont}>
          <View style={styles.cardCont}>
            <View style={[styles.cardVertical, { backgroundColor: "#FFE6E6" }]}>
              <Text style={styles.labelTxt}>Total Request</Text>
              <View style={[styles.cardBottomCont]}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>
                  {BookingReports_data?.totalBookings}
                </Text>
              </View>
            </View>
            <View style={[styles.cardVertical, { backgroundColor: "#FFADAD" }]}>
              <Text style={styles.labelTxt}>Bookings Confirmed</Text>
              <View style={styles.cardBottomCont}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>
                  {BookingReports_data?.totalConfirmedBookings}
                </Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.cardHorizontal, { backgroundColor: "#FFADAD" }]}
            activeOpacity={0.7}
            disabled
          >
            <Text style={styles.labelTxt}>Bookings Completed</Text>
            <View style={[styles.cardBottomCont]}>
              <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                <Feather name="arrow-right" size={24} color="black" />
              </TouchableOpacity>
              <Text style={styles.reportTxt2}>
                {BookingReports_data?.totalCompletedBookings}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.tabHoverCont}>
          <View style={styles.tabCont}>
            <TouchableOpacity style={[styles.tabButtonContainer]}>
              <Text style={styles.tabTxt}>Bookings</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const renderBookings = ({ item, bookingItem }) => {
    return (
      <TouchableOpacity
        style={styles.subCont}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate("BookingDetails", {
            id: item?._id,
            ItemId: bookingItem?._id,
          })
        }
      >
        <View style={styles.flexCont}>
          <Text style={styles.labelTxt}>{bookingItem?.listingName}</Text>
          <Text style={styles.nameTxt}>Booking Id : {item?.bookingNumber}</Text>
          <Text style={styles.nameTxt}>
            Name : <Text style={styles.namehoverTxt}>{item?.customerName}</Text>
          </Text>
          <Text style={styles.nameTxt}>
            Email :{" "}
            <Text style={styles.namehoverTxt}>{item?.customerEmail}</Text>
          </Text>
          <Text style={styles.nameTxt}>
            Created Date :{" "}
            <Text
              style={[
                styles.namehoverTxt,
                {
                  fontFamily: FONTS.Poppins_600SemiBold,
                  color: COLORS.primary,
                },
              ]}
            >
              {dayjs(item?.createdAt).format("DD MMMM, YYYY")}
            </Text>
          </Text>
        </View>
        <View style={styles.flexCont2}>
          <Entypo name="chevron-right" size={24} color="black" />
        </View>
      </TouchableOpacity>
    );
  };

  const renderItems = ({ item, index }) => {
    return (
      <FlatList
        data={item?.items}
        renderItem={({ item: bookingItem }) =>
          renderBookings({ bookingItem, item })
        }
        keyExtractor={(item) => item?._id}
      />
    );
  };

  const onRefresh = useCallback(async () => {
    setPage(1);
    setRefreshing(true);
    dispatch(
      FetchBookingsData({
        status: null,
        page: 1,
        filters: fromDate,
        refreshing: true,
      })
    )
      .unwrap()
      .then((originalPromiseResult) => {
        setRefreshing(false);
      })
      .catch((rejectedValueOrSerializedError) => {
        setRefreshing(false);
      });
  }, [refreshing, fromDate]);

  const fetchData = () => {
    dispatch(
      FetchBookingsData({ status: null, page: page + 1, filters: fromDate })
    );
    setPage(page + 1);
  };

  const fetchNextPage = () => {
    if (Bookings_data?.length < Bookings_TotalCount && !Bookings_loading) {
      fetchData();
    }
  };

  const ListEndLoader = () => {
    if (Bookings_data?.length < Bookings_TotalCount) {
      return <ActivityIndicator size="large" color={COLORS.primary} />;
    }
  };

  if (BookingReports_loading) {
    return <ActivityLoader />;
  }

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <FlatList
        contentContainerStyle={Generalstyles.flatlistCont}
        data={Bookings_data}
        keyExtractor={(item) => item?._id}
        ListHeaderComponent={renderHeader}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <EmptyStateMessage
            onLoading={Bookings_loading}
            emptyText="No Bookings Found"
          />
        )}
        scrollEventThrottle={16}
        onEndReachedThreshold={0.1}
        initialNumToRender={10}
        onEndReached={fetchNextPage}
        ListFooterComponent={ListEndLoader}
      />

      {showPicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={dayjs(fromDate.fromDate).toDate()}
          mode="date"
          is24Hour={true}
          display="spinner"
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
  headerCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
  },
  headerTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 16,
  },
  monthCont: {
    flexDirection: "row",
    gap: 10,
    borderWidth: 1,
    paddingVertical: 6,
    borderColor: "#EAEBED",
    paddingHorizontal: 20,
    borderRadius: 6,
  },
  calenderCont: {
    paddingHorizontal: 20,
    paddingVertical: 6,
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  calenderTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 16,
    color: "white",
  },
  boxCont: {
    marginTop: 30,
    marginHorizontal: 20,
    marginVertical: 10,
    gap: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  cardCont: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
  },
  cardVertical: {
    flex: 1,
    height: 156,
    paddingHorizontal: 15,
    paddingTop: 10,
    borderRadius: 16,
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
  cardBottomCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "auto",
  },
  iconCont: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40 / 2,
    backgroundColor: "rgba(255, 102, 102, 0.1)",
  },
  reportTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 60,
  },
  reportTxt2: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 40,
  },
  cardHorizontal: {
    width: "100%",
    height: 140,
    marginHorizontal: 20,
    borderRadius: 16,
    backgroundColor: "#FFE6E6",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  tabHoverCont: {
    overflow: "hidden",
    paddingBottom: 5,
    marginHorizontal: 20,
    marginVertical: 10,
    marginTop: 20,
  },
  tabButtonContainer: {
    marginHorizontal: 20,
    paddingBottom: 10,
    borderBottomWidth: 2,
    alignSelf: "flex-start",
  },
  tabCont: {
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 1,
  },
  tabTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
  subCont: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#EBEBEB",
    borderRadius: 8,
    marginVertical: 10,
    marginHorizontal: 20,
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  nameTxt: {
    fontFamily: FONTS.Poppins_400Regular,
  },
  flexCont: {
    flex: 1,
    gap: 10,
  },
  flexCont2: {
    alignItems: "center",
    justifyContent: "center",
  },
});

export default BookingReports;
