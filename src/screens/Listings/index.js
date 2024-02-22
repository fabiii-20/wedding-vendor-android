import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  FlatList,
  RefreshControl,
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

const ListingsPage = () => {
  const dispatch = useDispatch();
  const navigation = useNavigation();
  const { Listings_data, Listing_loading, Listing_error } = useSelector(
    (state) => state.Listings
  );
  const [refreshing, setRefreshing] = useState(false);

  console.log(Listings_data);

  useEffect(() => {
    dispatch(FetchListingData());
  }, []);

  const renderItems = ({ item, index }) => {};

  const onRefresh = async () => {
    setRefreshing(true);
    console.log("trigerred");
    setRefreshing(false);
  };

  return (
    <View style={Styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <Seperator height={Display.setHeight(2)} />

      <FlatList
        data={Listings_data}
        contentContainerStyle={Styles.flatlistCont}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <SuccessCard
            title="Ready to showcase your services?"
            subTitle="Add your first listing to start attracting customers and bookings!"
            buttonText="Add New Listings"
            onActionPress={() =>
              navigation.navigate("BusinessType", { isSkip: true })
            }
          />
        )}
      />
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
});

export default ListingsPage;
