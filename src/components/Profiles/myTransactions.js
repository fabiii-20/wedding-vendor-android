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
import { FetchTransactions } from "../../store/transactions/fetchTransaction";
import Generalstyles from "../../constants/Genstyles";
import CardTransactions from "../Transactions/cardTransaction";

const MyTransactions = ({ navigation }) => {
  const dispatch = useDispatch();

  const [page, setPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const {
    fetchTransactions_data,
    fetchTransactions_loading,
    fetchTransactions_Totalcount,
  } = useSelector((state) => state.FetchTransactions);

  useEffect(() => {
    dispatch(FetchTransactions({ page: 1, refreshing: true }));
  }, []);

  const renderItems = ({ item }) => {
    return (
      <CardTransactions
        customerName={item?.customerName}
        listingName={item?.listingName}
        bookingNo={item?.bookingNumber}
        date={item?.date}
        amount={item?.amount}
      />
    );
  };
  const onRefresh = useCallback(async () => {
    setPage(1);
    setRefreshing(true);
    dispatch(FetchTransactions({ page: 1, refreshing: true }))
      .unwrap()
      .then((originalPromiseResult) => {
        setRefreshing(false);
      })
      .catch((rejectedValueOrSerializedError) => {
        setRefreshing(false);
      });
  }, [refreshing]);

  const fetchData = () => {
    dispatch(FetchTransactions({ page: page + 1 }));
    setPage(page + 1);
  };

  const fetchNextPage = () => {
    if (
      fetchTransactions_data?.length < fetchTransactions_Totalcount &&
      !fetchTransactions_loading
    ) {
      fetchData();
    }
  };

  const ListEndLoader = () => {
    if (fetchTransactions_data?.length < fetchTransactions_Totalcount) {
      return <ActivityIndicator size="large" color={COLORS.primary} />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={StatusBar.currentHeight} />
      <FlatList
        contentContainerStyle={Generalstyles.flatlistCont}
        data={fetchTransactions_data}
        keyExtractor={(item) => item?._id}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() => (
          <EmptyStateMessage
            onLoading={fetchTransactions_loading}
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

export default MyTransactions;
