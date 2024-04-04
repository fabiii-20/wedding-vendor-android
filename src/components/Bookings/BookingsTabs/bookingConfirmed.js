import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  FlatList,
  RefreshControl,
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { Display, Seperator } from "../../../util";
import { useToast } from "react-native-toast-notifications";
import { useDispatch, useSelector } from "react-redux";
import FilterTabs from "../BookingFilters/filterTabs";
import PropTypes from "prop-types";
import React, { useCallback, useEffect, useState } from "react";
import {
  FetchBookingsData,
  setBookingPage,
} from "../../../store/bookings/bookings";
import EmptyStateMessage from "../../Common/emptyData";
import CardBookings from "../CardBookings/cardBookings";
import Generalstyles from "../../../constants/Genstyles";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";
import ActivityLoader from "../../Common/ActivityLoader";
import { FilterBookingsUpdateForms } from "../../../store/actions/BookingActions/BookingActions";

const BookingConfirmed = ({ filteronPress }) => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const route = useRoute();

  const [isLoading, setIsLoading] = useState(false);

  const {
    Bookings_data,
    Bookings_loading,
    Bookings_TotalCount,
    Bookings_Page,
    Bookings_error,
  } = useSelector((state) => state.BookingsList);

  const [refreshing, setRefreshing] = useState(false);

  const { tabName, fromDate, toDate, listingId } = useSelector(
    (state) => state.filtersBookings
  );

  const filters = {
    fromDate: fromDate,
    toDate: toDate,
    listingId: listingId,
  };

  useFocusEffect(
    useCallback(() => {
      setIsLoading(true);
      dispatch(setBookingPage(1));
      dispatch(
        FetchBookingsData({
          page: 1,
          status: "Confirmed",
          refreshing: true,
        })
      ).then(() => setIsLoading(false));
    }, [])
  );

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    dispatch(setBookingPage(1));
    dispatch(
      FetchBookingsData({
        page: 1,
        status: "Confirmed",
        refreshing: true,
        filters: filters,
      })
    ).then(() => setRefreshing(false));
  }, [refreshing, filters]);

  const renderItems = ({ item, index }) => {
    return (
      <CardBookings
        Listings={item?.items}
        createdDate={item?.createdAt}
        bookingNumber={item?.bookingNumber}
        customerName={item?.customerName}
        customerEmail={item?.customerEmail}
        customerPhone={item?.customerPhoneNo}
        bookingID={item?._id}
        // onPress={() => navigation.navigate("BookingDetails", { id: item?._id })}
      />
    );
  };

  const fetchData = () => {
    if (tabName === "Confirmed") {
      dispatch(
        FetchBookingsData({
          status: "Confirmed",
          page: Bookings_Page + 1,
          filters: filters,
        })
      );
      dispatch(setBookingPage(Bookings_Page + 1));
    }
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

  return (
    <View style={styles.container}>
      <FilterTabs filteronPress={filteronPress} />
      {isLoading ? (
        <ActivityLoader />
      ) : (
        <FlatList
          contentContainerStyle={Generalstyles.flatlistCont}
          data={Bookings_data}
          keyExtractor={(item) => item?._id}
          renderItem={renderItems}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          ListEmptyComponent={() => (
            <EmptyStateMessage onLoading={Bookings_loading} />
          )}
          scrollEventThrottle={16}
          onEndReachedThreshold={0.1}
          initialNumToRender={10}
          onEndReached={fetchNextPage}
          ListFooterComponent={ListEndLoader}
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
  filterCont: {
    marginHorizontal: 10,
    marginVertical: 10,
  },
  sheetcontainer: {
    flex: 1,
    padding: 24,
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
  },
});

BookingConfirmed.propTypes = {
  filteronPress: PropTypes.func.isRequired,
};

export default BookingConfirmed;
