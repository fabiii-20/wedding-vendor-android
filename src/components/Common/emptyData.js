import React from "react";
import { View, Text, StyleSheet, ActivityIndicator } from "react-native";
import PropTypes from "prop-types";
import { COLORS, FONTS } from "../../constants";

const EmptyStateMessage = ({ onLoading }) =>
  onLoading ? (
    <ActivityIndicator size="large" color={COLORS.primary} />
  ) : (
    <View style={styles.container}>
      <Text style={styles.text}>No data found</Text>
    </View>
  );

EmptyStateMessage.propTypes = {
  onLoading: PropTypes.bool.isRequired,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  text: {
    fontFamily: FONTS.Poppins_500Medium,
  },
});

export default EmptyStateMessage;
