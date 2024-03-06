import React from "react";
import {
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

const CardListing = ({
  categoryImages,
  name,
  price,
  categoryName,
  address,
  onPress,
}) => {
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
          <Text style={styles.priceTxt}>₹{price}</Text>
        </View>
      </View>
      <View style={styles.divider} />
      <View style={styles.buttonCont}>
        <Pressable style={styles.buttonsubCont}>
          <Text style={styles.buttonTxt}>Bookings</Text>
        </Pressable>
        <Pressable style={styles.buttonsubCont2}>
          <Text style={[styles.buttonTxt, { color: COLORS.primary }]}>
            Schedule
          </Text>
        </Pressable>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
  },
  img: {
    width: "100%",
    height: 194,
  },
  subCont: {
    marginHorizontal: 15,
    marginVertical: 10,
    flexDirection: "row",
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
    borderBottomWidth: 1,
    borderColor: "#DDDDDD",
    borderStyle: "dashed",
  },
  buttonCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 15,
  },
  buttonsubCont: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    marginHorizontal: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    borderRadius: 5,
  },
  buttonsubCont2: {
    flex: 1,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: "white",
    marginHorizontal: 15,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    borderRadius: 5,
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },
});

export default React.memo(CardListing);
