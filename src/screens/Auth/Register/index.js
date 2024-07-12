import { View, StatusBar, StyleSheet, Text, Image } from "react-native";
import RegisterPage from "../../../components/Auth/Register";

const Register = () => {
  return (
    <View style={Styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <RegisterPage />
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default Register;
