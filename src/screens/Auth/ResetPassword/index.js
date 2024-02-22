import { View, StatusBar, StyleSheet, Text, Image } from "react-native";
import LoginWithID from "../../../components/Auth/Login";
import LoginWithOTPPage from "../../../components/Auth/LoginOTP";
import ResetPasswordpage from "../../../components/Auth/Resetpassword";

const LoginOTP = ({}) => {
  return (
    <View style={Styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <ResetPasswordpage />
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default LoginOTP;
