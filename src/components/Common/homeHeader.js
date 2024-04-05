import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity, Image, View, StyleSheet } from "react-native";
import { COLORS, images } from "../../constants";

export const HeaderLeft = ({
  onProfilePress,
  onNotifyPress,
  isNotificationShown,
}) => {
  return (
    <View style={styles.headerSubCont}>
      {isNotificationShown && (
        <TouchableOpacity
          activeOpacity={0.8}
          style={styles.iconCont}
          onPress={onNotifyPress}
        >
          <Ionicons name="notifications" size={20} color="white" />
        </TouchableOpacity>
      )}
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.iconCont}
        onPress={onProfilePress}
      >
        <MaterialCommunityIcons name="cart" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
};

export const HeaderRight = () => {
  return (
    <View style={styles.headerCont}>
      <Image
        source={images.appHeaderlogo}
        style={styles.headerImg}
        resizeMode="contain"
      />
    </View>
  );
};

HeaderRight.defaultProps = {
  isNotificationShown: true,
};

const styles = StyleSheet.create({
  headerSubCont: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    gap: 10,
  },
  iconCont: {
    width: 42,
    height: 42,
    borderRadius: 42 / 2,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: "#EAEBED",
    justifyContent: "center",
    alignItems: "center",
  },
  headerCont: {
    marginHorizontal: 20,
  },
  headerImg: {
    width: 116,
    height: 26,
  },
});
