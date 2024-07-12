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
  ScrollView,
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
import { createCustomers } from "../../store/customers/createCustomer";
import { notEmptyIsValid } from "../../validators/authValidators";

const AddCustomer = ({
  navigation,
  route: {
    params: { totalPrice },
  },
}) => {
  const dispatch = useDispatch();
  const toast = useToast();

  const { createCustomer_data, createCustomer_loading } = useSelector(
    (state) => state.createCustomer
  );

  const [searchQuery, setSearchQuery] = useState({
    name: "",
    email: "",
    phoneNo: "",
    status: "ACTIVE",
  });

  const onChangeSearch = (key, text) => {
    setSearchQuery({ ...searchQuery, [key]: text });
  };

  const handleNext = async () => {
    if (notEmptyIsValid(searchQuery.name, searchQuery.phoneNo)) {
      try {
        const formData = {
          ...searchQuery,
          phoneNo: `+91${searchQuery.phoneNo}`,
        };
        const originalPromiseResult = await dispatch(
          createCustomers(formData)
        ).unwrap();

        navigation.navigate("Checkout", {
          name: originalPromiseResult?.name,
          email: originalPromiseResult?.email,
          phone: originalPromiseResult?.phoneNo,
          customerId: originalPromiseResult?._id,
          totalPrice: totalPrice,
        });
        console.log(formData);
      } catch (rejectedValueOrSerializedError) {
        // handle error here
        showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
      }
    } else {
      showToast({ msg: "Please fill required fields", type: "danger" });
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
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.subCont}>
          <Text style={styles.headlinehoverTxt}>*</Text>
          <Text style={styles.headlineTxt}>
            You can manually add a new customer by filling these details
          </Text>
        </View>
        <View style={styles.headerCont}>
          <Text style={styles.headerTxt}>Customer Details</Text>
        </View>
        <Text style={styles.labelTxt}>
          <Text style={styles.labelhoverTxt}>*</Text>
          Name
        </Text>
        <View style={styles.SearchBar}>
          <TextInput
            style={styles.input}
            placeholder="Type Name"
            placeholderTextColor="#A1A1A1"
            value={searchQuery.name}
            onChangeText={(text) => onChangeSearch("name", text)}
          />
        </View>
        <Seperator height={Display.setHeight(2)} />
        <Text style={styles.labelTxt}>
          <Text style={styles.labelhoverTxt}>*</Text>
          Phone Number
        </Text>
        <View style={styles.SearchBar}>
          <TextInput
            style={styles.input}
            placeholder="Type Phone Number"
            placeholderTextColor="#A1A1A1"
            keyboardType="number-pad"
            maxLength={10}
            value={searchQuery?.phoneNo}
            onChangeText={(text) => onChangeSearch("phoneNo", text)}
          />
        </View>
        <Seperator height={Display.setHeight(2)} />
        <Text style={styles.labelTxt}>Email</Text>
        <View style={styles.SearchBar}>
          <TextInput
            style={styles.input}
            placeholder="Type Email"
            placeholderTextColor="#A1A1A1"
            value={searchQuery?.email}
            onChangeText={(text) => onChangeSearch("email", text)}
          />
        </View>
      </ScrollView>
      <TouchableOpacity
        activeOpacity={0.7}
        style={styles.submitCont}
        disabled={createCustomer_loading}
        onPress={handleNext}
      >
        {createCustomer_loading && (
          <ActivityIndicator size="small" color="white" />
        )}
        <Text style={styles.submitTxt}>Add Customer</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subCont: {
    flexDirection: "row",
    marginHorizontal: 20,
  },
  headerCont: {
    marginVertical: 20,
    marginHorizontal: 20,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderColor: COLORS.border,
  },
  headerTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 18,
  },
  headlineTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    lineHeight: 24,
    color: "#4F595B",
  },
  headlinehoverTxt: {
    color: COLORS.primary,
  },
  labelTxt: {
    marginHorizontal: 20,
    marginBottom: 5,
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 17,
  },
  labelhoverTxt: {
    color: COLORS.primary,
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
    marginVertical: 15,
    marginHorizontal: 25,
    backgroundColor: COLORS.primary,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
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
export default AddCustomer;
