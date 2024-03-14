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
import { FilterBookingsUpdateForms } from "../../store/actions/BookingActions/BookingActions";

function HomeScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      <Text>pending</Text>
    </View>
  );
}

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

export default function BookingsTabs({ sortonPress, filteronPress }) {
  return (
    <Tab.Navigator
      tabBar={(props) => <MyBookingTabBar {...props} />}
      scrollEventThrottle={16}
      screenOptions={{ lazy: true }}
    >
      <Tab.Screen
        name="Pending"
        children={() => (
          <BookingPendings
            sortonPress={sortonPress}
            filteronPress={filteronPress}
          />
        )}
      />
      <Tab.Screen
        name="Confirmed"
        children={() => (
          <BookingConfirmed
            sortonPress={sortonPress}
            filteronPress={filteronPress}
          />
        )}
      />
      <Tab.Screen
        name="Rejected"
        children={() => (
          <BookingRejected
            sortonPress={sortonPress}
            filteronPress={filteronPress}
          />
        )}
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
    paddingHorizontal: 15,
  },
});

BookingsTabs.propTypes = {
  sortonPress: PropTypes.func.isRequired,
  filteronPress: PropTypes.func.isRequired,
};
