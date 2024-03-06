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
import { Entypo, Ionicons } from "@expo/vector-icons";
import { Display, Seperator } from "../../util";
import { COLORS, FONTS } from "../../constants";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchListingDetails } from "../../store/listings/fetchListingDetails";
import { Pagination } from "../../components/Common/swiperPagination";
import TopBar from "../../navigation/Toptab/topTab";
import ActivityLoader from "../../components/Common/ActivityLoader";

const ListingDetails = ({
  navigation,
  route: {
    params: { id },
  },
}) => {
  const dispatch = useDispatch();
  const { ListingDetails_data, ListingDetails_loading, ListingDetails_error } =
    useSelector((state) => state.ListingDetails);

  const [welcomeListIndex, setWelcomeListIndex] = useState(0);

  const welcomeList = useRef();
  const onViewRef = useRef(({ changed }) => {
    setWelcomeListIndex(changed[0].index);
  });
  const viewConfigRef = useRef({ viewAreaCoveragePercentThreshold: 50 });

  useEffect(() => {
    dispatch(fetchListingDetails(id));
  }, []);

  const renderItem = ({ item, index }) => {
    return (
      <ImageBackground source={{ uri: item }} style={styles.image}>
        <TouchableOpacity
          style={styles.backIcon}
          onPress={() => {
            navigation.goBack();
          }}
        >
          <Ionicons name="arrow-back" size={24} color="black" />
        </TouchableOpacity>
        <View
          style={{
            alignItems: "center",
            justifyContent: "center",
            marginTop: "auto",
          }}
        >
          <View style={styles.priceCont}>
            <Text style={styles.priceTxt}>₹{ListingDetails_data?.price}</Text>
          </View>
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
      <StatusBar translucent backgroundColor="transparent" />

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
        </View>
        <View style={styles.subCont}>
          <Text style={styles.nameTxt}>{ListingDetails_data?.name}</Text>
          <Text style={styles.addressTxt}>{ListingDetails_data?.address}</Text>
        </View>

        <TopBar />
      </ScrollView>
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
  backIcon: {
    width: 45,
    height: 45,
    opacity: 0.8,
    alignItems: "center",
    justifyContent: "center",
    top: Display.height * 0.05,
    left: Display.width * 0.03,
    backgroundColor: "white",
    borderRadius: 45 / 2,
  },
});

export default ListingDetails;
