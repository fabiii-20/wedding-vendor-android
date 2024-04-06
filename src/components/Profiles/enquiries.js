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
  Platform,
  Pressable,
  ImageBackground,
} from "react-native";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useState } from "react";
import dayjs from "dayjs";
import EmptyStateMessage from "../Common/emptyData";
import Generalstyles from "../../constants/Genstyles";
import CardTransactions from "../Transactions/cardTransaction";
import { fetchEnquiries } from "../../store/enquiries/fetchenquiries";
import CardEnquiries from "../Enquiry/cardEnquiries";
import { useFocusEffect } from "@react-navigation/native";

const Enquiries = ({ navigation }) => {
  const dispatch = useDispatch();

  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const { Enquiry_data, Enquiry_loading, Enquiry_Totalcount } = useSelector(
    (state) => state.Enquiries
  );

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      dispatch(fetchEnquiries({ page: 1, refreshing: true }));
    }, [])
  );

  const renderItems = ({ item }) => {
    return (
      <CardEnquiries
        eventType={item?.eventType?.name}
        listingName={item?.listingName}
        date={item?.date}
        status={item?.status}
        slot={item?.slot}
        onPress={() =>
          navigation.navigate("EnquiryDetails", {
            id: item?._id,
          })
        }
      />
    );
  };
  const onRefresh = useCallback(async () => {
    setPage(1);
    setRefreshing(true);
    dispatch(fetchEnquiries({ page: 1, refreshing: true }))
      .unwrap()
      .then((originalPromiseResult) => {
        setRefreshing(false);
      })
      .catch((rejectedValueOrSerializedError) => {
        setRefreshing(false);
      });
  }, [refreshing]);

  const fetchData = () => {
    dispatch(fetchEnquiries({ page: page + 1 }));
    setPage(page + 1);
  };

  const fetchNextPage = () => {
    if (Enquiry_data?.length < Enquiry_Totalcount && !Enquiry_loading) {
      fetchData();
    }
  };

  const ListEndLoader = () => {
    if (Enquiry_data?.length < Enquiry_Totalcount) {
      return <ActivityIndicator size="large" color={COLORS.primary} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <FlatList
        contentContainerStyle={Generalstyles.flatlistCont}
        data={Enquiry_data}
        keyExtractor={(item) => item?._id}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <EmptyStateMessage
            onLoading={Enquiry_loading}
            emptyText="No Transactions Found"
          />
        )}
        scrollEventThrottle={16}
        onEndReachedThreshold={0.1}
        initialNumToRender={10}
        onEndReached={fetchNextPage}
        ListFooterComponent={ListEndLoader}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});

export default Enquiries;
