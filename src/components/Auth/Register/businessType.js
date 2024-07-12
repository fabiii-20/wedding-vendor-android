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
  StatusBar,
  RefreshControl,
} from "react-native";
import { COLORS, FONTS, images } from "../../../constants";
import { useCallback, useEffect, useState } from "react";

import { Display, Seperator } from "../../../util";
import { Checkbox } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { Toast, useToast } from "react-native-toast-notifications";
import {
  clearCategoryQuestions,
  registerUpdateForms,
} from "../../../store/actions/registerActions";
import { useDispatch, useSelector } from "react-redux";
import { Fetchcategorylist } from "../../../store/categories/catergoryListslice";
import EmptyStateMessage from "../../Common/emptyData";
import { fetchEventTypes } from "../../../store/constants/eventTypes";
import { fetchAmenities } from "../../../store/constants/amenities";
import Generalstyles from "../../../constants/Genstyles";

const BusinessType = ({
  navigation,
  route: {
    params: { isSkip = false },
  },
}) => {
  const dispatch = useDispatch();
  const { categoryName } = useSelector((state) => state.signupForm);
  const { categoryList_data, categoryList_loading, categoryList_error } =
    useSelector((state) => state.CategoryList);

  const toast = useToast();

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(Fetchcategorylist());
    dispatch(fetchEventTypes());
    dispatch(fetchAmenities());
  }, []);

  const onRefresh = useCallback(async () => {
    dispatch(Fetchcategorylist()).then(() => setRefreshing(false));
  }, [refreshing]);

  const onhandleNextEvent = () => {
    if (categoryName) {
      navigation.navigate("Listingcreate");
    } else {
      toast.show("Please any one of business type", {
        type: "danger",
        placement: "top",
      });
    }
  };

  const renderItems = ({ item, index }) => {
    return (
      <TouchableOpacity
        key={index}
        style={
          item._id === categoryName?._id
            ? styles.selectedContainer
            : styles.searchContainer
        }
        onPress={() => {
          dispatch(registerUpdateForms("categoryName", item));
          dispatch(clearCategoryQuestions());
        }}
      >
        <Text
          style={
            item._id === categoryName?._id ? styles.labelTxt2 : styles.labelTxt
          }
        >
          {item?.name}
        </Text>
      </TouchableOpacity>
    );
  };

  const renderHeader = () => {
    return (
      <>
        <ImageBackground
          source={images.ellipse}
          style={styles.ellipseImg}
          resizeMode="stretch"
        >
          <Image
            source={images.appIcon}
            style={Generalstyles.applogo}
            resizeMode="contain"
          />
        </ImageBackground>
        <Seperator height={Display.setHeight(5)} />
        <Text style={styles.headingTxt}>Select Your</Text>
        <Text style={styles.headingTxt2}>Business</Text>
        <Seperator height={Display.setHeight(2)} />
      </>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor="transparent" />

      <FlatList
        data={categoryList_data}
        keyExtractor={(item) => item.name}
        ListHeaderComponent={renderHeader}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => {
          return <EmptyStateMessage onLoading={categoryList_loading} />;
        }}
      />
      <TouchableOpacity
        style={styles.LoginButtonCont}
        activeOpacity={0.7}
        onPress={onhandleNextEvent}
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
    alignItems: "center",
    justifyContent: "center",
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
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#A1A1A1",
    paddingVertical: 10,
    marginHorizontal: 40,
    borderRadius: 5,
    alignItems: "center",
    backgroundColor: "white",
  },
  selectedContainer: {
    marginVertical: 8,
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
    marginVertical: 15,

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
