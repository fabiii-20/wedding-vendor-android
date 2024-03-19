import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { Display, Seperator } from "../../util";
import PropTypes from "prop-types";
import Generalstyles from "../../constants/Genstyles";
import { Entypo, Feather } from "@expo/vector-icons";

const EmptyCart = ({ title, subTitle, onActionPress }) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <TouchableOpacity
        style={styles.ellipseImg}
        activeOpacity={0.7}
        onPress={onActionPress}
      >
        <Feather name="plus" size={45} color={COLORS.primary} />
      </TouchableOpacity>
      <Seperator height={Display.setHeight(3)} />
      <View style={styles.textCont}>
        <Text style={styles.headingTxt}>{title}</Text>
        <Seperator height={Display.setHeight(1)} />

        <Text style={styles.placeHolderText}>{subTitle}</Text>
      </View>
    </ScrollView>
  );
};

EmptyCart.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,

  onActionPress: PropTypes.func,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  ellipseImg: {
    width: 100,
    height: 100,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F8F8F8",
    borderRadius: 100 / 2,
  },
  textCont: {
    marginHorizontal: 40,
  },
  headingTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 18,
    textAlign: "center",
  },
  placeHolderText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    marginHorizontal: 20,
    lineHeight: 24,
    textAlign: "center",
  },
  LoginButtonCont: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 40,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  LoginButton: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
});

export default EmptyCart;
