import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
  ScrollView,
} from "react-native";
import { FONTS } from "../../constants/fonts";
import Separator from "../../util/Seperator";
import { Feather, Ionicons } from "@expo/vector-icons";
import Display from "../../util/Display";
import DateTimePicker from "@react-native-community/datetimepicker";
import dayjs from "dayjs";
import { COLORS } from "../../constants";
import { useNavigation } from "@react-navigation/native";

const Home = () => {
  const navigation = useNavigation();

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
      <ScrollView showsVerticalScrollIndicator={false}>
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
            <View style={[styles.cardVertical, { backgroundColor: "#FFE6E6" }]}>
              <Text style={styles.labelTxt}>Total Request</Text>
              <View style={[styles.cardBottomCont]}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>8</Text>
              </View>
            </View>
            <View style={[styles.cardVertical, { backgroundColor: "#FFADAD" }]}>
              <Text style={styles.labelTxt}>Bookings Confirmed</Text>
              <View style={styles.cardBottomCont}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>8</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={styles.cardHorizontal}
            activeOpacity={0.7}
            onPress={() => navigation.navigate("PaymentHistory")}
          >
            <Text style={styles.labelTxt}>Payment Received</Text>
            <View style={[styles.cardBottomCont, { marginTop: 0 }]}>
              <View activeOpacity={0.8} style={styles.iconCont}>
                <Feather name="arrow-right" size={24} color="black" />
              </View>
              <Text style={styles.reportTxt}>8</Text>
            </View>
          </TouchableOpacity>
          <View style={styles.cardHorizontal}>
            <Text style={styles.labelTxt}>Pending Payment</Text>
            <View style={[styles.cardBottomCont, { marginTop: 0 }]}>
              <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                <Feather name="arrow-right" size={24} color="black" />
              </TouchableOpacity>
              <Text style={styles.reportTxt}>8</Text>
            </View>
          </View>
          <View style={styles.cardCont}>
            <View style={[styles.cardVertical, { backgroundColor: "#FFE6E6" }]}>
              <Text style={styles.labelTxt}>Function Dates</Text>
              <View style={[styles.cardBottomCont]}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>8</Text>
              </View>
            </View>
            <View style={[styles.cardVertical, { backgroundColor: "#FFADAD" }]}>
              <Text style={styles.labelTxt}>Function Completed</Text>
              <View style={styles.cardBottomCont}>
                <TouchableOpacity activeOpacity={0.8} style={styles.iconCont}>
                  <Feather name="arrow-right" size={24} color="black" />
                </TouchableOpacity>
                <Text style={styles.reportTxt}>8</Text>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>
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
    gap: 15,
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
  cardHorizontal: {
    width: "100%",
    height: 121,
    marginHorizontal: 20,
    borderRadius: 6,
    backgroundColor: "#FFE6E6",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
});

export default Home;
