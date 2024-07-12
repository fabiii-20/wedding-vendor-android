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
import { Entypo, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useToast } from "react-native-toast-notifications";
import { useCallback, useEffect, useState } from "react";
import { fetchCartItems } from "../../store/cart/fetchCartItems";
import EmptyCart from "../../components/Common/emptyCart";
import Generalstyles from "../../constants/Genstyles";
import CartItems from "../../components/Cart/CartItem";
import { deleteCartItems } from "../../store/cart/deleteCartItems";
import { fetchListingDetails } from "../../store/listings/fetchListingDetails";
import { useFocusEffect } from "@react-navigation/native";
import { clearCartAllItems } from "../../store/cart/clearAllcartItems";

const CartPage = ({ navigation }) => {
  const dispatch = useDispatch();

  const toast = useToast();
  const [refreshing, setRefreshing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { CartItems_data, CartItems_loading } = useSelector(
    (state) => state.CartItems
  );

  const totalPrice = CartItems_data?.reduce(
    (total, item) => total + item.price,
    0
  );

  useFocusEffect(
    useCallback(() => {
      dispatch(fetchCartItems());
    }, [])
  );

  const updateCartItems = async (id) => {
    try {
      await dispatch(deleteCartItems(id)).unwrap();
      await dispatch(fetchCartItems()).unwrap();
      showToast({ msg: "Deleted Sucessfully", type: "success" });
    } catch (error) {
      showToast({ msg: error, type: "danger" });
    }
  };

  const editcartItems = async (id, cartId) => {
    try {
      await dispatch(fetchListingDetails(id)).unwrap();
      navigation.navigate("CalenderPage", {
        path: "EditCart",
        cartId: cartId,
      });
    } catch (error) {
      showToast({ msg: error, type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "top",
    });
  };

  const renderItems = ({ item, index }) => {
    return (
      <CartItems
        cartId={item?._id}
        listingName={item?.listingName}
        listingID={item?.listingId}
        listingAddress={item?.listingAddress}
        selectedDate={item?.selectedDate}
        slots={item?.slots}
        slotNo={item?.slotNo}
        start={item?.start}
        end={item?.end}
        price={item?.price}
        onDeletePress={() => updateCartItems(item?._id)}
        onEditPress={() => editcartItems(item?.listingId, item?._id)}
      />
    );
  };

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    dispatch(fetchCartItems())
      .unwrap()
      .then((originalPromiseResult) => {
        setRefreshing(false);
      })
      .catch((rejectedValueOrSerializedError) => {
        setRefreshing(false);
      });
  }, [refreshing]);

  const handleClartAllCartItems = async () => {
    setIsLoading(true);
    try {
      await dispatch(clearCartAllItems()).unwrap();
      await dispatch(fetchCartItems()).unwrap();
      setIsLoading(false);
    } catch (error) {
      showToast({ msg: error, type: "danger" });
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Seperator height={Display.setHeight(1.5)} />

      <FlatList
        data={CartItems_data}
        contentContainerStyle={Generalstyles.flatlistCont}
        keyExtractor={(item) => item._id}
        renderItem={renderItems}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={() =>
          CartItems_loading ? (
            <ActivityIndicator size="large" color={COLORS.primary} />
          ) : (
            <EmptyCart
              title="Your Cart is Empty!"
              subTitle="Add to Cart"
              onActionPress={() =>
                navigation.navigate("Bottommenu", {
                  screen: "Listings",
                })
              }
            />
          )
        }
      />
      {CartItems_data?.length > 0 && (
        <View style={styles.checkoutCont}>
          <Text style={styles.totalPriceTxt}>
            Total Price :{" "}
            <Text style={styles.totalPricehoverTxt}>₹{totalPrice}</Text>
          </Text>
          <View style={styles.buttonCont}>
            <TouchableOpacity
              style={styles.buttonSubCont}
              onPress={() =>
                navigation.navigate("SearchCustomer", {
                  totalPrice: totalPrice,
                })
              }
            >
              <Text style={styles.buttonTxt}>Checkout</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.buttonSubCont2}
              onPress={handleClartAllCartItems}
              disabled={isLoading}
            >
              {isLoading && (
                <ActivityIndicator size="small" color={COLORS.primary} />
              )}
              <Text style={[styles.buttonTxt, { color: COLORS.primary }]}>
                Clear All
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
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
  checkoutCont: {
    marginTop: "auto",
    elevation: 10,
    backgroundColor: "white",
    paddingVertical: 15,
    paddingHorizontal: 20,
  },
  totalPriceTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  totalPricehoverTxt: {
    color: COLORS.primary,
    fontFamily: FONTS.Poppins_500Medium,
  },
  buttonCont: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginVertical: 10,
  },
  buttonSubCont: {
    flex: 1,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: 6,
  },
  buttonSubCont2: {
    // flex: 1,
    backgroundColor: "white",
    flexDirection: "row",
    gap: 5,

    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 30,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  buttonTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
  },
});

export default CartPage;
