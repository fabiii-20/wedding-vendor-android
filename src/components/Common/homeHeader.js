import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import { TouchableOpacity, Image, View, StyleSheet } from "react-native";

export const HeaderLeft = ({ onProfilePress, onNotifyPress }) => {
  return (
    <View style={styles.headerSubCont}>
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.iconCont}
        onPress={onNotifyPress}
      >
        <Ionicons name="notifications" size={20} color="#535353" />
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.8}
        style={styles.iconCont}
        onPress={onProfilePress}
      >
        <MaterialCommunityIcons name="account" size={24} color="#535353" />
      </TouchableOpacity>
    </View>
  );
};

export const HeaderRight = ({ onPress }) => {
  return <TouchableOpacity onPress={onPress}></TouchableOpacity>;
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
    borderWidth: 1,
    borderColor: "#EAEBED",
    justifyContent: "center",
    alignItems: "center",
  },
});
