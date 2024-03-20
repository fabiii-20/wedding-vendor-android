import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { Display, Seperator } from "../../util";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import Separator from "../../util/Seperator";
import { useToast } from "react-native-toast-notifications";
import { changeuserProfileDetails } from "../../store/profiles/changeProfileDetails";

const AccountPage = () => {
  const toast = useToast();
  const dispatch = useDispatch();

  const { userProfile_data } = useSelector((state) => state.userProfile);
  const { changeProfile_loading } = useSelector(
    (state) => state.changeUserProfileDetails
  );

  console.log(changeProfile_loading);

  const [formData, setFormData] = useState({
    name: userProfile_data?.name,
    type: "VENDOR",
    email: userProfile_data?.email,
    phoneNo: userProfile_data?.phoneNo,
  });

  const onChangeSearch = (key, text) => {
    setFormData({ ...formData, [key]: text });
  };

  const handleOnNextEvent = async () => {
    try {
      await dispatch(changeuserProfileDetails(formData)).unwrap();
      showToast({ msg: "Updated Successfully", type: "success" });
    } catch (rejectedValueOrSerializedError) {
      // handle error here
      console.log(rejectedValueOrSerializedError);
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="white" barStyle="dark-content" />
      <Separator height={StatusBar.currentHeight} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ gap: 20 }}
      >
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Name</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter Amount"
              placeholderTextColor="#A1A1A1"
              value={formData.name}
              onChangeText={(text) => onChangeSearch("name", text)}
            />
          </View>
        </View>
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Email</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter email"
              placeholderTextColor="#A1A1A1"
              value={formData.email}
              onChangeText={(text) => onChangeSearch("email", text)}
            />
          </View>
        </View>
        <View style={styles.labelCont}>
          <Text style={styles.labelTxt}>Phone Number</Text>
          <View style={styles.SearchBar}>
            <TextInput
              style={styles.input}
              placeholder="Enter number"
              placeholderTextColor="#A1A1A1"
              value={formData.phoneNo}
              onChangeText={(text) => onChangeSearch("phoneNo", text)}
            />
          </View>
        </View>
      </ScrollView>
      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={handleOnNextEvent}
      >
        <Text style={styles.LoginButton}>Save Changes</Text>
        {changeProfile_loading && (
          <ActivityIndicator size="small" color="white" />
        )}
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  labelCont: {
    marginBottom: 10,
    marginHorizontal: 20,
    marginBottom: 3,
  },
  labelTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 17,
  },
  SearchBar: {
    gap: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#A1A1A1",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  input: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
    color: "black",
  },
  LoginButtonCont: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 10,
    flexDirection: "row-reverse",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },
  LoginButton: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
});

export default AccountPage;
