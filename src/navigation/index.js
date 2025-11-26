import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { SafeAreaProvider } from "react-native-safe-area-context";
import LoginPage from "../screens/Auth/LoginEmail";
import {
  useFonts,
  Poppins_100Thin,
  Poppins_100Thin_Italic,
  Poppins_200ExtraLight,
  Poppins_200ExtraLight_Italic,
  Poppins_300Light,
  Poppins_300Light_Italic,
  Poppins_400Regular,
  Poppins_400Regular_Italic,
  Poppins_500Medium,
  Poppins_500Medium_Italic,
  Poppins_600SemiBold,
  Poppins_600SemiBold_Italic,
  Poppins_700Bold,
  Poppins_700Bold_Italic,
  Poppins_800ExtraBold,
  Poppins_800ExtraBold_Italic,
  Poppins_900Black,
  Poppins_900Black_Italic,
} from "@expo-google-fonts/poppins";
import { ActivityIndicator } from "react-native";
import LoginOTP from "../screens/Auth/LoginOTP";
import VerifyOTP from "../screens/Auth/VerifyOTP";
import ResetPasswordpage from "../screens/Auth/ResetPassword";
import ChangePassword from "../components/Auth/ChangePassword";
import Register from "../screens/Auth/Register";
import BusinessType from "../components/Auth/Register/businessType";
import ListingCreation from "../components/Auth/Register/listingCreation";

