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
  ImageBackground,
  ScrollView,
} from "react-native";
import { Entypo, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchListingDetails } from "../../store/listings/fetchListingDetails";
import { Pagination } from "../../components/Common/swiperPagination";
import TopBar from "../../navigation/Toptab/topTab";
import ActivityLoader from "../../components/Common/ActivityLoader";
import { EDIT_CONSTANTS } from "../../constants/GeneralContants";
import {
  editaddnewIntervals,
  editfetchlistingsApiData,
} from "../../store/actions/EditListingActions/listingsActions";
import { FetchListingData } from "../../store/listings/fetchListings";
import { FetchBookingsData } from "../../store/bookings/bookings";
import { useFocusEffect } from "@react-navigation/native";
import { fetchEventTypes } from "../../store/constants/eventTypes";
import { fetchAmenities } from "../../store/constants/amenities";

const ListingDetails = ({
  navigation,
  route: {
    params: { id, route },
  },
}) => {
  const dispatch = useDispatch();

  const { ListingDetails_data, ListingDetails_loading, ListingDetails_error } =
    useSelector((state) => state.ListingDetails);
  const { categoryList_data } = useSelector((state) => state.CategoryList);

  const [editButton, setEditButton] = useState(false);

  const [welcomeListIndex, setWelcomeListIndex] = useState(0);

  const welcomeList = useRef();
  const onViewRef = useRef(({ changed }) => {
    setWelcomeListIndex(changed[0].index);
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  useEffect(() => {
    dispatch(
      FetchBookingsData({
        filters: {
          listingId: id,
        },
      })
    );
    dispatch(fetchEventTypes());
    dispatch(fetchAmenities());
  }, []);

  useFocusEffect(
    useCallback(() => {
      const fetchData = async () => {
        try {
          const originalPromiseResult = await dispatch(
            fetchListingDetails(id)
          ).unwrap();

          dispatch(
            editfetchlistingsApiData(
              originalPromiseResult?.data,
              categoryList_data
            )
          );
        } catch (rejectedValueOrSerializedError) {
          // console.log("error--->", rejectedValueOrSerializedError);
        }
      };

      fetchData();
    }, [dispatch])
  );

  const renderItem = ({ item, index }) => {
    return (
      <ImageBackground source={{ uri: item }} style={styles.image}>
        <View style={styles.imgSubcont}>
          <Pagination
            index={welcomeListIndex}
            data={ListingDetails_data?.images}
          />
        </View>
      </ImageBackground>
    );
  };

  if (ListingDetails_loading) {
    return <ActivityLoader />;
  }

  return (
    <View style={styles.container}>
      <StatusBar
        translucent
        barStyle="light-content"
        backgroundColor="transparent"
      />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.wrapper}>
          <FlatList
            ref={welcomeList}
            data={ListingDetails_data?.images}
            keyExtractor={(item) => item}
            horizontal
            showsHorizontalScrollIndicator={false}
            pagingEnabled
            overScrollMode="never"
            viewabilityConfig={viewConfigRef.current}
            onViewableItemsChanged={onViewRef.current}
            renderItem={renderItem}
          />

          <View style={styles.headerCont}>
            <TouchableOpacity
              style={styles.backIcon}
              activeOpacity={0.7}
              onPress={() => {
                navigation.goBack();
              }}
            >
              <Ionicons name="arrow-back" size={22} color="black" />
            </TouchableOpacity>
            <View style={styles.headersubCont}>
              <TouchableOpacity
                style={styles.backIcon}
                activeOpacity={0.7}
                onPress={() => navigation.navigate("CartPage")}
              >
                <MaterialCommunityIcons name="cart" size={22} color="black" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.backIcon}
                activeOpacity={0.7}
                onPress={() => setEditButton(!editButton)}
              >
                <Entypo name="dots-three-vertical" size={16} color="black" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        {editButton && (
          <View style={styles.editCont}>
            {EDIT_CONSTANTS.map((item, index) => (
              <TouchableOpacity
                activeOpacity={0.7}
                style={styles.editsubCont}
                key={index}
                onPress={() =>
                  navigation.navigate(item?.onNext, {
                    id: id,
                  })
                }
              >
                <Image
                  source={item.image}
                  style={styles.editImg}
                  resizeMode="contain"
                />
                <Text style={styles.editTxt}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        <View style={styles.subCont}>
          <Text style={styles.nameTxt}>{ListingDetails_data?.name}</Text>
          <Text style={styles.addressTxt}>{ListingDetails_data?.address}</Text>
        </View>

        <TopBar route={route} />
      </ScrollView>
      <TouchableOpacity
        style={styles.cartIcon}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate("CalenderPage", {
            path: "Listings",
            cartId: null,
          })
        }
      >
        <Ionicons name="calendar" size={24} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  wrapper: {
    height: 300,
  },

  image: {
    width: Display.setWidth(100),
    height: "100%",
  },

  imgSubcont: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: "auto",
  },
  priceCont: {
    backgroundColor: "white",
    alignSelf: "flex-end",
    alignItems: "center",
    marginHorizontal: 10,
    paddingHorizontal: 30,
    paddingVertical: 5,
    borderRadius: 10,
  },
  priceTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 16,
  },
  subCont: {
    marginHorizontal: 20,
    marginVertical: 20,
  },
  nameTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 18,
  },
  addressTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    color: "#4F595B",
  },
  headerCont: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    justifyContent: "space-between",
    top: Display.height * 0.05,
    left: 0,
    right: 0,
    marginHorizontal: 15,
  },
  headersubCont: { flexDirection: "row", gap: 10 },
  backIcon: {
    width: 35,
    height: 35,
    opacity: 0.8,
    alignItems: "center",
    justifyContent: "center",

    backgroundColor: "white",
    borderRadius: 45 / 2,
  },
  editCont: {
    borderRadius: 10,
    flexDirection: "row",
    paddingVertical: 10,
    justifyContent: "space-around",
    marginHorizontal: 20,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#EBEBEB",
  },
  editsubCont: { alignItems: "center", gap: 5 },
  editImg: {
    width: 30,
    height: 30,
  },
  editTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  cartIcon: {
    width: 50,
    height: 50,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    bottom: Display.height * 0.05,
    right: Display.width * 0.06,
    backgroundColor: COLORS.primary,
    borderRadius: 50 / 2,
  },
});

export default ListingDetails;
