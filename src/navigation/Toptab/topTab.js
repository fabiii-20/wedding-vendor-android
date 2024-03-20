import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import {
  Animated,
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  FlatList,
} from "react-native";
import { Display } from "../../util";
import { FONTS } from "../../constants";
import Description from "../../components/ListingDetails/description";
import { ScrollView } from "react-native-gesture-handler";
import { useRef } from "react";
import BookingPage from "../../components/ListingDetails/booking";
import PropTypes from "prop-types";

function MyTabBar({ state, descriptors, navigation, position }) {
  return (
    <View
      style={{
        overflow: "hidden",
        paddingBottom: 5,
      }}
    >
      <View style={styles.tabCont}>
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label =
            options.tabBarLabel !== undefined
              ? options.tabBarLabel
              : options.title !== undefined
              ? options.title
              : route.name;

          const isFocused = state.index === index;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name, route.params);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: "tabLongPress",
              target: route.key,
            });
          };

          const inputRange = state.routes.map((_, i) => i);
          const opacity = position.interpolate({
            inputRange,
            outputRange: inputRange.map((i) => (i === index ? 2 : 1)),
          });

          return (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={[
                styles.tabButtonContainer,
                { borderBottomWidth: isFocused ? 2 : 0 },
              ]}
              key={index}
            >
              <Animated.Text
                style={{
                  opacity,
                  color: isFocused ? "#000000" : "#8B8F92",
                  fontFamily: FONTS.Poppins_600SemiBold,
                  fontSize: 15,
                }}
              >
                {label}
              </Animated.Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const Tab = createMaterialTopTabNavigator();

export default function TopBar({ route }) {
  return (
    <Tab.Navigator
      initialRouteName={route}
      tabBar={(props) => <MyTabBar {...props} />}
      style={{
        height: Display.setHeight(100),
      }}
      screenOptions={{
        tabBarScrollEnabled: true,
      }}
      scrollEventThrottle={16}
    >
      <Tab.Screen name="Description" component={Description} />
      <Tab.Screen name="Bookings" component={BookingPage} />
    </Tab.Navigator>
  );
}

TopBar.propTypes = {
  route: PropTypes.string.isRequired,
};

const styles = StyleSheet.create({
  tabCont: {
    flexDirection: "row",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOffset: { width: 1, height: 2 },
    shadowOpacity: 0.4,
    shadowRadius: 3,
    elevation: 2,
  },
  tabButtonContainer: {
    marginHorizontal: 20,
    paddingBottom: 10,
  },
});