import {
  MaterialIcons,
  Ionicons,
  Entypo,
  Feather,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import LocationPage from "../screens/Location";
import ScheduleListing from "../components/Auth/Register/scheduleListing";
import Bottomtabs from "./Bottom/bottom";
import { useDispatch, useSelector } from "react-redux";
import { getTokenFromAsyncStorage } from "../store/auth/authSlice";
import { useEffect } from "react";
import ListingsPage from "../screens/Listings";
import Mapview from "../components/Location/mapView";
import ListingDetails from "../screens/ListingDetails";
import BlockListings from "../components/EditListings/blockListings";
import { FONTS } from "../constants";
import EditScheduleListing from "../components/EditListings/scheduleEditListings";
import EditListings from "../components/EditListings/editListings";
import DeleteListings from "../components/EditListings/deleteListing";
import ProfilechangePassword from "../components/Profiles/changePassword";
import BookingDetailsPage from "../screens/BookingDetails";
import CalendarComponent from "../screens/Calender";
import AddonsPage from "../screens/Addons";
import CartPage from "../screens/Cart";
import SearchCustomer from "../screens/FindCustomers";
import AddCustomer from "../screens/AddCustomer";
import Checkout from "../screens/Checkout";
import CustomListings from "../components/EditListings/customListings";
import Transactionpage from "../screens/Transactions";
import AccountPage from "../components/Profiles/myAccount";
import PaymentsHistory from "../components/Home/paymentHistory";
import CalenderAgenda from "../components/Home/calenderAgenda";
import BookingReports from "../components/Home/BookingReport";
import MyTransactions from "../components/Profiles/myTransactions";
import ActivityLoader from "../components/Common/ActivityLoader";
import { HeaderLeft } from "../components/Common/homeHeader";
import Enquiries from "../components/Profiles/enquiries";
import EnquiriesDetails from "../components/Enquiry/detailsEnquiries";
import AddEnquiries from "../components/Enquiry/addEnquiries";

MaterialIcons.loadFont();
Ionicons.loadFont();
Entypo.loadFont();
Feather.loadFont();
MaterialCommunityIcons.loadFont();

const Stack = createStackNavigator();

function MyTabs() {
  let [fontsLoaded] = useFonts({
    Poppins_100Thin,
    Poppins_100Thin_Italic,
    Poppins_200ExtraLight,
    Poppins_200ExtraLight_Italic,
    Poppins_300Light,
    Poppins_300Light_Italic,
    Poppins_400Regular,
    Poppins_400Regular_Italic,
    Poppins_500Medium,
    Poppins_500Medium_Italic,
    Poppins_600SemiBold,
    Poppins_600SemiBold_Italic,
    Poppins_700Bold,
    Poppins_700Bold_Italic,
    Poppins_800ExtraBold,
    Poppins_800ExtraBold_Italic,
    Poppins_900Black,
    Poppins_900Black_Italic,
  });

  const { isLoading, isAuthenticated, token } = useSelector(
    (state) => state.auth
  );
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTokenFromAsyncStorage());
  }, [dispatch]);

  if (!fontsLoaded) {
    return <ActivityLoader />;
  }

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {isAuthenticated ? (
            <>
              <Stack.Screen name="Bottommenu" component={Bottomtabs} />
              <Stack.Screen name="ListingDetails" component={ListingDetails} />
              <Stack.Screen
                name="BlockedListing"
                component={BlockListings}
                options={{
                  headerShown: true,
                  title: "Block Dates",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="EditScheduleListings"
                component={EditScheduleListing}
                options={{
                  headerShown: true,
                  title: "Schedule Listing",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="EditListings"
                component={EditListings}
                options={{
                  headerShown: true,
                  title: "Edit Listings",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="DeleteListings"
                component={DeleteListings}
                options={{
                  headerShown: true,
                  title: "Delete Listings",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="changePassword"
                component={ProfilechangePassword}
                options={{
                  headerShown: true,
                  title: "Change Password",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="BookingDetails"
                component={BookingDetailsPage}
                options={{
                  headerShown: true,
                  title: "Booking Details",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="CalenderPage"
                component={CalendarComponent}
                options={{
                  headerShown: true,
                  title: "Calender",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="AddonsPage"
                component={AddonsPage}
                options={{
                  headerShown: true,
                  title: "Addons",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="CartPage"
                component={CartPage}
                options={{
                  headerShown: true,
                  title: "Cart",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="SearchCustomer"
                component={SearchCustomer}
                options={{
                  headerShown: true,
                  title: "Find Customer",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="AddCustomer"
                component={AddCustomer}
                options={{
                  headerShown: true,
                  title: "New Customer",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="Checkout"
                component={Checkout}
                options={{
                  headerShown: true,
                  title: "Checkout",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="CustomListings"
                component={CustomListings}
                options={{
                  headerShown: true,
                  title: "Custom Pricing",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="Transactionpage"
                component={Transactionpage}
                options={{
                  headerShown: true,
                  title: "Payment Details",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="Account"
                component={AccountPage}
                options={{
                  headerShown: true,
                  title: "Account",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="PaymentHistory"
                component={PaymentsHistory}
                options={{
                  headerShown: true,
                  title: "Payment History",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="CalenderAgenda"
                component={CalenderAgenda}
                options={({ route, navigation }) => ({
                  headerShown: true,
                  title: "Agenda",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20, height: 100 },

                  headerRight: () => (
                    <HeaderLeft
                      onProfilePress={() => navigation.navigate("CartPage")}
                      isNotificationShown={false}
                    />
                  ),
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                })}
              />
              <Stack.Screen
                name="BookingReports"
                component={BookingReports}
                options={{
                  headerShown: true,
                  title: "Booking Report",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="MyTransactions"
                component={MyTransactions}
                options={{
                  headerShown: true,
                  title: "Transactions",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="Enquiries"
                component={Enquiries}
                options={{
                  headerShown: true,
                  title: "Enquiries",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="EnquiryDetails"
                component={EnquiriesDetails}
                options={{
                  headerShown: true,
                  title: "Enquiry Details",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
              <Stack.Screen
                name="AddEnquiry"
                component={AddEnquiries}
                options={{
                  headerShown: true,
                  title: "Add Enquiry",
                  headerTitleAlign: "center",
                  headerStyle: { elevation: 20 },
                  headerTitleStyle: {
                    fontFamily: FONTS.Poppins_700Bold,
                  },
                }}
              />
            </>
          ) : (
            <>
              <Stack.Screen name="LoginwithEmail" component={LoginPage} />
              <Stack.Screen name="LoginwithOTP" component={LoginOTP} />
              <Stack.Screen name="VerifyOTP" component={VerifyOTP} />
              <Stack.Screen name="ResetPassword" component={ResetPasswordpage} />
              <Stack.Screen name="ChangePassword" component={ChangePassword} />
              <Stack.Screen name="Register" component={Register} />
            </>
          )}
          <Stack.Screen name="BusinessType" component={BusinessType} />
          <Stack.Screen name="Listingcreate" component={ListingCreation} />
          <Stack.Screen
            name="Location"
            component={LocationPage}
            options={{
              headerShown: true,
              title: "Select Location",
              headerTitleAlign: "center",
              headerStyle: { elevation: 20 },
              headerTitleStyle: {
                fontFamily: FONTS.Poppins_700Bold,
              },
            }}
          />
          <Stack.Screen name="ScheduleListing" component={ScheduleListing} />
          <Stack.Screen name="MapView" component={Mapview} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
export default MyTabs;
