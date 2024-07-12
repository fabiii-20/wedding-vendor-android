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
import { useState } from "react";

import { Display, Seperator } from "../../../util";
import { Checkbox } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { setIntro, userLoginwithId } from "../../../store/auth/authSlice";
import { useDispatch, useSelector } from "react-redux";
import Generalstyles from "../../../constants/Genstyles";

const LoginWithID = () => {
  const [formData, setFormData] = useState({
    authinfo: "",
    password: "",
  });
  const [checked, setChecked] = useState(false);

  const navigation = useNavigation();
  const dispatch = useDispatch();

  const { isLoading, token, authError } = useSelector((state) => state.auth);

  const handleInputChange = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  const onsubmitEvent = () => {
    dispatch(userLoginwithId(formData));
    dispatch(setIntro(false));
  };

  return (
    <ScrollView style={styles.container}>
      <ImageBackground
        source={images.ellipse}
        style={styles.ellipseImg}
        resizeMode="stretch"
      >
        <Image
          source={images.applogo}
          style={Generalstyles.appIcon}
          resizeMode="contain"
        />
      </ImageBackground>
      <Seperator height={Display.setHeight(3)} />
      <Text style={styles.headingTxt}>Login</Text>
      <Seperator height={Display.setHeight(2)} />

      <Text style={styles.labelTxt}>Email</Text>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          style={styles.placeHolderText}
          onChangeText={(text) => handleInputChange("authinfo", text)}
        />
      </View>
      <Seperator height={Display.setHeight(2)} />
      <Text style={styles.labelTxt}>Password</Text>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Enter Your Password"
          secureTextEntry={!checked}
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          style={styles.placeHolderText}
          onChangeText={(text) => handleInputChange("password", text)}
        />
      </View>
      <View style={styles.checkboxContainer}>
        <Checkbox
          status={checked ? "checked" : "unchecked"}
          color={COLORS.primary}
          uncheckedColor={COLORS.primary}
          onPress={() => {
            setChecked(!checked);
          }}
        />
        <Text style={styles.showPasswordTxt}>Show Password</Text>
        <TouchableOpacity
          style={styles.forgetPassCont}
          onPress={() => navigation.navigate("ResetPassword")}
        >
          <Text style={styles.showPasswordTxt}>Forgot Password ?</Text>
        </TouchableOpacity>
      </View>
      <Seperator height={Display.setHeight(3)} />

      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={onsubmitEvent}
      >
        <Text style={styles.LoginButton}>Login</Text>
        {isLoading && <ActivityIndicator color={"white"} />}
      </TouchableOpacity>

      <View style={styles.dividerCont}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>Or</Text>
        <View style={styles.divider} />
      </View>

      <Seperator height={Display.setHeight(2)} />

      {/* <TouchableOpacity
        style={styles.LoginOTPCont}
        activeOpacity={0.7}
        onPress={() => navigation.navigate("LoginwithOTP")}
      >
        <Text style={styles.LoginOTPButton}>Login with OTP</Text>
      </TouchableOpacity>
      <Seperator height={Display.setHeight(3)} /> */}

      <Pressable
        style={styles.signupCont}
        onPress={() => navigation.navigate("Register")}
      >
        <Text style={styles.signupLabeltxt}>
          Don’t have an account ?{" "}
          <Text style={styles.signupButtontxt}>Sign up</Text>
        </Text>
      </Pressable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  subContainer: {
    alignItems: "center",
  },
  ellipseImg: {
    width: "100%",
    height: Display.setHeight(25),
    alignItems: "center",
    justifyContent: "center",
  },
  headingTxt: {
    fontFamily: "Poppins_700Bold",
    fontSize: 24,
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
});

export default LoginWithID;
