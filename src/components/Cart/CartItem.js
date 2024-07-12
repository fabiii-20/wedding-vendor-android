import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
} from "react-native";
import PropTypes from "prop-types"; // Import PropTypes
import { COLORS, FONTS, images } from "../../constants";
import { useSelector } from "react-redux";
import { MaterialIcons } from "@expo/vector-icons";

const CartItems = ({
  cartId,
  listingName,
  listingID,
  listingAddress,
  selectedDate,
  slots,
  slotNo,
  start,
  end,
  price,
  onPress,
  onDeletePress,
  onEditPress,
}) => {
  const { CartItems_data, CartItems_loading } = useSelector(
    (state) => state.CartItems
  );
  const { deleteCartItems_loading, deleteCartItems_ID } = useSelector(
    (state) => state.deleteCartItems
  );

  const { ListingDetails_data, ListingDetails_loading, ListingDetails_ID } =
    useSelector((state) => state.ListingDetails);

  const isLoading = (id) => {
    if (
      (CartItems_loading || deleteCartItems_loading) &&
      id === deleteCartItems_ID
    ) {
      return true;
    }
    return false;
  };

  const isEditLoading = (ID) => {
    if (ListingDetails_loading && ID === ListingDetails_ID) {
      return true;
    }
    return false;
  };

  return (
    <TouchableOpacity
      style={styles.container}
      activeOpacity={0.7}
      onPress={onPress}
    >
      <View style={styles.divider}>
        <Text style={styles.nameTxt}>{listingName}</Text>
        <Text style={styles.addressTxt}>{listingAddress}</Text>
      </View>
      <View style={styles.subCont}>
        <Text style={styles.labelTxt}>
          Event Date : <Text style={styles.labelhoverTxt}>{selectedDate}</Text>
        </Text>
        <Text style={styles.labelTxt}>
          Slot :{" "}
          <Text style={styles.labelhoverTxt}>
            {slots ? slots : `${start}-${end}`}
          </Text>
        </Text>
        <Text style={styles.labelTxt}>
          Price : <Text style={styles.labelhoverTxt}>{price}</Text>
        </Text>
      </View>
      <View style={styles.buttonMaincont}>
        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.buttonCont}
          onPress={onEditPress}
        >
          {isEditLoading(listingID) ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : (
            <>
              <MaterialIcons name="edit" size={14} color="#606060" />
              <Text style={styles.buttonTxt}>Edit</Text>
            </>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.7}
          style={styles.buttonCont}
          onPress={onDeletePress}
          disabled={isLoading(cartId)}
        >
          {isLoading(cartId) ? (
            <ActivityIndicator size="small" color={COLORS.primary} />
          ) : (
            <>
              <Image
                source={images.clearIcon}
                resizeMode="contain"
                style={styles.deleteicon}
              />
              <Text style={styles.buttonTxt}>Delete</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

// Define PropTypes for each prop
CartItems.propTypes = {
  cartId: PropTypes.string,
  listingName: PropTypes.string,
  listingID: PropTypes.string,
  listingAddress: PropTypes.string,
  selectedDate: PropTypes.string,
  slots: PropTypes.number,
  slotNo: PropTypes.number,
  start: PropTypes.string,
  end: PropTypes.string,
  price: PropTypes.number,
  onPress: PropTypes.func,
  onDeletePress: PropTypes.func,
  onEditPress: PropTypes.func,
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "#EBEBEB",
    marginHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 10,
    marginVertical: 10,
  },
  nameTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_700Bold,
  },
  addressTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    color: "#4F595B",
  },
  divider: {
    borderBottomWidth: 1,
    paddingHorizontal: 15,
    gap: 5,
    paddingVertical: 10,
    borderColor: "#DEDEDE",
  },
  subCont: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    gap: 10,
    borderColor: "#DEDEDE",
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  labelhoverTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    color: COLORS.primary,
  },
  buttonMaincont: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    gap: 20,
    marginHorizontal: 15,
    marginBottom: 5,
  },
  buttonCont: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    gap: 5,
  },
  buttonTxt: {
    color: "#696969",
    paddingTop: 5,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  deleteicon: {
    width: 12,
    height: 12,
  },
});

export default CartItems;
