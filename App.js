import { StyleSheet, Text, View } from "react-native";
import Navigator from "./src/navigation";
import store from "./src/store/store";
import { Provider } from "react-redux";
import { ToastProvider } from "react-native-toast-notifications";
import { FONTS } from "./src/constants";

export default function App() {
  return (
    <ToastProvider
      placement={"bottom" || "top"}
      duration={5000}
      animationType={"slide-in" || "zoom-in"}
      animationDuration={250}
      style={{ zIndex: 100, width: "100%" }}
      successColor="#3BB77E"
      dangerColor="#EE0D0D"
      warningColor="orange"
      textStyle={{ fontSize: 14, fontFamily: FONTS.Poppins_500Medium }}
      // offset={50}
      offsetTop={30}
      // offsetBottom={40}
      swipeEnabled={true}
    >
      <Provider store={store}>
        <Navigator></Navigator>
      </Provider>
    </ToastProvider>
  );
}
