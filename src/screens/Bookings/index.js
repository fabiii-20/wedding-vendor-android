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
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import BookingsTabs from "../../navigation/Toptab/BookingToptab";
import BottomSheet, {
  BottomSheetView,
  BottomSheetBackdrop,
} from "@gorhom/bottom-sheet";
import { useCallback, useMemo, useRef } from "react";
import BookingFilters from "../../components/Bookings/BookingFilters/bookingFilters";

const BookingsPage = () => {
  const bottomSheetRef = useRef(null);
  const snapPoints = useMemo(() => ["50%", "70%"], []);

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
  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <BookingsTabs
        sortonPress={() => console.log("sort pressed")}
        filteronPress={openBottomSheet}
      />

      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={-1}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView style={styles.contentContainer}>
          <BookingFilters />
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
});

export default BookingsPage;
