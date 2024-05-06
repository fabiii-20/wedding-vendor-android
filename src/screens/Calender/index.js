import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
  ScrollView,
} from "react-native";
import { Calendar } from "react-native-calendars";
import dayjs from "dayjs";
import { FONTS } from "../../constants/fonts";
import { COLORS } from "../../constants/theme";
import { useSelector } from "react-redux";
import { Checkbox, RadioButton } from "react-native-paper";
import { useToast } from "react-native-toast-notifications";
import EmptyStateMessage from "../../components/Common/emptyData";

const CalendarComponent = ({
  navigation,
  route: {
    params: { path, cartId },
  },
}) => {
  const toast = useToast();

  const { ListingDetails_data } = useSelector((state) => state.ListingDetails);

  const {
    _id,
    bookedDates,
    availableDates,
    removedDates,
    customPriceDates,
    slotType,
  } = ListingDetails_data;

  const [checked, setChecked] = useState(false);
  const [selectedDates, setSelectedDates] = useState(null);

  // const toggleDateSelection = (dateString) => {
  //   setSelectedDates((prevSelectedDates) =>
  //     prevSelectedDates.includes(dateString)
  //       ? prevSelectedDates.filter((date) => date !== dateString)
  //       : [...prevSelectedDates, dateString]
  //   );
  // };

  const formatPrice = (price) => {
    if (price >= 10000000) {
      return `₹${Math.floor(price / 10000000)}Cr`;
    } else if (price >= 100000) {
      return `₹${Math.floor(price / 100000)}L`;
    } else if (price >= 1000) {
      return `₹${Math.floor(price / 1000)}K`;
    } else {
      return `₹${price}`;
    }
  };

  const renderDay = (day) => {
    const currentDate = dayjs().format("YYYY-MM-DD");
    const isSelected = selectedDates?.date === day.dateString;
    const isDisabled =
      removedDates?.includes(day?.dateString) ||
      !availableDates?.some((item) => item?.date === day?.dateString) ||
      dayjs(day.dateString).isBefore(currentDate);

    const isToday = day.dateString === currentDate;
    const isBookedDate = bookedDates?.some(
      (item) => item?.date === day?.dateString
    );
    //
    const priceData = availableDates?.find(
      (item) => item?.date === day.dateString
    );
    const customPrice = customPriceDates?.find(
      (item) => item?.date === day.dateString
    );

    const mergedPriceData = {
      ...priceData,
      intervals: priceData?.intervals?.map((interval) => ({
        ...interval,
        price: customPrice?.price || interval.price,
      })),
    };

    const price = mergedPriceData?.intervals?.[0]?.price ?? null;

    const handleDayPress = () => {
      setSelectedDates(mergedPriceData);
      setChecked(false);
    };

    return (
      <TouchableOpacity
        onPress={handleDayPress}
        disabled={isDisabled}
        style={[
          styles.dayContainer,
          isDisabled && styles.disabledDay,
          isSelected && styles.selectedDay,
        ]}
      >
        <Text
          style={[
            styles.dayText,
            isToday && styles.todayText,
            isSelected && styles.selectedText,
          ]}
        >
          {day.day}
        </Text>
        {price && (
          <Text style={isSelected && styles.selectedText}>
            {formatPrice(price)}
          </Text>
        )}
        {isBookedDate && <View style={styles.calenderIndicator} />}
      </TouchableOpacity>
    );
  };

  const renderItems = ({ item, index }) => {
    const isChecked = item?._id === checked?.intervals?._id;
    const label = `${item?.start} - ${item?.end} (₹${item?.price})`;
    return (
      <Checkbox.Item
        label={label}
        style={styles.checkboxCont}
        labelStyle={styles.categoryTxt}
        position="leading"
        color={COLORS.primary}
        status={isChecked ? "checked" : "unchecked"}
        onPress={() =>
          setChecked({ intervals: item, date: selectedDates?.date })
        }
      />
    );
  };

  const handleNext = async () => {
    if (path === "enquiry") {
      navigation.navigate("AddEnquiry", {
        selectedItem:
          slotType === "Slot"
            ? {
                date: selectedDates?.date,
                intervals: selectedDates?.intervals[0],
              }
            : checked,
        listingId: _id,
        slotType: slotType,
      });
    } else if (checked || slotType === "Slot") {
      navigation.navigate("AddonsPage", {
        selectedItem:
          slotType === "Slot"
            ? {
                date: selectedDates?.date,
                intervals: selectedDates?.intervals[0],
              }
            : checked,
        path: path,
        cartId: cartId,
      });
    } else {
      toast.show("Invalid Selection", {
        type: "danger",
        placement: "top",
      });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollCont}
      >
        <Calendar
          dayComponent={({ date }) => renderDay(date)}
          hideExtraDays={true}
          style={styles.calenderCont}
        />
        {selectedDates && slotType === "Time" && (
          <>
            <Text style={styles.labelTxt}>Select</Text>
            <FlatList
              data={selectedDates?.intervals}
              scrollEnabled={false}
              renderItem={renderItems}
              keyExtractor={(item) => item?._id}
            />
          </>
        )}
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.buttoncont}
          onPress={handleNext}
        >
          <Text style={styles.buttonTxt}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollCont: { flexGrow: 1 },
  calenderCont: {
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    marginVertical: 10,
    borderStyle: "dashed",
    borderColor: "#ccc",
  },
  dayContainer: {
    alignItems: "center",
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  disabledDay: {
    opacity: 0.3,
  },
  selectedDay: {
    backgroundColor: COLORS.primary,
  },
  dayText: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  todayText: {
    color: "blue",
  },
  selectedText: {
    color: "white",
  },

  categoryTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_400Regular,
    textAlign: "left",
    flexGrow: 0,
  },

  labelTxt: {
    marginTop: 10,
    fontSize: 16,
    marginHorizontal: 20,
    fontFamily: FONTS.Poppins_500Medium,
  },
  checkboxCont: {
    justifyContent: "flex-start",
    gap: 5,
  },
  buttoncont: {
    marginTop: "auto",
    marginHorizontal: 20,
    marginVertical: 10,
    marginBottom: 15,
    paddingVertical: 10,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
    alignItems: "center",
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: "white",
  },
  calenderIndicator: {
    width: 5,
    height: 5,
    borderRadius: 5 / 2,
    backgroundColor: "#00adf5",
  },
});

export default CalendarComponent;
