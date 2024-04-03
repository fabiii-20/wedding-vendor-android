import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { Calendar } from "react-native-calendars";
import dayjs from "dayjs";
import { FONTS } from "../../constants/fonts";
import { COLORS } from "../../constants/theme";
import { useDispatch, useSelector } from "react-redux";
import { Checkbox, RadioButton } from "react-native-paper";
import { useToast } from "react-native-toast-notifications";
import Separator from "../../util/Seperator";
import Display from "../../util/Display";
import EmptyStateMessage from "../../components/Common/emptyData";
import { createCartData } from "../../store/cart/createCart";
import { StackActions } from "@react-navigation/native";
import { fetchCartItems } from "../../store/cart/fetchCartItems";
import { updateCartItems } from "../../store/cart/updateCart";

const AddonsPage = ({
  navigation,
  route: {
    params: { selectedItem, path, cartId },
  },
}) => {
  const toast = useToast();
  const dispatch = useDispatch();

  console.log("from addons-->", cartId);

  const { ListingDetails_data } = useSelector((state) => state.ListingDetails);

  const { CreateCart_data, CreateCart_loading } = useSelector(
    (state) => state.createCart
  );
  const { CartItems_loading } = useSelector((state) => state.CartItems);
  const { updateCart_loading } = useSelector((state) => state.updateCartItems);

  const { _id, addOns, slotType } = ListingDetails_data;

  const [checked, setChecked] = useState([]);

  const totalAddons = checked?.reduce(
    (total, item) => total + Number(item?.charge),
    0
  );
  const totalcartPrice = selectedItem?.intervals?.price + totalAddons;

  const handleItemSelect = (item) => {
    if (checked.includes(item)) {
      setChecked(checked.filter((selectedItem) => selectedItem !== item));
    } else {
      setChecked([...checked, item]);
    }
  };

  const renderItems = ({ item, index }) => {
    const isChecked = checked.includes(item);
    const label = `${item?.name} (₹${item?.charge})`;

    return (
      <Checkbox.Item
        label={label}
        style={styles.checkboxCont}
        labelStyle={styles.categoryTxt}
        position="leading"
        color={COLORS.primary}
        status={isChecked ? "checked" : "unchecked"}
        onPress={() => handleItemSelect(item)}
      />
    );
  };

  const handlecartevent = async () => {
    const toogleForm =
      slotType === "Time"
        ? {
            selectedDate: selectedItem?.date,
            slotNo: selectedItem?.intervals?.slotNo,
            start: selectedItem?.intervals?.start,
            end: selectedItem?.intervals?.end,
          }
        : {
            selectedDate: selectedItem?.date,
            slots: 1,
          };

    const formData = {
      listingId: _id,
      addOns: checked,
      ...toogleForm,
    };

    try {
      await dispatch(createCartData(formData)).unwrap();

      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);
      showToast({ msg: "Listing Added to Cart Sucessfully", type: "success" });
    } catch (rejectedValueOrSerializedError) {
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  const updateCartevent = async () => {
    const toogleForm =
      slotType === "Time"
        ? {
            selectedDate: selectedItem?.date,
            slotNo: selectedItem?.intervals?.slotNo,
            start: selectedItem?.intervals?.start,
            end: selectedItem?.intervals?.end,
          }
        : {
            selectedDate: selectedItem?.date,
            slots: 1,
          };

    const formData = {
      addOns: checked,
      ...toogleForm,
    };

    try {
      await dispatch(
        updateCartItems({ id: cartId, formData: formData })
      ).unwrap();
      await dispatch(fetchCartItems()).unwrap();
      const popAction = StackActions.pop(2);
      navigation.dispatch(popAction);
      showToast({ msg: "Updated Cart Sucessfully", type: "success" });
    } catch (rejectedValueOrSerializedError) {
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "bottom",
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <Separator height={Display.setHeight(2)} />
      <FlatList
        data={addOns}
        renderItem={renderItems}
        keyExtractor={(item) => item?.name}
        ListEmptyComponent={() => (
          <EmptyStateMessage emptyText="No addons found" />
        )}
      />

      <View style={styles.bottomCont}>
        <View style={styles.priceCont}>
          <Text style={styles.priceTxt}>Price</Text>
          <Text style={[styles.priceTxt, { color: COLORS.primary }]}>
            ₹{selectedItem?.intervals?.price}
          </Text>
        </View>
        <View
          style={[styles.priceCont, { borderBottomWidth: 0, marginTop: 5 }]}
        >
          <Text style={styles.priceTxt}>Addons</Text>
          <Text style={[styles.priceTxt, { color: COLORS.primary }]}>
            ₹{totalAddons}
          </Text>
        </View>
        <View style={styles.totalCont}>
          <Text style={styles.priceTxt}>
            Total Price : <Text style={styles.totaltxt}>₹{totalcartPrice}</Text>
          </Text>
        </View>
        <View style={styles.boxCont}>
          {path === "Listings" ? (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.buttoncont}
              onPress={handlecartevent}
            >
              {CreateCart_loading && (
                <ActivityIndicator
                  size="small"
                  animating={true}
                  color="white"
                />
              )}
              <Text style={styles.buttonTxt}>Add to cart</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              activeOpacity={0.7}
              style={styles.buttoncont}
              onPress={updateCartevent}
            >
              {(CartItems_loading || updateCart_loading) && (
                <ActivityIndicator
                  size="small"
                  animating={true}
                  color="white"
                />
              )}
              <Text style={styles.buttonTxt}>Update Cart</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            activeOpacity={0.7}
            style={styles.buttoncont2}
            onPress={() => setChecked([])}
          >
            <Text style={[styles.buttonTxt, { color: COLORS.primary }]}>
              Clear All
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  labelTxt: {
    marginTop: 10,
    fontSize: 16,
    marginHorizontal: 20,
    fontFamily: FONTS.Poppins_500Medium,
  },
  checkboxCont: {
    justifyContent: "flex-start",
    gap: 5,
  },
  categoryTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_400Regular,
    textAlign: "left",
    flexGrow: 0,
  },
  bottomCont: {
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 15,
    backgroundColor: "white",
    elevation: 10,
  },

  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: "white",
  },
  priceCont: {
    marginHorizontal: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderColor: "#EDEDED",
  },
  priceTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  totalCont: {
    backgroundColor: "#F3F3F3",
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 6,
  },
  totaltxt: {
    fontFamily: FONTS.Poppins_500Medium,
    color: COLORS.primary,
  },
  boxCont: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginHorizontal: 5,
    marginVertical: 10,
    gap: 10,
  },
  buttoncont: {
    flex: 1,
    flexDirection: "row",
    gap: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
  },
  buttoncont2: {
    // flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: "white",
    alignItems: "center",
  },
});

export default AddonsPage;
