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

const LoginWithOTPPage = () => {
  const [formData, setFormData] = useState({
    authinfo: "",
    password: "",
  });
  const [checked, setChecked] = useState(false);

  const navigation = useNavigation();

  const [phoneNumber, setPhoneNumber] = useState("");

  const handleInputChange = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  return (
    <ScrollView style={styles.container}>
      <Image
        source={images.ellipse}
        style={styles.ellipseImg}
        resizeMode="stretch"
      />
      <Seperator height={Display.setHeight(5)} />
      <Text style={styles.headingTxt}>Login</Text>
      <Seperator height={Display.setHeight(1)} />

      <Text style={styles.subheadingTxt}>
        We will send you an One Time Password on this phone number
      </Text>
      <Seperator height={Display.setHeight(2)} />

      <Text style={styles.labelTxt}>Phone</Text>
      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Enter Your Phone Number"
          placeholderTextColor="#A1A1A1"
          selectionColor="black"
          keyboardType="number-pad"
          style={styles.placeHolderText}
          onChangeText={(text) => setPhoneNumber(text)}
        />
      </View>
      <Seperator height={Display.setHeight(4)} />

      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate("VerifyOTP", {
            phone: phoneNumber,
            page: "login",
          })
        }
      >
        <Text style={styles.LoginButton}>Get OTP</Text>
        {/* {<ActivityIndicator color={"white"} />} */}
      </TouchableOpacity>

      <View style={styles.dividerCont}>
        <View style={styles.divider} />
        <Text style={styles.dividerText}>Or</Text>
        <View style={styles.divider} />
      </View>

      <Seperator height={Display.setHeight(2)} />

      <TouchableOpacity
        style={styles.LoginOTPCont}
        activeOpacity={0.7}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.LoginOTPButton}>Login with Email</Text>
        {/* {<ActivityIndicator color={"white"} />} */}
      </TouchableOpacity>
      <Seperator height={Display.setHeight(3)} />

      <Pressable style={styles.signupCont}>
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
});

export default LoginWithOTPPage;
