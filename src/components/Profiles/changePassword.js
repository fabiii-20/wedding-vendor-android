import {
  View,
  ImageBackground,
  Image,
  Text,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  Keyboard,
  StatusBar,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { useState } from "react";

import { Display, Seperator } from "../../util";
import { Checkbox, TextInput } from "react-native-paper";
import { useToast } from "react-native-toast-notifications";
import {
  confirmPasswordIsValid,
  notEmptyIsValid,
  passwordIsValid,
} from "../../validators/authValidators";
import { useDispatch, useSelector } from "react-redux";
import { changePasswordApi } from "../../store/profiles/changePassword";
import { logout } from "../../store/auth/authSlice";

const ProfilechangePassword = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
  });
  const [checked, setChecked] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");

  const { changePassword_data, changePassword_loading } = useSelector(
    (state) => state.changePassword
  );

  const toast = useToast();

  const handleInputChange = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  const onsubmit = async () => {
    try {
      await dispatch(changePasswordApi(formData)).unwrap();
      dispatch(logout());
      showToast({ msg: "Password changed successfully", type: "success" });
      // handle result here
    } catch (rejectedValueOrSerializedError) {
      // handle error here
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  const handleOnNextEvent = async () => {
    let nextstep = true;

    Keyboard.dismiss();

    switch (true) {
      case !notEmptyIsValid(formData?.oldPassword, formData?.newPassword):
        showToast({ msg: "All fields are required", type: "danger" });
        nextstep = false;
        break;

      case !passwordIsValid(formData?.newPassword):
        showToast({ msg: "Password is not valid", type: "danger" });
        nextstep = false;
        break;

      case !confirmPasswordIsValid(confirmPassword, formData?.newPassword):
        showToast({ msg: "Passwords do not match", type: "danger" });
        nextstep = false;
        break;

      default:
        if (nextstep) {
          await onsubmit();
        }
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, { placement: "bottom", type: type });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="white" barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.searchContainer}>
          <TextInput
            label="Current Password"
            secureTextEntry={!checked}
            mode="flat"
            placeholderTextColor="#A1A1A1"
            selectionColor="black"
            activeUnderlineColor="black"
            style={styles.placeHolderText}
            onChangeText={(text) => handleInputChange("oldPassword", text)}
          />
        </View>

        <Seperator height={Display.setHeight(2)} />

        <View style={styles.searchContainer}>
          <TextInput
            label="New Password"
            secureTextEntry={!checked}
            placeholderTextColor="#A1A1A1"
            selectionColor="black"
            activeUnderlineColor="black"
            style={styles.placeHolderText}
            onChangeText={(text) => handleInputChange("newPassword", text)}
          />
        </View>
        <Seperator height={Display.setHeight(2)} />
        <View style={styles.searchContainer}>
          <TextInput
            label="Confirm Password"
            secureTextEntry={!checked}
            placeholderTextColor="#A1A1A1"
            selectionColor="black"
            activeUnderlineColor="black"
            style={styles.placeHolderText}
            onChangeText={(text) => setConfirmPassword(text)}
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
        <Seperator height={Display.setHeight(3)} />

        <TouchableOpacity
          style={styles.LoginButtonCont}
          activeOpacity={0.7}
          onPress={handleOnNextEvent}
        >
          <Text style={styles.LoginButton}>Confirm</Text>
          {changePassword_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subContainer: {
    alignItems: "center",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",

    marginTop: 3,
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
    backgroundColor: "white",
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

export default ProfilechangePassword;
