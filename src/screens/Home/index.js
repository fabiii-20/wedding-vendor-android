import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Calendar } from "react-native-calendars";
import dayjs from "dayjs";
import { FONTS } from "../../constants/fonts";
import { COLORS } from "../../constants/theme";

const CalendarComponent = () => {
  const prices = {
    "2024-03-01": 500,
    "2024-03-05": 70,
    "2024-03-10": 60,
    "2024-04-01": 80,
    "2024-04-05": 90,
    "2024-04-10": 70,
    // Add more dates and prices as needed
  };

  const [selectedDates, setSelectedDates] = useState([]);

  console.log(selectedDates);

  const toggleDateSelection = (dateString) => {
    setSelectedDates((prevSelectedDates) =>
      prevSelectedDates.includes(dateString)
        ? prevSelectedDates.filter((date) => date !== dateString)
        : [...prevSelectedDates, dateString]
    );
  };

  const renderDay = (day) => {
    const currentDate = dayjs().format("YYYY-MM-DD");
    const isSelected = selectedDates.includes(day.dateString);
    const price = prices[day.dateString];
    const isDisabled = dayjs(day.dateString).isBefore(currentDate);
    const isToday = day.dateString === currentDate;

    const handleDayPress = () => {
      toggleDateSelection(day.dateString);
    };

    return (
      <TouchableOpacity
        onPress={handleDayPress}
        disabled={isDisabled}
        style={[
          { alignItems: "center", paddingVertical: 10, paddingHorizontal: 10 },
          isDisabled ? { opacity: 0.3 } : {},
          isSelected ? { backgroundColor: COLORS.primary } : {},
        ]}
      >
        <Text
          style={{
            fontFamily: FONTS.Poppins_500Medium,
            color: isSelected ? "white" : isToday ? "blue" : "black",
          }}
        >
          {day.day}
        </Text>
        {price && <Text>₹{price}</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ marginTop: 10 }}>
      <Calendar
        dayComponent={({ date }) => renderDay(date)}
        hideExtraDays={true} // Hide days from other months
      />
    </View>
  );
};

export default CalendarComponent;
