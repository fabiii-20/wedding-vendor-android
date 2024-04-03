import {
  View,
  StatusBar,
  StyleSheet,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { COLORS, FONTS, images } from "../../constants";
import { Display, Seperator } from "../../util";
import { deleteListingsFromList } from "../../store/listings/deleteListings";
import { useToast } from "react-native-toast-notifications";
import { useDispatch, useSelector } from "react-redux";

const DeleteListings = ({
  navigation,
  route: {
    params: { id },
  },
}) => {
  const toast = useToast();
  const dispatch = useDispatch();

  const { DeleteListings_loading } = useSelector(
    (state) => state.DeleteListings
  );

  const handlesubmit = async () => {
    try {
      await dispatch(deleteListingsFromList(id)).unwrap();
      navigation.navigate("Bottommenu", {
        screen: "Listings",
      });
      showToast({ msg: "Deleted Successfully", type: "success" });
    } catch (rejectedValueOrSerializedError) {
      console.log(rejectedValueOrSerializedError);
      showToast({ msg: rejectedValueOrSerializedError, type: "danger" });
    }
  };

  const showToast = ({ msg, type }) => {
    toast.show(msg, {
      type: type,
      placement: "top",
    });
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent barStyle="dark-content" backgroundColor="white" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollCont}
      >
        <Image
          source={images.deleteIllustrationImg}
          style={styles.ellipseImg}
          resizeMode="contain"
        />
        <Seperator height={Display.setHeight(5)} />
        <Text style={styles.headingTxt}>Are You Sure ?</Text>
        <Seperator height={Display.setHeight(1)} />

        <Text style={styles.placeHolderText}>
          Are you sure you want to permanently delete this listing? This action
          cannot be undone, and all associated information, including bookings
          and reviews, will be removed.
        </Text>
        <Seperator height={Display.setHeight(3)} />

        <TouchableOpacity
          style={styles.LoginButtonCont}
          activeOpacity={0.7}
          onPress={handlesubmit}
          disabled={DeleteListings_loading}
        >
          <Text style={styles.LoginButton}>Confirm Deletion</Text>
          {DeleteListings_loading && (
            <ActivityIndicator size="small" color="white" />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.cancelButtonCont}
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButton}>Cancel</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollCont: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  ellipseImg: {
    width: 181,
    height: 224,
  },
  headingTxt: {
    fontFamily: "Poppins_700Bold",
    fontSize: 24,
    textAlign: "center",
  },
  placeHolderText: {
    fontFamily: "Poppins_400Regular",
    fontSize: 14,
    marginHorizontal: 30,
    lineHeight: 24,
    textAlign: "center",
  },
  LoginButtonCont: {
    flexDirection: "row-reverse",
    gap: 10,
    backgroundColor: COLORS.primary,
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 40,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  LoginButton: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: "white",
    textAlign: "center",
  },
  cancelButtonCont: {
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: COLORS.primary,
    paddingVertical: 10,
    paddingHorizontal: 82,
    marginVertical: 15,
    marginHorizontal: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  cancelButton: {
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 17,
    color: COLORS.primary,
    textAlign: "center",
  },
});

export default DeleteListings;
