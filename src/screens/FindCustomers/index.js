import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  RefreshControl,
  ActivityIndicator,
  TextInput,
} from "react-native";
import {
  Entypo,
  Feather,
  Ionicons,
  MaterialCommunityIcons,
} from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useToast } from "react-native-toast-notifications";
import { useEffect, useState } from "react";
import { Searchbar } from "react-native-paper";
import { fetchCustomers } from "../../store/customers/fetchCustomer";
import { fetchEventTypes } from "../../store/constants/eventTypes";

const SearchCustomer = ({
  navigation,
  route: {
    params: { totalPrice },
  },
}) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const { Customer_loading } = useSelector((state) => state.CustomerData);
  const [searchQuery, setSearchQuery] = useState("");

  const onChangeSearch = (query) => setSearchQuery(query);

  useEffect(() => {
    dispatch(fetchEventTypes());
  }, []);

  const handleNext = async () => {
    if (searchQuery === "") {
      showToast({ msg: "Please enter customer no", type: "danger" });
    } else {
      try {
        const originalPromiseResult = await dispatch(
          fetchCustomers(`+91${searchQuery}`)
        ).unwrap();

        navigation.navigate("Checkout", {
          name: originalPromiseResult?.name,
          email: originalPromiseResult?.email,
          phone: originalPromiseResult?.phoneNo,
          customerId: originalPromiseResult?._id,
          totalPrice: totalPrice,
        });
      } catch (rejectedValueOrSerializedError) {
        // handle error here
        console.log(rejectedValueOrSerializedError);
        showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
      }
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "top",
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <Text style={styles.labelTxt}>Search for customer</Text>
      <View style={styles.SearchBar}>
        <Feather name="search" size={22} color="#A1A1A1" />
        <TextInput
          style={styles.input}
          placeholder="Search by Phone Number"
          placeholderTextColor="#A1A1A1"
          value={searchQuery}
          onChangeText={onChangeSearch}
        />
      </View>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.submitCont}
        onPress={handleNext}
        disabled={Customer_loading}
      >
        {Customer_loading && <ActivityIndicator size="small" color="white" />}
        <Text style={styles.submitTxt}>Submit</Text>
      </TouchableOpacity>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.addCustomerCont}
        onPress={() =>
          navigation.navigate("AddCustomer", { totalPrice: totalPrice })
        }
      >
        <Text style={styles.addCustomerTxt}>+ Add new customer</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  labelTxt: {
    marginHorizontal: 20,
    marginBottom: 5,
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 17,
  },
  SearchBar: {
    flexDirection: "row",
    // alignItems: "center",
    gap: 10,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#A1A1A1",
    borderRadius: 6,
    paddingHorizontal: 10,
    marginHorizontal: 20,
    paddingVertical: 10,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
  },
  submitCont: {
    flexDirection: "row",
    gap: 10,
    marginVertical: 15,
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    paddingHorizontal: 50,
    borderRadius: 6,
    alignItems: "center",
    alignSelf: "center",
  },

  submitTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
  },
  addCustomerCont: {
    flexDirection: "row",
    marginVertical: 5,

    paddingVertical: 8,
    paddingHorizontal: 50,
    borderRadius: 6,
    alignItems: "center",
    alignSelf: "center",
  },
  addCustomerTxt: {
    color: COLORS.primary,
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 16,
  },
});
export default SearchCustomer;
