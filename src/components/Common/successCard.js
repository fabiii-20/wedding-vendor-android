import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { Display, Seperator } from "../../util";
import PropTypes from "prop-types";

const SuccessCard = ({ title, subTitle, buttonText, path, onActionPress }) => {
  return (
    <View style={styles.container}>
      <Image
        source={images.successImage}
        style={styles.ellipseImg}
        resizeMode="contain"
      />
      <Seperator height={Display.setHeight(5)} />
      <Text style={styles.headingTxt}>{title}</Text>
      <Seperator height={Display.setHeight(1)} />

      <Text style={styles.placeHolderText}>{subTitle}</Text>
      <Seperator height={Display.setHeight(3)} />

      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={onActionPress}
      >
        <Text style={styles.LoginButton}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
};

SuccessCard.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,
  buttonText: PropTypes.string,
  path: PropTypes.string,
  onActionPress: PropTypes.func,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  ellipseImg: {
    width: 226,
    height: 277,
  },
  headingTxt: {
    fontFamily: "Poppins_700Bold",
    fontSize: 24,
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

export default SuccessCard;
