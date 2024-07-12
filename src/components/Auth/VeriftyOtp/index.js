import {
  View,
  ImageBackground,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Pressable,
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { useEffect, useRef, useState } from "react";

import { Display, Seperator } from "../../../util";
import { Checkbox } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import PropTypes from "prop-types";

const VerifyOTPPage = ({ phoneNumber, page }) => {
  const navigation = useNavigation();

  const firstInput = useRef();
  const secondInput = useRef();
  const thirdInput = useRef();
  const fourthInput = useRef();

  const [otp, setOtp] = useState({ 1: "", 2: "", 3: "", 4: "" });

  const CombineOTP = Object.values(otp).join("");
  const [counter, setCounter] = useState(30);
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      if (counter > 0) {
        setCounter(counter - 1);
      } else {
        setDisabled(false); // Enable the resend button when the timer reaches zero
      }
    }, 1000);

    return () => clearInterval(interval); // Clean up the interval on component unmount
  }, [counter]);

  return (
    <ScrollView style={styles.container}>
      <Image
        source={images.ellipse}
        style={styles.ellipseImg}
        resizeMode="stretch"
      />
      <Seperator height={Display.setHeight(10)} />
      <Text style={styles.headingTxt}>OTP Verification</Text>
      <Seperator height={Display.setHeight(1)} />

      <Text style={styles.subheadingTxt}>
        {`We have sent you an OTP to ${phoneNumber}`}
      </Text>
      <Seperator height={Display.setHeight(2)} />
      <View style={styles.otpContainer}>
        <View style={styles.otpBox}>
          <TextInput
            style={styles.otpText}
            keyboardType="number-pad"
            maxLength={1}
            ref={firstInput}
            onChangeText={(text) => {
              setOtp({ ...otp, 1: text });
              text && secondInput.current.focus();
            }}
          />
        </View>
        <View style={styles.otpBox}>
          <TextInput
            style={styles.otpText}
            keyboardType="number-pad"
            maxLength={1}
            ref={secondInput}
            onChangeText={(text) => {
              setOtp({ ...otp, 2: text });
              text ? thirdInput.current.focus() : firstInput.current.focus();
            }}
          />
        </View>
        <View style={styles.otpBox}>
          <TextInput
            style={styles.otpText}
            keyboardType="number-pad"
            maxLength={1}
            ref={thirdInput}
            onChangeText={(text) => {
              setOtp({ ...otp, 3: text });
              text ? fourthInput.current.focus() : secondInput.current.focus();
            }}
          />
        </View>
        <View style={styles.otpBox}>
          <TextInput
            style={styles.otpText}
            keyboardType="number-pad"
            maxLength={1}
            ref={fourthInput}
            onChangeText={(text) => {
              setOtp({ ...otp, 4: text });
              !text && thirdInput.current.focus();
            }}
          />
        </View>
      </View>

      <Seperator height={Display.setHeight(4)} />

      {page === "login" ? (
        <TouchableOpacity style={styles.LoginButtonCont} activeOpacity={0.7}>
          <Text style={styles.LoginButton}>Login</Text>
          {/* {<ActivityIndicator color={"white"} />} */}
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          style={styles.LoginButtonCont}
          activeOpacity={0.7}
          onPress={() => navigation.navigate("ChangePassword")}
        >
          <Text style={styles.LoginButton}>Submit</Text>
          {/* {<ActivityIndicator color={"white"} />} */}
        </TouchableOpacity>
      )}

      <Seperator height={Display.setHeight(3)} />

      <View style={styles.signupCont}>
        <Text style={styles.signupLabeltxt}>
          Didn’t Receive the OTP ?{" "}
          {!disabled ? (
            <Text style={styles.signupButtontxt}>Resend OTP</Text>
          ) : (
            <Text style={styles.signupButtontxt}>Resend in: {counter}s</Text>
          )}
        </Text>
      </View>
    </ScrollView>
  );
};

VerifyOTPPage.propTypes = {
  phoneNumber: PropTypes.string,
  page: PropTypes.string,
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subContainer: {
    alignItems: "center",
  },
  ellipseImg: {
    width: "100%",
    height: Display.setHeight(25),
  },
  headingTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 24,
    textAlign: "center",
  },
  subheadingTxt: {
    fontFamily: FONTS.Poppins_400Regular,
    color: COLORS.textGray,
    textAlign: "center",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    marginTop: 3,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginHorizontal: 20,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  placeHolderText: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    paddingHorizontal: 10,
  },
  labelTxt: {
    marginTop: 10,

    marginHorizontal: 20,
    fontSize: 17,
    fontFamily: "Poppins_500Medium",
  },
  checkboxContainer: {
    marginTop: 15,
    flexDirection: "row",
    flex: 1,
    alignItems: "center",
    marginHorizontal: 15,
    marginVertical: 10,
    flexWrap: "wrap",
  },
  showPasswordTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    color: COLORS.textGray,
  },
  forgetPassCont: {
    marginLeft: "auto",
  },

  LoginButtonCont: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 20,
    borderRadius: 10,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  LoginButton: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
  dividerCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 17,
  },
  divider: { width: 72, height: 1, backgroundColor: COLORS.textGray },
  dividerText: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
    paddingHorizontal: 10,
    color: COLORS.textGray,
  },

  LoginOTPCont: {
    backgroundColor: "white",
    paddingVertical: 10,
    marginHorizontal: 20,
    borderRadius: 10,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.primary,
    alignItems: "center",
  },
  LoginOTPButton: {
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 17,
    textAlign: "center",
  },
  signupCont: {
    alignItems: "center",
    justifyContent: "center",
  },
  signupLabeltxt: {
    color: COLORS.textGray,
    fontFamily: FONTS.Poppins_500Medium,
  },
  signupButtontxt: {
    color: COLORS.primary,
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 15,
  },
  //
  otpContainer: {
    marginTop: 15,
    marginHorizontal: 20,
    marginBottom: 20,
    justifyContent: "space-evenly",
    alignItems: "center",
    flexDirection: "row",
  },
  otpBox: {
    borderRadius: 5,
    borderColor: "#ccc",
    borderWidth: 0.5,
  },
  otpText: {
    fontSize: 25,
    color: "black",
    padding: 0,
    textAlign: "center",
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  resendCont: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
  },
  resendText: {
    fontFamily: "Inter_500Medium",
    fontSize: 13,
  },
  resendTextBold: {
    fontFamily: "Inter_700Bold",
    fontSize: 13,
    color: "#09A541",
    textTransform: "uppercase",
  },
});

export default VerifyOTPPage;
