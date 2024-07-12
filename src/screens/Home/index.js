import React, { useCallback, useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  ScrollView,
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

const Home = () => {
  const today = dayjs();
  const navigation = useNavigation();
  const dispatch = useDispatch();

  const [showPicker, setShowPicker] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const [fromDate, setFromDate] = useState({
    fromDate: today.startOf("month").format("YYYY-MM-DD"),
    toDate: today.endOf("month").format("YYYY-MM-DD"),
  });

  const { BookingReports_data, BookingReports_loading, BookingReports_error } =
    useSelector((state) => state.BookingReports);

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchBookingReports(fromDate));
    }, [dispatch, fromDate])
  );

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShowPicker(Platform.OS === "ios");

    const parsedDate = dayjs(currentDate);
    const startOfMonth = parsedDate.startOf("month").format("YYYY-MM-DD");
    const endOfMonth = parsedDate.endOf("month").format("YYYY-MM-DD");

    setFromDate({ fromDate: startOfMonth, toDate: endOfMonth });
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

  const onRefresh = useCallback(async () => {
    dispatch(fetchBookingReports(fromDate))
      .unwrap()
      .then((originalPromiseResult) => {
        setRefreshing(false);
      })
      .catch((rejectedValueOrSerializedError) => {
        setRefreshing(false);
      });
  }, [refreshing, fromDate]);

  if (BookingReports_loading) {
    return <ActivityLoader />;
  }

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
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

          <TouchableOpacity
            activeOpacity={0.8}
            style={styles.calenderCont}
            onPress={() => navigation.navigate("CalenderAgenda")}
          >
            <Text style={styles.calenderTxt}>Calender</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.boxCont}>
          <View style={styles.cardCont}>
            <TouchableOpacity
              style={[styles.cardVertical, { backgroundColor: "#FFE6E6" }]}
              activeOpacity={0.7}
              onPress={() =>
                navigation.navigate("BookingReports", {
                  selectedDate: fromDate,
                })
              }
            >
              <Text style={styles.labelTxt}>Total Request</Text>
              <View style={[styles.cardBottomCont]}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>
                  {BookingReports_data?.totalBookings}
                </Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.cardVertical, { backgroundColor: "#FFADAD" }]}
              activeOpacity={0.7}
              onPress={() =>
                navigation.navigate("BookingReports", {
                  selectedDate: fromDate,
                })
              }
            >
              <Text style={styles.labelTxt}>Bookings Confirmed</Text>
              <View style={styles.cardBottomCont}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>
                  {BookingReports_data?.totalConfirmedBookings}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            style={styles.cardHorizontal}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate("PaymentHistory", {
                selectedDate: fromDate,
              })
            }
          >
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
          <TouchableOpacity
            style={styles.cardHorizontal}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate("PaymentHistory", {
                selectedDate: fromDate,
              })
            }
          >
            <Text style={styles.labelTxt}>Pending Payment</Text>
            <View style={[styles.cardBottomCont]}>
              <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                <Feather name="arrow-right" size={24} color="black" />
              </TouchableOpacity>
              <Text style={styles.reportTxt2}>
                {formatPrice(BookingReports_data?.totalPendingPayment)}
              </Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.cardHorizontal, { backgroundColor: "#FFADAD" }]}
            activeOpacity={0.7}
            onPress={() =>
              navigation.navigate("BookingReports", {
                selectedDate: fromDate,
              })
            }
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
      </ScrollView>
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
    marginTop: 20,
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
});

export default Home;
