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

const BookingsPage = () => {
  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <BookingsTabs />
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
