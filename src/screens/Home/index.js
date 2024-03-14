// CalendarComponent.js

import dayjs from "dayjs";
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Calendar } from "react-native-calendars";

const CalendarComponent = () => {
  const prices = {
    "2024-03-01": 500,
    "2024-03-05": 70,
    "2024-03-10": 60,
    "2024-03-25": 160,
    // Add more dates and prices as needed
  };

  const markedDates = ["2024-03-01", "2024-03-05"];

  //   const renderDay = (day) => {
  //     const today = new Date();
  //     const currentMonth = `${today.getFullYear()}-${(today.getMonth() + 1)
  //       .toString()
  //       .padStart(2, "0")}`;
  //     const currentDate = new Date(
  //       today.getFullYear(),
  //       today.getMonth(),
  //       today.getDate()
  //     );
  //     const dayDate = new Date(day.timestamp);

  //     const price = prices[day.dateString];

  //     const disabledStyle = dayDate < currentDate ? { opacity: 0.3 } : {}; // Disable dates from the previous month

  //     return (
  //       <TouchableOpacity
  //         onPress={() => console.log(day)}
  //         disabled={dayDate < currentDate}
  //         style={[
  //           { alignItems: "center", paddingVertical: 10, paddingHorizontal: 10 },
  //           disabledStyle,
  //         ]}
  //       >
  //         <Text>{day.day}</Text>
  //         {price && <Text>₹{price}</Text>}
  //       </TouchableOpacity>
  //     );
  //   };

  const renderDay = (day) => {
    const today = dayjs();
    const currentMonth = today.format("YYYY-MM");
    const currentDate = today.format("YYYY-MM-DD");
    const dayDate = dayjs(day.timestamp);

    const isCurrentMonth = dayDate.format("YYYY-MM") === currentMonth;

    const price = prices[day.dateString];
    const disabledStyle = dayDate.isBefore(today, "day")
      ? { opacity: 0.3 }
      : {};

    const isToday = dayDate.format("YYYY-MM-DD") === currentDate;
    const todayStyle = isToday
      ? { backgroundColor: "blue", paddingHorizontal: 10 }
      : {};

    return (
      <TouchableOpacity
        onPress={() => console.log(day)}
        disabled={dayDate.isBefore(today, "day")}
        style={[
          { alignItems: "center", paddingVertical: 10 },
          disabledStyle,
          todayStyle,
        ]}
      >
        <Text style={{ color: isToday ? "white" : "black" }}>{day.day}</Text>
        {price && <Text>₹{price}</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <View style={{ marginTop: 10 }}>
      <Calendar
        dayComponent={({ date }) => renderDay(date)}
        hideExtraDays={true}
      />
    </View>
  );
};

export default CalendarComponent;
