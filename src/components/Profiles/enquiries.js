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
import { COLORS, FONTS, images } from "../../constants";

import { useDispatch, useSelector } from "react-redux";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import dayjs from "dayjs";
import EmptyStateMessage from "../Common/emptyData";
import Generalstyles from "../../constants/Genstyles";
import CardTransactions from "../Transactions/cardTransaction";
import { fetchEnquiries } from "../../store/enquiries/fetchenquiries";
import CardEnquiries from "../Enquiry/cardEnquiries";
import { useFocusEffect } from "@react-navigation/native";

import BottomSheet, {
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";
import FilterTabs from "../Bookings/BookingFilters/filterTabs";
import { Dropdown } from "react-native-element-dropdown";
import { FetchCatergoriesListing } from "../../store/listings/fetchListings";
import { queryStatus } from "../../constants/GeneralContants";
import {
  FilterEnquiryClearForms,
  FilterEnquiryUpdateForms,
} from "../../store/actions/enquiryActions/enquiryActions";
import { useToast } from "react-native-toast-notifications";
import { Entypo, Ionicons } from "@expo/vector-icons";
import Modal from "react-native-modal";
import { RadioButton } from "react-native-paper";
import { fetchListingDetails } from "../../store/listings/fetchListingDetails";
import { fetchEventTypes } from "../../store/constants/eventTypes";

const Enquiries = ({ navigation }) => {
  const dispatch = useDispatch();
  const bottomSheetRef = useRef(null);
  const toast = useToast();

  const snapPoints = useMemo(() => ["50%", "70%"], []);

  const [page, setPage] = useState(1);
  const [IsLoading, setIsLoading] = useState(false);

  const [refreshing, setRefreshing] = useState(false);
  const [clearButton, setclearButton] = useState(false);
  const [applyButton, setapplyButton] = useState(false);
  const [isModalVisible, setModalVisible] = useState(false);
  const [checked, setChecked] = useState("");

  const { Enquiry_data, Enquiry_loading, Enquiry_Totalcount } = useSelector(
    (state) => state.Enquiries
  );

  const { catergoriesListing_data, catergoriesListing_loading } = useSelector(
    (state) => state.Listings
  );
  const { filterlistingId, status } = useSelector(
    (state) => state.filterEnquires
  );

  const { ListingDetails_loading } = useSelector(
    (state) => state.ListingDetails
  );

  useEffect(() => {
    dispatch(FetchCatergoriesListing());
    dispatch(FilterEnquiryClearForms());
    dispatch(fetchEventTypes());
  }, []);

  useFocusEffect(
    useCallback(() => {
      setPage(1);
      setIsLoading(true);
      dispatch(fetchEnquiries({ page: 1, refreshing: true })).then(() =>
        setIsLoading(false)
      );
    }, [])
  );

  const openBottomSheet = () => {
    bottomSheetRef.current?.snapToIndex(1);
  };

  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        {...props}
      />
    ),
    []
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
    const filters = {
      listingId: filterlistingId,
      status: status,
    };
    setPage(1);
    setRefreshing(true);
    dispatch(fetchEnquiries({ page: 1, refreshing: true, filters }))
      .unwrap()
      .then((originalPromiseResult) => {
        setRefreshing(false);
      })
      .catch((rejectedValueOrSerializedError) => {
        setRefreshing(false);
      });
  }, [refreshing, filterlistingId, status]);

  const fetchData = () => {
    const filters = {
      listingId: filterlistingId,
      status: status,
    };

    dispatch(fetchEnquiries({ page: page + 1, filters }));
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

  const handleapplyFilters = async () => {
    const filters = {
      listingId: filterlistingId,
      status: status,
    };

    const isAnyFilterSelected = Object.values(filters).some(
      (value) => value !== null
    );

    if (isAnyFilterSelected) {
      setapplyButton(true);
      await dispatch(fetchEnquiries({ page: 1, refreshing: true, filters }))
        .unwrap()
        .then((originalPromiseResult) => {
          showToast({ msg: "Filter Updated Sucessfully", type: "success" });
          setPage(1);
          bottomSheetRef.current?.close();
          setapplyButton(false);
        })
        .catch((rejectedValueOrSerializedError) => {
          bottomSheetRef.current?.close();
          showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
          setapplyButton(false);
        });
    } else {
      // Do something if no filter is selected
      showToast({ msg: "No filter is selected", type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "top",
    });
  };

  const handleresetFilters = async () => {
    setclearButton(true);
    await dispatch(fetchEnquiries({ page: 1, refreshing: true }))
      .unwrap()
      .then((originalPromiseResult) => {
        setclearButton(false);
        dispatch(FilterEnquiryClearForms());
        setPage(1);
        showToast({ msg: "Filter Clear Sucessfully", type: "success" });
        bottomSheetRef.current?.close();
      })
      .catch((rejectedValueOrSerializedError) => {
        showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
        setclearButton(false);
      });
  };

  const renderListings = ({ item }) => {
    return (
      <RadioButton.Item
        label={item.name}
        value={item.listingId}
        style={styles.radioCont}
        color={COLORS.primary}
        labelStyle={styles.categoryButtonTxt}
        status={item?.listingId === checked ? "checked" : "unchecked"}
        onPress={() => setChecked(item?.listingId)}
      />
    );
  };

  const handleListings = async () => {
    try {
      await dispatch(fetchListingDetails(checked)).unwrap();
      navigation.navigate("CalenderPage", {
        path: "enquiry",
        cartId: null,
      });
    } catch (rejectedValueOrSerializedError) {
      showToast(rejectedValueOrSerializedError);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <FilterTabs filteronPress={openBottomSheet} />

      {IsLoading ? (
        <EmptyStateMessage onLoading={IsLoading} />
      ) : (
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
              emptyText="No Enquiries Found"
            />
          )}
          scrollEventThrottle={16}
          onEndReachedThreshold={0.1}
          initialNumToRender={10}
          onEndReached={fetchNextPage}
          ListFooterComponent={ListEndLoader}
        />
      )}

      <TouchableOpacity
        style={styles.cartIcon}
        activeOpacity={0.7}
        onPress={() => setModalVisible(!isModalVisible)}
      >
        <Entypo name="plus" size={26} color="white" />
      </TouchableOpacity>

      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        index={-1}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
      >
        <View style={{ marginHorizontal: 20, marginTop: 10 }}>
          <View style={styles.subCont}>
            <Image source={images.filterIcon} style={styles.filterImg} />
            <Text style={styles.filterTxt}>Filters</Text>
          </View>
          <View style={styles.listingCont}>
            <Text style={styles.FilterlabelTxt}>Listings</Text>
            <Dropdown
              style={[styles.dropdown]}
              placeholderStyle={styles.pickerHolderText}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={catergoriesListing_data}
              search
              maxHeight={220}
              labelField="name"
              valueField="listingId"
              placeholder={"Select Listings"}
              searchPlaceholder="Search..."
              value={filterlistingId}
              onChange={(item) => {
                dispatch(
                  FilterEnquiryUpdateForms("filterlistingId", item?.listingId)
                );
              }}
            />
          </View>

          <View style={styles.listingCont}>
            <Text style={styles.FilterlabelTxt}>Status</Text>
            <Dropdown
              style={[styles.dropdown]}
              placeholderStyle={styles.pickerHolderText}
              selectedTextStyle={styles.selectedTextStyle}
              inputSearchStyle={styles.inputSearchStyle}
              iconStyle={styles.iconStyle}
              data={queryStatus}
              maxHeight={220}
              labelField="label"
              valueField="value"
              placeholder={"Select Status"}
              searchPlaceholder="Search..."
              value={status}
              onChange={(item) => {
                dispatch(FilterEnquiryUpdateForms("status", item?.value));
              }}
            />
          </View>
        </View>
        <View style={styles.buttonCont}>
          <TouchableOpacity
            style={styles.buttonsubCont}
            activeOpacity={0.7}
            onPress={handleapplyFilters}
          >
            {Enquiry_loading && applyButton && (
              <ActivityIndicator size="small" color="white" />
            )}
            <Text style={styles.buttonTxt}>Apply Filter</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buttonsubCont2}
            activeOpacity={0.7}
            onPress={handleresetFilters}
          >
            {Enquiry_loading && clearButton && (
              <ActivityIndicator size="small" color={COLORS.primary} />
            )}
            <Text style={[styles.buttonTxt, { color: COLORS.primary }]}>
              Reset
            </Text>
          </TouchableOpacity>
        </View>
      </BottomSheet>

      <Modal
        isVisible={isModalVisible}
        style={styles.centeredView}
        onBackdropPress={() => setModalVisible(!isModalVisible)}
        propagateSwipe={true}
      >
        <View style={styles.modalView}>
          <Ionicons
            name="close"
            size={24}
            color="black"
            onPress={() => setModalVisible(!isModalVisible)}
            style={styles.closeButton}
          />
          <Text style={styles.headertxt}>Listings</Text>
          <FlatList
            data={catergoriesListing_data}
            contentContainerStyle={Generalstyles.flatlistCont}
            keyExtractor={(item) => item?.listingId}
            renderItem={renderListings}
            ListEmptyComponent={() => (
              <EmptyStateMessage
                onLoading={catergoriesListing_loading}
                emptyText="No Listings found"
              />
            )}
          />
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.addBookingCont, { marginBottom: 5 }]}
            onPress={handleListings}
          >
            {ListingDetails_loading && (
              <ActivityIndicator size="small" color="white" />
            )}
            <Text style={styles.addbookingTxt}>Next</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },

  subCont: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    paddingBottom: 10,
    marginBottom: 10,
  },

  listingCont: {
    marginVertical: 10,
  },

  filterImg: {
    width: 24,
    height: 24,
  },
  filterTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 20,
  },

  FilterlabelTxt: {
    fontSize: 17,
    fontFamily: FONTS.Poppins_500Medium,
  },
  //
  dropdown: {
    marginTop: 5,
    paddingVertical: 5,
    // marginHorizontal: 15,
    borderColor: "gray",
    borderWidth: 0.5,
    borderRadius: 8,
    paddingHorizontal: 15,
  },
  pickerHolderText: {
    flex: 1,
    fontFamily: FONTS.Poppins_400Regular,
    fontSize: 14,
    paddingHorizontal: 10,
  },
  selectedTextStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  iconStyle: {
    width: 20,
    height: 20,
  },
  inputSearchStyle: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },

  buttonCont: {
    marginTop: "auto",
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 15,
    marginHorizontal: 25,
    gap: 10,
  },
  buttonsubCont: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
    gap: 5,
  },
  buttonsubCont2: {
    // flex: 1,
    flexDirection: "row",
    gap: 5,
    borderWidth: 1,
    borderColor: COLORS.primary,
    backgroundColor: "white",
    paddingVertical: 10,
    paddingHorizontal: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 5,
  },
  buttonTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: "white",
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

  centeredView: {
    flex: 1,
  },

  modalView: {
    paddingHorizontal: 10,
    paddingVertical: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    backgroundColor: "white",
    borderRadius: 20,
    marginTop: 22,
    minHeight: Display.setHeight(70),
  },
  closeButton: {
    marginLeft: "auto",
    marginHorizontal: 10,
  },

  categoryButtonTxt: {
    fontSize: 14,
    fontFamily: FONTS.Poppins_400Regular,
  },
  radioCont: {
    flexDirection: "row-reverse",
    borderTopWidth: 1,
    paddingVertical: 10,
    borderColor: "#F1F1F1",
  },
  headertxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    textAlign: "center",
    fontSize: 20,
    marginBottom: 10,
  },
  addBookingCont: {
    marginTop: "auto",
    flexDirection: "row",

    gap: 10,
    marginBottom: 20,
    marginHorizontal: 25,
    paddingVertical: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    borderRadius: 6,
  },
  addbookingTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_600SemiBold,
  },
});

export default Enquiries;
