import * as React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  StatusBar,
} from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { COLORS, FONTS, images } from "../../constants";
import Profile from "../../screens/Profile";
import ListingsPage from "../../screens/Listings";
import BookingsPage from "../../screens/Bookings";
import Home from "../../screens/Home";
import { HeaderLeft, HeaderRight } from "../../components/Common/homeHeader";
import { useSelector } from "react-redux";
import { Display } from "../../util";

function MyTabBar({ state, descriptors, navigation }) {
  return (
    <View
      style={{
        flexDirection: "row",
        paddingHorizontal: 5,
        paddingVertical: 15,

        elevation: 5,

        backgroundColor: "white",
      }}
    >
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const RenderIcons =
          options.tabBarIcon !== undefined ? options.tabBarIcon : () => {};

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        return (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={{ flex: 1, alignItems: "center", gap: 2 }}
            key={index}
          >
            <RenderIcons focused={isFocused} />

            <Text
              style={{
                color: isFocused ? COLORS.primary : "#94989B",
                fontFamily: FONTS.Poppins_500Medium,
                textAlign: "center",
                fontSize: 12,
              }}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const Tab = createBottomTabNavigator();

export default function Bottomtabs({ navigation }) {
  const { isIntro } = useSelector((state) => state.auth);

  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="white" translucent />
      <Tab.Navigator
        initialRouteName={isIntro ? "Listings" : "Home"}
        tabBar={(props) => <MyTabBar {...props} />}
        screenOptions={{
          headerStyle: {
            backgroundColor: "white",
            shadowOffset: {
              width: 0,
              height: 2,
            },
            height: 100,
            shadowColor: "#000000",
            shadowOpacity: 1,
            shadowRadius: 3.84,
            elevation: 2,
          },
          headerTitleStyle: { fontFamily: FONTS.Poppins_700Bold },
          headerTitleAlign: "center", // Center align the header title
          headerStatusBarHeight: StatusBar.currentHeight,
        }}
      >
        <Tab.Screen
          name="Home"
          component={Home}
          options={{
            headerShown: true,
            headerTitle: "",

            headerRight: () => (
              <HeaderLeft
                onProfilePress={() => navigation.navigate("CartPage")}
                onNotifyPress={() => console.log("notify pressed")}
                isNotificationShown={true}
              />
            ),
            headerLeft: () => <HeaderRight />,
            tabBarLabel: "Home",
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Image
                  source={images.homeFocusedImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={images.homeImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ),
          }}
        />
        <Tab.Screen
          name="Bookings"
          component={BookingsPage}
          options={{
            tabBarLabel: "Bookings",
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Image
                  source={images.bookingFocusedImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={images.bookingImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ),
            headerRight: () => (
              <HeaderLeft
                onProfilePress={() => navigation.navigate("CartPage")}
                isNotificationShown={false}
              />
            ),
          }}
        />

        <Tab.Screen
          name="Listings"
          component={ListingsPage}
          options={{
            tabBarLabel: "Listings",
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Image
                  source={images.listingFocusedImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={images.listingImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ),
            headerRight: () => (
              <HeaderLeft
                onProfilePress={() => navigation.navigate("CartPage")}
                isNotificationShown={false}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={Profile}
          options={{
            headerShown: false,
            tabBarLabel: "Profile",
            tabBarIcon: ({ focused }) =>
              focused ? (
                <Image
                  source={images.profileFocusedImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ) : (
                <Image
                  source={images.profileImage}
                  style={styles.tabImg}
                  resizeMode="contain"
                />
              ),
          }}
        />
      </Tab.Navigator>
    </>
  );
}

const styles = StyleSheet.create({
  tabImg: {
    width: 18,
    height: 18,
  },
});
