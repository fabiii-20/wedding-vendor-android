import { StyleSheet, View } from "react-native";
import { COLORS } from "../../constants";

const pageStyle = (isActive) =>
  isActive ? styles.page : { ...styles.page, backgroundColor: "#ccc" };

export const Pagination = ({ index, data }) => {
  return (
    <View style={styles.pageContainer}>
      {[...Array(data.length).keys()].map((_, i) =>
        i === index ? (
          <View style={pageStyle(true)} key={i} />
        ) : (
          <View style={pageStyle(false)} key={i} />
        )
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  pageContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  page: {
    height: 8,
    width: 8,
    backgroundColor: COLORS.primary,
    borderRadius: 32,
    marginHorizontal: 3,
  },
});
