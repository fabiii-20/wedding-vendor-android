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
import { Entypo, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import BookingsTabs from "../../navigation/Toptab/BookingToptab";
import BottomSheet, {
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import BookingFilters from "../../components/Bookings/BookingFilters/bookingFilters";
import { FetchCatergoriesListing } from "../../store/listings/fetchListings";
import {
  FetchBookingsData,
  setBookingPage,
} from "../../store/bookings/bookings";
import { useToast } from "react-native-toast-notifications";
import { FilterBookingsClearForms } from "../../store/actions/BookingActions/BookingActions";

const BookingsPage = ({ navigation }) => {
  const dispatch = useDispatch();
  const bottomSheetRef = useRef(null);
  const toast = useToast();

  const snapPoints = useMemo(() => ["50%", "70%"], []);

  const [clearButton, setclearButton] = useState(false);
  const [applyButton, setapplyButton] = useState(false);

  const { tabName, fromDate, toDate, listingId } = useSelector(
    (state) => state.filtersBookings
  );

  const { Bookings_data, Bookings_loading, Bookings_error } = useSelector(
    (state) => state.BookingsList
  );

  useEffect(() => {
    dispatch(FetchCatergoriesListing());
  }, []);

  const openBottomSheet = () => {
    bottomSheetRef.current?.snapToIndex(1);
  };

  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        {...props}
      />
    ),
    []
  );

  const handleapplyFilters = async () => {
    const status = tabName;
    const filters = {
      fromDate: fromDate,
      toDate: toDate,
      listingId: listingId,
    };

    const isAnyFilterSelected = Object.values(filters).some(
      (value) => value !== null
    );

    if (isAnyFilterSelected) {
      setapplyButton(true);
      await dispatch(
        FetchBookingsData({
          page: 1,
          status: status,
          filters,
          refreshing: true,
        })
      )
        .unwrap()
        .then((originalPromiseResult) => {
          showToast({ msg: "Filter Updated Sucessfully", type: "success" });
          dispatch(setBookingPage(1));
          bottomSheetRef.current?.close();
          setapplyButton(false);
        })
        .catch((rejectedValueOrSerializedError) => {
          bottomSheetRef.current?.close();
          showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
          setapplyButton(false);
        });
    } else {
      // Do something if no filter is selected
      showToast({ msg: "No filter is selected", type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "top",
    });
  };

  const handleresetFilters = async () => {
    setclearButton(true);
    const status = tabName;
    await dispatch(
      FetchBookingsData({ page: 1, status: status, refreshing: true })
    )
      .unwrap()
      .then((originalPromiseResult) => {
        setclearButton(false);
        dispatch(FilterBookingsClearForms());
        dispatch(setBookingPage(1));
        showToast({ msg: "Filter Clear Sucessfully", type: "success" });
        bottomSheetRef.current?.close();
      })
      .catch((rejectedValueOrSerializedError) => {
        showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
        setclearButton(false);
      });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <BookingsTabs filteronPress={openBottomSheet} />

      <TouchableOpacity
        style={styles.cartIcon}
        activeOpacity={0.7}
        onPress={() => navigation.navigate("CartPage")}
      >
        <MaterialCommunityIcons name="cart" size={24} color="white" />
      </TouchableOpacity>

      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={-1}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView style={styles.contentContainer}>
          <BookingFilters />
          <View style={styles.buttonCont}>
            <TouchableOpacity
              style={styles.buttonsubCont}
              activeOpacity={0.7}
              onPress={handleapplyFilters}
            >
              {Bookings_loading && applyButton && (
                <ActivityIndicator size="small" color="white" />
              )}
              <Text style={styles.buttonTxt}>Apply Filter</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonsubCont2}
              activeOpacity={0.7}
              onPress={handleresetFilters}
            >
              {Bookings_loading && clearButton && (
                <ActivityIndicator size="small" color={COLORS.primary} />
              )}
              <Text style={[styles.buttonTxt, { color: COLORS.primary }]}>
                Reset
              </Text>
            </TouchableOpacity>
          </View>
        </BottomSheetView>
      </BottomSheet>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  contentContainer: {
    flex: 1,
  },
  buttonCont: {
    marginTop: "auto",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
    marginHorizontal: 25,
    gap: 10,
  },
  buttonsubCont: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    gap: 5,
  },
  buttonsubCont2: {
    // flex: 1,
    flexDirection: "row",
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },

  cartIcon: {
    width: 50,
    height: 50,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    bottom: Display.height * 0.03,
    right: Display.width * 0.06,
    backgroundColor: COLORS.primary,
    borderRadius: 50 / 2,
  },
});

export default BookingsPage;
