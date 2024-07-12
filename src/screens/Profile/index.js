import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { Display, Seperator } from "../../util";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/auth/authSlice";
import { useCallback, useEffect } from "react";
import { fetchUserprofile } from "../../store/profiles/getuserProfile";
import ActivityLoader from "../../components/Common/ActivityLoader";
import { useFocusEffect } from "@react-navigation/native";

const Profile = ({ navigation }) => {
  const dispatch = useDispatch();

  const { userProfile_data, userProfile_loading, userProfile_error } =
    useSelector((state) => state.userProfile);

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchUserprofile());
    }, [dispatch])
  );

  if (userProfile_loading) {
    return <ActivityLoader />;
  }

  return (
    <View style={Styles.container}>
      <StatusBar translucent backgroundColor="transparent" />
      <ScrollView showsVerticalScrollIndicator={false}>
        <ImageBackground
          source={images.profileEllispeImage}
          style={Styles.ellispeImg}
          resizeMode="stretch"
        >
          <View style={Styles.imageCont}>
            <Image
              style={Styles.profileImg}
              source={images.noProfileImg}
              resizeMode="contain"
            />
          </View>
        </ImageBackground>
        <Seperator height={Display.setHeight(6)} />
        <Text style={Styles.usernameTxt}>{userProfile_data?.name}</Text>
        <Seperator height={Display.setHeight(2)} />
        <TouchableOpacity
          style={Styles.buttonsCont}
          onPress={() => navigation.navigate("Account")}
        >
          <Image
            style={Styles.buttonImg}
            source={images.profileOutlineImage}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Account</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={Styles.buttonsCont}
          onPress={() =>
            navigation.navigate("Bottommenu", {
              screen: "Listings",
            })
          }
        >
          <Image
            style={Styles.buttonImg}
            source={images.listingOutlineImage}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Listings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={Styles.buttonsCont}
          onPress={() =>
            navigation.navigate("Bottommenu", {
              screen: "Bookings",
            })
          }
        >
          <Image
            style={Styles.buttonImg}
            source={images.BookingOutlineImage}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Bookings</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={Styles.buttonsCont}
          onPress={() => navigation.navigate("Enquiries")}
        >
          <Image
            style={Styles.buttonImg}
            source={images.enquiryIcon}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Enquiries</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={Styles.buttonsCont}
          onPress={() => navigation.navigate("MyTransactions")}
        >
          <Image
            style={Styles.buttonImg}
            source={images.transactionIcon}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Transactions</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={Styles.buttonsCont}
          activeOpacity={0.7}
          onPress={() => navigation.navigate("changePassword")}
        >
          <Image
            style={Styles.buttonImg}
            source={images.privacyImage}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Change Password</Text>
        </TouchableOpacity>
        <TouchableOpacity style={Styles.buttonsCont}>
          <Image
            style={Styles.buttonImg}
            source={images.notificationOutlineImage}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Notifications</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={Styles.buttonsCont}
          onPress={() => dispatch(logout())}
        >
          <Image
            style={Styles.buttonImg}
            source={images.logoutImage}
            resizeMode="contain"
          />
          <Text style={Styles.buttonTxt}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  profileImg: {
    width: 100,
    height: 100,
    borderRadius: 100 / 2,
  },
  ellispeImg: {
    width: "100%",
    height: Display.setHeight(20),
  },
  imageCont: {
    top: "20%",
    alignItems: "center",
    marginTop: "auto",
  },
  usernameTxt: {
    textAlign: "center",
    fontSize: 22,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  buttonsCont: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    marginHorizontal: 20,
    paddingHorizontal: 5,
    marginVertical: 15,
    paddingBottom: 15,
    borderBottomWidth: 0.5,
    borderColor: "#EBEBEB",
  },
  buttonImg: {
    width: 20,
    height: 20,
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 16,
  },
});

export default Profile;
