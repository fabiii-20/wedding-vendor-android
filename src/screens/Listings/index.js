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
} from "react-native";
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { FetchListingData } from "../../store/listings/fetchListings";
import EmptyStateMessage from "../../components/Common/emptyData";
import SuccessCard from "../../components/Common/successCard";
import { useNavigation } from "@react-navigation/native";
import CardListing from "../../components/Listing/cardListing";
import { Fetchcategorylist } from "../../store/categories/catergoryListslice";

const ListingsPage = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { Listings_data, Listing_loading, Listing_error } = useSelector(
    (state) => state.Listings
  );

  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    dispatch(FetchListingData());
    dispatch(Fetchcategorylist());
  }, []);

  const renderItems = ({ item, index }) => {
    return (
      <CardListing
        categoryImages={item?.images}
        name={item?.name}
        price={item?.price}
        categoryName={item?.categoryName}
        address={item?.address}
        onPress={() =>
          navigation.navigate("ListingDetails", {
            id: item._id,
          })
        }
      />
    );
  };

  const onRefresh = async () => {
    setRefreshing(true);
    dispatch(FetchListingData()).then(() => setRefreshing(false));
  };

  return (
    <View style={Styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />

      <FlatList
        data={Listings_data}
        contentContainerStyle={Styles.flatlistCont}
        keyExtractor={(item) => item._id}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() =>
          Listing_loading ? (
            <ActivityIndicator size="large" />
          ) : (
            <SuccessCard
              title="Ready to showcase your services?"
              subTitle="Add your first listing to start attracting customers and bookings!"
              buttonText="Add New Listings"
              onActionPress={() =>
                navigation.navigate("BusinessType", { isSkip: true })
              }
            />
          )
        }
      />
      <TouchableOpacity
        style={Styles.cartIcon}
        onPress={() => {
          navigation.navigate("BusinessType", { isSkip: true });
        }}
      >
        <Entypo name="plus" size={26} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const Styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  headerCont: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 15,
  },
  headerTxt: {
    fontFamily: FONTS.Poppins_700Bold,
    fontSize: 21,
    textAlign: "center",
  },
  flatlistCont: {
    flexGrow: 1,
  },
  cartIcon: {
    width: 50,
    height: 50,
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    bottom: Display.height * 0.03,
    right: Display.width * 0.04,
    backgroundColor: COLORS.primary,
    borderRadius: 50 / 2,
  },
});

export default ListingsPage;
