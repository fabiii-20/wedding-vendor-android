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

const SuccessCard = ({
  title,
  subTitle,
  buttonText,
  path,
  image,
  onActionPress,
}) => {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.container}
    >
      <Image source={image} style={styles.ellipseImg} resizeMode="contain" />
      <Seperator height={Display.setHeight(6)} />
      <View style={styles.textCont}>
        <Text style={styles.headingTxt}>{title}</Text>
        <Seperator height={Display.setHeight(2)} />

        <Text style={styles.placeHolderText}>{subTitle}</Text>
      </View>
      <Seperator height={Display.setHeight(4)} />

      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={onActionPress}
      >
        <Text style={styles.LoginButton}>{buttonText}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

SuccessCard.propTypes = {
  title: PropTypes.string,
  subTitle: PropTypes.string,
  buttonText: PropTypes.string,
  path: PropTypes.string,
  image: PropTypes.number,
  onActionPress: PropTypes.func,
};

SuccessCard.defaultProps = {
  image: images.successImage,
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
  textCont: {
    marginHorizontal: 40,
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
