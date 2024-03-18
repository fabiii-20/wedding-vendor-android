import { Toast } from "react-native-toast-notifications";

export const showToast = (message) => {
  Toast.show(message, {
    placement: "top",
    type: "danger",
  });
};

export const validateSchedule = (schedule) => {
  if (schedule.length === 0) {
    showToast("Please choose your slot");
    return false;
  }

  if (!Array.isArray(schedule) || schedule.length === 0) {
    showToast("Invalid schedule: Schedule must be a non-empty array");
    return false;
  }

  for (let i = 0; i < schedule.length; i++) {
    const dayObj = schedule[i];

    if (
      !dayObj.hasOwnProperty("day") ||
      !Array.isArray(dayObj.day) ||
      dayObj.day.length === 0
    ) {
      showToast(
        `Invalid day format in schedule[${i}]: Day must be a non-empty array`
      );
      return false;
    }

    if (!dayObj.hasOwnProperty("intervals") || dayObj.intervals.length === 0) {
      showToast(
        `Invalid intervals format in schedule[${i}]: Intervals must be a non-empty array`
      );
      return false;
    }

    for (let j = 0; j < dayObj.intervals.length; j++) {
      const interval = dayObj.intervals[j];

      if (interval.hasOwnProperty("start") && interval.hasOwnProperty("end")) {
        // Time-based interval
        if (
          !interval.hasOwnProperty("price") ||
          !interval.hasOwnProperty("start") ||
          !interval.hasOwnProperty("end")
        ) {
          showToast(
            `Invalid time interval format in schedule[${i}].intervals[${j}]: Missing required fields`
          );
          return false;
        }

        if (isNaN(Number(interval.price))) {
          showToast(
            `Invalid price in schedule[${i}].intervals[${j}]: Price must be a valid number`
          );
          return false;
        }

        // Add further validation for time format if needed
      } else if (interval.hasOwnProperty("totalSlots")) {
        // Slot-based interval
        if (
          !interval.hasOwnProperty("totalSlots") ||
          interval.totalSlots === ""
        ) {
          showToast(
            `Invalid slot interval format in schedule[${i}].intervals[${j}]: Missing required field 'totalSlots'`
          );
          return false;
        }

        if (isNaN(Number(interval.totalSlots))) {
          showToast(
            `Invalid totalSlots in schedule[${i}].intervals[${j}]: totalSlots must be a valid number`
          );
          return false;
        }

        // Add further validation for slot-based interval if needed
      } else {
        // Unknown interval format
        showToast(
          `Invalid interval format in schedule[${i}].intervals[${j}]: Unknown format`
        );
        return false;
      }
    }
  }

  return true;
};
