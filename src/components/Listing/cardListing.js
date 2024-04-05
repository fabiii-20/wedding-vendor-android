import React from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Display } from "../../util";
import { FONTS } from "../../constants/fonts";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants";
import PropTypes from "prop-types";
import { useNavigation } from "@react-navigation/native";
import { useSelector } from "react-redux";

const CardListing = ({
  categoryImages,
  name,
  price,
  categoryName,
  address,
  listingID,
  onPress,
  onSchedulePress,
  onBookingPress,
}) => {
  const { ListingDetails_loading, ListingDetails_ID } = useSelector(
    (state) => state.ListingDetails
  );

  const isIndicatorLoading = (id) => {
    if (ListingDetails_loading && id === ListingDetails_ID) {
      return true;
    }
    return false;
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={styles.container}
      onPress={onPress}
    >
      <Image style={styles.img} source={{ uri: categoryImages[0] }} />
      <View style={styles.subCont}>
        <Text style={styles.nameTxt}>{name}</Text>
        <Text style={styles.categoryTxt}>{categoryName}</Text>
        <View>
          <Text style={styles.addressTxt}>{address}</Text>
        </View>
      </View>
      <View style={styles.divider} />
      <View style={styles.buttonCont}>
        <TouchableOpacity
          style={styles.buttonsubCont}
          activeOpacity={0.7}
          onPress={onBookingPress}
        >
          <Text style={styles.buttonTxt}>Bookings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.buttonsubCont2}
          activeOpacity={0.7}
          onPress={onSchedulePress}
        >
          {isIndicatorLoading(listingID) && (
            <ActivityIndicator size="small" color={COLORS.primary} />
          )}
          <Text style={[styles.buttonTxt, { color: COLORS.primary }]}>
            Book a Date
          </Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

CardListing.propTypes = {
  categoryImages: PropTypes.arrayOf(PropTypes.string).isRequired,
  name: PropTypes.string.isRequired,
  price: PropTypes.number,
  categoryName: PropTypes.string.isRequired,
  address: PropTypes.string.isRequired,
  listingID: PropTypes.string.isRequired,
  onPress: PropTypes.func.isRequired,
  onSchedulePress: PropTypes.func.isRequired,
  onBookingPress: PropTypes.func.isRequired,
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    marginVertical: 10,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#EBEBEB",
  },
  img: {
    width: "100%",
    height: 194,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  subCont: {
    marginHorizontal: 15,
    marginVertical: 10,
    flexDirection: "row",
    gap: 2,
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
  },
  nameTxt: {
    fontSize: 18,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  categoryTxt: {
    color: "#4F595B",
    fontFamily: FONTS.Poppins_500Medium,
  },
  addressTxt: {
    color: "#4F595B",
    fontSize: 12,
    fontFamily: FONTS.Poppins_500Medium,
  },
  priceTxt: {
    color: "#E39D55",
    fontWeight: "600",
    fontSize: 16,
  },
  divider: {
    marginVertical: 5,
    borderBottomWidth: 1,
    borderColor: "#DDDDDD",
    borderStyle: "dashed",
  },
  buttonCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 15,
    marginHorizontal: 15,
    gap: 10,
  },
  buttonsubCont: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    borderRadius: 6,
  },
  buttonsubCont2: {
    flex: 1,
    flexDirection: "row",
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },
});

export default React.memo(CardListing);
