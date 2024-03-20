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
  ImageBackground,
  ScrollView,
} from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookingDetails } from "../../store/bookings/fetchBookingdetails";
import Generalstyles from "../../constants/Genstyles";
import EmptyStateMessage from "../../components/Common/emptyData";
import CardBookingsDetails from "../../components/Bookings/CardBookings/cardbookingDetails";
import FooterBookingDetails from "../../components/Bookings/CardBookings/FooterBookingDetails";

const BookingDetailsPage = ({
  navigation,
  route: {
    params: { id },
  },
}) => {
  const dispatch = useDispatch();

  const { BookingDetails_data, BookingDetails_loading, BookingDetails_error } =
    useSelector((state) => state.BookingDetails);

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(fetchBookingDetails(id));
  }, []);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    dispatch(fetchBookingDetails(id)).then(() => setRefreshing(false));
  }, [refreshing]);

  const renderItems = ({ item, index }) => {
    return (
      <CardBookingsDetails
        ListingName={item?.listingName}
        ListingsImages={item?.listingImages}
        ListingsDate={item?.selectedDate}
        createdDate={BookingDetails_data?.createdAt}
        bookingNumber={BookingDetails_data?.bookingNumber}
        advanceAmount={item?.advanceAmount}
        onPress={() =>
          navigation.navigate("Transactionpage", {
            id: BookingDetails_data?._id,
            bookingItemsId: item?._id,
          })
        }
      />
    );
  };

  const renderFooter = (
    <FooterBookingDetails
      bookingItems={BookingDetails_data?.items}
      bookingID={BookingDetails_data?._id}
      bookingNumber={BookingDetails_data?.bookingNumber}
      customerName={BookingDetails_data?.customerName}
      customerEmail={BookingDetails_data?.customerEmail}
      customerPhone={BookingDetails_data?.customerPhoneNo}
      paymentStatus={BookingDetails_data?.paymentStatus}
      bookingStatus={BookingDetails_data?.bookingStatus}
      advanceTotal={BookingDetails_data?.advanceTotal}
    />
  );

  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={Generalstyles.flatlistCont}
        data={BookingDetails_data?.items}
        keyExtractor={(item) => item?._id}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <EmptyStateMessage onLoading={BookingDetails_loading} />
        )}
        ListFooterComponent={!BookingDetails_loading ? renderFooter : null}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default BookingDetailsPage;
