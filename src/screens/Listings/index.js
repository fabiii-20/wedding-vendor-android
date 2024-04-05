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
import { COLORS, FONTS, images } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useState } from "react";
import { FetchListingData } from "../../store/listings/fetchListings";
import EmptyStateMessage from "../../components/Common/emptyData";
import SuccessCard from "../../components/Common/successCard";
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import CardListing from "../../components/Listing/cardListing";
import { Fetchcategorylist } from "../../store/categories/catergoryListslice";
import { editfetchlistingsApiData } from "../../store/actions/EditListingActions/listingsActions";
import { fetchListingDetails } from "../../store/listings/fetchListingDetails";
import { useToast } from "react-native-toast-notifications";

const ListingsPage = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const toast = useToast();

  const { Listings_data, Listing_loading, Listing_error, Listings_TotalData } =
    useSelector((state) => state.Listings);
  const [page, setPage] = useState(1);

  const { categoryList_data } = useSelector((state) => state.CategoryList);

  const [refreshing, setRefreshing] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      dispatch(FetchListingData({ page: 1, refreshing: true }));
      dispatch(Fetchcategorylist());
    }, [dispatch])
  );

  const handleScheduledListings = async (id) => {
    try {
      const originalPromiseResult = await dispatch(
        fetchListingDetails(id)
      ).unwrap();

      dispatch(
        editfetchlistingsApiData(originalPromiseResult?.data, categoryList_data)
      );
      navigation.navigate("CalenderPage", {
        path: "Listings",
        cartId: null,
      });
    } catch (rejectedValueOrSerializedError) {
      toast.show(rejectedValueOrSerializedError, {
        type: "danger",
        placement: "top",
      });
    }
  };

  const renderItems = ({ item, index }) => {
    return (
      <CardListing
        categoryImages={item?.images}
        name={item?.name}
        price={item?.price}
        categoryName={item?.categoryName}
        address={item?.address}
        listingID={item?._id}
        onPress={() =>
          navigation.navigate("ListingDetails", {
            id: item?._id,
            route: "Description",
          })
        }
        onSchedulePress={() => handleScheduledListings(item?._id)}
        onBookingPress={() =>
          navigation.navigate("ListingDetails", {
            id: item?._id,
            route: "Bookings",
          })
        }
      />
    );
  };

  const onRefresh = useCallback(async () => {
    setPage(1);
    setRefreshing(true);
    dispatch(FetchListingData({ page: 1, refreshing: true }))
      .unwrap()
      .then((originalPromiseResult) => {
        setRefreshing(false);
      })
      .catch((rejectedValueOrSerializedError) => {
        setRefreshing(false);
      });
  }, [refreshing]);

  const fetchData = () => {
    dispatch(FetchListingData({ page: page + 1 }));
    setPage(page + 1);
  };

  const fetchNextPage = () => {
    if (Listings_data?.length < Listings_TotalData && !Listing_loading) {
      fetchData();
    }
  };

  const ListEndLoader = () => {
    if (Listings_data?.length < Listings_TotalData) {
      return <ActivityIndicator size="large" color={COLORS.primary} />;
    }
  };

  return (
    <View style={Styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />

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
            <EmptyStateMessage onLoading={Listing_loading} />
          ) : !Listing_error ? (
            <SuccessCard
              title="Ready to showcase your services?"
              subTitle="Add your first listing to start attracting customers and bookings!"
              buttonText="Add New Listings"
              image={images.emptyListingImg}
              onActionPress={() =>
                navigation.navigate("BusinessType", { isSkip: true })
              }
            />
          ) : (
            <EmptyStateMessage
              onLoading={Listing_loading}
              emptyText={Listing_error}
            />
          )
        }
        scrollEventThrottle={16}
        onEndReachedThreshold={0.1}
        initialNumToRender={10}
        onEndReached={fetchNextPage}
        ListFooterComponent={ListEndLoader}
      />

      {Listings_data.length > 0 && (
        <TouchableOpacity
          style={Styles.cartIcon}
          activeOpacity={0.7}
          onPress={() => {
            navigation.navigate("BusinessType", { isSkip: true });
          }}
        >
          <Entypo name="plus" size={26} color="white" />
        </TouchableOpacity>
      )}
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
