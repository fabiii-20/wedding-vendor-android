import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { FONTS } from "../../constants/fonts";
import Separator from "../../util/Seperator";
import { Feather, Ionicons } from "@expo/vector-icons";
import Display from "../../util/Display";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import { COLORS } from "../../constants";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookingReports } from "../../store/bookings/fetchbookingReports";
import ActivityLoader from "../../components/Common/ActivityLoader";
import Generalstyles from "../../constants/Genstyles";
import EmptyStateMessage from "../Common/emptyData";
import { FetchTransactions } from "../../store/transactions/fetchTransaction";
import CardTransactions from "../Transactions/cardTransaction";

const PaymentHistory = ({
  route: {
    params: { selectedDate },
  },
}) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const [showPicker, setShowPicker] = useState(false);

  const [fromDate, setFromDate] = useState(selectedDate);

  const { BookingReports_data, BookingReports_loading, BookingReports_error } =
    useSelector((state) => state.BookingReports);

  const {
    fetchTransactions_data,
    fetchTransactions_loading,
    fetchTransactions_Totalcount,
  } = useSelector((state) => state.FetchTransactions);

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      dispatch(fetchBookingReports(fromDate));
      dispatch(
        FetchTransactions({ page: 1, filters: fromDate, refreshing: true })
      );
    }, [dispatch, fromDate])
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

  const formatPrice = (price) => {
    if (price) {
      if (price >= 10000000) {
        return `₹${(price / 10000000).toFixed(2)}Cr`;
      } else if (price >= 100000) {
        return `₹${(price / 100000).toFixed(2)}L`;
      } else if (price >= 1000) {
        return `₹${(price / 1000).toFixed(2)}K`;
      } else {
        return `₹${price}`;
      }
    }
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
          <TouchableOpacity style={styles.cardHorizontal} activeOpacity={0.7}>
            <Text style={styles.labelTxt}>Payment Received</Text>
            <View style={[styles.cardBottomCont]}>
              <View activeOpacity={0.8} style={styles.iconCont}>
                <Feather name="arrow-right" size={24} color="black" />
              </View>
              <Text style={styles.reportTxt2}>
                {formatPrice(BookingReports_data?.totalReceivedPayment)}
              </Text>
            </View>
          </TouchableOpacity>
          <View style={styles.cardHorizontal}>
            <Text style={styles.labelTxt}>Pending Payment</Text>
            <View style={[styles.cardBottomCont]}>
              <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                <Feather name="arrow-right" size={24} color="black" />
              </TouchableOpacity>
              <Text style={styles.reportTxt2}>
                {formatPrice(BookingReports_data?.totalPendingPayment)}
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.tabHoverCont}>
          <View style={styles.tabCont}>
            <TouchableOpacity style={[styles.tabButtonContainer]}>
              <Text style={styles.tabTxt}>Transactions</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  const renderItems = ({ item }) => {
    return (
      <CardTransactions
        customerName={item?.customerName}
        listingName={item?.listingName}
        bookingNo={item?.bookingNumber}
        date={item?.date}
        amount={item?.amount}
      />
    );
  };

  const onRefresh = useCallback(async () => {
    setPage(1);
    setRefreshing(true);
    dispatch(
      FetchTransactions({ page: 1, filters: fromDate, refreshing: true })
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
    dispatch(FetchTransactions({ page: page + 1, filters: fromDate }));
    setPage(page + 1);
  };

  const fetchNextPage = () => {
    if (
      fetchTransactions_data?.length < fetchTransactions_Totalcount &&
      !fetchTransactions_loading
    ) {
      fetchData();
    }
  };

  const ListEndLoader = () => {
    if (fetchTransactions_data?.length < fetchTransactions_Totalcount) {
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
        data={fetchTransactions_data}
        keyExtractor={(item) => item?._id}
        ListHeaderComponent={renderHeader}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <EmptyStateMessage
            onLoading={fetchTransactions_loading}
            emptyText="No Transactions Found"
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
    gap: 20,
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
});

export default PaymentHistory;
