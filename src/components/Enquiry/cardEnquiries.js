import React from "react";
import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { FONTS } from "../../constants/fonts";
import dayjs from "dayjs";
import { COLORS } from "../../constants";
import { TouchableOpacity } from "react-native";

const CardEnquiries = ({
  eventType,
  listingName,
  date,
  status,
  slot,
  onPress,
}) => {
  const getStatusColors = (status) => {
    switch (status) {
      case "Pending":
        return { borderColor: "#F06F07", textColor: "#F06F07" };
      case "Processing":
        return { borderColor: "#F06F07", textColor: "#F06F07" };
      case "Rejected":
        return { borderColor: "#FF1B1B", textColor: "#FF1B1B" };
      default:
        return { borderColor: "green", textColor: "green" };
    }
  };

  // Inside your component...
  const { borderColor, textColor } = getStatusColors(status);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.flexCont}>
        <Text style={styles.listingTxt}>{listingName}</Text>
        <Text style={styles.customerTxt}>{eventType}</Text>
        <Text style={styles.listingTxt}>
          {dayjs(date).format("h:mm A, D MMMM YYYY")}
        </Text>
        <Text style={styles.listingTxt}>{`Slot: ${slot}`}</Text>
      </View>
      <View style={[styles.flexCont2]}>
        <Text
          style={[
            styles.amountTxt,
            { color: textColor, borderColor: borderColor },
          ]}
        >
          {status}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

CardEnquiries.propTypes = {
  eventType: PropTypes.string.isRequired,
  listingName: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,

  slot: PropTypes.string,
  onPress: PropTypes.func,
};

export default CardEnquiries;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginHorizontal: 20,
    marginVertical: 10,
    borderBottomWidth: 1,
    paddingHorizontal: 10,
    paddingBottom: 10,
    borderColor: "#E3E3E3",
  },
  bookingTxt: {
    fontFamily: FONTS.Poppins_400Regular,
    color: "#6E6D6D",
  },
  customerTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
  },
  listingTxt: {
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 14,
  },
  flexCont: {
    flex: 1,
    gap: 3,
  },
  flexCont2: {
    alignItems: "center",
    justifyContent: "center",
  },
  amountTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 6,
    paddingVertical: 5,
  },
});
