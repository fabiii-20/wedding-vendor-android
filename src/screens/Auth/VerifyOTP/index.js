import { View, StatusBar, StyleSheet, Text, Image } from "react-native";
import LoginWithID from "../../../components/Auth/Login";
import LoginWithOTPPage from "../../../components/Auth/VeriftyOtp";

const VerifyOTP = ({
  route: {
    params: { phone, page },
  },
}) => {
  return (
    <View style={Styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <LoginWithOTPPage phoneNumber={phone} page={page} />
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default VerifyOTP;
