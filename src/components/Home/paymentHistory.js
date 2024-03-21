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
import { Entypo, Feather, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import Separator from "../../util/Seperator";

const PaymentsHistory = () => {
  const thisMonth = dayjs().format("MMMM");
  const [showPicker, setShowPicker] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(thisMonth);

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate;
    setShowPicker(Platform.OS === "ios");
    const formattedDate = dayjs(currentDate).format("MMMM");

    setSelectedMonth(formattedDate);
  };
  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Separator height={StatusBar.currentHeight} />

      <View style={styles.headerCont}>
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.monthCont}
          onPress={() => setShowPicker(true)}
        >
          <Text style={styles.headerTxt}>{selectedMonth}</Text>
          <Ionicons name="caret-down-outline" size={22} color="black" />
        </TouchableOpacity>
      </View>
      <View style={styles.boxCont}>
        <View style={styles.cardHorizontal}>
          <Text style={styles.labelTxt}>Pending Payment</Text>
          <View style={[styles.cardBottomCont]}>
            <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
              <Feather name="arrow-right" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.reportTxt}>8</Text>
          </View>
        </View>
        <View style={styles.cardHorizontal}>
          <Text style={styles.labelTxt}>Pending Payment</Text>
          <View style={[styles.cardBottomCont]}>
            <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
              <Feather name="arrow-right" size={24} color="black" />
            </TouchableOpacity>
            <Text style={styles.reportTxt}>8</Text>
          </View>
        </View>
      </View>
      {showPicker && (
        <DateTimePicker
          testID="dateTimePicker"
          value={new Date()}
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
  boxCont: {
    marginTop: 30,
    marginHorizontal: 20,
    marginVertical: 10,
    gap: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  reportTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 60,
  },
  cardHorizontal: {
    width: "100%",
    height: 121,
    marginHorizontal: 20,
    borderRadius: 6,
    backgroundColor: "#FFE6E6",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
  cardBottomCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  iconCont: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 40 / 2,
    backgroundColor: "rgba(255, 102, 102, 0.1)",
  },
});

export default PaymentsHistory;
