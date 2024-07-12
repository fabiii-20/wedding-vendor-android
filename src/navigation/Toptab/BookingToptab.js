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
import { COLORS, FONTS } from "../../constants";
import Description from "../../components/ListingDetails/description";
import { ScrollView } from "react-native-gesture-handler";
import { useRef } from "react";
import BookingPendings from "../../components/Bookings/BookingsTabs/bookingPending";
import PropTypes from "prop-types";
import BookingConfirmed from "../../components/Bookings/BookingsTabs/bookingConfirmed";
import BookingRejected from "../../components/Bookings/BookingsTabs/bookingsRejected";
import { useDispatch } from "react-redux";
import {
  FilterBookingsClearForms,
  FilterBookingsUpdateForms,
} from "../../store/actions/BookingActions/BookingActions";
import { setBookingPage } from "../../store/bookings/bookings";

function MyBookingTabBar({ state, descriptors, navigation, position }) {
  return (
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
              {
                backgroundColor: isFocused ? COLORS.primary : "white",
                borderColor: isFocused ? COLORS.primary : "#535353",
              },
            ]}
            key={index}
          >
            <Animated.Text
              style={{
                opacity,
                color: isFocused ? "white" : "#535353",
                fontFamily: FONTS.Poppins_600SemiBold,
                fontSize: 14,
              }}
            >
              {label}
            </Animated.Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const Tab = createMaterialTopTabNavigator();

export default function BookingsTabs({ filteronPress }) {
  const dispatch = useDispatch();

  const onTabChange = ({ route }) => {
    dispatch(FilterBookingsUpdateForms("tabName", route?.name));
    dispatch(setBookingPage(1));
    dispatch(FilterBookingsClearForms());
  };

  return (
    <Tab.Navigator
      // initialRouteName="Confirmed"
      tabBar={(props) => <MyBookingTabBar {...props} />}
      screenOptions={{ lazy: true, swipeEnabled: false }}
      screenListeners={onTabChange}
    >
      <Tab.Screen
        name="Pending"
        children={() => <BookingPendings filteronPress={filteronPress} />}
      />
      <Tab.Screen
        name="Confirmed"
        children={() => <BookingConfirmed filteronPress={filteronPress} />}
      />
      <Tab.Screen
        name="Rejected"
        children={() => <BookingRejected filteronPress={filteronPress} />}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    marginHorizontal: 10,
  },
  tabButtonContainer: {
    borderWidth: 1,
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
});

BookingsTabs.propTypes = {
  filteronPress: PropTypes.func.isRequired,
};
