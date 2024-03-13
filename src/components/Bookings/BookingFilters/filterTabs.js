import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { Display, Seperator } from "../../../util";
import { useToast } from "react-native-toast-notifications";
import { useDispatch, useSelector } from "react-redux";
import PropTypes from "prop-types";

const FilterTabs = ({ sortonPress, filteronPress }) => {
  return (
    <View style={styles.filterCont}>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.filtersubCont}
        onPress={sortonPress}
      >
        <Image
          source={images.sortIcon}
          style={styles.labelImg}
          resizeMode="contain"
        />
        <Text style={styles.labeltxt}>Sort by</Text>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.filtersubCont}
        onPress={filteronPress}
      >
        <Image
          source={images.sortIcon}
          style={styles.labelImg}
          resizeMode="contain"
        />
        <Text style={styles.labeltxt}>Filter</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  filterCont: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
    marginHorizontal: 20,
    marginVertical: 10,
    gap: 10,
    alignSelf: "flex-start",
  },
  filtersubCont: {
    gap: 5,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderWidth: 1,
    borderColor: "#696969",
    borderRadius: 20,
  },
  labeltxt: {
    color: "#696969",
    fontSize: 13,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  labelImg: {
    width: 20,
    height: 20,
  },
});

FilterTabs.propTypes = {
  sortonPress: PropTypes.func.isRequired,
  filteronPress: PropTypes.func.isRequired,
};

export default FilterTabs;
