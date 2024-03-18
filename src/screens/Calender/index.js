import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { Calendar } from "react-native-calendars";
import dayjs from "dayjs";
import { FONTS } from "../../constants/fonts";
import { COLORS } from "../../constants/theme";

const CalendarComponent = () => {
  const prices = {
    "2024-03-01": 5000,
    "2024-03-05": 700000,
    "2024-03-18": 9000,
    "2024-03-10": 60,
    "2024-04-01": 80,
    "2024-04-05": 90,
    "2024-04-10": 70,
    // Add more dates and prices as needed
  };

  const [selectedDates, setSelectedDates] = useState(null);
  console.log(selectedDates);

  const toggleDateSelection = (dateString) => {
    setSelectedDates((prevSelectedDates) =>
      prevSelectedDates.includes(dateString)
        ? prevSelectedDates.filter((date) => date !== dateString)
        : [...prevSelectedDates, dateString]
    );
  };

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
    const isSelected = selectedDates?.dateString === day.dateString;
    const price = prices[day.dateString];
    const isDisabled = dayjs(day.dateString).isBefore(currentDate);
    const isToday = day.dateString === currentDate;

    const handleDayPress = () => {
      setSelectedDates(day);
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
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Calendar
        dayComponent={({ date }) => renderDay(date)}
        hideExtraDays={true} // Hide days from other months
        style={styles.calenderCont}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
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
});

export default CalendarComponent;
