import { View, StatusBar, StyleSheet, Text, Image } from "react-native";
import LoginWithID from "../../../components/Auth/Login";

const LoginPage = () => {
  return (
    <View style={Styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <LoginWithID />
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default LoginPage;
