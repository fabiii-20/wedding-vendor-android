import {
  View,
  ImageBackground,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  ActivityIndicator,
  StyleSheet,
  Pressable,
  FlatList,
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { useState } from "react";

import { Display, Seperator } from "../../../util";
import { Checkbox } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";

const items = [
  {
    label: "Venue Owner",
    value: "Venue Owner",
  },
  {
    label: "Photographer",
    value: "Photographer",
  },
  {
    label: "Decorator",
    value: "Decorator",
  },
  {
    label: "Makeup Artist",
    value: "Makeup Artist",
  },
];

const BusinessType = ({
  navigation,
  route: {
    params: { isSkip = false },
  },
}) => {
  const [selectedItem, setSelectedItem] = useState();

  const renderItems = ({ item, index }) => {
    return (
      <TouchableOpacity
        key={index}
        style={
          item.value === selectedItem?.value
            ? styles.selectedContainer
            : styles.searchContainer
        }
        onPress={() => setSelectedItem(item)}
      >
        <Text
          style={
            item.value === selectedItem?.value
              ? styles.labelTxt2
              : styles.labelTxt
          }
        >
          {item?.label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Image
        source={images.ellipse}
        style={styles.ellipseImg}
        resizeMode="stretch"
      />
      <Seperator height={Display.setHeight(5)} />
      <Text style={styles.headingTxt}>Select Your</Text>
      <Text style={styles.headingTxt2}>Business</Text>
      <Seperator height={Display.setHeight(2)} />
      <FlatList
        data={items}
        keyExtractor={(item) => item.value}
        renderItem={renderItems}
      />
      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={() => navigation.navigate("Listingcreate")}
      >
        <Text style={styles.LoginButton}>Next</Text>
      </TouchableOpacity>
      {!isSkip && (
        <TouchableOpacity>
          <Text style={styles.skipTxt}>Skip for now</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subContainer: {
    alignItems: "center",
  },
  ellipseImg: {
    width: "100%",
    height: Display.setHeight(25),
  },
  headingTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 24,
    textAlign: "center",
    lineHeight: 28,
  },
  headingTxt2: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 24,
    color: COLORS.primary,
    lineHeight: 28,

    textAlign: "center",
  },

  searchContainer: {
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginHorizontal: 40,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  selectedContainer: {
    marginVertical: 10,
    borderWidth: 1,
    borderColor: COLORS.primary,

    paddingVertical: 10,
    marginHorizontal: 40,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: COLORS.primary,
  },

  labelTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  labelTxt2: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },

  LoginButtonCont: {
    backgroundColor: COLORS.primary,
    paddingVertical: 10,
    marginHorizontal: 100,
    marginVertical: 10,
    borderRadius: 10,
  },
  LoginButton: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
  skipTxt: {
    marginVertical: 10,
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 15,
    textAlign: "center",
    color: COLORS.primary,
  },
});

export default BusinessType;
