import React from "react";
import { View, Text, StyleSheet } from "react-native";
import PropTypes from "prop-types";
import { FONTS } from "../../constants/fonts";
import dayjs from "dayjs";
import { COLORS } from "../../constants";

const CardTransactions = ({
  customerName,
  listingName,
  date,
  amount,
  bookingNo,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.flexCont}>
        <Text style={styles.bookingTxt}>{bookingNo}</Text>
        <Text style={styles.customerTxt}>{customerName}</Text>
        <Text style={styles.listingTxt}>{listingName}</Text>
        <Text style={styles.listingTxt}>
          {dayjs(date).format("h:mm A, D MMMM YYYY")}
        </Text>
      </View>
      <View style={styles.flexCont2}>
        <Text style={styles.amountTxt}>₹{amount}</Text>
      </View>
    </View>
  );
};

CardTransactions.propTypes = {
  customerName: PropTypes.string.isRequired,
  listingName: PropTypes.string.isRequired,
  date: PropTypes.string.isRequired,
  amount: PropTypes.number.isRequired,
  bookingNo: PropTypes.string.isRequired,
};

export default CardTransactions;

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
    fontSize: 18,
    color: COLORS.primary,
  },
});
