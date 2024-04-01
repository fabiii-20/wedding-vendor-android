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
import { COLORS, FONTS, images } from "../../constants";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import YoutubePlayer from "react-native-youtube-iframe";
import { items } from "../../constants/GeneralContants";

const Description = ({ navigation }) => {
  const { ListingDetails_data, ListingDetails_loading, ListingDetails_error } =
    useSelector((state) => state.ListingDetails);

  function extractYouTubeVideoId(url) {
    const youtubeRegex =
      /(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*?[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

    // Extract the video ID using the regular expression
    const match = url.match(youtubeRegex);

    // Return the video ID or null if not found
    return match ? match[1] : null;
  }

  const renderItem = ({ item, index }) => {
    return (
      <View style={styles.questionsCont}>
        <Text style={styles.questionsTxt}>{item?.question}</Text>
        <FlatList
          horizontal
          data={item?.answer}
          renderItem={({ item, index }) => (
            <View style={{ marginEnd: 10 }}>
              <Text style={styles.answerTxt}>{item}</Text>
            </View>
          )}
        />
      </View>
    );
  };

  const renderSlots = ({ item, index }) => {
    return (
      <View style={styles.boxSlotCont}>
        <FlatList
          numColumns={2}
          data={item?.day}
          renderItem={({ item: day, index }) => (
            <View style={styles.boxSubCont}>
              <Text style={styles.dayTxt}>{day}</Text>
            </View>
          )}
        />
        <View style={styles.slotDivider} />
        <FlatList
          data={item?.intervals}
          renderItem={({ item: intervals, index }) => (
            <View style={styles.timeSlotCont}>
              <Text style={styles.slotTxt}>
                {intervals?.totalSlots
                  ? `Total slots - ${intervals?.totalSlots}`
                  : `${intervals?.start} - ${intervals?.end}`}
                {" : "}
                <Text style={styles.slothoverTxt}>₹{intervals?.price} </Text>
              </Text>
            </View>
          )}
        />
      </View>
    );
  };

  const renderamenities = ({ item, index }) => {
    return (
      <View style={[styles.slotCont]}>
        <Text style={styles.dayTxt}>{item?.amenityName}</Text>
      </View>
    );
  };
  const renderAddons = ({ item, index }) => {
    return (
      <View style={styles.catgSubCont}>
        <Text style={styles.catgSubTxt}>
          {item?.name} :{" "}
          <Text style={styles.catgsubHighTxt}>₹{item?.charge}</Text>
        </Text>
      </View>
    );
  };

  return (
    <ScrollView
      nestedScrollEnabled={true}
      showsVerticalScrollIndicator={false}
      style={styles.container}
    >
      <View style={styles.subCont}>
        <Text style={styles.desciptionTxt}>
          {ListingDetails_data?.description}
        </Text>
      </View>
      <FlatList
        scrollEnabled={false}
        data={ListingDetails_data?.categoryQuestions}
        renderItem={renderItem}
        keyExtractor={(item) => item?.question}
      />

      {Array.isArray(ListingDetails_data?.videos) &&
        ListingDetails_data.videos.length > 0 && (
          <>
            <View style={styles.divider} />
            <FlatList
              horizontal
              data={ListingDetails_data?.videos}
              keyExtractor={(item) => item}
              renderItem={({ item, index }) => (
                <View style={styles.youtubeCont}>
                  <YoutubePlayer
                    height={111}
                    width={210}
                    play={false}
                    videoId={extractYouTubeVideoId(item?.link)}
                  />
                  <Text style={styles.youtubeTxt}>{item?.title}</Text>
                </View>
              )}
            />
            <View style={styles.divider} />
          </>
        )}

      <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Payments:</Text>

        <View style={styles.catgSubCont}>
          <Text style={styles.catgSubTxt}>
            Advance Amount :{" "}
            <Text style={styles.catgsubHighTxt}>
              ₹{ListingDetails_data?.advanceAmount}
            </Text>
          </Text>
        </View>
      </View>

      <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Addons:</Text>

        <FlatList
          scrollEnabled={false}
          data={ListingDetails_data?.addOns}
          keyExtractor={(item) => item?._id}
          renderItem={renderAddons}
        />
      </View>
      <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Slots:</Text>

        <FlatList
          scrollEnabled={false}
          data={ListingDetails_data?.daysWithIntervals}
          renderItem={renderSlots}
        />
      </View>

      <View style={styles.catergoryCont}>
        <Text style={styles.catgTitleTxt}>Amenities:</Text>

        <FlatList
          scrollEnabled={false}
          data={ListingDetails_data?.amenitiesNames}
          keyExtractor={(item) => item?._id}
          renderItem={renderamenities}
        />
      </View>

      <TouchableOpacity
        style={styles.buttonCont}
        activeOpacity={0.7}
        onPress={() =>
          navigation.navigate("DeleteListings", {
            id: ListingDetails_data?._id,
          })
        }
      >
        <Image source={images.deleteIcon} style={styles.deleteIcon} />
        <Text style={styles.buttonTxt}>Delete This Listing</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  subCont: {
    marginTop: 20,
    marginBottom: 10,
    marginHorizontal: 20,
  },
  desciptionTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 14,
    lineHeight: 21,
    color: "#4F595B",
  },
  questionsCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderRadius: 5,
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
  },
  questionsTxt: {
    fontFamily: FONTS.Poppins_500Medium,
    fontSize: 15,
  },
  answerTxt: {
    fontFamily: FONTS.Poppins_400Regular,
    color: "#4F595B",
  },
  divider: {
    marginVertical: 20,
    borderBottomWidth: 1,
    borderColor: "#B6B6B6",
    borderStyle: "dashed",
  },
  youtubeCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    alignItems: "center",
  },
  youtubeTxt: {
    fontSize: 12,
    paddingVertical: 10,
    fontFamily: FONTS.Poppins_500Medium,
  },
  catergoryCont: {
    marginHorizontal: 20,
    marginVertical: 10,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderColor: "#EBEBEB",
    borderRadius: 5,
  },
  catgTitleTxt: {
    fontSize: 16,
    marginBottom: 5,
    fontFamily: FONTS.Poppins_600SemiBold,
  },
  catgSubCont: {
    marginVertical: 6,
    borderWidth: 1,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderColor: "#EBEBEB",
    borderRadius: 5,
  },
  catgSubTxt: {
    fontFamily: FONTS.Poppins_500Medium,
  },
  catgsubHighTxt: {
    fontFamily: FONTS.Poppins_600SemiBold,
    color: COLORS.primary,
  },
  slotCont: {
    marginVertical: 5,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    alignSelf: "flex-start",
    marginEnd: 10,
    paddingHorizontal: 20,
    paddingVertical: 6,
    borderRadius: 20,
  },
  dayTxt: {
    color: "white",
    fontFamily: FONTS.Poppins_500Medium,
  },
  buttonCont: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    marginVertical: 20,
    paddingVertical: 10,
    borderRadius: 6,

    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  buttonTxt: {
    paddingTop: 3,
    fontFamily: FONTS.Poppins_600SemiBold,
    fontSize: 16,
    color: COLORS.primary,
  },
  deleteIcon: {
    width: 17,
    height: 17,
  },
  boxSlotCont: {
    marginVertical: 10,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: "#EBEBEB",
    borderRadius: 6,
  },
  boxSubCont: {
    backgroundColor: COLORS.primary,
    marginEnd: 10,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginVertical: 5,
    borderRadius: 20,
  },
  slotDivider: {
    marginVertical: 15,
    borderBottomWidth: 1,
    borderColor: "#DEDEDE",
  },
  timeSlotCont: {
    paddingHorizontal: 5,
    paddingVertical: 5,
  },
  slotTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_500Medium,
  },
  slothoverTxt: {
    fontSize: 16,
    fontFamily: FONTS.Poppins_500Medium,
    color: COLORS.primary,
  },
});

export default Description;
