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
  Keyboard,
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { useState } from "react";

import { Display, Seperator } from "../../../util";
import { Checkbox } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import SuccessCard from "../../Common/successCard";
import { useDispatch, useSelector } from "react-redux";
import { registerUpdateForms } from "../../../store/actions/registerActions";
import { setIntro, userRegister } from "../../../store/auth/authSlice";
import {
  emailIsValid,
  passwordIsValid,
  confirmPasswordIsValid,
  notEmptyIsValid,
} from "../../../validators/authValidators";
import { Toast } from "react-native-toast-notifications";
import Generalstyles from "../../../constants/Genstyles";

const RegisterPage = () => {
  const [checked, setChecked] = useState(false);
  const dispatch = useDispatch();
  const { name, email, phoneNo, password, confirmPassword } = useSelector(
    (state) => state.signupForm
  );
  const { isLoading, token, authError } = useSelector((state) => state.auth);

  const navigation = useNavigation();

  const [LoginSuccess, setLoginSuccess] = useState(false);

  const handleInputChange = (key, value) => {
    dispatch(registerUpdateForms(key, value));
  };

  const onsubmitEvent = async () => {
    const formData = {
      name: name,
      type: "VENDOR",
      email: email,
      password: password,
      phoneNo: phoneNo,
      status: "ACTIVE",
    };
    dispatch(userRegister(formData));
    dispatch(setIntro(true));
  };

  const handleOnNextEvent = () => {
    let nextstep = true;

    Keyboard.dismiss();

    switch (true) {
      case !notEmptyIsValid(name, password, email, phoneNo):
        Toast.show("All fields are required");
        nextstep = false;
        break;

      case !emailIsValid(email):
        Toast.show("Email is not valid");
        nextstep = false;
        break;

      case !passwordIsValid(password):
        Toast.show("Password is not valid");
        nextstep = false;
        break;

      case !confirmPasswordIsValid(confirmPassword, password):
        Toast.show("Passwords do not match");
        nextstep = false;
        break;

      default:
        if (nextstep) {
          onsubmitEvent();
        }
    }
  };

  return !LoginSuccess ? (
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
      <Text style={styles.headingTxt}>Sign Up</Text>
      <Seperator height={Display.setHeight(2)} />

      <Text style={styles.labelTxt}>Name</Text>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          style={styles.placeHolderText}
          value={name}
          onChangeText={(text) => handleInputChange("name", text)}
        />
      </View>

      <Text style={styles.labelTxt}>Phone</Text>
      <View style={styles.searchContainer}>
        <Image
          source={images.IndiaFlagImage}
          style={styles.flagImg}
          resizeMode="contain"
        />
        <Text style={styles.phoneTxt}>+91</Text>
        <TextInput
          placeholder="Enter your phone no"
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          style={styles.placeHolderText}
          maxLength={10}
          keyboardType="numeric"
          value={phoneNo.substring(3, 13)}
          onChangeText={(text) => handleInputChange("phoneNo", "+91" + text)}
        />
      </View>

      <Text style={styles.labelTxt}>Email</Text>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Enter your email"
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          style={styles.placeHolderText}
          value={email}
          onChangeText={(text) => handleInputChange("email", text)}
        />
      </View>
      <Text style={styles.labelTxt}>Password</Text>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Enter Your Password"
          secureTextEntry={!checked}
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          style={styles.placeHolderText}
          value={password}
          onChangeText={(text) => handleInputChange("password", text)}
        />
      </View>

      <Text style={styles.labelTxt}>Confirm Password</Text>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Enter Your Password"
          secureTextEntry={!checked}
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          style={styles.placeHolderText}
          onChangeText={(text) => handleInputChange("confirmPassword", text)}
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
      </View>
      <Seperator height={Display.setHeight(1)} />

      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={handleOnNextEvent}
      >
        <Text style={styles.LoginButton}>Sign Up</Text>
        {isLoading && <ActivityIndicator color="white" />}
      </TouchableOpacity>

      <Seperator height={Display.setHeight(2)} />

      <Pressable style={styles.signupCont} onPress={() => navigation.goBack()}>
        <Text style={styles.signupLabeltxt}>
          Already have an account ?{" "}
          <Text style={styles.signupButtontxt}>Login</Text>
        </Text>
      </Pressable>
    </ScrollView>
  ) : (
    <SuccessCard
      title="Congratulations !"
      subTitle="You have successfully created an account"
      buttonText="Next"
      path="onNext"
      onActionPress={() => navigation.navigate("BusinessType")}
    />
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
    backgroundColor: "white",
  },
  placeHolderText: {
    flex: 1,
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    paddingHorizontal: 10,
  },
  labelTxt: {
    marginTop: 20,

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
  phoneTxt: {
    fontFamily: FONTS.Poppins_400Regular,
    marginStart: 5,
  },
  flagImg: {
    marginStart: 10,
    marginBottom: 3,
    width: 20,
    height: 20,
  },
});

export default RegisterPage;
